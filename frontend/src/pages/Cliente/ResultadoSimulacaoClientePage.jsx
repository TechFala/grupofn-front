import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ResultadoSimulacaoClientePage.css';

const ResultadoSimulacaoClientePage = () => {
  const navigate = useNavigate();
  const [planosSugeridos, setPlanosSugeridos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [escolhendoPlano, setEscolhendoPlano] = useState(false);
  const [planoEscolhido, setPlanoEscolhido] = useState(null);

  useEffect(() => {
    const fetchResultado = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Resultado vindo do 4C
      setPlanosSugeridos([
        {
          id: 1,
          nome: 'Plano Digital',
          funcionalidades: 'Funcionalidade 1, Funcionalidade 2',
          recomendado: true
        },
        {
          id: 2,
          nome: 'Plano Premium',
          funcionalidades: 'Funcionalidade 1, Funcionalidade 2, Funcionalidade 3',
          recomendado: false
        }
      ]);
      
      setLoading(false);
    };

    fetchResultado();
  }, []);

  const handleEscolherPlano = (planoId) => {
    setPlanoEscolhido(planoId);
    setEscolhendoPlano(true);
  };

  const handleContatarFN = () => {
    // Abrir WhatsApp ou formulário de contato
    window.open('https://wa.me/5511999999999', '_blank');
  };

  if (loading) {
    return (
      <div className="resultado-simulacao-cliente-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Calculando planos sugeridos...</p>
        </div>
      </div>
    );
  }

  if (escolhendoPlano) {
    return (
      <div className="resultado-simulacao-cliente-page">
        <div className="container">
          <div className="escolha-plano-card">
            <div className="escolha-plano-header">
              <h2>Plano Escolhido</h2>
              <p>
                Você escolheu o <strong>{planosSugeridos.find(p => p.id === planoEscolhido)?.nome}</strong>
              </p>
            </div>
            <div className="escolha-plano-actions">
              <button
                className="btn btn-primary btn-lg"
                onClick={handleContatarFN}
              >
                Contatar Grupo FN para Fechar Contrato
              </button>
              <button
                className="btn btn-ghost"
                onClick={() => setEscolhendoPlano(false)}
              >
                Voltar
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="resultado-simulacao-cliente-page">
      <div className="container">
        <div className="resultado-header">
          <h1 className="resultado-title">Planos Sugeridos</h1>
          <p className="resultado-subtitle">
            Com base nas suas respostas, estes são os planos mais indicados para sua empresa
          </p>
        </div>

        <div className="planos-sugeridos">
          {planosSugeridos.map((plano) => (
            <div key={plano.id} className="plano-sugerido-card">
              <div className="plano-sugerido-header">
                <h3 className="plano-sugerido-nome">{plano.nome}</h3>
                {plano.recomendado && (
                  <div className="plano-sugerido-badge">Recomendado</div>
                )}
              </div>
              <div className="plano-sugerido-funcionalidades">
                <p><strong>Funcionalidades incluídas:</strong></p>
                <ul>
                  {plano.funcionalidades.split(',').map((func, idx) => (
                    <li key={idx}>{func.trim()}</li>
                  ))}
                </ul>
              </div>
              <div className="plano-sugerido-actions">
                <button
                  className="btn btn-primary"
                  onClick={() => handleEscolherPlano(plano.id)}
                >
                  Escolher Este Plano
                </button>
                <button
                  className="btn btn-ghost"
                  onClick={handleContatarFN}
                >
                  Contatar FN
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="opcoes-alternativas">
          <h3 className="opcoes-titulo">Ou escolha diretamente um plano:</h3>
          <div className="planos-alternativos">
            <button
              className="plano-alternativo-card"
              onClick={() => handleEscolherPlano('digital')}
            >
              <h4>Plano Digital</h4>
              <p>Ideal para empresas menores</p>
            </button>
            <button
              className="plano-alternativo-card"
              onClick={() => handleEscolherPlano('premium')}
            >
              <h4>Plano Premium</h4>
              <p>Ideal para empresas em crescimento</p>
            </button>
            <button
              className="plano-alternativo-card"
              onClick={() => handleEscolherPlano('standard')}
            >
              <h4>Plano Standard</h4>
              <p>Ideal para empresas estabelecidas</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultadoSimulacaoClientePage;



