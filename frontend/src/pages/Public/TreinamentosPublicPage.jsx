import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { artigosService, videosService, faqsService } from '../../services/api';
import './TreinamentosPublicPage.css';

const TreinamentosPublicPage = () => {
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
      try {
        // Buscar vídeos públicos (não exclusivos para clientes)
        const videosRes = await videosService.listar({
          filter: {
            exclusivo_cliente: { _eq: false },
            status: { _eq: 'ativo' }
          },
          sort: ['ordem_sequencia'],
          limit: 20
        });
        setVideos((videosRes.data.data || []).map(video => ({
          id: video.id,
          titulo: video.titulo,
          descricao: video.descricao || '',
          duracao: video.duracao_segundos 
            ? `${Math.floor(video.duracao_segundos / 60)}:${(video.duracao_segundos % 60).toString().padStart(2, '0')}`
            : '',
          thumbnail: video.thumbnail || '/video-thumb-default.jpg',
          exclusivoCliente: video.exclusivo_cliente || false
        })));

        // Buscar artigos públicos (não exclusivos para clientes)
        const artigosRes = await artigosService.listar({
          filter: {
            exclusivo_cliente: { _eq: false },
            status: { _eq: 'ativo' }
          },
          sort: ['-data_criacao'],
          limit: 20
        });
        setArtigos((artigosRes.data.data || []).map(artigo => ({
          id: artigo.id,
          titulo: artigo.titulo,
          descricao: artigo.descricao || artigo.resumo || '',
          imagemCapa: artigo.imagem_capa 
            ? `${import.meta.env.VITE_DIRECTUS_URL || 'http://localhost:8055'}/assets/${artigo.imagem_capa}`
            : 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop',
          exclusivoCliente: artigo.exclusivo_cliente || false,
          categoria: artigo.categoria || 'Geral'
        })));

        // Buscar FAQs
        const faqsRes = await faqsService.listar({
          filter: {
            ativo: { _eq: true }
          },
          sort: ['ordem'],
          limit: 50
        });
        setFaqs((faqsRes.data.data || []).map(faq => ({
          id: faq.id,
          pergunta: faq.pergunta,
          resposta: faq.resposta,
          categoria: faq.categoria || 'geral',
          video_id: faq.video_id
        })));

      } catch (error) {
        console.error('Erro ao carregar treinamentos:', error);
        // Fallback para dados mockados em caso de erro
        setArtigos([
          {
            id: 1,
            titulo: 'Guia Completo de Impostos',
            descricao: 'Tudo que você precisa saber sobre impostos',
            imagemCapa: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop',
            exclusivoCliente: false,
            categoria: 'Fiscal'
          }
        ]);
      } finally {
        setLoading(false);
      }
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
    <div className="treinamentos-public-page">
      <div className="container">
        <div className="treinamentos-header">
          <h1 className="treinamentos-title">Treinamentos e Conteúdo</h1>
          <p className="treinamentos-subtitle">
            Aprenda e se capacite com nossos materiais educativos
          </p>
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
                <>
                  {videos.length > 0 ? (
                    <div className="videos-grid">
                      {videos.map(video => (
                        <Link
                          key={video.id}
                          to={`/treinamentos/video/${video.id}`}
                          className="video-card"
                        >
                          <div className="video-thumbnail">
                            <img 
                              src={video.thumbnail} 
                              alt={video.titulo}
                              onError={(e) => {
                                e.target.src = 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=300&fit=crop';
                              }}
                            />
                            {video.duracao && (
                              <div className="video-duration">{video.duracao}</div>
                            )}
                            <div className="video-play-icon">▶</div>
                          </div>
                          <div className="video-content">
                            <h3 className="video-titulo">{video.titulo}</h3>
                            <p className="video-descricao">{video.descricao}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="empty-state">
                      <p>Nenhum vídeo disponível no momento.</p>
                    </div>
                  )}
                </>
              )}

              {activeTab === 'artigos' && (
                <>
                  {artigos.length > 0 ? (
                    <div className="artigos-grid">
                      {artigos.map(artigo => (
                        <Link
                          key={artigo.id}
                          to={`/treinamentos/artigo/${artigo.id}`}
                          className="artigo-card"
                        >
                          <div className="artigo-imagem">
                            <img 
                              src={artigo.imagemCapa} 
                              alt={artigo.titulo}
                              onError={(e) => {
                                e.target.src = 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop';
                              }}
                            />
                          </div>
                          <div className="artigo-content">
                            <h3 className="artigo-titulo">{artigo.titulo}</h3>
                            <p className="artigo-descricao">{artigo.descricao}</p>
                            {artigo.categoria && (
                              <span className="artigo-categoria">{artigo.categoria}</span>
                            )}
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="empty-state">
                      <p>Nenhum artigo disponível no momento.</p>
                    </div>
                  )}
                </>
              )}

              {activeTab === 'faqs' && (
                <div className="faqs-list">
                  {faqs.map(faq => (
                    <div key={faq.id} className="faq-item">
                      <h3 className="faq-pergunta">{faq.pergunta}</h3>
                      <p className="faq-resposta">{faq.resposta}</p>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default TreinamentosPublicPage;


