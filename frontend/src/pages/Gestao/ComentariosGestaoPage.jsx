import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { comentariosService, videosService } from '../../services/api';
import './ComentariosGestaoPage.css';

const ComentariosGestaoPage = () => {
  const navigate = useNavigate();
  const [comentarios, setComentarios] = useState([]);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    busca: '',
    video: '',
    status: 'pendente'
  });

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Buscar vídeos para o filtro
        const videosResponse = await videosService.listar({
          fields: ['id', 'titulo']
        });
        setVideos(videosResponse.data.data || []);
        
        // Buscar comentários
        const filter = {};
        if (filtros.status) {
          filter.status = { _eq: filtros.status };
        }
        if (filtros.video) {
          filter.video_id = { _eq: parseInt(filtros.video) };
        }
        
        const comentariosResponse = await comentariosService.listar({
          fields: ['id', 'video_id', 'usuario_id', 'comentario', 'status', 'date_created'],
          filter: Object.keys(filter).length > 0 ? filter : undefined,
          sort: ['-date_created']
        });
        
        const comentariosData = comentariosResponse.data.data || [];
        
        // Enriquecer com dados do vídeo
        const comentariosCompletos = comentariosData.map(comentario => {
          const video = videosResponse.data.data?.find(v => v.id === comentario.video_id);
          return {
            ...comentario,
            video: video?.titulo || 'Vídeo não encontrado',
            autor: comentario.usuario_id || 'Usuário',
            data: comentario.date_created
          };
        });
        
        setComentarios(comentariosCompletos);
      } catch (error) {
        console.error('Erro ao carregar comentários:', error);
        setComentarios([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [filtros.status, filtros.video]);

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAprovar = async (comentarioId) => {
    try {
      await comentariosService.atualizar(comentarioId, { status: 'aprovado' });
      setComentarios(prev =>
        prev.map(com =>
          com.id === comentarioId ? { ...com, status: 'aprovado' } : com
        )
      );
    } catch (error) {
      console.error('Erro ao aprovar comentário:', error);
      alert('Erro ao aprovar comentário');
    }
  };

  const handleReprovar = async (comentarioId) => {
    try {
      await comentariosService.atualizar(comentarioId, { status: 'reprovado' });
      setComentarios(prev =>
        prev.map(com =>
          com.id === comentarioId ? { ...com, status: 'reprovado' } : com
        )
      );
    } catch (error) {
      console.error('Erro ao reprovar comentário:', error);
      alert('Erro ao reprovar comentário');
    }
  };

  const comentariosFiltrados = comentarios.filter(com => {
    if (filtros.status && com.status !== filtros.status) return false;
    if (filtros.video && com.videoId.toString() !== filtros.video) return false;
    if (filtros.busca && !com.comentario.toLowerCase().includes(filtros.busca.toLowerCase()) &&
        !com.autor.toLowerCase().includes(filtros.busca.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="comentarios-gestao-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Gestão de Comentários</h1>
          <p className="page-subtitle">
            Aprove ou reprove comentários em vídeos de treinamento
          </p>
        </div>
      </div>

      <div className="filtros-card">
        <div className="filtros-grid">
          <div className="input-group">
            <input
              type="text"
              className="input"
              placeholder="Buscar por autor, comentário..."
              value={filtros.busca}
              onChange={(e) => handleFiltroChange('busca', e.target.value)}
            />
          </div>
          <div className="input-group">
            <select
              className="input"
              value={filtros.video}
              onChange={(e) => handleFiltroChange('video', e.target.value)}
            >
              <option value="">Todos os vídeos</option>
              {videos.map(video => (
                <option key={video.id} value={video.id}>{video.titulo}</option>
              ))}
            </select>
          </div>
          <div className="input-group">
            <select
              className="input"
              value={filtros.status}
              onChange={(e) => handleFiltroChange('status', e.target.value)}
            >
              <option value="pendente">Pendentes</option>
              <option value="aprovado">Aprovados</option>
              <option value="reprovado">Reprovados</option>
              <option value="">Todos</option>
            </select>
          </div>
        </div>
      </div>

      <div className="comentarios-container">
        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando comentários...</p>
          </div>
        ) : comentariosFiltrados.length === 0 ? (
          <div className="empty-state">
            <p>Nenhum comentário encontrado</p>
          </div>
        ) : (
          <div className="comentarios-lista">
            {comentariosFiltrados.map((comentario) => (
              <div key={comentario.id} className="comentario-card">
                <div className="comentario-header">
                  <div className="comentario-info">
                    <h3 className="comentario-video">{comentario.video}</h3>
                    <div className="comentario-meta">
                      <span className="comentario-autor">
                        <strong>Autor:</strong> {comentario.autor}
                      </span>
                      <span className="comentario-data">
                        {new Date(comentario.data).toLocaleDateString('pt-BR', {
                          day: '2-digit',
                          month: '2-digit',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                  </div>
                  <div className="comentario-status">
                    <span className={`badge badge-${comentario.status === 'aprovado' ? 'success' : comentario.status === 'reprovado' ? 'error' : 'warning'}`}>
                      {comentario.status === 'pendente' ? 'Pendente' :
                       comentario.status === 'aprovado' ? 'Aprovado' : 'Reprovado'}
                    </span>
                  </div>
                </div>
                <div className="comentario-conteudo">
                  <p className="comentario-texto">{comentario.comentario}</p>
                </div>
                {comentario.status === 'pendente' && (
                  <div className="comentario-actions">
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => handleAprovar(comentario.id)}
                      title="Aprovar comentário"
                    >
                      ✓ Aprovar
                    </button>
                    <button
                      className="btn btn-error btn-sm"
                      onClick={() => handleReprovar(comentario.id)}
                      title="Reprovar comentário"
                    >
                      × Reprovar
                    </button>
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => navigate(`/gestao/treinamentos/videos/${comentario.video_id}`)}
                      title="Ver vídeo"
                    >
                      Ver Vídeo
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ComentariosGestaoPage;


