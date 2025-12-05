import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './SupervisorDashboardPage.css';

const SupervisorDashboardPage = () => {
  const navigate = useNavigate();
  const [indicadores, setIndicadores] = useState(null);
  const [filtros, setFiltros] = useState({
    data: '',
    progresso: '',
    tipoContrato: '',
    regimeTributario: '',
    status: ''
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // SD-2: Indicadores específicos do Supervisor
      setIndicadores({
        clientesEmOnboarding: 25,
        clientesMenos50: 8,
        clientes50a100: 12,
        onboardingsFinalizados: 5
      });
      
      setLoading(false);
    };

    fetchData();
  }, [filtros]);

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  if (loading) {
    return (
      <div className="supervisor-dashboard-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando indicadores...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="supervisor-dashboard-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard - Supervisor de Departamento</h1>
          <p className="page-subtitle">
            Acompanhe os indicadores de onboarding
          </p>
        </div>
      </div>

      {/* SD-3: Filtros */}
      <div className="filtros-card">
        <div className="filtros-grid">
          <div className="input-group">
            <label className="label">Data</label>
            <input
              type="date"
              className="input"
              value={filtros.data}
              onChange={(e) => handleFiltroChange('data', e.target.value)}
            />
          </div>
          <div className="input-group">
            <label className="label">Progresso</label>
            <select
              className="input"
              value={filtros.progresso}
              onChange={(e) => handleFiltroChange('progresso', e.target.value)}
            >
              <option value="">Todos</option>
              <option value="menos50">Menos de 50%</option>
              <option value="50a100">50% a 100%</option>
              <option value="100">100% (Finalizado)</option>
            </select>
          </div>
          <div className="input-group">
            <label className="label">Tipo de Contrato</label>
            <select
              className="input"
              value={filtros.tipoContrato}
              onChange={(e) => handleFiltroChange('tipoContrato', e.target.value)}
            >
              <option value="">Todos</option>
              <option value="digital">Digital</option>
              <option value="premium">Premium</option>
              <option value="standard">Standard</option>
            </select>
          </div>
          <div className="input-group">
            <label className="label">Regime Tributário</label>
            <select
              className="input"
              value={filtros.regimeTributario}
              onChange={(e) => handleFiltroChange('regimeTributario', e.target.value)}
            >
              <option value="">Todos</option>
              <option value="simples">Simples Nacional</option>
              <option value="presumido">Lucro Presumido</option>
              <option value="real">Lucro Real</option>
            </select>
          </div>
          <div className="input-group">
            <label className="label">Status</label>
            <select
              className="input"
              value={filtros.status}
              onChange={(e) => handleFiltroChange('status', e.target.value)}
            >
              <option value="">Todos</option>
              <option value="em_andamento">Em Andamento</option>
              <option value="finalizado">Finalizado</option>
            </select>
          </div>
        </div>
      </div>

      {/* SD-2: Indicadores */}
      <div className="indicadores-grid">
        <div
          className="indicador-card clickable"
          onClick={() => navigate('/supervisor/onboarding')}
        >
          <div className="indicador-icon">📊</div>
          <div className="indicador-content">
            <h3 className="indicador-titulo">Em Onboarding</h3>
            <p className="indicador-valor">{indicadores.clientesEmOnboarding}</p>
          </div>
        </div>
        <div
          className="indicador-card clickable"
          onClick={() => navigate('/supervisor/onboarding?progresso=menos50')}
        >
          <div className="indicador-icon">⚠️</div>
          <div className="indicador-content">
            <h3 className="indicador-titulo">Menos de 50%</h3>
            <p className="indicador-valor">{indicadores.clientesMenos50}</p>
          </div>
        </div>
        <div
          className="indicador-card clickable"
          onClick={() => navigate('/supervisor/onboarding?progresso=50a100')}
        >
          <div className="indicador-icon">📈</div>
          <div className="indicador-content">
            <h3 className="indicador-titulo">50% a 100%</h3>
            <p className="indicador-valor">{indicadores.clientes50a100}</p>
          </div>
        </div>
        <div
          className="indicador-card clickable"
          onClick={() => navigate('/supervisor/onboarding?status=finalizado')}
        >
          <div className="indicador-icon">✅</div>
          <div className="indicador-content">
            <h3 className="indicador-titulo">Finalizados</h3>
            <p className="indicador-valor">{indicadores.onboardingsFinalizados}</p>
          </div>
        </div>
      </div>

      {/* Ações Rápidas */}
      <div className="acoes-rapidas-section">
        <h2 className="section-title">Ações Rápidas</h2>
        <div className="acoes-grid">
          <button
            className="acao-card"
            onClick={() => navigate('/supervisor/onboarding')}
          >
            <div className="acao-icon">👥</div>
            <h3>Gerenciar Onboarding</h3>
            <p>Visualize e gerencie o onboarding das empresas</p>
          </button>
          <button
            className="acao-card"
            onClick={() => navigate('/supervisor/links')}
          >
            <div className="acao-icon">🔗</div>
            <h3>Links de Upload</h3>
            <p>Crie e gerencie links para envio de documentos</p>
          </button>
          <button
            className="acao-card"
            onClick={() => navigate('/supervisor/aprovacao-documentos')}
          >
            <div className="acao-icon">✓</div>
            <h3>Aprovar Documentos</h3>
            <p>Aprove ou reprove documentos enviados</p>
          </button>
          <button
            className="acao-card"
            onClick={() => navigate('/supervisor/atribuir-cs')}
          >
            <div className="acao-icon">👤</div>
            <h3>Atribuir CS</h3>
            <p>Atribua CS responsável em lote</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SupervisorDashboardPage;



