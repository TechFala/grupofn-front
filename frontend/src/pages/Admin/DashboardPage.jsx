import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { simulacoesService, clientesService } from '../../services/api';
import './DashboardPage.css';

const DashboardPage = () => {
  const navigate = useNavigate();
  const [filtros, setFiltros] = useState({
    periodo: 'mes',
    cnae: '',
    segmentacao: '',
    honorario: '',
    regimeTributario: ''
  });
  const [dados, setDados] = useState({
    simulacoes: {
      prospects: 0,
      clientesDigital: 0,
      clientesPremium: 0,
      clientesStandard: 0
    },
    clientes: {
      digital: 0,
      premium: 0,
      standard: 0
    }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Adm-4: Filtrar por tempo
        const hoje = new Date();
        let dataInicio;
        
        switch (filtros.periodo) {
          case 'semana':
            dataInicio = new Date(hoje);
            dataInicio.setDate(hoje.getDate() - 7);
            break;
          case 'ano':
            dataInicio = new Date(hoje.getFullYear(), 0, 1);
            break;
          case 'mes':
          default:
            dataInicio = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
            break;
        }
        
        // Adm-3: Construir filtros para clientes (CNAE, Segmentação, Honorário, Regime Tributário)
        const clientesFilter = {};
        
        if (filtros.cnae) {
          clientesFilter.empresas = {
            _some: {
              cnae: { _eq: filtros.cnae }
            }
          };
        }
        
        if (filtros.regimeTributario) {
          if (clientesFilter.empresas) {
            clientesFilter.empresas._some.regime_tributario = { _eq: filtros.regimeTributario };
          } else {
            clientesFilter.empresas = {
              _some: {
                regime_tributario: { _eq: filtros.regimeTributario }
              }
            };
          }
        }
        
        // Buscar simulações do período
        const simulacoesFilter = {
          data_criacao: { _gte: dataInicio.toISOString() }
        };
        
        const simulacoesResponse = await simulacoesService.listar({
          filter: simulacoesFilter,
          fields: ['id', 'prospect_id', 'cliente_id', 'data_criacao']
        });
        
        // Buscar clientes com filtros
        const clientesQuery = {
          fields: ['id', 'tipo_contrato', 'status', 'empresas.cnae', 'empresas.regime_tributario', 'segmentacao', 'honorario']
        };
        
        if (Object.keys(clientesFilter).length > 0) {
          clientesQuery.filter = clientesFilter;
        }
        
        const clientesResponse = await clientesService.listar(clientesQuery);
        
        const simulacoes = simulacoesResponse.data.data || [];
        const clientes = clientesResponse.data.data || [];
        
        // Contar simulações por tipo
        const simulacoesProspects = simulacoes.filter(s => s.prospect_id && !s.cliente_id).length;
        const simulacoesClientes = simulacoes.filter(s => s.cliente_id);
        
        // Contar clientes por tipo de contrato
        const clientesDigital = clientes.filter(c => c.tipo_contrato === 'Digital' && c.status === 'ativo').length;
        const clientesPremium = clientes.filter(c => c.tipo_contrato === 'Premium' && c.status === 'ativo').length;
        const clientesStandard = clientes.filter(c => c.tipo_contrato === 'Standard' && c.status === 'ativo').length;
        
        // Contar simulações de clientes por tipo
        const simulacoesClientesDigital = simulacoesClientes.filter(s => {
          const cliente = clientes.find(c => c.id === s.cliente_id);
          return cliente?.tipo_contrato === 'Digital';
        }).length;
        const simulacoesClientesPremium = simulacoesClientes.filter(s => {
          const cliente = clientes.find(c => c.id === s.cliente_id);
          return cliente?.tipo_contrato === 'Premium';
        }).length;
        const simulacoesClientesStandard = simulacoesClientes.filter(s => {
          const cliente = clientes.find(c => c.id === s.cliente_id);
          return cliente?.tipo_contrato === 'Standard';
        }).length;
        
        setDados({
          simulacoes: {
            prospects: simulacoesProspects,
            clientesDigital: simulacoesClientesDigital,
            clientesPremium: simulacoesClientesPremium,
            clientesStandard: simulacoesClientesStandard
          },
          clientes: {
            digital: clientesDigital,
            premium: clientesPremium,
            standard: clientesStandard
          }
        });
      } catch (error) {
        console.error('Erro ao carregar dados do dashboard:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [filtros]);

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCardClick = (tipo) => {
    navigate(`/admin/${tipo}`);
  };

  if (loading) {
    return (
      <div className="dashboard-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page page-base">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Dashboard Administrador</h1>
          <p className="dashboard-subtitle">
            Visão geral das simulações e clientes
          </p>
        </div>
        <div className="dashboard-filtros">
          {/* Adm-4: Filtro por tempo */}
          <select
            className="input"
            value={filtros.periodo}
            onChange={(e) => handleFiltroChange('periodo', e.target.value)}
            style={{ width: '200px' }}
          >
            <option value="mes">Mês Atual</option>
            <option value="semana">Semana Atual</option>
            <option value="ano">Ano Atual</option>
            <option value="custom">Personalizado</option>
          </select>
          
          {/* Adm-3: Filtros de clientes */}
          <select
            className="input"
            value={filtros.cnae}
            onChange={(e) => handleFiltroChange('cnae', e.target.value)}
            style={{ width: '200px' }}
          >
            <option value="">Todos os CNAEs</option>
            {/* CNAEs serão carregados dinamicamente */}
          </select>
          
          <select
            className="input"
            value={filtros.regimeTributario}
            onChange={(e) => handleFiltroChange('regimeTributario', e.target.value)}
            style={{ width: '200px' }}
          >
            <option value="">Todos os regimes</option>
            <option value="Simples Nacional">Simples Nacional</option>
            <option value="Lucro Presumido">Lucro Presumido</option>
            <option value="Lucro Real">Lucro Real</option>
          </select>
          
          <select
            className="input"
            value={filtros.segmentacao}
            onChange={(e) => handleFiltroChange('segmentacao', e.target.value)}
            style={{ width: '200px' }}
          >
            <option value="">Todas as segmentações</option>
            {/* Segmentações serão carregadas dinamicamente */}
          </select>
        </div>
      </div>

      <div className="dashboard-content">
        {/* Seção Simulações */}
        <section className="dashboard-section">
          <h2 className="section-title">Simulações</h2>
          <div className="dashboard-grid">
            <div 
              className="dashboard-card clickable"
              onClick={() => handleCardClick('prospects')}
            >
              <div className="dashboard-card-header">
                <h3 className="dashboard-card-title">Simulações por Prospects</h3>
                <div className="dashboard-card-icon"></div>
              </div>
              <div className="dashboard-card-value">{dados.simulacoes.prospects}</div>
              <div className="dashboard-card-footer">
                <span className="dashboard-card-change">Este mês</span>
              </div>
            </div>

            <div 
              className="dashboard-card clickable"
              onClick={() => handleCardClick('clientes?tipo=digital')}
            >
              <div className="dashboard-card-header">
                <h3 className="dashboard-card-title">Simulações - Clientes Digital</h3>
                <div className="dashboard-card-icon"></div>
              </div>
              <div className="dashboard-card-value">{dados.simulacoes.clientesDigital}</div>
              <div className="dashboard-card-footer">
                <span className="dashboard-card-change">Este mês</span>
              </div>
            </div>

            <div 
              className="dashboard-card clickable"
              onClick={() => handleCardClick('clientes?tipo=premium')}
            >
              <div className="dashboard-card-header">
                <h3 className="dashboard-card-title">Simulações - Clientes Premium</h3>
                <div className="dashboard-card-icon"></div>
              </div>
              <div className="dashboard-card-value">{dados.simulacoes.clientesPremium}</div>
              <div className="dashboard-card-footer">
                <span className="dashboard-card-change">Este mês</span>
              </div>
            </div>

            <div 
              className="dashboard-card clickable"
              onClick={() => handleCardClick('clientes?tipo=standard')}
            >
              <div className="dashboard-card-header">
                <h3 className="dashboard-card-title">Simulações - Clientes Standard</h3>
                <div className="dashboard-card-icon"></div>
              </div>
              <div className="dashboard-card-value">{dados.simulacoes.clientesStandard}</div>
              <div className="dashboard-card-footer">
                <span className="dashboard-card-change">Este mês</span>
              </div>
            </div>
          </div>
        </section>

        {/* Seção Clientes */}
        <section className="dashboard-section">
          <div className="section-header">
            <h2 className="section-title">Clientes</h2>
            <div className="dashboard-filtros-clientes">
              <select
                className="input"
                value={filtros.cnae}
                onChange={(e) => handleFiltroChange('cnae', e.target.value)}
              >
                <option value="">Todos os CNAEs</option>
                <option value="cnae1">CNAE 1</option>
                <option value="cnae2">CNAE 2</option>
              </select>
              <select
                className="input"
                value={filtros.segmentacao}
                onChange={(e) => handleFiltroChange('segmentacao', e.target.value)}
              >
                <option value="">Todas as segmentações</option>
                <option value="seg1">Segmentação 1</option>
                <option value="seg2">Segmentação 2</option>
              </select>
              <select
                className="input"
                value={filtros.honorario}
                onChange={(e) => handleFiltroChange('honorario', e.target.value)}
              >
                <option value="">Todas as faixas</option>
                <option value="0-1000">R$ 0 - R$ 1.000</option>
                <option value="1000-5000">R$ 1.000 - R$ 5.000</option>
              </select>
              <select
                className="input"
                value={filtros.regimeTributario}
                onChange={(e) => handleFiltroChange('regimeTributario', e.target.value)}
              >
                <option value="">Todos os regimes</option>
                <option value="simples">Simples Nacional</option>
                <option value="presumido">Lucro Presumido</option>
                <option value="real">Lucro Real</option>
              </select>
            </div>
          </div>
          
          <div className="dashboard-grid">
            <div 
              className="dashboard-card clickable"
              onClick={() => handleCardClick('clientes?tipo=digital')}
            >
              <div className="dashboard-card-header">
                <h3 className="dashboard-card-title">Clientes Digital</h3>
                <div className="dashboard-card-icon"></div>
              </div>
              <div className="dashboard-card-value">{dados.clientes.digital}</div>
              <div className="dashboard-card-footer">
                <span className="dashboard-card-change">Total ativo</span>
              </div>
            </div>

            <div 
              className="dashboard-card clickable"
              onClick={() => handleCardClick('clientes?tipo=premium')}
            >
              <div className="dashboard-card-header">
                <h3 className="dashboard-card-title">Clientes Premium</h3>
                <div className="dashboard-card-icon"></div>
              </div>
              <div className="dashboard-card-value">{dados.clientes.premium}</div>
              <div className="dashboard-card-footer">
                <span className="dashboard-card-change">Total ativo</span>
              </div>
            </div>

            <div 
              className="dashboard-card clickable"
              onClick={() => handleCardClick('clientes?tipo=standard')}
            >
              <div className="dashboard-card-header">
                <h3 className="dashboard-card-title">Clientes Standard</h3>
                <div className="dashboard-card-icon"></div>
              </div>
              <div className="dashboard-card-value">{dados.clientes.standard}</div>
              <div className="dashboard-card-footer">
                <span className="dashboard-card-change">Total ativo</span>
              </div>
            </div>
          </div>
        </section>

        {/* Gráficos */}
        <section className="dashboard-section">
          <h2 className="section-title">Análise Visual</h2>
          <div className="dashboard-charts">
            <div className="chart-card">
              <h3 className="chart-title">Evolução de Simulações</h3>
              <div className="chart-placeholder">
                <p>Gráfico de linha - Evolução ao longo do tempo</p>
                {/* Integrar com biblioteca de gráficos (Chart.js, Recharts, etc.) */}
              </div>
            </div>
            <div className="chart-card">
              <h3 className="chart-title">Distribuição de Clientes</h3>
              <div className="chart-placeholder">
                <p>Gráfico de pizza - Por tipo de contrato</p>
                {/* Integrar com biblioteca de gráficos */}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default DashboardPage;


