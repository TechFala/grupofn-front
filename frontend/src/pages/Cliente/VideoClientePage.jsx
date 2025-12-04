import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './VideoClientePage.css';

const VideoClientePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [video, setVideo] = useState(null);
  const [faqs, setFaqs] = useState([]);
  const [comentarios, setComentarios] = useState([]);
  const [proximosVideos, setProximosVideos] = useState([]);
  const [assistido, setAssistido] = useState(false);
  const [loading, setLoading] = useState(true);
  const [novoComentario, setNovoComentario] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // CL-8, CL-10, CL-11, CL-12: Vídeo de treinamento para cliente
      setVideo({
        id: id,
        titulo: 'Como fazer o primeiro fechamento',
        descricao: 'Tutorial completo sobre o primeiro fechamento contábil',
        url: 'https://youtube.com/watch?v=abc123',
        duracao: '15:30',
        ordemSequencia: 1,
        assistido: false
      });
      
      setFaqs([
        {
          id: 1,
          pergunta: 'O que é um fechamento?',
          resposta: 'O fechamento é o processo de...',
          minutagem: '2:15'
        },
        {
          id: 2,
          pergunta: 'Quais documentos são necessários?',
          resposta: 'Os documentos necessários são...',
          minutagem: '5:30'
        }
      ]);
      
      setComentarios([
        {
          id: 1,
          autor: 'João Silva',
          comentario: 'Muito útil este vídeo!',
          data: '2025-01-20T10:00:00',
          aprovado: true
        }
      ]);
      
      setProximosVideos([
        {
          id: 2,
          titulo: 'Upload de documentos',
          ordem: 2,
          assistido: false
        },
        {
          id: 3,
          titulo: 'Gestão fiscal básica',
          ordem: 3,
          assistido: false
        }
      ]);
      
      setAssistido(video?.assistido || false);
      setLoading(false);
    };

    fetchData();
  }, [id]);

  const handleMarcarAssistido = () => {
    setAssistido(true);
    // CL-12: Marcar vídeo como assistido
    // Salvar no backend
  };

  const handleEnviarComentario = async (e) => {
    e.preventDefault();
    if (!novoComentario.trim()) return;

    // CL-11: Enviar comentário (será aprovado depois)
    const comentario = {
      id: Date.now(),
      autor: 'Você',
      comentario: novoComentario,
      data: new Date().toISOString(),
      aprovado: false
    };

    setComentarios(prev => [...prev, comentario]);
    setNovoComentario('');
    alert('Comentário enviado! Aguardando aprovação.');
  };

  if (loading) {
    return (
      <div className="video-cliente-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando vídeo...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="video-cliente-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate('/cliente/treinamentos')}
            >
              Treinamentos
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">{video?.titulo}</span>
          </div>
          <h1 className="page-title">{video?.titulo}</h1>
          <p className="page-subtitle">
            {video?.descricao}
          </p>
        </div>
      </div>

      <div className="video-layout">
        {/* Player e Descrição */}
        <div className="video-main">
          <div className="video-player-container">
            <div className="video-player">
              <div className="video-placeholder">
                <span className="play-icon">▶</span>
                <p className="video-placeholder-text">Player de Vídeo</p>
                <p className="video-duration">{video?.duracao}</p>
              </div>
            </div>
            {!assistido && (
              <button
                className="btn btn-primary btn-assistido"
                onClick={handleMarcarAssistido}
              >
                ✓ Marcar como Assistido
              </button>
            )}
            {assistido && (
              <div className="assistido-badge">
                <span className="badge badge-success">✓ Vídeo Assistido</span>
              </div>
            )}
          </div>

          <div className="video-description">
            <h2 className="description-title">Sobre este vídeo</h2>
            <p className="description-text">{video?.descricao}</p>
          </div>

          {/* FAQs Relacionadas */}
          {faqs.length > 0 && (
            <div className="video-faqs">
              <h2 className="faqs-title">Perguntas Frequentes Relacionadas</h2>
              <div className="faqs-list">
                {faqs.map((faq) => (
                  <div key={faq.id} className="faq-item">
                    <div className="faq-header">
                      <span className="faq-minutagem">⏱️ {faq.minutagem}</span>
                      <h3 className="faq-pergunta">{faq.pergunta}</h3>
                    </div>
                    <p className="faq-resposta">{faq.resposta}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Comentários */}
          <div className="video-comentarios">
            <h2 className="comentarios-title">Comentários</h2>
            <div className="comentarios-list">
              {comentarios.filter(c => c.aprovado).map((comentario) => (
                <div key={comentario.id} className="comentario-item">
                  <div className="comentario-header">
                    <span className="comentario-autor">{comentario.autor}</span>
                    <span className="comentario-data">
                      {new Date(comentario.data).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                  <p className="comentario-texto">{comentario.comentario}</p>
                </div>
              ))}
            </div>
            <form onSubmit={handleEnviarComentario} className="comentario-form">
              <textarea
                className="input"
                value={novoComentario}
                onChange={(e) => setNovoComentario(e.target.value)}
                placeholder="Escreva seu comentário..."
                rows="3"
              />
              <button type="submit" className="btn btn-primary btn-sm">
                Enviar Comentário
              </button>
            </form>
          </div>
        </div>

        {/* Sidebar - Próximos Vídeos */}
        <div className="video-sidebar">
          <h3 className="sidebar-title">Próximos Vídeos</h3>
          <div className="proximos-videos-list">
            {proximosVideos.map((proximo) => (
              <div
                key={proximo.id}
                className="proximo-video-item"
                onClick={() => navigate(`/cliente/video/${proximo.id}`)}
              >
                <div className="proximo-video-numero">#{proximo.ordem}</div>
                <div className="proximo-video-info">
                  <h4 className="proximo-video-titulo">{proximo.titulo}</h4>
                  {proximo.assistido && (
                    <span className="badge badge-success badge-sm">✓ Assistido</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoClientePage;
