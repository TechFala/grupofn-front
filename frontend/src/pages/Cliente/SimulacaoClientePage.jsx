import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './SimulacaoClientePage.css';

const SimulacaoClientePage = () => {
  const navigate = useNavigate();
  const [questionario, setQuestionario] = useState(null);
  const [respostas, setRespostas] = useState({});
  const [perguntas, setPerguntas] = useState([]);
  const [perguntaAtual, setPerguntaAtual] = useState(0);
  const [loading, setLoading] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [empresaSelecionada, setEmpresaSelecionada] = useState(null);
  const [empresas, setEmpresas] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setEmpresas([
        { id: 1, razaoSocial: 'Empresa Exemplo 1', cnpj: '12.345.678/0001-90' }
      ]);
      setEmpresaSelecionada({ id: 1, razaoSocial: 'Empresa Exemplo 1', cnpj: '12.345.678/0001-90' });
      
      setQuestionario({
        id: 1,
        nome: 'Simulação para Clientes'
      });
      
      setPerguntas([
        {
          id: 1,
          texto: 'Quantidade de funcionários?',
          tipo: 'escolha-unica-numero',
          obrigatoria: true,
          opcoes: [
            { id: 1, valorNumerico: 0, peso: 0 },
            { id: 2, valorNumerico: 10, peso: 1 },
            { id: 3, valorNumerico: 50, peso: 2 }
          ]
        },
        {
          id: 2,
          texto: 'Regime tributário?',
          tipo: 'escolha-unica-texto',
          obrigatoria: true,
          opcoes: [
            { id: 4, texto: 'Simples Nacional', peso: 1 },
            { id: 5, texto: 'Lucro Presumido', peso: 2 },
            { id: 6, texto: 'Lucro Real', peso: 3 }
          ]
        },
        {
          id: 3,
          texto: 'Faturamento mensal?',
          tipo: 'escolha-unica-numero',
          obrigatoria: true,
          opcoes: [
            { id: 7, valorNumerico: 0, peso: 0 },
            { id: 8, valorNumerico: 50000, peso: 1 },
            { id: 9, valorNumerico: 200000, peso: 2 }
          ]
        },
        {
          id: 4,
          texto: 'Atividade (CNAE)?',
          tipo: 'texto',
          obrigatoria: false
        },
        {
          id: 5,
          texto: 'Informações do nicho de atividade?',
          tipo: 'texto',
          obrigatoria: false
        }
      ]);
      
      setLoading(false);
    };

    fetchData();
  }, []);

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
      navigate('/cliente/simulacao/resultado');
    } catch (error) {
      alert('Erro ao enviar simulação. Tente novamente.');
    } finally {
      setEnviando(false);
    }
  };

  if (loading) {
    return (
      <div className="simulacao-cliente-page">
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
    <div className="simulacao-cliente-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Simulação de Planos</h1>
          <p className="page-subtitle">
            Preencha o questionário para ver os planos mais indicados para sua empresa
          </p>
        </div>
        {empresas.length > 1 && (
          <div className="empresa-selector">
            <select
              className="input"
              value={empresaSelecionada?.id || ''}
              onChange={(e) => {
                const empresa = empresas.find(emp => emp.id === parseInt(e.target.value));
                setEmpresaSelecionada(empresa);
              }}
            >
              {empresas.map(emp => (
                <option key={emp.id} value={emp.id}>
                  {emp.razaoSocial} - {emp.cnpj}
                </option>
              ))}
            </select>
          </div>
        )}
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
                  <span>Até {opcao.valorNumerico.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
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
          <div className="final-actions">
            <button
              className="btn btn-ghost"
              onClick={() => navigate('/cliente')}
            >
              Cancelar
            </button>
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
                'Ver Planos Sugeridos'
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SimulacaoClientePage;



