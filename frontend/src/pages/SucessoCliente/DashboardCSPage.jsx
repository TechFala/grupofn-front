import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './DashboardCSPage.css';

const DashboardCSPage = () => {
  const navigate = useNavigate();
  const [indicadores, setIndicadores] = useState(null);
  const [filtros, setFiltros] = useState({
    periodo: 'mes_atual'
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setIndicadores({
        pesquisaSatisfacaoOnboarding: {
          media: 4.5,
          total: 20
        },
        pesquisaSatisfacaoForaOnboarding: {
          media: 4.2,
          total: 15
        },
        quantidadeContatos: {
          reativos: 12,
          proativos: 8
        },
        frequenciaContatos: {
          reativos: 2.5,
          proativos: 1.8
        },
        churn: 2.5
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
      <div className="dashboard-cs-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando indicadores...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-cs-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard - Sucesso do Cliente</h1>
          <p className="page-subtitle">
            Acompanhe os indicadores da sua carteira
          </p>
        </div>
        <div className="filtro-periodo">
          <select
            className="input"
            value={filtros.periodo}
            onChange={(e) => handleFiltroChange('periodo', e.target.value)}
          >
            <option value="mes_atual">Mês Atual</option>
            <option value="trimestre">Último Trimestre</option>
            <option value="semestre">Último Semestre</option>
            <option value="ano">Último Ano</option>
          </select>
        </div>
      </div>

      {/* Pesquisas de Satisfação */}
      <div className="indicadores-section">
        <h2 className="section-title">Pesquisas de Satisfação</h2>
        <div className="indicadores-grid">
          <div className="indicador-card">
            <div className="indicador-icon">📊</div>
            <div className="indicador-content">
              <h3 className="indicador-titulo">Onboarding</h3>
              <p className="indicador-valor">
                {indicadores.pesquisaSatisfacaoOnboarding.media.toFixed(1)} / 5.0
              </p>
              <p className="indicador-subvalor">
                {indicadores.pesquisaSatisfacaoOnboarding.total} respostas
              </p>
            </div>
          </div>
          <div className="indicador-card">
            <div className="indicador-icon">📈</div>
            <div className="indicador-content">
              <h3 className="indicador-titulo">Fora do Onboarding</h3>
              <p className="indicador-valor">
                {indicadores.pesquisaSatisfacaoForaOnboarding.media.toFixed(1)} / 5.0
              </p>
              <p className="indicador-subvalor">
                {indicadores.pesquisaSatisfacaoForaOnboarding.total} respostas
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contatos */}
      <div className="indicadores-section">
        <h2 className="section-title">Contatos</h2>
        <div className="indicadores-grid">
          <div className="indicador-card">
            <div className="indicador-icon">📞</div>
            <div className="indicador-content">
              <h3 className="indicador-titulo">Contatos Reativos</h3>
              <p className="indicador-valor">{indicadores.quantidadeContatos.reativos}</p>
              <p className="indicador-subvalor">
                Frequência: {indicadores.frequenciaContatos.reativos} por mês
              </p>
            </div>
          </div>
          <div className="indicador-card">
            <div className="indicador-icon">📱</div>
            <div className="indicador-content">
              <h3 className="indicador-titulo">Contatos Proativos</h3>
              <p className="indicador-valor">{indicadores.quantidadeContatos.proativos}</p>
              <p className="indicador-subvalor">
                Frequência: {indicadores.frequenciaContatos.proativos} por mês
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Churn */}
      <div className="indicadores-section">
        <h2 className="section-title">Churn</h2>
        <div className="churn-card">
          <div className="churn-content">
            <div className="churn-icon">⚠️</div>
            <div>
              <h3 className="churn-titulo">Taxa de Churn</h3>
              <p className="churn-valor">{indicadores.churn}%</p>
              <p className="churn-descricao">
                Percentual de clientes que cancelaram na sua carteira
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Ações Rápidas */}
      <div className="acoes-rapidas-section">
        <h2 className="section-title">Ações Rápidas</h2>
        <div className="acoes-grid">
          <button
            className="acao-card"
            onClick={() => navigate('/cs/empresas')}
          >
            <div className="acao-icon">👥</div>
            <h3>Gerenciar Clientes</h3>
            <p>Visualize e gerencie sua carteira de clientes</p>
          </button>
          <button
            className="acao-card"
            onClick={() => navigate('/cs/pesquisas/novo')}
          >
            <div className="acao-icon">📋</div>
            <h3>Enviar Pesquisa</h3>
            <p>Crie e envie uma pesquisa de satisfação</p>
          </button>
          <button
            className="acao-card"
            onClick={() => navigate('/cs/empresas')}
          >
            <div className="acao-icon">🏢</div>
            <h3>Visualizar Empresas</h3>
            <p>Veja todas as empresas da sua carteira</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardCSPage;

