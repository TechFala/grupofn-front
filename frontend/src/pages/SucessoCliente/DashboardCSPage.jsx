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
          total: 20,
          tendencia: '+0.3'
        },
        pesquisaSatisfacaoForaOnboarding: {
          media: 4.2,
          total: 15,
          tendencia: '+0.1'
        },
        quantidadeContatos: {
          reativos: 12,
          proativos: 8,
          total: 20
        },
        frequenciaContatos: {
          reativos: 2.5,
          proativos: 1.8
        },
        churn: 2.5,
        clientesAtivos: 48,
        clientesTotal: 50,
        ticketsAbertos: 7,
        ticketsResolvidos: 23,
        tempoMedioResposta: '2.5h',
        nps: 72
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

      {/* KPIs Principais */}
      <div className="indicadores-section">
        <h2 className="section-title">KPIs Principais</h2>
        <div className="indicadores-grid">
          <div className="indicador-card">
            <div className="indicador-content">
              <h3 className="indicador-titulo">Clientes Ativos</h3>
              <p className="indicador-valor">
                {indicadores.clientesAtivos} / {indicadores.clientesTotal}
              </p>
              <p className="indicador-subvalor">
                {((indicadores.clientesAtivos / indicadores.clientesTotal) * 100).toFixed(1)}% da carteira
              </p>
            </div>
          </div>
          <div className="indicador-card">
            <div className="indicador-content">
              <h3 className="indicador-titulo">NPS</h3>
              <p className="indicador-valor">{indicadores.nps}</p>
              <p className="indicador-subvalor">Net Promoter Score</p>
            </div>
          </div>
          <div className="indicador-card">
            <div className="indicador-content">
              <h3 className="indicador-titulo">Tickets Resolvidos</h3>
              <p className="indicador-valor">{indicadores.ticketsResolvidos}</p>
              <p className="indicador-subvalor">Este mês</p>
            </div>
          </div>
          <div className="indicador-card">
            <div className="indicador-content">
              <h3 className="indicador-titulo">Tempo Médio de Resposta</h3>
              <p className="indicador-valor">{indicadores.tempoMedioResposta}</p>
              <p className="indicador-subvalor">Últimos 30 dias</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pesquisas de Satisfação */}
      <div className="indicadores-section">
        <h2 className="section-title">Pesquisas de Satisfação</h2>
        <div className="indicadores-grid">
          <div className="indicador-card">
            <div className="indicador-content">
              <h3 className="indicador-titulo">Onboarding</h3>
              <p className="indicador-valor">
                {indicadores.pesquisaSatisfacaoOnboarding.media.toFixed(1)} / 5.0
              </p>
              <p className="indicador-subvalor">
                {indicadores.pesquisaSatisfacaoOnboarding.total} respostas
                {indicadores.pesquisaSatisfacaoOnboarding.tendencia && (
                  <span className="tendencia positiva"> {indicadores.pesquisaSatisfacaoOnboarding.tendencia}</span>
                )}
              </p>
            </div>
          </div>
          <div className="indicador-card">
            <div className="indicador-content">
              <h3 className="indicador-titulo">Fora do Onboarding</h3>
              <p className="indicador-valor">
                {indicadores.pesquisaSatisfacaoForaOnboarding.media.toFixed(1)} / 5.0
              </p>
              <p className="indicador-subvalor">
                {indicadores.pesquisaSatisfacaoForaOnboarding.total} respostas
                {indicadores.pesquisaSatisfacaoForaOnboarding.tendencia && (
                  <span className="tendencia positiva"> {indicadores.pesquisaSatisfacaoForaOnboarding.tendencia}</span>
                )}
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
            <div className="indicador-content">
              <h3 className="indicador-titulo">Contatos Reativos</h3>
              <p className="indicador-valor">{indicadores.quantidadeContatos.reativos}</p>
              <p className="indicador-subvalor">
                Frequência: {indicadores.frequenciaContatos.reativos} por mês
              </p>
            </div>
          </div>
          <div className="indicador-card">
            <div className="indicador-content">
              <h3 className="indicador-titulo">Contatos Proativos</h3>
              <p className="indicador-valor">{indicadores.quantidadeContatos.proativos}</p>
              <p className="indicador-subvalor">
                Frequência: {indicadores.frequenciaContatos.proativos} por mês
              </p>
            </div>
          </div>
          <div className="indicador-card">
            <div className="indicador-content">
              <h3 className="indicador-titulo">Total de Contatos</h3>
              <p className="indicador-valor">{indicadores.quantidadeContatos.total}</p>
              <p className="indicador-subvalor">Este mês</p>
            </div>
          </div>
        </div>
      </div>

      {/* Churn */}
      <div className="indicadores-section">
        <h2 className="section-title">Churn</h2>
        <div className="churn-card">
          <div className="churn-content">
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

      {/* Power BI Embed */}
      <div className="indicadores-section">
        <h2 className="section-title">Análises e Relatórios</h2>
        <div className="powerbi-container">
          <iframe
            className="powerbi-embed"
            src="https://app.powerbi.com/view?r=EYJrIjoiMjcxODI4NzQtYzU1NC00YzE1LWEzNzItYjU0YzY2YjE5YzY2IiwidCI6IjcyZjk4OGJmLTg2ZjEtNDFhZi05MWFiLTJkN2NkMDExZGI0NyIsImMiOjV9"
            frameBorder="0"
            allowFullScreen={true}
            title="Power BI Dashboard"
          ></iframe>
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
            <h3>Gerenciar Clientes</h3>
            <p>Visualize e gerencie sua carteira de clientes</p>
          </button>
          <button
            className="acao-card"
            onClick={() => navigate('/cs/pesquisas/novo')}
          >
            <h3>Enviar Pesquisa</h3>
            <p>Crie e envie uma pesquisa de satisfação</p>
          </button>
          <button
            className="acao-card"
            onClick={() => navigate('/cs/empresas')}
          >
            <h3>Visualizar Empresas</h3>
            <p>Veja todas as empresas da sua carteira</p>
          </button>
          <button
            className="acao-card"
            onClick={() => navigate('/cs/tickets')}
          >
            <h3>Tickets Abertos</h3>
            <p>{indicadores.ticketsAbertos} tickets pendentes</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardCSPage;

