import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './PreencherSimulacaoPage.css';

const PreencherSimulacaoPage = () => {
  const { prospectId } = useParams();
  const navigate = useNavigate();
  const [prospect, setProspect] = useState(null);
  const [questionario, setQuestionario] = useState(null);
  const [respostas, setRespostas] = useState({});
  const [etapaAtual, setEtapaAtual] = useState(0);
  const [loading, setLoading] = useState(true);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setProspect({
        id: prospectId,
        nome: 'Prospect Exemplo',
        email: 'prospect@email.com'
      });
      
      // CM-7: Preencher simulação para prospect
      setQuestionario({
        id: 1,
        nome: 'Simulação para Prospects',
        perguntas: [
          {
            id: 1,
            texto: 'Tem CNPJ?',
            tipo: 'escolha_unica',
            opcoes: ['Sim', 'Não'],
            obrigatoria: true,
            peso: 10
          },
          {
            id: 2,
            texto: 'Vai abrir empresa?',
            tipo: 'escolha_unica',
            opcoes: ['Sim', 'Não'],
            obrigatoria: true,
            peso: 10
          },
          {
            id: 3,
            texto: 'Atividade (CNAE)',
            tipo: 'texto',
            obrigatoria: true,
            peso: 20
          },
          {
            id: 4,
            texto: 'Faturamento',
            tipo: 'escolha_unica',
            opcoes: ['Até R$ 100.000', 'R$ 100.000 - R$ 500.000', 'Acima de R$ 500.000'],
            obrigatoria: true,
            peso: 25
          },
          {
            id: 5,
            texto: 'Regime tributário',
            tipo: 'escolha_unica',
            opcoes: ['Simples Nacional', 'Lucro Presumido', 'Lucro Real'],
            obrigatoria: true,
            peso: 20
          },
          {
            id: 6,
            texto: 'Quantidade de funcionários',
            tipo: 'numero',
            obrigatoria: true,
            peso: 15
          }
        ]
      });
      
      setLoading(false);
    };

    fetchData();
  }, [prospectId]);

  const handleRespostaChange = (perguntaId, valor) => {
    setRespostas(prev => ({
      ...prev,
      [perguntaId]: valor
    }));
  };

  const handleProximaEtapa = () => {
    const perguntasEtapa = questionario.perguntas.slice(etapaAtual * 3, (etapaAtual + 1) * 3);
    const todasRespondidas = perguntasEtapa.every(p => 
      p.obrigatoria ? respostas[p.id] !== undefined && respostas[p.id] !== '' : true
    );

    if (!todasRespondidas) {
      alert('Por favor, responda todas as perguntas obrigatórias antes de continuar.');
      return;
    }

    if (etapaAtual < Math.ceil(questionario.perguntas.length / 3) - 1) {
      setEtapaAtual(prev => prev + 1);
    }
  };

  const handleEtapaAnterior = () => {
    if (etapaAtual > 0) {
      setEtapaAtual(prev => prev - 1);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const todasRespondidas = questionario.perguntas.every(p => 
      p.obrigatoria ? respostas[p.id] !== undefined && respostas[p.id] !== '' : true
    );

    if (!todasRespondidas) {
      alert('Por favor, responda todas as perguntas obrigatórias.');
      return;
    }

    setSalvando(true);

    try {
      // CM-7: Salvar simulação e enviar para 4C automaticamente
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert('Simulação preenchida e enviada para 4C com sucesso!');
      navigate('/comercial/prospects');
    } catch (error) {
      alert('Erro ao salvar simulação. Tente novamente.');
    } finally {
      setSalvando(false);
    }
  };

  if (loading) {
    return (
      <div className="preencher-simulacao-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando questionário...</p>
        </div>
      </div>
    );
  }

  const perguntasEtapa = questionario.perguntas.slice(etapaAtual * 3, (etapaAtual + 1) * 3);
  const totalEtapas = Math.ceil(questionario.perguntas.length / 3);
  const progresso = ((etapaAtual + 1) / totalEtapas) * 100;

  return (
    <div className="preencher-simulacao-page">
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
            <span className="breadcrumb-current">Preencher Simulação</span>
          </div>
          <h1 className="page-title">Preencher Simulação</h1>
          <p className="page-subtitle">
            Prospect: {prospect?.nome}
          </p>
        </div>
      </div>

      {/* Barra de Progresso */}
      <div className="progresso-card">
        <div className="progresso-header">
          <span className="progresso-texto">
            Etapa {etapaAtual + 1} de {totalEtapas}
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

      {/* Formulário */}
      <form onSubmit={handleSubmit} className="simulacao-form">
        <div className="perguntas-container">
          {perguntasEtapa.map((pergunta) => (
            <div key={pergunta.id} className="pergunta-item">
              <label className="pergunta-label">
                {pergunta.texto}
                {pergunta.obrigatoria && <span className="obrigatorio">*</span>}
              </label>
              
              {pergunta.tipo === 'escolha_unica' && (
                <div className="opcoes-container">
                  {pergunta.opcoes.map((opcao) => (
                    <label key={opcao} className="opcao-radio">
                      <input
                        type="radio"
                        name={`pergunta-${pergunta.id}`}
                        value={opcao}
                        checked={respostas[pergunta.id] === opcao}
                        onChange={(e) => handleRespostaChange(pergunta.id, e.target.value)}
                        required={pergunta.obrigatoria}
                      />
                      <span>{opcao}</span>
                    </label>
                  ))}
                </div>
              )}

              {pergunta.tipo === 'texto' && (
                <input
                  type="text"
                  className="input"
                  value={respostas[pergunta.id] || ''}
                  onChange={(e) => handleRespostaChange(pergunta.id, e.target.value)}
                  required={pergunta.obrigatoria}
                />
              )}

              {pergunta.tipo === 'numero' && (
                <input
                  type="number"
                  className="input"
                  min="0"
                  value={respostas[pergunta.id] || ''}
                  onChange={(e) => handleRespostaChange(pergunta.id, parseInt(e.target.value))}
                  required={pergunta.obrigatoria}
                />
              )}

              {pergunta.peso > 0 && (
                <p className="pergunta-peso">Peso: {pergunta.peso} pontos</p>
              )}
            </div>
          ))}
        </div>

        {/* Navegação */}
        <div className="form-navegacao">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={handleEtapaAnterior}
            disabled={etapaAtual === 0}
          >
            ← Anterior
          </button>
          
          {etapaAtual < totalEtapas - 1 ? (
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleProximaEtapa}
            >
              Próxima →
            </button>
          ) : (
            <button
              type="submit"
              className="btn btn-primary"
              disabled={salvando}
            >
              {salvando ? (
                <>
                  <span className="loading"></span>
                  Salvando e enviando para 4C...
                </>
              ) : (
                'Salvar e Enviar para 4C'
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default PreencherSimulacaoPage;



