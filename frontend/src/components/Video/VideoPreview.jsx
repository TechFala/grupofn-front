import React, { useState, useCallback, useEffect } from 'react';
import './VideoPreview.css';

const VideoPreview = ({ video, onOpenModal, thumbnail }) => {
  const [isHovering, setIsHovering] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [isBlurred, setIsBlurred] = useState(true);

  const handleMouseEnter = useCallback(() => {
    setIsHovering(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovering(false);
  }, []);

  const handleClick = useCallback(() => {
    if (onOpenModal) {
      onOpenModal();
    }
  }, [onOpenModal]);

  // Gerar URL do vídeo do YouTube para preview
  const getVideoPreviewUrl = () => {
    if (!video?.url) return '';
    
    let videoId = '';
    if (video.url.includes('youtube.com/embed/')) {
      videoId = video.url.split('/embed/')[1].split('?')[0];
    } else if (video.url.includes('youtube.com/watch?v=')) {
      videoId = video.url.split('v=')[1].split('&')[0];
    } else if (video.url.includes('youtu.be/')) {
      videoId = video.url.split('youtu.be/')[1].split('?')[0];
    }
    
    if (videoId) {
      // Autoplay, muted, loop, no controls, modest branding
      return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&modestbranding=1&showinfo=0&rel=0&iv_load_policy=3&disablekb=1&playsinline=1`;
    }
    
    return '';
  };

  const embedUrl = getVideoPreviewUrl();

  useEffect(() => {
    if (embedUrl) {
      const timer = setTimeout(() => {
        setShowVideo(true);
        const blurTimer = setTimeout(() => {
          setIsBlurred(false);
        }, 2000); // Remove blur after 2 seconds
        return () => clearTimeout(blurTimer);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [embedUrl]);

  if (!video) {
    return null;
  }

  return (
    <div
      className="video-preview-container"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-label={`Abrir vídeo: ${video?.titulo || 'Vídeo'}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      <div className="video-preview-wrapper">
        {/* Preview do vídeo */}
        {showVideo && embedUrl ? (
          <div className={`video-preview-video ${isBlurred ? 'blur-active' : ''}`}>
            <iframe
              src={embedUrl}
              title={video?.titulo || 'Preview do vídeo'}
              frameBorder="0"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="video-preview-iframe"
              loading="lazy"
            ></iframe>
          </div>
        ) : (
          <div className="video-preview-placeholder">
            <p>Carregando vídeo...</p>
          </div>
        )}

        {/* Ícone de play fixo */}
        <div className={`video-preview-play-icon ${isHovering ? 'visible' : ''}`}>
          <svg className="play-icon-svg" viewBox="0 0 8 11" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill="currentColor" d="M8 5.5.5 10.263V.737L8 5.5Z"></path>
          </svg>
        </div>

        {/* Overlay escuro no hover */}
        <div className={`video-preview-overlay ${isHovering ? 'active' : ''}`}></div>
      </div>
    </div>
  );
};

export default VideoPreview;
