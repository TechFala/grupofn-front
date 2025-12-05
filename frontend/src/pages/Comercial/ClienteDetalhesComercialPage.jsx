import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './ClienteDetalhesComercialPage.css';

const ClienteDetalhesComercialPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cliente, setCliente] = useState(null);
  const [empresas, setEmpresas] = useState([]);
  const [simulacoes, setSimulacoes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // CM-8: Detalhes do cliente para Comercial
      setCliente({
        id: id,
        nome: 'João Silva',
        email: 'joao@example.com',
        telefone: '(11) 98765-4321',
        cpf: '123.456.789-00',
        status: 'ativo',
        tipoContrato: 'Premium'
      });
      
      setEmpresas([
        {
          id: 1,
          razaoSocial: 'Empresa Exemplo 1',
          cnpj: '12.345.678/0001-90',
          tipoContrato: 'Premium',
          status: 'ativo'
        }
      ]);
      
      setSimulacoes([
        {
          id: 1,
          tipo: 'Cliente',
          data: '2025-01-15',
          pontuacao: 85,
          planoSugerido: 'Plano Premium',
          status: 'enviado_4c',
          sincronizado4C: true
        }
      ]);
      
      setLoading(false);
    };

    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="cliente-detalhes-comercial-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando informações do cliente...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cliente-detalhes-comercial-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate('/comercial/clientes')}
            >
              Clientes
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">{cliente?.nome}</span>
          </div>
          <h1 className="page-title">{cliente?.nome}</h1>
          <p className="page-subtitle">
            Informações completas do cliente e histórico de simulações
          </p>
        </div>
        <div className="header-actions">
          <button
            className="btn btn-ghost"
            onClick={() => navigate(`/comercial/cliente/${id}/dashboard`)}
          >
            📊 Dashboard PowerBI
          </button>
          <button
            className="btn btn-primary"
            onClick={() => navigate(`/comercial/cliente/${id}/simulacao`)}
          >
            + Nova Simulação
          </button>
        </div>
      </div>

      {/* Informações do Cliente */}
      <div className="info-card">
        <h2 className="card-title">Informações do Cliente</h2>
        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">Nome</span>
            <span className="info-value">{cliente?.nome}</span>
          </div>
          <div className="info-item">
            <span className="info-label">E-mail</span>
            <span className="info-value">{cliente?.email}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Telefone</span>
            <span className="info-value">{cliente?.telefone}</span>
          </div>
          <div className="info-item">
            <span className="info-label">CPF</span>
            <span className="info-value">{cliente?.cpf}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Tipo de Contrato</span>
            <span className="info-value">
              <span className="badge badge-info">{cliente?.tipoContrato}</span>
            </span>
          </div>
          <div className="info-item">
            <span className="info-label">Status</span>
            <span className="info-value">
              <span className={`badge badge-${cliente?.status === 'ativo' ? 'success' : 'warning'}`}>
                {cliente?.status === 'ativo' ? 'Ativo' : 'Inativo'}
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Empresas Vinculadas */}
      <div className="empresas-card">
        <h2 className="card-title">Empresas Vinculadas</h2>
        <div className="empresas-list">
          {empresas.map((empresa) => (
            <div key={empresa.id} className="empresa-item">
              <div className="empresa-info">
                <h3 className="empresa-nome">{empresa.razaoSocial}</h3>
                <p className="empresa-cnpj">CNPJ: {empresa.cnpj}</p>
              </div>
              <div className="empresa-actions">
                <span className="badge badge-info">{empresa.tipoContrato}</span>
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => navigate(`/comercial/cliente/${id}/dashboard?empresa=${empresa.id}`)}
                >
                  📊 Dashboard
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Histórico de Simulações */}
      <div className="simulacoes-card">
        <div className="card-header">
          <h2 className="card-title">Histórico de Simulações</h2>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => navigate(`/comercial/cliente/${id}/simulacao`)}
          >
            + Nova Simulação
          </button>
        </div>
        <div className="simulacoes-table">
          <table>
            <thead>
              <tr>
                <th>Data</th>
                <th>Tipo</th>
                <th>Pontuação</th>
                <th>Plano Sugerido</th>
                <th>Status 4C</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {simulacoes.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty-row">
                    Nenhuma simulação encontrada
                  </td>
                </tr>
              ) : (
                simulacoes.map((simulacao) => (
                  <tr key={simulacao.id}>
                    <td>{new Date(simulacao.data).toLocaleDateString('pt-BR')}</td>
                    <td>
                      <span className="badge badge-info">{simulacao.tipo}</span>
                    </td>
                    <td>
                      <span className="pontuacao-badge">{simulacao.pontuacao} pontos</span>
                    </td>
                    <td>{simulacao.planoSugerido}</td>
                    <td>
                      {simulacao.sincronizado4C ? (
                        <span className="badge badge-success">✓ Sincronizado</span>
                      ) : (
                        <span className="badge badge-warning">Pendente</span>
                      )}
                    </td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="btn btn-ghost btn-sm"
                          onClick={() => navigate(`/comercial/simulacao/${simulacao.id}`)}
                          title="Ver detalhes"
                        >
                          👁️
                        </button>
                        {!simulacao.sincronizado4C && (
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={() => {
                              // Enviar para 4C
                              alert('Enviando simulação para 4C...');
                            }}
                            title="Enviar para 4C"
                          >
                            📤 4C
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ClienteDetalhesComercialPage;



