import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './DashboardComercialPage.css';

const DashboardComercialPage = () => {
  const navigate = useNavigate();
  const [indicadores, setIndicadores] = useState(null);
  const [filtros, setFiltros] = useState({
    dataInicio: '',
    dataFim: '',
    cliente: '',
    prospect: ''
  });
  const [loading, setLoading] = useState(true);
  const [temPermissaoAtribuir, setTemPermissaoAtribuir] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setIndicadores({
        prospectsAtribuidos: 15,
        clientesAtribuidos: 8,
        clientesPorContrato: {
          digital: 3,
          premium: 4,
          standard: 1
        },
        clientesPorRegime: {
          simples: 5,
          presumido: 2,
          real: 1
        },
        simulacoesClientes: {
          realizadas: 12,
          pendentes: 3
        },
        simulacoesProspects: {
          realizadas: 25,
          pendentes: 5
        },
        prospectsSemComercial: 8,
        clientesSemComercial: 2
      });
      
      setTemPermissaoAtribuir(true); // Simulação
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

  const handleIndicadorClick = (tipo) => {
    // Navegar para listagem correspondente
    if (tipo.includes('prospect')) {
      navigate('/comercial/prospects');
    } else if (tipo.includes('cliente')) {
      navigate('/comercial/clientes');
    }
  };

  if (loading) {
    return (
      <div className="dashboard-comercial-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando indicadores...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-comercial-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard Comercial</h1>
          <p className="page-subtitle">
            Acompanhe seus indicadores de prospects e clientes
          </p>
        </div>
      </div>

      {/* Filtros */}
      <div className="filtros-card">
        <div className="filtros-grid">
          <div className="input-group">
            <label className="label">Data Início</label>
            <input
              type="date"
              className="input"
              value={filtros.dataInicio}
              onChange={(e) => handleFiltroChange('dataInicio', e.target.value)}
            />
          </div>
          <div className="input-group">
            <label className="label">Data Fim</label>
            <input
              type="date"
              className="input"
              value={filtros.dataFim}
              onChange={(e) => handleFiltroChange('dataFim', e.target.value)}
            />
          </div>
          <div className="input-group">
            <label className="label">Cliente</label>
            <input
              type="text"
              className="input"
              placeholder="Buscar cliente..."
              value={filtros.cliente}
              onChange={(e) => handleFiltroChange('cliente', e.target.value)}
            />
          </div>
          <div className="input-group">
            <label className="label">Prospect</label>
            <input
              type="text"
              className="input"
              placeholder="Buscar prospect..."
              value={filtros.prospect}
              onChange={(e) => handleFiltroChange('prospect', e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Alertas para Comercial com Permissão */}
      {temPermissaoAtribuir && (
        <div className="alertas-section">
          {indicadores.prospectsSemComercial > 0 && (
            <div className="alerta-card alerta-importante">
              <div className="alerta-icon">⚠️</div>
              <div className="alerta-content">
                <h3 className="alerta-titulo">
                  {indicadores.prospectsSemComercial} prospects sem comercial responsável
                </h3>
                <p className="alerta-descricao">
                  Clique para ver a lista e atribuir responsáveis
                </p>
              </div>
              <button
                className="btn btn-primary"
                onClick={() => navigate('/comercial/prospects?semComercial=true')}
              >
                Ver Prospects
              </button>
            </div>
          )}
          {indicadores.clientesSemComercial > 0 && (
            <div className="alerta-card alerta-importante">
              <div className="alerta-icon">⚠️</div>
              <div className="alerta-content">
                <h3 className="alerta-titulo">
                  {indicadores.clientesSemComercial} clientes sem comercial responsável
                </h3>
                <p className="alerta-descricao">
                  Clique para ver a lista e atribuir responsáveis
                </p>
              </div>
              <button
                className="btn btn-primary"
                onClick={() => navigate('/comercial/clientes?semComercial=true')}
              >
                Ver Clientes
              </button>
            </div>
          )}
        </div>
      )}

      {/* Indicadores Principais */}
      <div className="indicadores-grid">
        <div
          className="indicador-card clickable"
          onClick={() => handleIndicadorClick('prospects')}
        >
          <div className="indicador-icon">👥</div>
          <div className="indicador-content">
            <h3 className="indicador-titulo">Prospects Atribuídos</h3>
            <p className="indicador-valor">{indicadores.prospectsAtribuidos}</p>
          </div>
        </div>

        <div
          className="indicador-card clickable"
          onClick={() => handleIndicadorClick('clientes')}
        >
          <div className="indicador-icon">🏢</div>
          <div className="indicador-content">
            <h3 className="indicador-titulo">Clientes Atribuídos</h3>
            <p className="indicador-valor">{indicadores.clientesAtribuidos}</p>
          </div>
        </div>

        <div
          className="indicador-card clickable"
          onClick={() => handleIndicadorClick('simulacoes-clientes')}
        >
          <div className="indicador-icon">📊</div>
          <div className="indicador-content">
            <h3 className="indicador-titulo">Simulações - Clientes</h3>
            <p className="indicador-valor">
              {indicadores.simulacoesClientes.realizadas} realizadas
            </p>
            <p className="indicador-subvalor">
              {indicadores.simulacoesClientes.pendentes} pendentes
            </p>
          </div>
        </div>

        <div
          className="indicador-card clickable"
          onClick={() => handleIndicadorClick('simulacoes-prospects')}
        >
          <div className="indicador-icon">📈</div>
          <div className="indicador-content">
            <h3 className="indicador-titulo">Simulações - Prospects</h3>
            <p className="indicador-valor">
              {indicadores.simulacoesProspects.realizadas} realizadas
            </p>
            <p className="indicador-subvalor">
              {indicadores.simulacoesProspects.pendentes} pendentes
            </p>
          </div>
        </div>
      </div>

      {/* Clientes por Contrato */}
      <div className="secao-card">
        <h2 className="secao-titulo">Clientes por Tipo de Contrato</h2>
        <div className="contratos-grid">
          <div className="contrato-item">
            <span className="contrato-label">Digital</span>
            <span className="contrato-valor">{indicadores.clientesPorContrato.digital}</span>
          </div>
          <div className="contrato-item">
            <span className="contrato-label">Premium</span>
            <span className="contrato-valor">{indicadores.clientesPorContrato.premium}</span>
          </div>
          <div className="contrato-item">
            <span className="contrato-label">Standard</span>
            <span className="contrato-valor">{indicadores.clientesPorContrato.standard}</span>
          </div>
        </div>
      </div>

      {/* Clientes por Regime Tributário */}
      <div className="secao-card">
        <h2 className="secao-titulo">Clientes por Regime Tributário</h2>
        <div className="regimes-grid">
          <div className="regime-item">
            <span className="regime-label">Simples Nacional</span>
            <span className="regime-valor">{indicadores.clientesPorRegime.simples}</span>
          </div>
          <div className="regime-item">
            <span className="regime-label">Lucro Presumido</span>
            <span className="regime-valor">{indicadores.clientesPorRegime.presumido}</span>
          </div>
          <div className="regime-item">
            <span className="regime-label">Lucro Real</span>
            <span className="regime-valor">{indicadores.clientesPorRegime.real}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardComercialPage;



