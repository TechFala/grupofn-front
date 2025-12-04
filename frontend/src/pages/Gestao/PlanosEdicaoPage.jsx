import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { planosService } from '../../services/api';
import './PlanosEdicaoPage.css';

const PlanosEdicaoPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [plano, setPlano] = useState(null);
  const [formData, setFormData] = useState({
    nome: '',
    preco: '',
    funcionalidades: '',
    documentos_necessarios: '',
    tempo_onboarding: '',
    pontuacao_minima: '',
    status: 'ativo'
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchPlano = async () => {
      setLoading(true);
      try {
        const response = await planosService.obter(id);
        const planoData = response.data.data;
        
        setPlano(planoData);
        setFormData({
          nome: planoData.nome || '',
          preco: planoData.preco?.toString() || '',
          funcionalidades: planoData.funcionalidades || '',
          documentos_necessarios: planoData.documentos_necessarios || '',
          tempo_onboarding: planoData.tempo_onboarding?.toString() || '',
          pontuacao_minima: planoData.pontuacao_minima?.toString() || '',
          status: planoData.status || 'ativo'
        });
      } catch (error) {
        console.error('Erro ao carregar plano:', error);
        alert('Erro ao carregar plano');
      } finally {
        setLoading(false);
      }
    };

    fetchPlano();
  }, [id]);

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

    if (!formData.preco || parseFloat(formData.preco) <= 0) {
      newErrors.preco = 'Preço deve ser maior que zero';
    }

    if (!formData.pontuacao_minima || parseInt(formData.pontuacao_minima) < 0) {
      newErrors.pontuacao_minima = 'Pontuação mínima inválida';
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
        preco: parseFloat(formData.preco),
        funcionalidades: formData.funcionalidades,
        documentos_necessarios: formData.documentos_necessarios,
        tempo_onboarding: formData.tempo_onboarding ? parseInt(formData.tempo_onboarding) : null,
        pontuacao_minima: parseFloat(formData.pontuacao_minima),
        status: formData.status
      };
      
      await planosService.atualizar(id, dataToSave);
      alert('Plano atualizado com sucesso!');
      navigate('/gestao/planos');
    } catch (error) {
      console.error('Erro ao atualizar plano:', error);
      alert('Erro ao atualizar plano: ' + (error.response?.data?.errors?.[0]?.message || error.message));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="planos-edicao-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando plano...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="planos-edicao-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate('/admin/planos')}
            >
              Planos
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">Editar - {plano?.nome}</span>
          </div>
          <h1 className="page-title">Editar Plano</h1>
          <p className="page-subtitle">
            Atualize as informações do plano existente
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="plano-form">
        <div className="form-section">
          <h2 className="section-title">Informações Básicas</h2>
          <div className="form-grid">
            <div className="input-group">
              <label className="label">
                Nome do Plano <span className="required">*</span>
              </label>
              <input
                type="text"
                className={`input ${errors.nome ? 'error' : ''}`}
                name="nome"
                value={formData.nome}
                onChange={handleChange}
                placeholder="Ex: Plano Premium"
              />
              {errors.nome && <span className="error-message">{errors.nome}</span>}
            </div>

            <div className="input-group">
              <label className="label">
                Preço (R$) <span className="required">*</span>
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                className={`input ${errors.preco ? 'error' : ''}`}
                name="preco"
                value={formData.preco}
                onChange={handleChange}
                placeholder="0.00"
              />
              {errors.preco && <span className="error-message">{errors.preco}</span>}
            </div>

            <div className="input-group">
              <label className="label">
                Pontuação Mínima <span className="required">*</span>
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                className={`input ${errors.pontuacao_minima ? 'error' : ''}`}
                name="pontuacao_minima"
                value={formData.pontuacao_minima}
                onChange={handleChange}
                placeholder="0"
              />
              {errors.pontuacao_minima && <span className="error-message">{errors.pontuacao_minima}</span>}
            </div>

            <div className="input-group">
              <label className="label">
                Tempo de Onboarding (dias)
              </label>
              <input
                type="number"
                min="0"
                className="input"
                name="tempo_onboarding"
                value={formData.tempo_onboarding}
                onChange={handleChange}
                placeholder="Ex: 90"
              />
            </div>

            <div className="input-group">
              <label className="label">Status</label>
              <select
                className="input"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="ativo">Ativo</option>
                <option value="inativo">Inativo</option>
              </select>
            </div>
          </div>
        </div>

        <div className="form-section">
          <h2 className="section-title">Funcionalidades</h2>
          <div className="input-group full-width">
            <label className="label">Funcionalidades</label>
            <textarea
              className="input"
              name="funcionalidades"
              value={formData.funcionalidades}
              onChange={handleChange}
              rows="4"
              placeholder="Separe as funcionalidades por vírgula ou ponto e vírgula. Ex: Gestão contábil, Gestão fiscal, Departamento pessoal"
            />
            <p className="input-hint">
              Separe as funcionalidades por vírgula (,) ou ponto e vírgula (;)
            </p>
          </div>
        </div>

        <div className="form-section">
          <h2 className="section-title">Documentos Necessários</h2>
          <div className="input-group full-width">
            <label className="label">Documentos Necessários</label>
            <textarea
              className="input"
              name="documentos_necessarios"
              value={formData.documentos_necessarios}
              onChange={handleChange}
              rows="4"
              placeholder="Separe os documentos por vírgula ou ponto e vírgula. Ex: Contrato social, Alvará de funcionamento, CNPJ"
            />
            <p className="input-hint">
              Separe os documentos por vírgula (,) ou ponto e vírgula (;)
            </p>
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => navigate('/admin/planos')}
            disabled={saving}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={saving}
          >
            {saving ? 'Salvando...' : 'Salvar Alterações'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PlanosEdicaoPage;


