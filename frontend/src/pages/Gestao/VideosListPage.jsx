import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { videosService } from '../../services/api';
import './VideosListPage.css';

const VideosListPage = () => {
  const navigate = useNavigate();
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    busca: '',
    status: '',
    exclusivoCliente: ''
  });

  useEffect(() => {
    const fetchVideos = async () => {
      setLoading(true);
      try {
        const params = {
          fields: ['*', 'criado_por.*'],
          sort: ['ordem_sequencia', 'ordem', 'titulo']
        };

        // Adicionar filtros
        const filterConditions = [];
        if (filtros.busca) {
          filterConditions.push({
            _or: [
              { titulo: { _icontains: filtros.busca } },
              { descricao: { _icontains: filtros.busca } }
            ]
          });
        }
        if (filtros.status) {
          filterConditions.push({ status: { _eq: filtros.status } });
        }
        if (filtros.exclusivoCliente) {
          filterConditions.push({ exclusivo_cliente: { _eq: filtros.exclusivoCliente === 'true' } });
        }

        if (filterConditions.length > 0) {
          params.filter = filterConditions.length === 1 
            ? filterConditions[0] 
            : { _and: filterConditions };
        }

        const response = await videosService.listar(params);
        const data = response.data.data || [];
        setVideos(data);
      } catch (error) {
        console.error('Erro ao carregar vídeos:', error);
        setVideos([]);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, [filtros]);

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleExcluir = async (id) => {
    if (!window.confirm('Deseja realmente excluir este vídeo?')) {
      return;
    }

    try {
      await videosService.deletar(id);
      setVideos(prev => prev.filter(v => v.id !== id));
    } catch (error) {
      console.error('Erro ao excluir vídeo:', error);
      alert('Erro ao excluir vídeo. Tente novamente.');
    }
  };

  const formatarDuracao = (segundos) => {
    if (!segundos) return '00:00';
    const minutos = Math.floor(segundos / 60);
    const segs = segundos % 60;
    return `${String(minutos).padStart(2, '0')}:${String(segs).padStart(2, '0')}`;
  };

  return (
    <div className="videos-list-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Gestão de Vídeos</h1>
          <p className="page-subtitle">
            Gerencie os vídeos de treinamento da plataforma
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => navigate('/gestao/videos/novo')}
        >
          + Novo Vídeo
        </button>
      </div>

      <div className="filtros-card">
        <div className="filtros-grid">
          <div className="input-group">
            <input
              type="text"
              className="input"
              placeholder="Buscar por título ou descrição..."
              value={filtros.busca}
              onChange={(e) => handleFiltroChange('busca', e.target.value)}
            />
          </div>
          <div className="input-group">
            <select
              className="input"
              value={filtros.status}
              onChange={(e) => handleFiltroChange('status', e.target.value)}
            >
              <option value="">Todos os status</option>
              <option value="ativo">Ativo</option>
              <option value="inativo">Inativo</option>
            </select>
          </div>
          <div className="input-group">
            <select
              className="input"
              value={filtros.exclusivoCliente}
              onChange={(e) => handleFiltroChange('exclusivoCliente', e.target.value)}
            >
              <option value="">Todos os vídeos</option>
              <option value="true">Exclusivo Cliente</option>
              <option value="false">Público</option>
            </select>
          </div>
        </div>
      </div>

      <div className="videos-container">
        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando vídeos...</p>
          </div>
        ) : videos.length === 0 ? (
          <div className="empty-state">
            <p>Nenhum vídeo encontrado</p>
            <button
              className="btn btn-primary"
              onClick={() => navigate('/gestao/videos/novo')}
            >
              Criar Primeiro Vídeo
            </button>
          </div>
        ) : (
          <div className="videos-grid">
            {videos.map((video) => (
              <div key={video.id} className="video-card">
                <div className="video-thumbnail">
                  <div className="video-placeholder">
                    <span className="play-icon">▶</span>
                  </div>
                  {video.duracao_segundos && (
                    <div className="video-duration">
                      {formatarDuracao(video.duracao_segundos)}
                    </div>
                  )}
                </div>
                <div className="video-content">
                  <div className="video-header">
                    <h3 className="video-titulo">{video.titulo}</h3>
                    <div className="video-badges">
                      {video.exclusivo_cliente && (
                        <span className="badge badge-info badge-sm">Exclusivo Cliente</span>
                      )}
                      <span className={`badge badge-${video.status === 'ativo' ? 'success' : 'warning'} badge-sm`}>
                        {video.status === 'ativo' ? 'Ativo' : 'Inativo'}
                      </span>
                    </div>
                  </div>
                  <p className="video-descricao">{video.descricao || 'Sem descrição'}</p>
                  <div className="video-meta">
                    {video.ordem_sequencia && (
                      <span className="video-info">Ordem: #{video.ordem_sequencia}</span>
                    )}
                    <span className="video-info">{video.visualizacoes || 0} visualizações</span>
                  </div>
                  <div className="video-actions">
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => navigate(`/gestao/videos/${video.id}`)}
                    >
                      Editar
                    </button>
                    <button
                      className="btn btn-error btn-sm"
                      onClick={() => handleExcluir(video.id)}
                    >
                      Excluir
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default VideosListPage;
