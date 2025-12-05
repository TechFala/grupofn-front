import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './ClienteDetalhesCSPage.css';

const ClienteDetalhesCSPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cliente, setCliente] = useState(null);
  const [empresas, setEmpresas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // CS-2: Detalhes do cliente com dashboard PowerBI
      setCliente({
        id: id,
        nome: 'Maria Santos',
        email: 'maria@example.com',
        telefone: '(11) 98765-4321',
        cpf: '123.456.789-00',
        status: 'ativo'
      });
      
      setEmpresas([
        {
          id: 1,
          razaoSocial: 'Empresa Exemplo 1',
          cnpj: '12.345.678/0001-90',
          cnae: '6201-5/00',
          uf: 'SP',
          regimeTributario: 'Simples Nacional',
          tipoContrato: 'Premium',
          statusOnboarding: 'finalizado',
          progressoOnboarding: 100
        }
      ]);
      
      setLoading(false);
    };

    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="cliente-detalhes-cs-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando informações do cliente...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cliente-detalhes-cs-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate('/cs/empresas')}
            >
              Empresas
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">{cliente?.nome}</span>
          </div>
          <h1 className="page-title">{cliente?.nome}</h1>
          <p className="page-subtitle">
            Informações completas do cliente e empresas vinculadas
          </p>
        </div>
        <div className="header-actions">
          <button
            className="btn btn-ghost"
            onClick={() => navigate(`/cs/relacionamento/${id}`)}
          >
            📝 Informações de Relacionamento
          </button>
          <button
            className="btn btn-primary"
            onClick={() => navigate(`/cs/dashboard-cliente/${id}`)}
          >
            📊 Dashboard PowerBI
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
        <div className="empresas-table">
          <table>
            <thead>
              <tr>
                <th>Razão Social</th>
                <th>CNPJ</th>
                <th>CNAE</th>
                <th>UF</th>
                <th>Regime Tributário</th>
                <th>Tipo de Contrato</th>
                <th>Status Onboarding</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {empresas.map((empresa) => (
                <tr key={empresa.id}>
                  <td>{empresa.razaoSocial}</td>
                  <td>{empresa.cnpj}</td>
                  <td>{empresa.cnae}</td>
                  <td>{empresa.uf}</td>
                  <td>{empresa.regimeTributario}</td>
                  <td>
                    <span className="badge badge-info">{empresa.tipoContrato}</span>
                  </td>
                  <td>
                    <div className="status-cell">
                      <span className={`badge badge-${empresa.statusOnboarding === 'finalizado' ? 'success' : 'warning'}`}>
                        {empresa.statusOnboarding === 'finalizado' ? 'Finalizado' : 'Em Andamento'}
                      </span>
                      {empresa.progressoOnboarding < 100 && (
                        <span className="progresso-texto">{empresa.progressoOnboarding}%</span>
                      )}
                    </div>
                  </td>
                  <td>
                    <div className="table-actions">
                      <button
                        className="btn btn-ghost btn-sm"
                        onClick={() => navigate(`/cs/dashboard-cliente/${empresa.id}`)}
                        title="Ver Dashboard"
                      >
                        📊
                      </button>
                      <button
                        className="btn btn-ghost btn-sm"
                        onClick={() => navigate(`/cs/relacionamento/${empresa.id}`)}
                        title="Informações de Relacionamento"
                      >
                        📝
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Ações Rápidas */}
      <div className="acoes-card">
        <h2 className="card-title">Ações Rápidas</h2>
        <div className="acoes-grid">
          <button
            className="acao-card"
            onClick={() => navigate(`/cs/pesquisas/nova?cliente=${id}`)}
          >
            <span className="acao-icon">📋</span>
            <span className="acao-texto">Enviar Pesquisa de Satisfação</span>
          </button>
          <button
            className="acao-card"
            onClick={() => navigate(`/cs/relacionamento/${id}`)}
          >
            <span className="acao-icon">📝</span>
            <span className="acao-texto">Cadastrar Informações de Relacionamento</span>
          </button>
          <button
            className="acao-card"
            onClick={() => navigate(`/cs/exportar?cliente=${id}`)}
          >
            <span className="acao-icon">📥</span>
            <span className="acao-texto">Exportar Relatório</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClienteDetalhesCSPage;



