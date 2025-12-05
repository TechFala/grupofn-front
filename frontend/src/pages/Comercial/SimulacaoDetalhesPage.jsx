import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './SimulacaoDetalhesPage.css';

const SimulacaoDetalhesPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [simulacao, setSimulacao] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enviando4C, setEnviando4C] = useState(false);

  useEffect(() => {
    const fetchSimulacao = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // CM-2.2.1.3 e CM-2.2.2.3: Detalhes da simulação
      setSimulacao({
        id: id,
        tipo: 'Cliente',
        nomeContato: 'Maria Santos',
        cpfCnpj: '123.456.789-00',
        telefone: '(11) 99999-9999',
        email: 'maria@email.com',
        dataSimulacao: '2025-01-20',
        status: 'pendente',
        status4C: 'nao_enviado',
        pontuacaoTotal: 85,
        planosSugeridos: [
          { id: 1, nome: 'Plano Premium', pontuacaoMinima: 80 }
        ],
        respostas: [
          { pergunta: 'Quantidade de funcionários?', resposta: '10-50', peso: 20 },
          { pergunta: 'Regime tributário?', resposta: 'Simples Nacional', peso: 25 },
          { pergunta: 'Faturamento?', resposta: 'R$ 500.000 - R$ 1.000.000', peso: 30 },
          { pergunta: 'Atividade?', resposta: 'Comércio', peso: 10 }
        ]
      });
      
      setLoading(false);
    };

    fetchSimulacao();
  }, [id]);

  const handleEnviar4C = async () => {
    // CM-2.2.1.1.1 e CM-2.2.2.1.1: Enviar para 4C
    setEnviando4C(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSimulacao(prev => ({
        ...prev,
        status4C: 'enviado',
        dataEnvio4C: new Date().toISOString()
      }));
      alert('Simulação enviada para 4C com sucesso!');
    } catch (error) {
      alert('Erro ao enviar para 4C. Tente novamente.');
    } finally {
      setEnviando4C(false);
    }
  };

  if (loading) {
    return (
      <div className="simulacao-detalhes-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando simulação...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="simulacao-detalhes-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate('/comercial/simulacoes')}
            >
              Simulações
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">Detalhes</span>
          </div>
          <h1 className="page-title">Detalhes da Simulação</h1>
          <p className="page-subtitle">
            {simulacao?.nomeContato} - {simulacao?.cpfCnpj}
          </p>
        </div>
      </div>

      {/* Informações do Contato */}
      <div className="info-card">
        <h2 className="card-title">Informações do Contato</h2>
        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">Tipo</span>
            <span className="info-value">
              <span className={`badge badge-${simulacao?.tipo.toLowerCase()}`}>
                {simulacao?.tipo}
              </span>
            </span>
          </div>
          <div className="info-item">
            <span className="info-label">Nome</span>
            <span className="info-value">{simulacao?.nomeContato}</span>
          </div>
          <div className="info-item">
            <span className="info-label">CPF/CNPJ</span>
            <span className="info-value">{simulacao?.cpfCnpj}</span>
          </div>
          <div className="info-item">
            <span className="info-label">E-mail</span>
            <span className="info-value">{simulacao?.email}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Telefone</span>
            <span className="info-value">{simulacao?.telefone}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Data da Simulação</span>
            <span className="info-value">
              {new Date(simulacao?.dataSimulacao).toLocaleDateString('pt-BR')}
            </span>
          </div>
        </div>
        <div className="info-actions">
          <a
            href={`https://wa.me/55${simulacao?.telefone.replace(/\D/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-success"
          >
            📱 WhatsApp
          </a>
        </div>
      </div>

      {/* Respostas do Questionário */}
      <div className="respostas-card">
        <h2 className="card-title">Respostas do Questionário</h2>
        <div className="pontuacao-header">
          <div className="pontuacao-info">
            <span className="pontuacao-label">Pontuação Total:</span>
            <span className="pontuacao-valor">{simulacao?.pontuacaoTotal} pontos</span>
          </div>
        </div>
        <div className="respostas-lista">
          {simulacao?.respostas.map((resposta, index) => (
            <div key={index} className="resposta-item">
              <div className="resposta-header">
                <h3 className="resposta-pergunta">{resposta.pergunta}</h3>
                <span className="resposta-peso">{resposta.peso} pontos</span>
              </div>
              <p className="resposta-texto">{resposta.resposta}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Planos Sugeridos */}
      <div className="planos-card">
        <h2 className="card-title">Planos Sugeridos</h2>
        <div className="planos-lista">
          {simulacao?.planosSugeridos.map(plano => (
            <div key={plano.id} className="plano-item">
              <div className="plano-info">
                <h3 className="plano-nome">{plano.nome}</h3>
                <p className="plano-detalhes">
                  Pontuação mínima: {plano.pontuacaoMinima} pontos
                </p>
              </div>
              <span className={`badge ${simulacao?.pontuacaoTotal >= plano.pontuacaoMinima ? 'badge-success' : 'badge-warning'}`}>
                {simulacao?.pontuacaoTotal >= plano.pontuacaoMinima ? 'Elegível' : 'Não elegível'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Status 4C */}
      <div className="status4c-card">
        <h2 className="card-title">Status de Sincronização com 4C</h2>
        <div className="status4c-info">
          <div className="status4c-status">
            <span className={`badge badge-${simulacao?.status4C === 'enviado' ? 'success' : 'warning'}`}>
              {simulacao?.status4C === 'enviado' ? 'Enviado' : 'Não Enviado'}
            </span>
            {simulacao?.dataEnvio4C && (
              <p className="status4c-data">
                Enviado em: {new Date(simulacao.dataEnvio4C).toLocaleString('pt-BR')}
              </p>
            )}
          </div>
          {simulacao?.status4C !== 'enviado' && (
            <button
              className="btn btn-primary"
              onClick={handleEnviar4C}
              disabled={enviando4C}
            >
              {enviando4C ? (
                <>
                  <span className="loading"></span>
                  Enviando...
                </>
              ) : (
                '📤 Enviar para 4C'
              )}
            </button>
          )}
        </div>
      </div>

      {/* Ações */}
      <div className="acoes-card">
        <div className="acoes-buttons">
          <button
            className="btn btn-ghost"
            onClick={() => navigate('/comercial/simulacoes')}
          >
            ← Voltar
          </button>
          <button
            className="btn btn-primary"
            onClick={() => navigate(`/comercial/simulacoes/${id}/editar`)}
          >
            Editar Simulação
          </button>
        </div>
      </div>
    </div>
  );
};

export default SimulacaoDetalhesPage;



