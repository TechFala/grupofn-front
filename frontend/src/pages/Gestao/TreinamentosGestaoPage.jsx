import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { videosService, artigosService, faqsService, slidesService, comentariosService } from '../../services/api';
import './TreinamentosGestaoPage.css';

const TreinamentosGestaoPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('videos');
  const [videos, setVideos] = useState([]);
  const [artigos, setArtigos] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [slides, setSlides] = useState([]);
  const [comentarios, setComentarios] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Buscar dados baseado na aba ativa
        if (activeTab === 'videos') {
          const response = await videosService.listar({
            fields: ['id', 'titulo', 'descricao', 'exclusivo_cliente', 'ordem_sequencia', 'status'],
            sort: ['ordem_sequencia']
          });
          setVideos(response.data.data || []);
        } else if (activeTab === 'artigos') {
          const response = await artigosService.listar({
            fields: ['id', 'titulo', 'exclusivo_cliente', 'status']
          });
          setArtigos(response.data.data || []);
        } else if (activeTab === 'faqs') {
          const response = await faqsService.listar({
            fields: ['id', 'pergunta', 'resposta', 'video_id', 'minutagem', 'ativo']
          });
          setFaqs(response.data.data || []);
        } else if (activeTab === 'slides') {
          const response = await slidesService.listar({
            fields: ['id', 'titulo', 'imagem_url', 'link_destino', 'permanente', 'status']
          });
          setSlides(response.data.data || []);
        } else if (activeTab === 'comentarios') {
          const response = await comentariosService.listar({
            fields: ['id', 'video_id', 'usuario_id', 'comentario', 'status', 'date_created'],
            filter: { status: { _neq: 'aprovado' } },
            sort: ['-date_created']
          });
          setComentarios(response.data.data || []);
        }
      } catch (error) {
        console.error('Erro ao carregar dados:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [activeTab]);

  const handleAprovarComentario = async (comentarioId) => {
    try {
      await comentariosService.atualizar(comentarioId, { status: 'aprovado' });
      setComentarios(prev => prev.filter(c => c.id !== comentarioId));
    } catch (error) {
      console.error('Erro ao aprovar comentário:', error);
      alert('Erro ao aprovar comentário');
    }
  };

  const handleReprovarComentario = async (comentarioId) => {
    try {
      await comentariosService.atualizar(comentarioId, { status: 'reprovado' });
      setComentarios(prev => prev.filter(c => c.id !== comentarioId));
    } catch (error) {
      console.error('Erro ao reprovar comentário:', error);
      alert('Erro ao reprovar comentário');
    }
  };

  return (
    <div className="treinamentos-gestao-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Gestão de Treinamentos</h1>
          <p className="page-subtitle">
            Gerencie vídeos, artigos, FAQs, slides e comentários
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
        <button
          className={`treinamento-tab ${activeTab === 'slides' ? 'active' : ''}`}
          onClick={() => setActiveTab('slides')}
        >
          Slides/Posters
        </button>
        <button
          className={`treinamento-tab ${activeTab === 'comentarios' ? 'active' : ''}`}
          onClick={() => setActiveTab('comentarios')}
        >
          Comentários
        </button>
      </div>

      <div className="treinamentos-content">
        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando...</p>
          </div>
        ) : (
          <>
            {activeTab === 'videos' && (
              <div className="tab-content">
                <div className="tab-header">
                  <h2>Vídeos</h2>
                  <button
                    className="btn btn-primary"
                    onClick={() => navigate('/gestao/treinamentos/videos/novo')}
                  >
                    + Upload de Vídeo
                  </button>
                </div>
                <div className="videos-list">
                  {videos.map(video => (
                    <div key={video.id} className="video-item">
                      <div className="video-info">
                        <h3>{video.titulo}</h3>
                        <p>{video.descricao}</p>
                        <div className="video-badges">
                          <span className={`badge ${video.exclusivo_cliente ? 'badge-info' : 'badge-success'}`}>
                            {video.exclusivo_cliente ? 'Exclusivo Cliente' : 'Público'}
                          </span>
                          <span className="badge badge-info">Ordem: {video.ordem_sequencia || 0}</span>
                        </div>
                      </div>
                      <div className="video-actions">
                        <button
                          className="btn btn-ghost btn-sm"
                          onClick={() => navigate(`/gestao/treinamentos/videos/${video.id}/editar`)}
                        >
                          Editar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'artigos' && (
              <div className="tab-content">
                <div className="tab-header">
                  <h2>Artigos</h2>
                  <button
                    className="btn btn-primary"
                    onClick={() => navigate('/gestao/treinamentos/artigos/novo')}
                  >
                    + Novo Artigo
                  </button>
                </div>
                <div className="artigos-list">
                  {artigos.map(artigo => (
                    <div key={artigo.id} className="artigo-item">
                      <div className="artigo-info">
                        <h3>{artigo.titulo}</h3>
                        <span className={`badge ${artigo.exclusivo_cliente ? 'badge-info' : 'badge-success'}`}>
                          {artigo.exclusivo_cliente ? 'Exclusivo Cliente' : 'Público'}
                        </span>
                      </div>
                      <div className="artigo-actions">
                        <button
                          className="btn btn-ghost btn-sm"
                          onClick={() => navigate(`/gestao/treinamentos/artigos/${artigo.id}/editar`)}
                        >
                          Editar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'faqs' && (
              <div className="tab-content">
                <div className="tab-header">
                  <h2>Perguntas Frequentes</h2>
                  <button
                    className="btn btn-primary"
                    onClick={() => navigate('/gestao/treinamentos/faqs/novo')}
                  >
                    + Nova FAQ
                  </button>
                </div>
                <div className="faqs-list">
                  {faqs.map(faq => (
                    <div key={faq.id} className="faq-item">
                      <div className="faq-info">
                        <h3>{faq.pergunta}</h3>
                        <p>{faq.resposta}</p>
                        {faq.video_id && (
                          <span className="badge badge-info">
                            Vídeo {faq.video_id} - {formatarTempo(faq.minutagem || 0)}
                          </span>
                        )}
                      </div>
                      <div className="faq-actions">
                        <button
                          className="btn btn-ghost btn-sm"
                          onClick={() => navigate(`/gestao/treinamentos/faqs/${faq.id}/editar`)}
                        >
                          Editar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'slides' && (
              <div className="tab-content">
                <div className="tab-header">
                  <h2>Slides e Posters</h2>
                  <button
                    className="btn btn-primary"
                    onClick={() => navigate('/gestao/treinamentos/slides/novo')}
                  >
                    + Novo Slide
                  </button>
                </div>
                <div className="slides-grid">
                  {slides.map(slide => (
                    <div key={slide.id} className="slide-item">
                      <div className="slide-preview">
                        <img src={slide.imagem_url || '/placeholder.png'} alt={slide.titulo} />
                      </div>
                      <div className="slide-info">
                        <h3>{slide.titulo}</h3>
                        <p>Link: {slide.link_destino || 'N/A'}</p>
                        <span className="badge badge-info">{slide.permanente ? 'Permanente' : 'Temporário'}</span>
                      </div>
                      <div className="slide-actions">
                        <button
                          className="btn btn-ghost btn-sm"
                          onClick={() => navigate(`/gestao/treinamentos/slides/${slide.id}/editar`)}
                        >
                          Editar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'comentarios' && (
              <div className="tab-content">
                <div className="tab-header">
                  <h2>Comentários Pendentes de Aprovação</h2>
                </div>
                <div className="comentarios-list">
                  {comentarios.map(comentario => (
                    <div key={comentario.id} className="comentario-item">
                      <div className="comentario-info">
                        <div className="comentario-header">
                          <h4>{comentario.usuario_id || 'Usuário'}</h4>
                          <span className="comentario-data">
                            {new Date(comentario.date_created).toLocaleDateString('pt-BR')}
                          </span>
                        </div>
                        <p className="comentario-texto">{comentario.comentario}</p>
                        <span className="badge badge-info">Vídeo {comentario.video_id}</span>
                      </div>
                      <div className="comentario-actions">
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => handleAprovarComentario(comentario.id)}
                        >
                          ✓ Aprovar
                        </button>
                        <button
                          className="btn btn-error btn-sm"
                          onClick={() => handleReprovarComentario(comentario.id)}
                        >
                          × Reprovar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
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

export default TreinamentosGestaoPage;


