import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './SimulacaoComercialPage.css';

const SimulacaoComercialPage = () => {
  const { id, tipo } = useParams(); // tipo: 'prospect' ou 'cliente'
  const navigate = useNavigate();
  const [questionario, setQuestionario] = useState(null);
  const [respostas, setRespostas] = useState({});
  const [perguntas, setPerguntas] = useState([]);
  const [perguntaAtual, setPerguntaAtual] = useState(0);
  const [loading, setLoading] = useState(true);
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    const fetchQuestionario = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const tipoQuestionario = tipo === 'cliente' ? 'simulacao_cliente' : 'simulacao_prospect';
      
      setQuestionario({
        id: 1,
        nome: tipo === 'cliente' ? 'Simulação para Clientes' : 'Simulação para Prospects',
        tipo: tipoQuestionario
      });
      
      setPerguntas([
        {
          id: 1,
          texto: 'Você já possui CNPJ?',
          tipo: 'escolha-unica-texto',
          obrigatoria: true,
          opcoes: [
            { id: 1, texto: 'Sim', peso: 1 },
            { id: 2, texto: 'Não', peso: 0 }
          ]
        },
        {
          id: 2,
          texto: 'Qual o faturamento mensal?',
          tipo: 'escolha-unica-numero',
          obrigatoria: true,
          opcoes: [
            { id: 3, valorNumerico: 0, peso: 0 },
            { id: 4, valorNumerico: 50000, peso: 1 },
            { id: 5, valorNumerico: 200000, peso: 2 }
          ]
        }
      ]);
      
      setLoading(false);
    };

    fetchQuestionario();
  }, [id, tipo]);

  const handleResposta = (perguntaId, respostaId, valor) => {
    setRespostas(prev => ({
      ...prev,
      [perguntaId]: { respostaId, valor }
    }));
  };

  const handleProximo = () => {
    if (perguntaAtual < perguntas.length - 1) {
      setPerguntaAtual(perguntaAtual + 1);
    }
  };

  const handleAnterior = () => {
    if (perguntaAtual > 0) {
      setPerguntaAtual(perguntaAtual - 1);
    }
  };

  const handleEnviar = async () => {
    // Validar se todas as obrigatórias foram respondidas
    const perguntasObrigatorias = perguntas.filter(p => p.obrigatoria);
    const todasRespondidas = perguntasObrigatorias.every(p => respostas[p.id]);
    
    if (!todasRespondidas) {
      alert('Por favor, responda todas as perguntas obrigatórias');
      return;
    }

    setEnviando(true);
    
    try {
      // Enviar para API e depois para 4C
      await new Promise(resolve => setTimeout(resolve, 2000));
      navigate(`/comercial/${tipo}s/${id}?simulacao=concluida`);
    } catch (error) {
      alert('Erro ao enviar simulação. Tente novamente.');
    } finally {
      setEnviando(false);
    }
  };

  if (loading) {
    return (
      <div className="simulacao-comercial-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando questionário...</p>
        </div>
      </div>
    );
  }

  const pergunta = perguntas[perguntaAtual];
  const progresso = ((perguntaAtual + 1) / perguntas.length) * 100;

  return (
    <div className="simulacao-comercial-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate(`/comercial/${tipo}s`)}
            >
              {tipo === 'cliente' ? 'Clientes' : 'Prospects'}
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">Preencher Simulação</span>
          </div>
          <h1 className="page-title">{questionario?.nome}</h1>
          <p className="page-subtitle">
            Preencha o questionário para gerar a simulação
          </p>
        </div>
      </div>

      {/* Barra de Progresso */}
      <div className="progresso-card">
        <div className="progresso-header">
          <span className="progresso-texto">
            Pergunta {perguntaAtual + 1} de {perguntas.length}
          </span>
          <span className="progresso-porcentagem">{Math.round(progresso)}%</span>
        </div>
        <div className="progresso-bar">
          <div
            className="progresso-fill"
            style={{ width: `${progresso}%` }}
          />
        </div>
      </div>

      {/* Pergunta Atual */}
      <div className="pergunta-card">
        <div className="pergunta-header">
          <h2 className="pergunta-texto">{pergunta?.texto}</h2>
          {pergunta?.obrigatoria && (
            <span className="badge badge-error badge-sm">Obrigatória</span>
          )}
        </div>

        <div className="respostas-container">
          {pergunta?.tipo === 'escolha-unica-texto' && (
            <div className="opcoes-lista">
              {pergunta.opcoes.map(opcao => (
                <label
                  key={opcao.id}
                  className={`opcao-radio ${respostas[pergunta.id]?.respostaId === opcao.id ? 'selected' : ''}`}
                >
                  <input
                    type="radio"
                    name={`pergunta-${pergunta.id}`}
                    value={opcao.id}
                    checked={respostas[pergunta.id]?.respostaId === opcao.id}
                    onChange={() => handleResposta(pergunta.id, opcao.id, opcao.peso)}
                  />
                  <span>{opcao.texto}</span>
                </label>
              ))}
            </div>
          )}

          {pergunta?.tipo === 'escolha-unica-numero' && (
            <div className="opcoes-lista">
              {pergunta.opcoes.map(opcao => (
                <label
                  key={opcao.id}
                  className={`opcao-radio ${respostas[pergunta.id]?.respostaId === opcao.id ? 'selected' : ''}`}
                >
                  <input
                    type="radio"
                    name={`pergunta-${pergunta.id}`}
                    value={opcao.id}
                    checked={respostas[pergunta.id]?.respostaId === opcao.id}
                    onChange={() => handleResposta(pergunta.id, opcao.id, opcao.peso)}
                  />
                  <span>Até R$ {opcao.valorNumerico.toLocaleString('pt-BR')}</span>
                </label>
              ))}
            </div>
          )}

          {pergunta?.tipo === 'texto' && (
            <textarea
              className="input"
              rows={5}
              placeholder="Digite sua resposta..."
              value={respostas[pergunta.id]?.valor || ''}
              onChange={(e) => handleResposta(pergunta.id, null, e.target.value)}
            />
          )}
        </div>
      </div>

      {/* Navegação */}
      <div className="navegacao-card">
        <button
          className="btn btn-ghost"
          onClick={handleAnterior}
          disabled={perguntaAtual === 0}
        >
          ← Anterior
        </button>
        
        <div className="navegacao-indicadores">
          {perguntas.map((_, index) => (
            <button
              key={index}
              className={`indicador-dot ${index === perguntaAtual ? 'active' : ''} ${respostas[perguntas[index].id] ? 'answered' : ''}`}
              onClick={() => setPerguntaAtual(index)}
              title={`Pergunta ${index + 1}`}
            />
          ))}
        </div>

        {perguntaAtual < perguntas.length - 1 ? (
          <button
            className="btn btn-primary"
            onClick={handleProximo}
            disabled={pergunta.obrigatoria && !respostas[pergunta.id]}
          >
            Próximo →
          </button>
        ) : (
          <button
            className="btn btn-primary"
            onClick={handleEnviar}
            disabled={enviando || (pergunta.obrigatoria && !respostas[pergunta.id])}
          >
            {enviando ? (
              <>
                <span className="loading"></span>
                Enviando...
              </>
            ) : (
              'Enviar Simulação'
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default SimulacaoComercialPage;



