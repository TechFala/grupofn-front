import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './OnboardingGestaoPage.css';

const OnboardingGestaoPage = () => {
  const navigate = useNavigate();
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    busca: '',
    progresso: '',
    tipoContrato: '',
    regimeTributario: '',
    status: ''
  });
  const [indicadores, setIndicadores] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setIndicadores({
        clientesEmOnboarding: 25,
        clientesMenos50: 8,
        clientes50a100: 12,
        onboardingsFinalizados: 5
      });
      
      setClientes([
        {
          id: 1,
          nomeCliente: 'Maria Santos',
          razaoSocial: 'Empresa Exemplo 1',
          cnpj: '12.345.678/0001-90',
          tipoContrato: 'premium',
          dataInicial: '2025-01-15',
          etapaAtual: 'Primeiro Fechamento - Contábil',
          progresso: 45,
          status: 'em_andamento',
          csResponsavel: 'João Silva'
        }
      ]);
      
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

  const handleFinalizarOnboarding = (clienteId) => {
    if (window.confirm('Deseja finalizar o onboarding deste cliente?')) {
      // Finalizar onboarding
      console.log('Finalizando onboarding:', clienteId);
    }
  };

  const handleCriarFechamento = (clienteId) => {
    navigate(`/supervisor/onboarding/${clienteId}/fechamento/novo`);
  };

  return (
    <div className="onboarding-gestao-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Gestão de Onboarding</h1>
          <p className="page-subtitle">
            Gerencie o processo de onboarding das empresas
          </p>
        </div>
      </div>

      {/* Indicadores */}
      <div className="indicadores-grid">
        <div className="indicador-card">
          <div className="indicador-icon">📊</div>
          <div className="indicador-content">
            <h3 className="indicador-titulo">Em Onboarding</h3>
            <p className="indicador-valor">{indicadores?.clientesEmOnboarding || 0}</p>
          </div>
        </div>
        <div className="indicador-card">
          <div className="indicador-icon">⚠️</div>
          <div className="indicador-content">
            <h3 className="indicador-titulo">Menos de 50%</h3>
            <p className="indicador-valor">{indicadores?.clientesMenos50 || 0}</p>
          </div>
        </div>
        <div className="indicador-card">
          <div className="indicador-icon">📈</div>
          <div className="indicador-content">
            <h3 className="indicador-titulo">50% a 100%</h3>
            <p className="indicador-valor">{indicadores?.clientes50a100 || 0}</p>
          </div>
        </div>
        <div className="indicador-card">
          <div className="indicador-icon">✅</div>
          <div className="indicador-content">
            <h3 className="indicador-titulo">Finalizados</h3>
            <p className="indicador-valor">{indicadores?.onboardingsFinalizados || 0}</p>
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="filtros-card">
        <div className="filtros-grid">
          <div className="input-group">
            <input
              type="text"
              className="input"
              placeholder="Buscar por cliente, razão social, CNPJ..."
              value={filtros.busca}
              onChange={(e) => handleFiltroChange('busca', e.target.value)}
            />
          </div>
          <div className="input-group">
            <select
              className="input"
              value={filtros.progresso}
              onChange={(e) => handleFiltroChange('progresso', e.target.value)}
            >
              <option value="">Todos os progressos</option>
              <option value="menos50">Menos de 50%</option>
              <option value="50a100">50% a 100%</option>
              <option value="100">100% (Finalizado)</option>
            </select>
          </div>
          <div className="input-group">
            <select
              className="input"
              value={filtros.tipoContrato}
              onChange={(e) => handleFiltroChange('tipoContrato', e.target.value)}
            >
              <option value="">Todos os contratos</option>
              <option value="digital">Digital</option>
              <option value="premium">Premium</option>
              <option value="standard">Standard</option>
            </select>
          </div>
          <div className="input-group">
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
          <div className="input-group">
            <select
              className="input"
              value={filtros.status}
              onChange={(e) => handleFiltroChange('status', e.target.value)}
            >
              <option value="">Todos os status</option>
              <option value="em_andamento">Em Andamento</option>
              <option value="finalizado">Finalizado</option>
            </select>
          </div>
        </div>
      </div>

      {/* Lista de Clientes */}
      <div className="table-card">
        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando clientes...</p>
          </div>
        ) : clientes.length === 0 ? (
          <div className="empty-state">
            <p>Nenhum cliente em onboarding encontrado</p>
          </div>
        ) : (
          <>
            <div className="table-header">
              <p className="table-count">
                {clientes.length} cliente(s) encontrado(s)
              </p>
            </div>
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>Cliente</th>
                    <th>Razão Social</th>
                    <th>CNPJ</th>
                    <th>Tipo Contrato</th>
                    <th>Data Inicial</th>
                    <th>Etapa Atual</th>
                    <th>Progresso</th>
                    <th>CS Responsável</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {clientes.map((cliente) => (
                    <tr key={cliente.id}>
                      <td>
                        <button
                          className="table-link"
                          onClick={() => navigate(`/supervisor/onboarding/${cliente.id}`)}
                        >
                          {cliente.nomeCliente}
                        </button>
                      </td>
                      <td>{cliente.razaoSocial}</td>
                      <td>{cliente.cnpj}</td>
                      <td>
                        <span className={`badge badge-${cliente.tipoContrato}`}>
                          {cliente.tipoContrato}
                        </span>
                      </td>
                      <td>
                        {new Date(cliente.dataInicial).toLocaleDateString('pt-BR')}
                      </td>
                      <td>{cliente.etapaAtual}</td>
                      <td>
                        <div className="progresso-cell">
                          <div className="progresso-bar-small">
                            <div
                              className="progresso-fill"
                              style={{ width: `${cliente.progresso}%` }}
                            />
                          </div>
                          <span className="progresso-texto">{cliente.progresso}%</span>
                        </div>
                      </td>
                      <td>
                        {cliente.csResponsavel ? (
                          <span className="badge badge-info">{cliente.csResponsavel}</span>
                        ) : (
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => navigate(`/supervisor/onboarding/${cliente.id}/atribuir-cs`)}
                          >
                            Atribuir CS
                          </button>
                        )}
                      </td>
                      <td>
                        <div className="table-actions">
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => navigate(`/supervisor/onboarding/${cliente.id}`)}
                            title="Ver detalhes"
                          >
                            👁️
                          </button>
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => handleCriarFechamento(cliente.id)}
                            title="Criar fechamento"
                          >
                            ➕
                          </button>
                          {cliente.progresso === 100 && (
                            <button
                              className="btn btn-primary btn-sm"
                              onClick={() => handleFinalizarOnboarding(cliente.id)}
                              title="Finalizar onboarding"
                            >
                              ✓
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default OnboardingGestaoPage;



