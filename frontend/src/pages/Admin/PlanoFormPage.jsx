import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { planosService } from '../../services/api';
import './PlanoFormPage.css';

const PlanoFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;
  
  const [formData, setFormData] = useState({
    nome: '',
    preco: '',
    funcionalidades: '',
    documentos_necessarios: '',
    tempo_onboarding: '',
    pontuacao_minima: '',
    status: 'ativo'
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEdit) {
      const fetchPlano = async () => {
        setLoading(true);
        try {
          const response = await planosService.obter(id);
          const planoData = response.data.data;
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
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      const dataToSave = {
        nome: formData.nome,
        preco: formData.preco ? parseFloat(formData.preco) : null,
        funcionalidades: formData.funcionalidades,
        documentos_necessarios: formData.documentos_necessarios,
        tempo_onboarding: formData.tempo_onboarding ? parseInt(formData.tempo_onboarding) : null,
        pontuacao_minima: parseFloat(formData.pontuacao_minima || 0),
        status: formData.status
      };
      
      if (isEdit) {
        await planosService.atualizar(id, dataToSave);
      } else {
        await planosService.criar(dataToSave);
      }
      navigate('/admin/planos');
    } catch (error) {
      console.error('Erro ao salvar plano:', error);
      setErrors({ submit: 'Erro ao salvar plano. ' + (error.response?.data?.errors?.[0]?.message || error.message) });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="plano-form-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando plano...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="plano-form-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">
            {isEdit ? 'Editar Plano' : 'Novo Plano'}
          </h1>
        </div>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit} className="plano-form">
          <div className="form-grid">
            <div className="input-group">
              <label htmlFor="nome" className="label">Nome do Plano *</label>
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
              <label htmlFor="preco" className="label">Preço</label>
              <input
                type="number"
                step="0.01"
                id="preco"
                name="preco"
                className="input"
                value={formData.preco}
                onChange={handleChange}
                placeholder="0.00"
                disabled={saving}
              />
            </div>

            <div className="input-group full-width">
              <label htmlFor="funcionalidades" className="label">
                Funcionalidades
              </label>
              <textarea
                id="funcionalidades"
                name="funcionalidades"
                className="input"
                value={formData.funcionalidades}
                onChange={handleChange}
                rows={3}
                placeholder="Separe por vírgula ou ponto e vírgula (ex: Funcionalidade 1, Funcionalidade 2)"
                disabled={saving}
              />
              <p className="input-hint">Separe múltiplas funcionalidades por vírgula (,) ou ponto e vírgula (;)</p>
            </div>

            <div className="input-group full-width">
              <label htmlFor="documentos_necessarios" className="label">
                Documentos Necessários
              </label>
              <textarea
                id="documentos_necessarios"
                name="documentos_necessarios"
                className="input"
                value={formData.documentos_necessarios}
                onChange={handleChange}
                rows={3}
                placeholder="Separe por vírgula ou ponto e vírgula"
                disabled={saving}
              />
              <p className="input-hint">Separe múltiplos documentos por vírgula (,) ou ponto e vírgula (;)</p>
            </div>

            <div className="input-group">
              <label htmlFor="tempo_onboarding" className="label">
                Tempo Estimado de Onboarding (dias)
              </label>
              <input
                type="number"
                id="tempo_onboarding"
                name="tempo_onboarding"
                className="input"
                value={formData.tempo_onboarding}
                onChange={handleChange}
                placeholder="30"
                min="0"
                disabled={saving}
              />
            </div>

            <div className="input-group">
              <label htmlFor="pontuacao_minima" className="label">
                Pontuação Mínima *
              </label>
              <input
                type="number"
                step="0.01"
                id="pontuacao_minima"
                name="pontuacao_minima"
                className="input"
                value={formData.pontuacao_minima}
                onChange={handleChange}
                placeholder="0"
                required
                disabled={saving}
              />
              <p className="input-hint">Pontos necessários para este plano ser sugerido</p>
            </div>

            <div className="input-group">
              <label htmlFor="status" className="label">Status</label>
              <select
                id="status"
                name="status"
                className="input"
                value={formData.status}
                onChange={handleChange}
                disabled={saving}
              >
                <option value="ativo">Ativo</option>
                <option value="inativo">Inativo</option>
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
              {saving ? 'Salvando...' : 'Salvar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PlanoFormPage;


