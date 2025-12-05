import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './RespostasPesquisaPage.css';

const RespostasPesquisaPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pesquisa, setPesquisa] = useState(null);
  const [respostas, setRespostas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // CS-7: Visualização de respostas da pesquisa
      setPesquisa({
        id: id,
        cliente: 'Maria Santos',
        empresa: 'Empresa Exemplo 1',
        questionario: 'Pesquisa de Satisfação - Onboarding',
        dataEnvio: '2025-01-15',
        dataResposta: '2025-01-20',
        pontuacaoTotal: 85,
        status: 'respondida'
      });
      
      setRespostas([
        {
          id: 1,
          pergunta: 'Como você avalia o processo de onboarding?',
          resposta: 'Muito bom',
          tipo: 'escala',
          peso: 20,
          pontuacao: 20
        },
        {
          id: 2,
          pergunta: 'O suporte foi adequado?',
          resposta: 'Sim',
          tipo: 'sim_nao',
          peso: 15,
          pontuacao: 15
        },
        {
          id: 3,
          pergunta: 'Comentários adicionais',
          resposta: 'Processo muito bem estruturado',
          tipo: 'texto',
          peso: 0,
          pontuacao: 0
        }
      ]);
      
      setLoading(false);
    };

    fetchData();
  }, [id]);

  const handleExportar = () => {
    // CS-5: Exportar relatório
    alert('Exportando respostas...');
  };

  if (loading) {
    return (
      <div className="respostas-pesquisa-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando respostas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="respostas-pesquisa-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate('/sucesso-cliente/pesquisas')}
            >
              Pesquisas
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">Respostas</span>
          </div>
          <h1 className="page-title">Respostas da Pesquisa</h1>
          <p className="page-subtitle">
            {pesquisa?.cliente} - {pesquisa?.empresa}
          </p>
        </div>
      </div>

      {/* Informações da Pesquisa */}
      <div className="info-card">
        <h2 className="card-title">Informações da Pesquisa</h2>
        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">Questionário</span>
            <span className="info-value">{pesquisa?.questionario}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Cliente</span>
            <span className="info-value">{pesquisa?.cliente}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Empresa</span>
            <span className="info-value">{pesquisa?.empresa}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Data de Envio</span>
            <span className="info-value">
              {new Date(pesquisa?.dataEnvio).toLocaleDateString('pt-BR')}
            </span>
          </div>
          <div className="info-item">
            <span className="info-label">Data de Resposta</span>
            <span className="info-value">
              {pesquisa?.dataResposta 
                ? new Date(pesquisa.dataResposta).toLocaleDateString('pt-BR')
                : 'Não respondida'}
            </span>
          </div>
          <div className="info-item">
            <span className="info-label">Pontuação Total</span>
            <span className="info-value">
              <span className="pontuacao-badge">{pesquisa?.pontuacaoTotal} pontos</span>
            </span>
          </div>
        </div>
      </div>

      {/* Respostas */}
      <div className="respostas-card">
        <div className="respostas-header">
          <h2 className="card-title">Respostas</h2>
          <button
            className="btn btn-primary"
            onClick={handleExportar}
          >
            📥 Exportar
          </button>
        </div>
        <div className="respostas-lista">
          {respostas.map((resposta) => (
            <div key={resposta.id} className="resposta-item">
              <div className="resposta-header">
                <h3 className="resposta-pergunta">{resposta.pergunta}</h3>
                {resposta.peso > 0 && (
                  <span className="resposta-peso">
                    {resposta.pontuacao}/{resposta.peso} pontos
                  </span>
                )}
              </div>
              <div className="resposta-conteudo">
                <p className="resposta-texto">{resposta.resposta}</p>
                {resposta.tipo === 'texto' && (
                  <div className="resposta-tipo-badge">
                    <span className="badge badge-info">Resposta em texto</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ações */}
      <div className="acoes-card">
        <div className="acoes-buttons">
          <button
            className="btn btn-ghost"
            onClick={() => navigate('/sucesso-cliente/pesquisas')}
          >
            ← Voltar
          </button>
          <button
            className="btn btn-primary"
            onClick={() => navigate(`/sucesso-cliente/pesquisas/${id}/reenviar`)}
          >
            Reenviar Pesquisa
          </button>
        </div>
      </div>
    </div>
  );
};

export default RespostasPesquisaPage;



