import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { clientesService, empresasService, simulacoesService, questionariosService } from '../../services/api';
import './ClienteDetalhesPage.css';

const ClienteDetalhesPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cliente, setCliente] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('info');

  useEffect(() => {
    const fetchCliente = async () => {
      setLoading(true);
      try {
        const clienteResponse = await clientesService.obter(id);
        const clienteData = clienteResponse.data.data;
        
        // Buscar empresas vinculadas
        const empresasResponse = await empresasService.listar({
          filter: { cliente_id: { _eq: parseInt(id) } },
          fields: ['id', 'cnpj', 'razao_social', 'cnae', 'regime_tributario', 'excecao_simulacao']
        });
        
        // Buscar simulações
        const simulacoesResponse = await simulacoesService.listar({
          filter: { cliente_id: { _eq: parseInt(id) } },
          fields: ['id', 'questionario_id', 'pontuacao_total', 'plano_sugerido_id', 'status', 'data_criacao'],
          sort: ['-data_criacao']
        });
        
        const simulacoesData = simulacoesResponse.data.data || [];
        
        // Enriquecer simulações com dados do questionário
        const simulacoesCompletas = await Promise.all(
          simulacoesData.map(async (sim) => {
            try {
              if (sim.questionario_id) {
                const questionarioResponse = await questionariosService.obter(sim.questionario_id);
                return {
                  ...sim,
                  questionario: questionarioResponse.data.data.nome || 'Simulação',
                  data: sim.data_criacao,
                  pontuacao: sim.pontuacao_total,
                  planoSugerido: sim.plano_sugerido_id || 'N/A',
                  status: sim.status
                };
              }
              return {
                ...sim,
                questionario: 'Simulação',
                data: sim.data_criacao,
                pontuacao: sim.pontuacao_total,
                planoSugerido: sim.plano_sugerido_id || 'N/A',
                status: sim.status
              };
            } catch (error) {
              return {
                ...sim,
                questionario: 'Simulação',
                data: sim.data_criacao,
                pontuacao: sim.pontuacao_total,
                planoSugerido: sim.plano_sugerido_id || 'N/A',
                status: sim.status
              };
            }
          })
        );
        
        setCliente({
          ...clienteData,
          empresas: empresasResponse.data.data || [],
          simulacoes: simulacoesCompletas
        });
      } catch (error) {
        console.error('Erro ao carregar cliente:', error);
        alert('Erro ao carregar cliente');
      } finally {
        setLoading(false);
      }
    };

    fetchCliente();
  }, [id]);

  if (loading) {
    return (
      <div className="cliente-detalhes-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando cliente...</p>
        </div>
      </div>
    );
  }

  if (!cliente) {
    return (
      <div className="cliente-detalhes-page">
        <div className="empty-state">
          <p>Cliente não encontrado</p>
          <Link to="/admin/clientes" className="btn btn-primary">
            Voltar para lista
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cliente-detalhes-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <Link to="/admin/clientes" className="breadcrumb-link">
              Clientes
            </Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">{cliente.nome}</span>
          </div>
          <h1 className="page-title">{cliente.nome}</h1>
          <p className="page-subtitle">
            Detalhes completos do cliente
          </p>
        </div>
        <div className="header-actions">
          <button
            className="btn btn-ghost"
            onClick={() => navigate(`/admin/clientes/${id}/editar`)}
          >
            Editar
          </button>
        </div>
      </div>

      <div className="cliente-info-card">
        <div className="info-header">
          <div className="info-avatar">
            {cliente.nome.charAt(0)}
          </div>
          <div className="info-main">
            <h2 className="info-name">{cliente.nome}</h2>
            <div className="info-badges">
              <span className={`badge badge-${cliente.tipo_contrato?.toLowerCase() || 'info'}`}>
                {cliente.tipo_contrato || 'N/A'}
              </span>
              <span className={`badge ${cliente.status === 'ativo' ? 'badge-success' : 'badge-error'}`}>
                {cliente.status}
              </span>
            </div>
          </div>
        </div>

        <div className="info-tabs">
          <button
            className={`info-tab ${activeTab === 'info' ? 'active' : ''}`}
            onClick={() => setActiveTab('info')}
          >
            Informações
          </button>
          <button
            className={`info-tab ${activeTab === 'empresas' ? 'active' : ''}`}
            onClick={() => setActiveTab('empresas')}
          >
            Empresas ({cliente.empresas.length})
          </button>
          <button
            className={`info-tab ${activeTab === 'simulacoes' ? 'active' : ''}`}
            onClick={() => setActiveTab('simulacoes')}
          >
            Simulações ({cliente.simulacoes.length})
          </button>
        </div>

        <div className="info-content">
          {activeTab === 'info' && (
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">E-mail</span>
                <span className="info-value">{cliente.email}</span>
              </div>
              <div className="info-item">
                <span className="info-label">CPF</span>
                <span className="info-value">{cliente.cpf || '-'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Telefone</span>
                <span className="info-value">{cliente.telefone || '-'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Endereço</span>
                <span className="info-value">
                  {cliente.logradouro ? `${cliente.logradouro}, ${cliente.uf} - ${cliente.cep}` : '-'}
                </span>
              </div>
              <div className="info-item">
                <span className="info-label">Tipo de Contrato</span>
                <span className="info-value">
                  <span className={`badge badge-${cliente.tipo_contrato?.toLowerCase() || 'info'}`}>
                    {cliente.tipo_contrato || 'N/A'}
                  </span>
                </span>
              </div>
              <div className="info-item">
                <span className="info-label">Status</span>
                <span className="info-value">
                  <span className={`badge ${cliente.status === 'ativo' ? 'badge-success' : 'badge-error'}`}>
                    {cliente.status}
                  </span>
                </span>
              </div>
            </div>
          )}

          {activeTab === 'empresas' && (
            <div className="empresas-list">
              {cliente.empresas.map(empresa => (
                <div key={empresa.id} className="empresa-card">
                  <div className="empresa-header">
                    <h3 className="empresa-razao">{empresa.razao_social}</h3>
                    {empresa.excecao_simulacao && (
                      <span className="badge badge-warning">Exceção</span>
                    )}
                  </div>
                  <div className="empresa-info">
                    <div className="empresa-item">
                      <span className="empresa-label">CNPJ:</span>
                      <span className="empresa-value">{empresa.cnpj}</span>
                    </div>
                    <div className="empresa-item">
                      <span className="empresa-label">CNAE:</span>
                      <span className="empresa-value">{empresa.cnae || 'N/A'}</span>
                    </div>
                    <div className="empresa-item">
                      <span className="empresa-label">Regime Tributário:</span>
                      <span className="empresa-value">{empresa.regime_tributario || 'N/A'}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'simulacoes' && (
            <div className="simulacoes-list">
              {cliente.simulacoes.map(simulacao => (
                <div key={simulacao.id} className="simulacao-card">
                  <div className="simulacao-header">
                    <div>
                      <h3 className="simulacao-questionario">{simulacao.questionario}</h3>
                      <p className="simulacao-data">{new Date(simulacao.data).toLocaleDateString('pt-BR')}</p>
                    </div>
                    <span className={`badge badge-${simulacao.status || 'pendente'}`}>
                      {simulacao.status || 'Pendente'}
                    </span>
                  </div>
                  <div className="simulacao-info">
                    <div className="simulacao-item">
                      <span className="simulacao-label">Pontuação:</span>
                      <span className="simulacao-value">{simulacao.pontuacao || 0} pontos</span>
                    </div>
                    <div className="simulacao-item">
                      <span className="simulacao-label">Plano Sugerido:</span>
                      <span className="simulacao-value">Plano {simulacao.planoSugerido || 'N/A'}</span>
                    </div>
                  </div>
                  <button className="btn btn-ghost btn-sm">
                    Ver detalhes
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClienteDetalhesPage;


