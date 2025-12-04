import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { faqsService, videosService } from '../../services/api';
import './FAQsListPage.css';

const FAQsListPage = () => {
  const navigate = useNavigate();
  const [faqs, setFaqs] = useState([]);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    busca: '',
    video: '',
    status: ''
  });

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Buscar vídeos para o filtro
        const videosRes = await videosService.listar({
          fields: ['id', 'titulo'],
          filter: { status: { _eq: 'ativo' } }
        });
        setVideos(videosRes.data.data || []);

        // Buscar FAQs
        const params = {
          fields: ['*', 'video_id.*'],
          sort: ['ordem', 'id']
        };

        // Adicionar filtros
        const filterConditions = [];
        if (filtros.busca) {
          filterConditions.push({
            _or: [
              { pergunta: { _icontains: filtros.busca } },
              { resposta: { _icontains: filtros.busca } }
            ]
          });
        }
        if (filtros.video) {
          filterConditions.push({ video_id: { _eq: parseInt(filtros.video) } });
        }
        if (filtros.status !== '') {
          filterConditions.push({ ativo: { _eq: filtros.status === 'ativo' } });
        }

        if (filterConditions.length > 0) {
          params.filter = filterConditions.length === 1 
            ? filterConditions[0] 
            : { _and: filterConditions };
        }

        const response = await faqsService.listar(params);
        const data = response.data.data || [];
        setFaqs(data);
      } catch (error) {
        console.error('Erro ao carregar FAQs:', error);
        setFaqs([]);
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

  const handleExcluir = async (id) => {
    if (!window.confirm('Deseja realmente excluir esta FAQ?')) {
      return;
    }

    try {
      await faqsService.deletar(id);
      setFaqs(prev => prev.filter(f => f.id !== id));
    } catch (error) {
      console.error('Erro ao excluir FAQ:', error);
      alert('Erro ao excluir FAQ. Tente novamente.');
    }
  };

  const formatarMinutagem = (minutagem) => {
    if (!minutagem) return null;
    // Se for string no formato "MM:SS" ou número em segundos
    if (typeof minutagem === 'string' && minutagem.includes(':')) {
      return minutagem;
    }
    const segundos = parseInt(minutagem);
    if (isNaN(segundos)) return minutagem;
    const minutos = Math.floor(segundos / 60);
    const segs = segundos % 60;
    return `${String(minutos).padStart(2, '0')}:${String(segs).padStart(2, '0')}`;
  };

  return (
    <div className="faqs-list-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Perguntas Frequentes (FAQs)</h1>
          <p className="page-subtitle">
            Gerencie as perguntas frequentes e suas respostas
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => navigate('/gestao/faqs/novo')}
        >
          + Nova FAQ
        </button>
      </div>

      <div className="filtros-card">
        <div className="filtros-grid">
          <div className="input-group">
            <input
              type="text"
              className="input"
              placeholder="Buscar por pergunta ou resposta..."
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
                <option key={video.id} value={video.id}>
                  {video.titulo}
                </option>
              ))}
            </select>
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

      <div className="faqs-container">
        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando FAQs...</p>
          </div>
        ) : faqs.length === 0 ? (
          <div className="empty-state">
            <p>Nenhuma FAQ encontrada</p>
            <button
              className="btn btn-primary"
              onClick={() => navigate('/gestao/faqs/novo')}
            >
              Criar Primeira FAQ
            </button>
          </div>
        ) : (
          <div className="faqs-lista">
            {faqs.map((faq, index) => (
              <div key={faq.id} className="faq-item">
                <div className="faq-header">
                  <div className="faq-info">
                    <div className="faq-numero">#{faq.ordem || index + 1}</div>
                    <div className="faq-content">
                      <h3 className="faq-pergunta">{faq.pergunta}</h3>
                      <p className="faq-resposta">{faq.resposta || 'Sem resposta cadastrada'}</p>
                      <div className="faq-meta">
                        {faq.video_id && (
                          <span className="faq-video">
                            Vídeo: {typeof faq.video_id === 'object' ? faq.video_id.titulo : 'Vídeo relacionado'}
                            {faq.minutagem && ` (${formatarMinutagem(faq.minutagem)})`}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="faq-status-actions">
                    <span className={`badge badge-${faq.ativo ? 'success' : 'warning'}`}>
                      {faq.ativo ? 'Ativo' : 'Inativo'}
                    </span>
                    <div className="faq-actions">
                      <button
                        className="btn btn-ghost btn-sm"
                        onClick={() => navigate(`/gestao/faqs/${faq.id}`)}
                        title="Editar"
                      >
                        Editar
                      </button>
                      <button
                        className="btn btn-error btn-sm"
                        onClick={() => handleExcluir(faq.id)}
                        title="Excluir"
                      >
                        Excluir
                      </button>
                    </div>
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

export default FAQsListPage;
