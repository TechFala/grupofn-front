import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import './VideoModal.css';

const VideoModal = ({ video, isOpen, onClose }) => {
  useEffect(() => {
    // Prevenir scroll do body quando modal está aberto
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Fechar modal com ESC
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen || !video) return null;

  // Garantir que a URL do YouTube está no formato correto para autoplay
  const getVideoUrl = (url) => {
    if (!url) return '';
    
    // Se já é embed, adicionar autoplay
    if (url.includes('youtube.com/embed/')) {
      const videoId = url.split('/embed/')[1].split('?')[0];
      return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&showinfo=0&controls=1&playsinline=1`;
    }
    
    // Se é watch, converter para embed
    if (url.includes('youtube.com/watch?v=')) {
      const videoId = url.split('v=')[1].split('&')[0];
      return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&showinfo=0&controls=1&playsinline=1`;
    }
    
    return url;
  };

  return (
    <div className="video-modal-overlay" onClick={onClose}>
      <div className="video-modal-container" onClick={(e) => e.stopPropagation()}>
        <button 
          className="video-modal-close"
          onClick={onClose}
          aria-label="Fechar modal"
        >
          <X size={24} />
        </button>
        
        <div className="video-modal-content">
          <div className="video-modal-player-wrapper">
            <iframe
              className="video-modal-player"
              src={getVideoUrl(video.url)}
              title={video.titulo}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
          
          <div className="video-modal-info">
            <h2 className="video-modal-title">{video.titulo}</h2>
            {video.descricao && (
              <p className="video-modal-description">{video.descricao}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoModal;

