import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { faqsService, videosService } from '../../services/api';
import './FAQFormPage.css';

const FAQFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id && id !== 'novo';
  const [loading, setLoading] = useState(isEdit);
  const [videosDisponiveis, setVideosDisponiveis] = useState([]);
  
  const [formData, setFormData] = useState({
    pergunta: '',
    resposta: '',
    video_id: null,
    minutagem: '',
    ativo: true
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const carregarDados = async () => {
      // Carregar vídeos disponíveis
      try {
        const videosRes = await videosService.listar({
          fields: ['id', 'titulo'],
          filter: { status: { _eq: 'ativo' } },
          sort: ['titulo']
        });
        setVideosDisponiveis(videosRes.data.data || []);
      } catch (error) {
        console.error('Erro ao carregar vídeos:', error);
      }

      // Carregar FAQ se estiver editando
      if (isEdit && id) {
        setLoading(true);
        try {
          const response = await faqsService.obter(id);
          const faq = response.data.data;
          
          setFormData({
            pergunta: faq.pergunta || '',
            resposta: faq.resposta || '',
            video_id: faq.video_id || null,
            minutagem: faq.minutagem || '',
            ativo: faq.ativo !== false
          });
        } catch (error) {
          console.error('Erro ao carregar FAQ:', error);
          setErrors({ submit: 'Erro ao carregar FAQ.' });
        } finally {
          setLoading(false);
        }
      }
    };

    carregarDados();
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : (name === 'video_id' ? (value ? parseInt(value) : null) : value)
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

    if (!formData.pergunta.trim()) {
      newErrors.pergunta = 'Pergunta é obrigatória';
    }

    if (!formData.resposta.trim()) {
      newErrors.resposta = 'Resposta é obrigatória';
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
      const faqData = {
        pergunta: formData.pergunta.trim(),
        resposta: formData.resposta.trim(),
        video_id: formData.video_id || null,
        minutagem: formData.minutagem?.trim() || null,
        ativo: formData.ativo !== false
      };

      if (isEdit) {
        await faqsService.atualizar(id, faqData);
      } else {
        await faqsService.criar(faqData);
      }

      navigate('/gestao/faqs');
    } catch (error) {
      console.error('Erro ao salvar FAQ:', error);
      setErrors({ 
        submit: error.response?.data?.errors?.[0]?.message || 'Erro ao salvar FAQ. Tente novamente.' 
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="faq-form-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando FAQ...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="faq-form-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate('/gestao/faqs')}
            >
              FAQs
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">
              {isEdit ? 'Editar FAQ' : 'Nova FAQ'}
            </span>
          </div>
          <h1 className="page-title">
            {isEdit ? 'Editar Pergunta Frequente' : 'Nova Pergunta Frequente'}
          </h1>
        </div>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit} className="faq-form">
          <div className="form-section">
            <h3 className="form-section-title">Informações da FAQ</h3>
            <div className="form-grid">
              <div className="input-group full-width">
                <label htmlFor="pergunta" className="label">Pergunta *</label>
                <input
                  type="text"
                  id="pergunta"
                  name="pergunta"
                  className={`input ${errors.pergunta ? 'input-error' : ''}`}
                  value={formData.pergunta}
                  onChange={handleChange}
                  placeholder="Digite a pergunta..."
                  required
                  disabled={saving}
                />
                {errors.pergunta && (
                  <span className="error-message">{errors.pergunta}</span>
                )}
              </div>

              <div className="input-group full-width">
                <label htmlFor="resposta" className="label">Resposta *</label>
                <textarea
                  id="resposta"
                  name="resposta"
                  className={`input ${errors.resposta ? 'input-error' : ''}`}
                  value={formData.resposta}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Digite a resposta..."
                  required
                  disabled={saving}
                />
                {errors.resposta && (
                  <span className="error-message">{errors.resposta}</span>
                )}
              </div>

              <div className="input-group">
                <label htmlFor="video_id" className="label">Vídeo Relacionado (opcional)</label>
                <select
                  id="video_id"
                  name="video_id"
                  className="input"
                  value={formData.video_id || ''}
                  onChange={handleChange}
                  disabled={saving}
                >
                  <option value="">Nenhum vídeo</option>
                  {videosDisponiveis.map(video => (
                    <option key={video.id} value={video.id}>
                      {video.titulo}
                    </option>
                  ))}
                </select>
                <p className="input-hint">
                  Selecione um vídeo relacionado a esta pergunta
                </p>
              </div>

              {formData.video_id && (
                <div className="input-group">
                  <label htmlFor="minutagem" className="label">Minutagem no Vídeo</label>
                  <input
                    type="text"
                    id="minutagem"
                    name="minutagem"
                    className="input"
                    value={formData.minutagem}
                    onChange={handleChange}
                    placeholder="5:30 ou 330 (segundos)"
                    disabled={saving}
                  />
                  <p className="input-hint">
                    Em qual momento do vídeo esta pergunta é respondida (formato MM:SS ou segundos)
                  </p>
                </div>
              )}

              <div className="input-group full-width">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="ativo"
                    checked={formData.ativo}
                    onChange={handleChange}
                    disabled={saving}
                  />
                  <div>
                    <span>FAQ ativa</span>
                    <p className="input-hint">
                      Se desmarcado, a FAQ não será exibida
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
              onClick={() => navigate('/gestao/faqs')}
              disabled={saving}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={saving}
            >
              {saving ? 'Salvando...' : 'Salvar FAQ'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FAQFormPage;
