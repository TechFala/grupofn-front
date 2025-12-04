import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { usuariosService } from '../../services/api';
import './UsuarioFormPage.css';

const UsuarioFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;
  
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    role: '',
    status: 'active'
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [roles, setRoles] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      // Buscar roles disponíveis (seria necessário criar endpoint ou usar direto do Directus)
      // Por enquanto, vamos usar valores fixos
      setRoles([
        { id: 'admin', name: 'Administrador' },
        { id: 'gestao', name: 'Gestão' },
        { id: 'comercial', name: 'Comercial' },
        { id: 'supervisor', name: 'Supervisor de Departamento' },
        { id: 'cs', name: 'Sucesso do Cliente' }
      ]);
      
      if (isEdit) {
        setLoading(true);
        try {
          const response = await usuariosService.obter(id);
          const usuarioData = response.data.data;
          setFormData({
            first_name: usuarioData.first_name || '',
            last_name: usuarioData.last_name || '',
            email: usuarioData.email || '',
            role: usuarioData.role?.id || '',
            status: usuarioData.status || 'active'
          });
        } catch (error) {
          console.error('Erro ao carregar usuário:', error);
          alert('Erro ao carregar usuário');
        } finally {
          setLoading(false);
        }
      }
    };
    
    fetchData();
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.first_name.trim()) {
      newErrors.first_name = 'Nome é obrigatório';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'E-mail é obrigatório';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'E-mail inválido';
    }
    
    if (!formData.role) {
      newErrors.role = 'Permissão é obrigatória';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }
    
    setSaving(true);
    
    try {
      const dataToSave = {
        first_name: formData.first_name,
        last_name: formData.last_name || '',
        email: formData.email,
        role: formData.role,
        status: formData.status
      };
      
      if (isEdit) {
        await usuariosService.atualizar(id, dataToSave);
      } else {
        await usuariosService.criar(dataToSave);
      }
      navigate('/admin/usuarios');
    } catch (error) {
      console.error('Erro ao salvar usuário:', error);
      setErrors({ submit: 'Erro ao salvar usuário. ' + (error.response?.data?.errors?.[0]?.message || error.message) });
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    if (window.confirm('Deseja cancelar? As alterações não salvas serão perdidas.')) {
      navigate('/admin/usuarios');
    }
  };

  if (loading) {
    return (
      <div className="usuario-form-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando usuário...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="usuario-form-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">
            {isEdit ? 'Editar Usuário' : 'Novo Usuário'}
          </h1>
          <p className="page-subtitle">
            {isEdit ? 'Edite as informações do usuário' : 'Preencha os dados para criar um novo usuário'}
          </p>
        </div>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit} className="usuario-form">
          <div className="form-grid">
            <div className="input-group">
              <label htmlFor="first_name" className="label">
                Nome *
              </label>
              <input
                type="text"
                id="first_name"
                name="first_name"
                className={`input ${errors.first_name ? 'input-error' : ''}`}
                value={formData.first_name}
                onChange={handleChange}
                placeholder="Digite o nome"
                required
                disabled={saving}
              />
              {errors.first_name && (
                <span className="error-message">{errors.first_name}</span>
              )}
            </div>

            <div className="input-group">
              <label htmlFor="last_name" className="label">
                Sobrenome
              </label>
              <input
                type="text"
                id="last_name"
                name="last_name"
                className="input"
                value={formData.last_name}
                onChange={handleChange}
                placeholder="Digite o sobrenome"
                disabled={saving}
              />
            </div>

            <div className="input-group">
              <label htmlFor="email" className="label">
                E-mail *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className={`input ${errors.email ? 'input-error' : ''}`}
                value={formData.email}
                onChange={handleChange}
                placeholder="usuario@email.com"
                required
                disabled={saving || isEdit}
              />
              {errors.email && (
                <span className="error-message">{errors.email}</span>
              )}
              {isEdit && (
                <p className="input-hint">O e-mail não pode ser alterado</p>
              )}
            </div>

            <div className="input-group">
              <label htmlFor="role" className="label">
                Permissão/Role *
              </label>
              <select
                id="role"
                name="role"
                className={`input ${errors.role ? 'input-error' : ''}`}
                value={formData.role}
                onChange={handleChange}
                required
                disabled={saving}
              >
                <option value="">Selecione uma permissão</option>
                {roles.map(role => (
                  <option key={role.id} value={role.id}>
                    {role.name}
                  </option>
                ))}
              </select>
              {errors.role && (
                <span className="error-message">{errors.role}</span>
              )}
            </div>

            <div className="input-group">
              <label htmlFor="status" className="label">
                Status
              </label>
              <select
                id="status"
                name="status"
                className="input"
                value={formData.status}
                onChange={handleChange}
                disabled={saving}
              >
                <option value="active">Ativo</option>
                <option value="inactive">Inativo</option>
              </select>
            </div>
          </div>

          {errors.submit && (
            <div className="error-message">{errors.submit}</div>
          )}

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={handleCancel}
              disabled={saving}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={saving}
            >
              {saving ? (
                <>
                  <span className="loading"></span>
                  Salvando...
                </>
              ) : (
                'Salvar'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UsuarioFormPage;


