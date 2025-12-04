import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { prospectsService } from '../../services/api';
import './ProspectFormPage.css';

const ProspectFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;
  
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    cpf: '',
    logradouro: '',
    uf: '',
    cep: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEdit) {
      const fetchProspect = async () => {
        setLoading(true);
        try {
          const response = await prospectsService.obter(id);
          const prospectData = response.data.data;
          setFormData({
            nome: prospectData.nome || '',
            email: prospectData.email || '',
            telefone: prospectData.telefone || '',
            cpf: prospectData.cpf || '',
            logradouro: prospectData.logradouro || '',
            uf: prospectData.uf || '',
            cep: prospectData.cep || ''
          });
        } catch (error) {
          console.error('Erro ao carregar prospect:', error);
          alert('Erro ao carregar prospect');
        } finally {
          setLoading(false);
        }
      };
      fetchProspect();
    }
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
    
    if (!formData.nome.trim()) {
      newErrors.nome = 'Nome é obrigatório';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'E-mail é obrigatório';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'E-mail inválido';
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
        nome: formData.nome,
        email: formData.email,
        telefone: formData.telefone || null,
        cpf: formData.cpf || null,
        logradouro: formData.logradouro || null,
        uf: formData.uf || null,
        cep: formData.cep || null,
        status: 'ativo'
      };
      
      if (isEdit) {
        await prospectsService.atualizar(id, dataToSave);
      } else {
        await prospectsService.criar(dataToSave);
      }
      navigate('/admin/prospects');
    } catch (error) {
      console.error('Erro ao salvar prospect:', error);
      setErrors({ submit: 'Erro ao salvar prospect. ' + (error.response?.data?.errors?.[0]?.message || error.message) });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="prospect-form-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando prospect...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="prospect-form-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">
            {isEdit ? 'Editar Prospect' : 'Novo Prospect'}
          </h1>
        </div>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit} className="prospect-form">
          <div className="form-grid">
            <div className="input-group">
              <label htmlFor="nome" className="label">Nome *</label>
              <input
                type="text"
                id="nome"
                name="nome"
                className={`input ${errors.nome ? 'input-error' : ''}`}
                value={formData.nome}
                onChange={handleChange}
                required
                disabled={saving}
              />
              {errors.nome && <span className="error-message">{errors.nome}</span>}
            </div>

            <div className="input-group">
              <label htmlFor="email" className="label">E-mail *</label>
              <input
                type="email"
                id="email"
                name="email"
                className={`input ${errors.email ? 'input-error' : ''}`}
                value={formData.email}
                onChange={handleChange}
                required
                disabled={saving}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="input-group">
              <label htmlFor="telefone" className="label">Telefone</label>
              <input
                type="tel"
                id="telefone"
                name="telefone"
                className="input"
                value={formData.telefone}
                onChange={handleChange}
                disabled={saving}
              />
            </div>

            <div className="input-group">
              <label htmlFor="cpf" className="label">CPF</label>
              <input
                type="text"
                id="cpf"
                name="cpf"
                className="input"
                value={formData.cpf}
                onChange={handleChange}
                disabled={saving}
              />
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => navigate('/admin/prospects')}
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

export default ProspectFormPage;


