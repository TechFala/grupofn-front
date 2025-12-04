import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { slidesService } from '../../services/api';
import './SlideFormPage.css';

const SlideFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id && id !== 'novo';
  const [loading, setLoading] = useState(isEdit);
  
  const [formData, setFormData] = useState({
    titulo: '',
    descricao: '',
    imagem_url: '',
    link_destino: '',
    posicao_texto_x: 50,
    posicao_texto_y: 20,
    transparencia: 100,
    cor_fonte: '#FFFFFF',
    cor_fundo: '#000000',
    data_inicio: '',
    data_fim: '',
    permanente: true,
    ordem: 1,
    status: 'ativo'
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (isEdit && id) {
      const carregarSlide = async () => {
        setLoading(true);
        try {
          const response = await slidesService.obter(id);
          const slide = response.data.data;
          
          setFormData({
            titulo: slide.titulo || '',
            descricao: slide.descricao || '',
            imagem_url: slide.imagem_url || '',
            link_destino: slide.link_destino || '',
            posicao_texto_x: slide.posicao_texto_x || 50,
            posicao_texto_y: slide.posicao_texto_y || 20,
            transparencia: slide.transparencia || 100,
            cor_fonte: slide.cor_fonte || '#FFFFFF',
            cor_fundo: slide.cor_fundo || '#000000',
            data_inicio: slide.data_inicio ? slide.data_inicio.split('T')[0] : '',
            data_fim: slide.data_fim ? slide.data_fim.split('T')[0] : '',
            permanente: slide.permanente !== false,
            ordem: slide.ordem || 1,
            status: slide.status || 'ativo'
          });

          if (slide.imagem_url) {
            setPreview(slide.imagem_url);
          }
        } catch (error) {
          console.error('Erro ao carregar slide:', error);
          setErrors({ submit: 'Erro ao carregar slide.' });
        } finally {
          setLoading(false);
        }
      };
      carregarSlide();
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : (type === 'number' ? (value ? parseInt(value) : 0) : value)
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

  const handleImagemChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
        // Para upload real, você precisaria fazer upload para Directus Files primeiro
        // Por enquanto, apenas mostra preview
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUrlChange = (e) => {
    const url = e.target.value;
    setFormData(prev => ({ ...prev, imagem_url: url }));
    if (url) {
      setPreview(url);
    }
  };

  const validarFormulario = () => {
    const newErrors = {};

    if (!formData.titulo.trim()) {
      newErrors.titulo = 'Título é obrigatório';
    }

    if (!formData.imagem_url.trim() && !preview) {
      newErrors.imagem_url = 'Imagem é obrigatória';
    }

    if (!formData.permanente) {
      if (!formData.data_inicio) {
        newErrors.data_inicio = 'Data de início é obrigatória quando não é permanente';
      }
      if (!formData.data_fim) {
        newErrors.data_fim = 'Data de fim é obrigatória quando não é permanente';
      }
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
      const slideData = {
        titulo: formData.titulo.trim(),
        descricao: formData.descricao?.trim() || null,
        imagem_url: formData.imagem_url?.trim() || null,
        link_destino: formData.link_destino?.trim() || null,
        posicao_texto_x: formData.posicao_texto_x || 50,
        posicao_texto_y: formData.posicao_texto_y || 20,
        transparencia: formData.transparencia || 100,
        cor_fonte: formData.cor_fonte || '#FFFFFF',
        cor_fundo: formData.cor_fundo || '#000000',
        data_inicio: formData.permanente ? null : (formData.data_inicio || null),
        data_fim: formData.permanente ? null : (formData.data_fim || null),
        permanente: formData.permanente || false,
        ordem: formData.ordem || 1,
        status: formData.status || 'ativo'
      };

      if (isEdit) {
        await slidesService.atualizar(id, slideData);
      } else {
        await slidesService.criar(slideData);
      }

      navigate('/gestao/slides');
    } catch (error) {
      console.error('Erro ao salvar slide:', error);
      setErrors({ 
        submit: error.response?.data?.errors?.[0]?.message || 'Erro ao salvar slide. Tente novamente.' 
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="slide-form-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando slide...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="slide-form-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate('/gestao/slides')}
            >
              Slides
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">
              {isEdit ? 'Editar Slide' : 'Novo Slide'}
            </span>
          </div>
          <h1 className="page-title">
            {isEdit ? 'Editar Slide/Poster' : 'Novo Slide/Poster'}
          </h1>
        </div>
      </div>

      <div className="slide-form-layout">
        <div className="form-card">
          <form onSubmit={handleSubmit} className="slide-form">
            <div className="form-section">
              <h3 className="form-section-title">Informações Básicas</h3>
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
                    rows={3}
                    placeholder="Descrição do slide..."
                    disabled={saving}
                  />
                </div>

                <div className="input-group full-width">
                  <label htmlFor="imagem_url" className="label">URL da Imagem *</label>
                  <input
                    type="url"
                    id="imagem_url"
                    name="imagem_url"
                    className={`input ${errors.imagem_url ? 'input-error' : ''}`}
                    value={formData.imagem_url}
                    onChange={handleUrlChange}
                    placeholder="https://..."
                    required
                    disabled={saving}
                  />
                  {errors.imagem_url && (
                    <span className="error-message">{errors.imagem_url}</span>
                  )}
                  <p className="input-hint">URL da imagem do slide</p>
                </div>

                <div className="input-group full-width">
                  <label htmlFor="link_destino" className="label">Link de Destino (opcional)</label>
                  <input
                    type="url"
                    id="link_destino"
                    name="link_destino"
                    className="input"
                    value={formData.link_destino}
                    onChange={handleChange}
                    placeholder="https://... ou /rota-interna"
                    disabled={saving}
                  />
                  <p className="input-hint">Link para onde o usuário será redirecionado ao clicar no slide</p>
                </div>

                <div className="input-group">
                  <label htmlFor="ordem" className="label">Ordem</label>
                  <input
                    type="number"
                    id="ordem"
                    name="ordem"
                    className="input"
                    value={formData.ordem}
                    onChange={handleChange}
                    min="1"
                    disabled={saving}
                  />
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
              </div>
            </div>

            <div className="form-section">
              <h3 className="form-section-title">Configuração de Texto</h3>
              <div className="form-grid">
                <div className="input-group">
                  <label htmlFor="posicao_texto_x" className="label">Posição X (%)</label>
                  <input
                    type="number"
                    id="posicao_texto_x"
                    name="posicao_texto_x"
                    className="input"
                    value={formData.posicao_texto_x}
                    onChange={handleChange}
                    min="0"
                    max="100"
                    disabled={saving}
                  />
                </div>
                <div className="input-group">
                  <label htmlFor="posicao_texto_y" className="label">Posição Y (%)</label>
                  <input
                    type="number"
                    id="posicao_texto_y"
                    name="posicao_texto_y"
                    className="input"
                    value={formData.posicao_texto_y}
                    onChange={handleChange}
                    min="0"
                    max="100"
                    disabled={saving}
                  />
                </div>
                <div className="input-group">
                  <label htmlFor="cor_fonte" className="label">Cor da Fonte</label>
                  <input
                    type="color"
                    id="cor_fonte"
                    name="cor_fonte"
                    className="input"
                    value={formData.cor_fonte}
                    onChange={handleChange}
                    disabled={saving}
                  />
                </div>
                <div className="input-group">
                  <label htmlFor="transparencia" className="label">Transparência (%)</label>
                  <input
                    type="number"
                    id="transparencia"
                    name="transparencia"
                    className="input"
                    value={formData.transparencia}
                    onChange={handleChange}
                    min="0"
                    max="100"
                    disabled={saving}
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3 className="form-section-title">Fundo</h3>
              <div className="form-grid">
                <div className="input-group">
                  <label htmlFor="cor_fundo" className="label">Cor de Fundo</label>
                  <input
                    type="color"
                    id="cor_fundo"
                    name="cor_fundo"
                    className="input"
                    value={formData.cor_fundo}
                    onChange={handleChange}
                    disabled={saving}
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3 className="form-section-title">Período de Exibição</h3>
              <div className="form-grid">
                <div className="input-group full-width">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="permanente"
                      checked={formData.permanente}
                      onChange={handleChange}
                      disabled={saving}
                    />
                    <div>
                      <span>Exibição permanente</span>
                      <p className="input-hint">
                        Se marcado, o slide será exibido permanentemente. Se desmarcado, defina as datas de início e fim.
                      </p>
                    </div>
                  </label>
                </div>

                {!formData.permanente && (
                  <>
                    <div className="input-group">
                      <label htmlFor="data_inicio" className="label">Data de Início *</label>
                      <input
                        type="date"
                        id="data_inicio"
                        name="data_inicio"
                        className={`input ${errors.data_inicio ? 'input-error' : ''}`}
                        value={formData.data_inicio}
                        onChange={handleChange}
                        required={!formData.permanente}
                        disabled={saving}
                      />
                      {errors.data_inicio && (
                        <span className="error-message">{errors.data_inicio}</span>
                      )}
                    </div>
                    <div className="input-group">
                      <label htmlFor="data_fim" className="label">Data de Fim *</label>
                      <input
                        type="date"
                        id="data_fim"
                        name="data_fim"
                        className={`input ${errors.data_fim ? 'input-error' : ''}`}
                        value={formData.data_fim}
                        onChange={handleChange}
                        required={!formData.permanente}
                        disabled={saving}
                      />
                      {errors.data_fim && (
                        <span className="error-message">{errors.data_fim}</span>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>

            {errors.submit && (
              <div className="error-message">{errors.submit}</div>
            )}

            <div className="form-actions">
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => navigate('/gestao/slides')}
                disabled={saving}
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={saving}
              >
                {saving ? 'Salvando...' : 'Salvar Slide'}
              </button>
            </div>
          </form>
        </div>

        {/* Preview */}
        {preview && (
          <div className="preview-card">
            <h3 className="preview-title">Preview</h3>
            <div className="preview-container">
              <div
                className="preview-slide"
                style={{
                  backgroundImage: `url(${preview})`,
                  backgroundColor: formData.cor_fundo,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  position: 'relative',
                  minHeight: '300px',
                  width: '100%'
                }}
              >
                <div
                  className="preview-texto"
                  style={{
                    position: 'absolute',
                    left: `${formData.posicao_texto_x}%`,
                    top: `${formData.posicao_texto_y}%`,
                    color: formData.cor_fonte,
                    opacity: formData.transparencia / 100,
                    transform: 'translate(-50%, -50%)',
                    fontSize: '18px',
                    fontWeight: 'bold'
                  }}
                >
                  {formData.titulo || 'Título do Slide'}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SlideFormPage;
