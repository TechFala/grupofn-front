import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './TreinamentosClientePage.css';

const TreinamentosClientePage = () => {
  const [activeTab, setActiveTab] = useState('videos');
  const [videos, setVideos] = useState([]);
  const [artigos, setArtigos] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    busca: '',
    categoria: ''
  });

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setVideos([
        {
          id: 1,
          titulo: 'Introdução ao Sistema',
          descricao: 'Aprenda os conceitos básicos',
          duracao: '15:30',
          assistido: true,
          ordem: 1,
          exclusivoCliente: true
        },
        {
          id: 2,
          titulo: 'Próxima Aula',
          descricao: 'Continuando o aprendizado',
          duracao: '20:00',
          assistido: false,
          ordem: 2,
          exclusivoCliente: true
        }
      ]);
      
      setArtigos([
        {
          id: 1,
          titulo: 'Guia Completo de Impostos',
          descricao: 'Tudo que você precisa saber',
          exclusivoCliente: true
        }
      ]);
      
      setFaqs([
        {
          id: 1,
          pergunta: 'Como fazer login?',
          resposta: 'Para fazer login...',
          videoId: 1,
          minutagem: 120
        }
      ]);
      
      setLoading(false);
    };

    fetchData();
  }, [filtros]);

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="treinamentos-cliente-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Treinamentos</h1>
          <p className="page-subtitle">
            Aprenda e se capacite com nossos materiais educativos
          </p>
        </div>
      </div>

      <div className="treinamentos-tabs">
        <button
          className={`treinamento-tab ${activeTab === 'videos' ? 'active' : ''}`}
          onClick={() => setActiveTab('videos')}
        >
          Vídeos
        </button>
        <button
          className={`treinamento-tab ${activeTab === 'artigos' ? 'active' : ''}`}
          onClick={() => setActiveTab('artigos')}
        >
          Artigos
        </button>
        <button
          className={`treinamento-tab ${activeTab === 'faqs' ? 'active' : ''}`}
          onClick={() => setActiveTab('faqs')}
        >
          Perguntas Frequentes
        </button>
      </div>

      <div className="filtros-section">
        <div className="filtros-row">
          <input
            type="text"
            className="input"
            placeholder="Buscar conteúdo..."
            value={filtros.busca}
            onChange={(e) => handleFiltroChange('busca', e.target.value)}
          />
          <select
            className="input"
            value={filtros.categoria}
            onChange={(e) => handleFiltroChange('categoria', e.target.value)}
          >
            <option value="">Todas as categorias</option>
            <option value="sistemas">Sistemas</option>
            <option value="fiscal">Fiscal</option>
            <option value="contabil">Contábil</option>
          </select>
        </div>
      </div>

      <div className="treinamentos-content">
        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando conteúdo...</p>
          </div>
        ) : (
          <>
            {activeTab === 'videos' && (
              <div className="videos-lista">
                {videos.map(video => (
                  <Link
                    key={video.id}
                    to={`/cliente/treinamentos/videos/${video.id}`}
                    className="video-item"
                  >
                    <div className="video-item-numero">{video.ordem}</div>
                    <div className="video-item-content">
                      <div className="video-item-header">
                        <h3 className="video-item-titulo">{video.titulo}</h3>
                        {video.assistido && (
                          <span className="badge badge-success badge-sm">✓ Assistido</span>
                        )}
                      </div>
                      <p className="video-item-descricao">{video.descricao}</p>
                      <div className="video-item-meta">
                        <span className="video-item-duracao">⏱️ {video.duracao}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {activeTab === 'artigos' && (
              <div className="artigos-grid">
                {artigos.map(artigo => (
                  <Link
                    key={artigo.id}
                    to={`/cliente/treinamentos/artigos/${artigo.id}`}
                    className="artigo-card"
                  >
                    <div className="artigo-content">
                      <h3 className="artigo-titulo">{artigo.titulo}</h3>
                      <p className="artigo-descricao">{artigo.descricao}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {activeTab === 'faqs' && (
              <div className="faqs-lista">
                {faqs.map(faq => (
                  <div key={faq.id} className="faq-item">
                    <div className="faq-header">
                      <h3 className="faq-pergunta">{faq.pergunta}</h3>
                      {faq.videoId && (
                        <Link
                          to={`/cliente/treinamentos/videos/${faq.videoId}?minutagem=${faq.minutagem}`}
                          className="faq-link-video"
                        >
                          Ver no vídeo ({formatarTempo(faq.minutagem)})
                        </Link>
                      )}
                    </div>
                    <p className="faq-resposta">{faq.resposta}</p>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

const formatarTempo = (segundos) => {
  const mins = Math.floor(segundos / 60);
  const secs = segundos % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

export default TreinamentosClientePage;



