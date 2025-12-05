import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './DepoimentoFormPage.css';

const DepoimentoFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;
  
  const [formData, setFormData] = useState({
    nomeCliente: '',
    empresa: '',
    depoimento: '',
    avaliacao: 5,
    destaque: false
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEdit) {
      // Carregar dados do depoimento
      setFormData({
        nomeCliente: 'João Silva',
        empresa: 'Empresa Exemplo 1',
        depoimento: 'Excelente serviço!',
        avaliacao: 5,
        destaque: true
      });
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : (type === 'number' ? parseInt(value) : value)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      navigate('/supervisor/depoimentos');
    } catch (error) {
      setErrors({ submit: 'Erro ao salvar depoimento.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="depoimento-form-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate('/supervisor/depoimentos')}
            >
              Depoimentos
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">
              {isEdit ? 'Editar Depoimento' : 'Novo Depoimento'}
            </span>
          </div>
          <h1 className="page-title">
            {isEdit ? 'Editar Depoimento' : 'Novo Depoimento'}
          </h1>
        </div>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit} className="depoimento-form">
          <div className="form-grid">
            <div className="input-group">
              <label htmlFor="nomeCliente" className="label">Nome do Cliente *</label>
              <input
                type="text"
                id="nomeCliente"
                name="nomeCliente"
                className="input"
                value={formData.nomeCliente}
                onChange={handleChange}
                required
                disabled={saving}
              />
            </div>

            <div className="input-group">
              <label htmlFor="empresa" className="label">Empresa *</label>
              <input
                type="text"
                id="empresa"
                name="empresa"
                className="input"
                value={formData.empresa}
                onChange={handleChange}
                required
                disabled={saving}
              />
            </div>

            <div className="input-group full-width">
              <label htmlFor="depoimento" className="label">Depoimento *</label>
              <textarea
                id="depoimento"
                name="depoimento"
                className="input"
                value={formData.depoimento}
                onChange={handleChange}
                rows={5}
                placeholder="Digite o depoimento do cliente..."
                required
                disabled={saving}
              />
            </div>

            <div className="input-group">
              <label htmlFor="avaliacao" className="label">Avaliação (estrelas) *</label>
              <input
                type="number"
                id="avaliacao"
                name="avaliacao"
                className="input"
                value={formData.avaliacao}
                onChange={handleChange}
                min="1"
                max="5"
                required
                disabled={saving}
              />
              <div className="avaliacao-preview">
                {'⭐'.repeat(formData.avaliacao)}
              </div>
            </div>

            <div className="input-group full-width">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="destaque"
                  checked={formData.destaque}
                  onChange={handleChange}
                  disabled={saving}
                />
                <span>Exibir em destaque na página "Nossos Serviços"</span>
              </label>
            </div>
          </div>

          {errors.submit && (
            <div className="error-message">{errors.submit}</div>
          )}

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => navigate('/supervisor/depoimentos')}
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

export default DepoimentoFormPage;



