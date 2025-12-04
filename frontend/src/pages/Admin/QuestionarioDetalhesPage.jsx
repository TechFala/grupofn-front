import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './QuestionarioDetalhesPage.css';

const QuestionarioDetalhesPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [questionario, setQuestionario] = useState(null);
  const [perguntas, setPerguntas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Adm-18: Detalhes do questionário
      setQuestionario({
        id: id,
        nome: 'Simulação para Prospects',
        tipo: 'simulacao_prospect',
        descricao: 'Questionário para simulação de planos para prospects',
        status: 'ativo'
      });
      
      setPerguntas([
        {
          id: 1,
          texto: 'Tem CNPJ?',
          tipo: 'escolha_unica',
          ordem: 1,
          obrigatoria: true,
          opcoes: [
            { texto: 'Sim', peso: 10 },
            { texto: 'Não', peso: 0 }
          ]
        },
        {
          id: 2,
          texto: 'Vai abrir empresa?',
          tipo: 'escolha_unica',
          ordem: 2,
          obrigatoria: true,
          opcoes: [
            { texto: 'Sim', peso: 10 },
            { texto: 'Não', peso: 5 }
          ]
        },
        {
          id: 3,
          texto: 'Atividade (CNAE)',
          tipo: 'texto',
          ordem: 3,
          obrigatoria: true,
          opcoes: []
        }
      ]);
      
      setLoading(false);
    };

    fetchData();
  }, [id]);

  const handleRemoverPergunta = (perguntaId) => {
    if (window.confirm('Deseja remover esta pergunta do questionário?')) {
      setPerguntas(prev => prev.filter(p => p.id !== perguntaId));
    }
  };

  if (loading) {
    return (
      <div className="questionario-detalhes-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando questionário...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="questionario-detalhes-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate('/admin/questionarios')}
            >
              Questionários
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">{questionario?.nome}</span>
          </div>
          <h1 className="page-title">{questionario?.nome}</h1>
          <p className="page-subtitle">
            Tipo: {questionario?.tipo === 'simulacao_prospect' ? 'Simulação para Prospects' :
                   questionario?.tipo === 'simulacao_cliente' ? 'Simulação para Clientes' :
                   'Pesquisa de Satisfação'}
          </p>
        </div>
        <div className="header-actions">
          <button
            className="btn btn-ghost"
            onClick={() => navigate(`/admin/questionarios/${id}/editar`)}
          >
            Editar
          </button>
          <button
            className="btn btn-primary"
            onClick={() => navigate(`/admin/questionarios/${id}/pergunta/novo`)}
          >
            + Adicionar Pergunta
          </button>
        </div>
      </div>

      {/* Informações do Questionário */}
      <div className="info-card">
        <h2 className="card-title">Informações do Questionário</h2>
        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">Nome</span>
            <span className="info-value">{questionario?.nome}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Tipo</span>
            <span className="info-value">
              <span className="badge badge-info">
                {questionario?.tipo === 'simulacao_prospect' ? 'Simulação para Prospects' :
                 questionario?.tipo === 'simulacao_cliente' ? 'Simulação para Clientes' :
                 'Pesquisa de Satisfação'}
              </span>
            </span>
          </div>
          <div className="info-item">
            <span className="info-label">Status</span>
            <span className="info-value">
              <span className={`badge badge-${questionario?.status === 'ativo' ? 'success' : 'warning'}`}>
                {questionario?.status === 'ativo' ? 'Ativo' : 'Inativo'}
              </span>
            </span>
          </div>
          {questionario?.descricao && (
            <div className="info-item full-width">
              <span className="info-label">Descrição</span>
              <span className="info-value">{questionario.descricao}</span>
            </div>
          )}
        </div>
      </div>

      {/* Lista de Perguntas */}
      <div className="perguntas-card">
        <div className="perguntas-header">
          <h2 className="card-title">
            Perguntas ({perguntas.length})
          </h2>
        </div>
        <div className="perguntas-lista">
          {perguntas.length === 0 ? (
            <div className="empty-state">
              <p>Nenhuma pergunta cadastrada</p>
              <button
                className="btn btn-primary"
                onClick={() => navigate(`/admin/questionarios/${id}/pergunta/novo`)}
              >
                Adicionar Primeira Pergunta
              </button>
            </div>
          ) : (
            perguntas
              .sort((a, b) => a.ordem - b.ordem)
              .map((pergunta) => (
                <div key={pergunta.id} className="pergunta-item">
                  <div className="pergunta-header">
                    <div className="pergunta-info">
                      <div className="pergunta-numero">#{pergunta.ordem}</div>
                      <div className="pergunta-content">
                        <h3 className="pergunta-texto">{pergunta.texto}</h3>
                        <div className="pergunta-meta">
                          <span className="badge badge-info">{pergunta.tipo}</span>
                          {pergunta.obrigatoria && (
                            <span className="badge badge-error badge-sm">Obrigatória</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="pergunta-actions">
                      <button
                        className="btn btn-ghost btn-sm"
                        onClick={() => navigate(`/admin/questionarios/${id}/pergunta/${pergunta.id}/editar`)}
                        title="Editar pergunta"
                      >
                        Editar
                      </button>
                      <button
                        className="btn btn-error btn-sm"
                        onClick={() => handleRemoverPergunta(pergunta.id)}
                        title="Remover pergunta"
                      >
                        Remover
                      </button>
                    </div>
                  </div>
                  
                  {pergunta.opcoes && pergunta.opcoes.length > 0 && (
                    <div className="pergunta-opcoes">
                      <strong>Opções de resposta:</strong>
                      <div className="opcoes-lista">
                        {pergunta.opcoes.map((opcao, idx) => (
                          <div key={idx} className="opcao-item">
                            <span className="opcao-texto">{opcao.texto}</span>
                            <span className="opcao-peso">Peso: {opcao.peso} pontos</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))
          )}
        </div>
      </div>
    </div>
  );
};

export default QuestionarioDetalhesPage;


