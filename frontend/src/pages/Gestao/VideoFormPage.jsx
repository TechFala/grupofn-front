import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { videosService } from '../../services/api';
import './VideoFormPage.css';

const VideoFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id && id !== 'novo';
  const [loading, setLoading] = useState(isEdit);
  
  const [formData, setFormData] = useState({
    titulo: '',
    descricao: '',
    url: '',
    duracao_segundos: '',
    ordem_sequencia: 1,
    exclusivo_cliente: false,
    status: 'ativo'
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEdit && id) {
      const carregarVideo = async () => {
        setLoading(true);
        try {
          const response = await videosService.obter(id);
          const video = response.data.data;
          
          setFormData({
            titulo: video.titulo || '',
            descricao: video.descricao || '',
            url: video.url || '',
            duracao_segundos: video.duracao_segundos || '',
            ordem_sequencia: video.ordem_sequencia || video.ordem || 1,
            exclusivo_cliente: video.exclusivo_cliente || false,
            status: video.status || 'ativo'
          });
        } catch (error) {
          console.error('Erro ao carregar vídeo:', error);
          setErrors({ submit: 'Erro ao carregar vídeo.' });
        } finally {
          setLoading(false);
        }
      };
      carregarVideo();
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : (type === 'number' ? (value ? parseInt(value) : '') : value)
    }));
    
    // Limpar erro do campo
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validarFormulario = () => {
    const newErrors = {};

    if (!formData.titulo.trim()) {
      newErrors.titulo = 'Título é obrigatório';
    }

    if (!formData.url.trim()) {
      newErrors.url = 'URL do vídeo é obrigatória';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validarFormulario()) {
      return;
    }

    setSaving(true);
    setErrors({});
    
    try {
      const videoData = {
        titulo: formData.titulo.trim(),
        descricao: formData.descricao?.trim() || null,
        url: formData.url.trim(),
        duracao_segundos: formData.duracao_segundos ? parseInt(formData.duracao_segundos) : null,
        ordem_sequencia: formData.ordem_sequencia || 1,
        exclusivo_cliente: formData.exclusivo_cliente || false,
        status: formData.status || 'ativo'
      };

      if (isEdit) {
        await videosService.atualizar(id, videoData);
      } else {
        await videosService.criar(videoData);
      }

      navigate('/gestao/videos');
    } catch (error) {
      console.error('Erro ao salvar vídeo:', error);
      setErrors({ 
        submit: error.response?.data?.errors?.[0]?.message || 'Erro ao salvar vídeo. Tente novamente.' 
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="video-form-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando vídeo...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="video-form-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate('/gestao/videos')}
            >
              Vídeos
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">
              {isEdit ? 'Editar Vídeo' : 'Novo Vídeo'}
            </span>
          </div>
          <h1 className="page-title">
            {isEdit ? 'Editar Vídeo' : 'Novo Vídeo'}
          </h1>
        </div>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit} className="video-form">
          <div className="form-section">
            <h3 className="form-section-title">Informações do Vídeo</h3>
            <div className="form-grid">
              <div className="input-group full-width">
                <label htmlFor="titulo" className="label">Título *</label>
                <input
                  type="text"
                  id="titulo"
                  name="titulo"
                  className={`input ${errors.titulo ? 'input-error' : ''}`}
                  value={formData.titulo}
                  onChange={handleChange}
                  placeholder="Ex: Como fazer o primeiro fechamento"
                  required
                  disabled={saving}
                />
                {errors.titulo && (
                  <span className="error-message">{errors.titulo}</span>
                )}
              </div>

              <div className="input-group full-width">
                <label htmlFor="descricao" className="label">Descrição</label>
                <textarea
                  id="descricao"
                  name="descricao"
                  className="input"
                  value={formData.descricao}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Descreva o conteúdo do vídeo..."
                  disabled={saving}
                />
              </div>

              <div className="input-group full-width">
                <label htmlFor="url" className="label">URL do Vídeo *</label>
                <input
                  type="url"
                  id="url"
                  name="url"
                  className={`input ${errors.url ? 'input-error' : ''}`}
                  value={formData.url}
                  onChange={handleChange}
                  placeholder="https://www.youtube.com/watch?v=... ou https://vimeo.com/..."
                  required
                  disabled={saving}
                />
                {errors.url && (
                  <span className="error-message">{errors.url}</span>
                )}
                <p className="input-hint">
                  Cole a URL completa do vídeo (YouTube, Vimeo, etc.)
                </p>
              </div>

              <div className="input-group">
                <label htmlFor="duracao_segundos" className="label">Duração (segundos)</label>
                <input
                  type="number"
                  id="duracao_segundos"
                  name="duracao_segundos"
                  className="input"
                  value={formData.duracao_segundos}
                  onChange={handleChange}
                  placeholder="900"
                  min="0"
                  disabled={saving}
                />
                <p className="input-hint">Duração total do vídeo em segundos</p>
              </div>

              <div className="input-group">
                <label htmlFor="ordem_sequencia" className="label">Ordem na Sequência</label>
                <input
                  type="number"
                  id="ordem_sequencia"
                  name="ordem_sequencia"
                  className="input"
                  value={formData.ordem_sequencia}
                  onChange={handleChange}
                  min="1"
                  disabled={saving}
                />
                <p className="input-hint">Ordem recomendada (Aula 1, 2, 3...)</p>
              </div>

              <div className="input-group">
                <label htmlFor="status" className="label">Status</label>
                <select
                  id="status"
                  name="status"
                  className="input"
                  value={formData.status}
                  onChange={handleChange}
                  disabled={saving}
                >
                  <option value="ativo">Ativo</option>
                  <option value="inativo">Inativo</option>
                </select>
              </div>

              <div className="input-group full-width">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="exclusivo_cliente"
                    checked={formData.exclusivo_cliente}
                    onChange={handleChange}
                    disabled={saving}
                  />
                  <div>
                    <span>Vídeo exclusivo para clientes</span>
                    <p className="input-hint">
                      Se marcado, o vídeo não aparecerá para prospects (usuários não logados)
                    </p>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {errors.submit && (
            <div className="error-message">{errors.submit}</div>
          )}

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => navigate('/gestao/videos')}
              disabled={saving}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={saving}
            >
              {saving ? 'Salvando...' : 'Salvar Vídeo'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default VideoFormPage;
