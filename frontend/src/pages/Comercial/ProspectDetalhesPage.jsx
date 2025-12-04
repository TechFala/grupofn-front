import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './ProspectDetalhesPage.css';

const ProspectDetalhesPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [prospect, setProspect] = useState(null);
  const [simulacoes, setSimulacoes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // CM-6, Adm-17: Detalhes do prospect com histórico de simulações
      setProspect({
        id: id,
        nome: 'Carlos Oliveira',
        email: 'carlos@example.com',
        telefone: '(11) 98765-4321',
        cpf: '123.456.789-00',
        endereco: 'Rua Exemplo, 123 - São Paulo, SP',
        status: 'ativo',
        temSimulacao: true
      });
      
      setSimulacoes([
        {
          id: 1,
          data: '2025-01-20',
          pontuacao: 75,
          planoSugerido: 'Plano Digital',
          status: 'pendente_4c',
          sincronizado4C: false,
          respostas: {
            temCnpj: 'Sim',
            vaiAbrir: 'Não',
            atividade: 'Serviços de TI'
          }
        },
        {
          id: 2,
          data: '2025-01-15',
          pontuacao: 90,
          planoSugerido: 'Plano Premium',
          status: 'enviado_4c',
          sincronizado4C: true,
          respostas: {
            temCnpj: 'Sim',
            vaiAbrir: 'Sim',
            atividade: 'Comércio'
          }
        }
      ]);
      
      setLoading(false);
    };

    fetchData();
  }, [id]);

  const handlePreencherSimulacao = () => {
    navigate(`/comercial/prospect/${id}/preencher-simulacao`);
  };

  if (loading) {
    return (
      <div className="prospect-detalhes-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando informações do prospect...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="prospect-detalhes-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate('/comercial/prospects')}
            >
              Prospects
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">{prospect?.nome}</span>
          </div>
          <h1 className="page-title">{prospect?.nome}</h1>
          <p className="page-subtitle">
            Informações completas do prospect e histórico de simulações
          </p>
        </div>
        <div className="header-actions">
          <button
            className="btn btn-ghost"
            onClick={() => navigate(`/comercial/prospect/${id}/editar`)}
          >
            ✏️ Editar
          </button>
          {!prospect?.temSimulacao && (
            <button
              className="btn btn-primary"
              onClick={handlePreencherSimulacao}
            >
              📝 Preencher Simulação
            </button>
          )}
        </div>
      </div>

      {/* Informações do Prospect */}
      <div className="info-card">
        <h2 className="card-title">Informações do Prospect</h2>
        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">Nome</span>
            <span className="info-value">{prospect?.nome}</span>
          </div>
          <div className="info-item">
            <span className="info-label">E-mail</span>
            <span className="info-value">{prospect?.email}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Telefone</span>
            <span className="info-value">{prospect?.telefone}</span>
          </div>
          <div className="info-item">
            <span className="info-label">CPF</span>
            <span className="info-value">{prospect?.cpf}</span>
          </div>
          <div className="info-item full-width">
            <span className="info-label">Endereço</span>
            <span className="info-value">{prospect?.endereco}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Status</span>
            <span className="info-value">
              <span className={`badge badge-${prospect?.status === 'ativo' ? 'success' : 'warning'}`}>
                {prospect?.status === 'ativo' ? 'Ativo' : 'Inativo'}
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Histórico de Simulações */}
      <div className="simulacoes-card">
        <div className="card-header">
          <h2 className="card-title">Histórico de Simulações</h2>
          {!prospect?.temSimulacao && (
            <button
              className="btn btn-primary btn-sm"
              onClick={handlePreencherSimulacao}
            >
              + Preencher Simulação
            </button>
          )}
        </div>
        <div className="simulacoes-list">
          {simulacoes.length === 0 ? (
            <div className="empty-state">
              <p>Nenhuma simulação encontrada</p>
              <button
                className="btn btn-primary"
                onClick={handlePreencherSimulacao}
              >
                Criar Primeira Simulação
              </button>
            </div>
          ) : (
            simulacoes.map((simulacao) => (
              <div key={simulacao.id} className="simulacao-item">
                <div className="simulacao-header">
                  <div className="simulacao-info">
                    <h3 className="simulacao-data">
                      {new Date(simulacao.data).toLocaleDateString('pt-BR', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric'
                      })}
                    </h3>
                    <div className="simulacao-meta">
                      <span className="pontuacao-badge">{simulacao.pontuacao} pontos</span>
                      <span className="badge badge-info">{simulacao.planoSugerido}</span>
                      {simulacao.sincronizado4C ? (
                        <span className="badge badge-success">✓ Sincronizado 4C</span>
                      ) : (
                        <span className="badge badge-warning">Pendente 4C</span>
                      )}
                    </div>
                  </div>
                  <div className="simulacao-actions">
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => navigate(`/comercial/simulacao/${simulacao.id}`)}
                    >
                      👁️ Ver Detalhes
                    </button>
                    {!simulacao.sincronizado4C && (
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => {
                          alert('Enviando simulação para 4C...');
                        }}
                      >
                        📤 Enviar 4C
                      </button>
                    )}
                  </div>
                </div>
                <div className="simulacao-respostas">
                  <h4 className="respostas-title">Respostas da Simulação:</h4>
                  <div className="respostas-grid">
                    {Object.entries(simulacao.respostas).map(([key, value]) => (
                      <div key={key} className="resposta-item">
                        <span className="resposta-label">{key}:</span>
                        <span className="resposta-value">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ProspectDetalhesPage;
