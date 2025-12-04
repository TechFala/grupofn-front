import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { statusCustomizadosService, usuariosService } from '../../services/api';
import './StatusCustomizadoFormPage.css';

const StatusCustomizadoFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;
  
  const [formData, setFormData] = useState({
    nome: '',
    finalidade: '',
    cor: '#0B15A9',
    ativo: true
  });
  const [usuariosPermitidos, setUsuariosPermitidos] = useState([]);
  const [usuariosDisponiveis, setUsuariosDisponiveis] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const finalidades = [
    { value: 'prospects', label: 'Prospects' },
    { value: 'clientes', label: 'Clientes' },
    { value: 'onboarding', label: 'Onboarding' },
    { value: 'simulacoes', label: 'Simulações' }
  ];

  useEffect(() => {
    const fetchData = async () => {
      // Carregar usuários disponíveis
      try {
        const usuariosResponse = await usuariosService.listar({
          fields: ['id', 'first_name', 'last_name', 'email']
        });
        setUsuariosDisponiveis(usuariosResponse.data.data.map(u => ({
          id: u.id,
          nome: `${u.first_name || ''} ${u.last_name || ''}`.trim() || u.email,
          email: u.email
        })));
      } catch (error) {
        console.error('Erro ao carregar usuários:', error);
      }
      
      if (isEdit) {
        setLoading(true);
        try {
          const response = await statusCustomizadosService.obter(id);
          const statusData = response.data.data;
          setFormData({
            nome: statusData.nome || '',
            finalidade: statusData.finalidade || '',
            cor: statusData.cor || '#0B15A9',
            ativo: statusData.ativo !== false
          });
          // TODO: Buscar usuários permitidos de status_permissoes
          setUsuariosPermitidos([]);
        } catch (error) {
          console.error('Erro ao carregar status:', error);
          alert('Erro ao carregar status');
        } finally {
          setLoading(false);
        }
      }
    };
    
    fetchData();
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleUsuarioToggle = (usuarioId) => {
    setUsuariosPermitidos(prev =>
      prev.includes(usuarioId)
        ? prev.filter(id => id !== usuarioId)
        : [...prev, usuarioId]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      const dataToSave = {
        nome: formData.nome,
        finalidade: formData.finalidade,
        cor: formData.cor,
        ativo: formData.ativo
      };
      
      if (isEdit) {
        await statusCustomizadosService.atualizar(id, dataToSave);
      } else {
        await statusCustomizadosService.criar(dataToSave);
      }
      navigate('/admin/status');
    } catch (error) {
      console.error('Erro ao salvar status:', error);
      setErrors({ submit: 'Erro ao salvar status. ' + (error.response?.data?.errors?.[0]?.message || error.message) });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="status-form-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando status...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="status-form-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">
            {isEdit ? 'Editar Status' : 'Novo Status'}
          </h1>
        </div>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit} className="status-form">
          <div className="form-grid">
            <div className="input-group">
              <label htmlFor="nome" className="label">Nome *</label>
              <input
                type="text"
                id="nome"
                name="nome"
                className="input"
                value={formData.nome}
                onChange={handleChange}
                required
                disabled={saving}
              />
            </div>

            <div className="input-group">
              <label htmlFor="finalidade" className="label">Finalidade *</label>
              <select
                id="finalidade"
                name="finalidade"
                className="input"
                value={formData.finalidade}
                onChange={handleChange}
                required
                disabled={saving}
              >
                <option value="">Selecione</option>
                {finalidades.map(finalidade => (
                  <option key={finalidade.value} value={finalidade.value}>
                    {finalidade.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="input-group">
              <label htmlFor="cor" className="label">Cor</label>
              <div className="color-picker-group">
                <input
                  type="color"
                  id="cor"
                  name="cor"
                  value={formData.cor}
                  onChange={handleChange}
                  disabled={saving}
                />
                <input
                  type="text"
                  className="input"
                  value={formData.cor}
                  onChange={(e) => setFormData(prev => ({ ...prev, cor: e.target.value }))}
                  placeholder="#000000"
                  disabled={saving}
                />
              </div>
            </div>

            <div className="input-group full-width">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="ativo"
                  checked={formData.ativo}
                  onChange={handleChange}
                  disabled={saving}
                />
                <span>Status ativo</span>
              </label>
            </div>
          </div>

          <div className="usuarios-section">
            <h3 className="form-section-title">Usuários com Permissão</h3>
            <p className="section-hint">
              Selecione os usuários que terão permissão para usar este status
            </p>
            <div className="usuarios-list">
              {usuariosDisponiveis.map(usuario => (
                <label key={usuario.id} className="checkbox-label-large">
                  <input
                    type="checkbox"
                    checked={usuariosPermitidos.includes(usuario.id)}
                    onChange={() => handleUsuarioToggle(usuario.id)}
                    disabled={saving}
                  />
                  <div>
                    <span>{usuario.nome}</span>
                    <span className="usuario-email">{usuario.email}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {errors.submit && (
            <div className="error-message">{errors.submit}</div>
          )}

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => navigate('/admin/status')}
              disabled={saving}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={saving}
            >
              {saving ? 'Salvando...' : 'Salvar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StatusCustomizadoFormPage;


