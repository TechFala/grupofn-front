import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './RelacionamentoFormPage.css';

const RelacionamentoFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [empresa, setEmpresa] = useState(null);
  const [formData, setFormData] = useState({
    grupo: '',
    dadosSaida: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setEmpresa({
        id: id,
        razaoSocial: 'Empresa Exemplo 1',
        cnpj: '12.345.678/0001-90'
      });
      
      setFormData({
        grupo: 'Grupo A',
        dadosSaida: 'Dados de saída exemplo'
      });
      
      setLoading(false);
    };

    fetchData();
  }, [id]);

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
      await new Promise(resolve => setTimeout(resolve, 1500));
      navigate('/sucesso-cliente/empresas');
    } catch (error) {
      alert('Erro ao salvar informações de relacionamento.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="relacionamento-form-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando empresa...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relacionamento-form-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate('/sucesso-cliente/empresas')}
            >
              Empresas
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">Informações de Relacionamento</span>
          </div>
          <h1 className="page-title">Informações de Relacionamento</h1>
          <p className="page-subtitle">
            {empresa?.razaoSocial} - {empresa?.cnpj}
          </p>
        </div>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit} className="relacionamento-form">
          <div className="form-section">
            <h3 className="form-section-title">Dados de Relacionamento</h3>
            <div className="form-grid">
              <div className="input-group">
                <label htmlFor="grupo" className="label">Grupo</label>
                <input
                  type="text"
                  id="grupo"
                  name="grupo"
                  className="input"
                  value={formData.grupo}
                  onChange={handleChange}
                  placeholder="Ex: Grupo A, Grupo B..."
                  disabled={saving}
                />
              </div>

              <div className="input-group full-width">
                <label htmlFor="dadosSaida" className="label">Dados da Saída</label>
                <textarea
                  id="dadosSaida"
                  name="dadosSaida"
                  className="input"
                  value={formData.dadosSaida}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Informações sobre a saída do cliente..."
                  disabled={saving}
                />
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => navigate('/sucesso-cliente/empresas')}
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

export default RelacionamentoFormPage;



