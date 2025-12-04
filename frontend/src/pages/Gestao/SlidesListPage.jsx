import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { slidesService } from '../../services/api';
import './SlidesListPage.css';

const SlidesListPage = () => {
  const navigate = useNavigate();
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    busca: '',
    status: ''
  });

  useEffect(() => {
    const fetchSlides = async () => {
      setLoading(true);
      try {
        const params = {
          fields: ['*', 'criado_por.*'],
          sort: ['ordem', '-data_criacao']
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

        if (filterConditions.length > 0) {
          params.filter = filterConditions.length === 1 
            ? filterConditions[0] 
            : { _and: filterConditions };
        }

        const response = await slidesService.listar(params);
        const data = response.data.data || [];
        setSlides(data);
      } catch (error) {
        console.error('Erro ao carregar slides:', error);
        setSlides([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSlides();
  }, [filtros]);

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleExcluir = async (id) => {
    if (!window.confirm('Deseja realmente excluir este slide?')) {
      return;
    }

    try {
      await slidesService.deletar(id);
      setSlides(prev => prev.filter(s => s.id !== id));
    } catch (error) {
      console.error('Erro ao excluir slide:', error);
      alert('Erro ao excluir slide. Tente novamente.');
    }
  };

  const isAtivo = (slide) => {
    if (!slide.status || slide.status !== 'ativo') return false;
    if (slide.permanente) return true;
    
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    
    if (slide.data_inicio) {
      const inicio = new Date(slide.data_inicio);
      inicio.setHours(0, 0, 0, 0);
      if (hoje < inicio) return false;
    }
    
    if (slide.data_fim) {
      const fim = new Date(slide.data_fim);
      fim.setHours(23, 59, 59, 999);
      if (hoje > fim) return false;
    }
    
    return true;
  };

  return (
    <div className="slides-list-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Gestão de Slides/Posters</h1>
          <p className="page-subtitle">
            Gerencie os slides e posters exibidos na plataforma
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => navigate('/gestao/slides/novo')}
        >
          + Novo Slide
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
        </div>
      </div>

      <div className="slides-container">
        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando slides...</p>
          </div>
        ) : slides.length === 0 ? (
          <div className="empty-state">
            <p>Nenhum slide encontrado</p>
            <button
              className="btn btn-primary"
              onClick={() => navigate('/gestao/slides/novo')}
            >
              Criar Primeiro Slide
            </button>
          </div>
        ) : (
          <div className="slides-grid">
            {slides.map((slide) => (
              <div key={slide.id} className="slide-card">
                <div className="slide-preview">
                  {slide.imagem_url ? (
                    <img src={slide.imagem_url} alt={slide.titulo} className="slide-image" />
                  ) : (
                    <div className="slide-placeholder">
                      <span className="slide-icon">Imagem</span>
                      <p className="slide-preview-text">Preview do Slide</p>
                    </div>
                  )}
                </div>
                <div className="slide-content">
                  <div className="slide-header">
                    <h3 className="slide-titulo">{slide.titulo}</h3>
                    <div className="slide-badges">
                      {isAtivo(slide) ? (
                        <span className="badge badge-success badge-sm">Em Exibição</span>
                      ) : (
                        <span className={`badge badge-${slide.status === 'ativo' ? 'warning' : 'secondary'} badge-sm`}>
                          {slide.status === 'ativo' ? 'Fora do Período' : 'Inativo'}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="slide-descricao">{slide.descricao || 'Sem descrição'}</p>
                  <div className="slide-meta">
                    <div className="slide-periodo">
                      <span className="meta-label">Período:</span>
                      <span className="meta-value">
                        {slide.permanente ? (
                          'Permanente'
                        ) : (
                          <>
                            {slide.data_inicio 
                              ? new Date(slide.data_inicio).toLocaleDateString('pt-BR')
                              : 'Sem início'} até{' '}
                            {slide.data_fim 
                              ? new Date(slide.data_fim).toLocaleDateString('pt-BR')
                              : 'Sem fim'}
                          </>
                        )}
                      </span>
                    </div>
                    {slide.link_destino && (
                      <div className="slide-link">
                        <span className="meta-label">Link:</span>
                        <span className="meta-value">{slide.link_destino}</span>
                      </div>
                    )}
                  </div>
                  <div className="slide-actions">
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => navigate(`/gestao/slides/${slide.id}`)}
                    >
                      Editar
                    </button>
                    <button
                      className="btn btn-error btn-sm"
                      onClick={() => handleExcluir(slide.id)}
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

export default SlidesListPage;
