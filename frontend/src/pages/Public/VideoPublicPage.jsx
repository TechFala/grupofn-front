import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { videosService, faqsService } from '../../services/api';
import './VideoPublicPage.css';

const VideoPublicPage = () => {
  const { id } = useParams();
  const [video, setVideo] = useState(null);
  const [faqs, setFaqs] = useState([]);
  const [videosRelacionados, setVideosRelacionados] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVideo = async () => {
      setLoading(true);
      try {
        // Buscar vídeo específico
        const videoRes = await videosService.obter(id);
        if (videoRes.data.data) {
          const videoData = videoRes.data.data;
          setVideo({
            id: videoData.id,
            titulo: videoData.titulo,
            descricao: videoData.descricao || '',
            url: videoData.url || videoData.video_url || '',
            duracao: videoData.duracao_segundos 
              ? `${Math.floor(videoData.duracao_segundos / 60)}:${(videoData.duracao_segundos % 60).toString().padStart(2, '0')}`
              : '',
            modulo: videoData.modulo || '',
            ordem: videoData.ordem_sequencia || videoData.ordem || 0
          });

          // Buscar FAQs relacionadas ao vídeo
          const faqsRes = await faqsService.listar({
            filter: {
              video_id: { _eq: id },
              ativo: { _eq: true }
            },
            sort: ['ordem', 'minutagem']
          });
          setFaqs((faqsRes.data.data || []).map(faq => ({
            id: faq.id,
            pergunta: faq.pergunta,
            resposta: faq.resposta,
            minutagem: faq.minutagem || faq.timestamp || ''
          })));

          // Buscar vídeos relacionados (mesmo módulo, próxima ordem)
          const relacionadosRes = await videosService.listar({
            filter: {
              exclusivo_cliente: { _eq: false },
              status: { _eq: 'ativo' },
              id: { _neq: id },
              modulo: videoData.modulo ? { _eq: videoData.modulo } : undefined
            },
            sort: ['ordem_sequencia'],
            limit: 5
          });
          setVideosRelacionados((relacionadosRes.data.data || []).map(v => ({
            id: v.id,
            titulo: v.titulo,
            ordem: v.ordem_sequencia || v.ordem || 0
          })));
        } else {
          setVideo(null);
        }
      } catch (error) {
        console.error('Erro ao carregar vídeo:', error);
        setVideo(null);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchVideo();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="video-public-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando vídeo...</p>
        </div>
      </div>
    );
  }

  if (!video) {
    return (
      <div className="video-public-page">
        <div className="empty-state">
          <p>Vídeo não encontrado</p>
          <Link to="/treinamentos" className="btn btn-primary">
            Voltar para treinamentos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="video-public-page">
      <div className="container">
        <div className="video-content-layout">
          <div className="video-main">
            <div className="video-player-container">
              <iframe
                className="video-player"
                src={(() => {
                  if (!video.url) return '';
                  // Se já é embed, adicionar parâmetros
                  if (video.url.includes('youtube.com/embed/')) {
                    const videoId = video.url.split('/embed/')[1].split('?')[0];
                    return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&showinfo=0&controls=1&playsinline=1`;
                  }
                  // Se é watch, converter para embed
                  if (video.url.includes('youtube.com/watch?v=')) {
                    const videoId = video.url.split('v=')[1].split('&')[0];
                    return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&showinfo=0&controls=1&playsinline=1`;
                  }
                  return video.url;
                })()}
                title={video.titulo}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>

            <div className="video-info">
              <h1 className="video-titulo">{video.titulo}</h1>
              <p className="video-descricao">{video.descricao}</p>
              <p className="editavel-disclaimer">
                <em>📝 Este conteúdo é facilmente editável através do sistema de gestão, permitindo alterar textos, vídeos e informações sem necessidade de programadores.</em>
              </p>
            </div>

            <div className="video-comentarios">
              <h3 className="comentarios-title">Comentários</h3>
              <div className="comentarios-list">
                {/* Comentários aprovados serão exibidos aqui */}
                <p className="no-comments">Nenhum comentário ainda. Seja o primeiro!</p>
              </div>
            </div>
          </div>

          <div className="video-sidebar">
            <div className="sidebar-section">
              <h3 className="sidebar-title">Perguntas Frequentes</h3>
              <div className="faqs-sidebar">
                {faqs.map(faq => (
                  <div key={faq.id} className="faq-sidebar-item">
                    <div className="faq-sidebar-header">
                      <span className="faq-minutagem">{formatarTempo(faq.minutagem)}</span>
                      <h4 className="faq-sidebar-pergunta">{faq.pergunta}</h4>
                    </div>
                    <p className="faq-sidebar-resposta">{faq.resposta}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="sidebar-section">
              <h3 className="sidebar-title">Próximas Aulas</h3>
              <div className="videos-relacionados">
                {videosRelacionados.map(v => (
                  <Link
                    key={v.id}
                    to={`/treinamentos/video/${v.id}`}
                    className="video-relacionado-item"
                  >
                    <div className="video-relacionado-numero">{v.ordem}</div>
                    <div className="video-relacionado-info">
                      <h4 className="video-relacionado-titulo">{v.titulo}</h4>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const formatarTempo = (tempo) => {
  if (!tempo) return '';
  // Se for string no formato "MM:SS" ou "HH:MM:SS", retorna como está
  if (typeof tempo === 'string' && tempo.includes(':')) {
    return tempo;
  }
  // Se for número (segundos), converte
  const segundos = parseInt(tempo);
  if (isNaN(segundos)) return '';
  const mins = Math.floor(segundos / 60);
  const secs = segundos % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

export default VideoPublicPage;


