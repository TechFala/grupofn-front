import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { notificacoesService } from '../../services/api';
import './NotificacaoFormPage.css';

const NotificacaoFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id && id !== 'novo';
  const [loading, setLoading] = useState(isEdit);
  
  const [formData, setFormData] = useState({
    titulo: '',
    mensagem: '',
    tipo_destinatario: 'todos',
    cnae_filtro: '',
    regime_filtro: '',
    envio_imediato: true,
    status: 'rascunho'
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEdit && id) {
      const carregarNotificacao = async () => {
        setLoading(true);
        try {
          const response = await notificacoesService.obter(id);
          const notificacao = response.data.data;
          
          setFormData({
            titulo: notificacao.titulo || '',
            mensagem: notificacao.mensagem || '',
            tipo_destinatario: notificacao.tipo_destinatario || 'todos',
            cnae_filtro: notificacao.cnae_filtro || '',
            regime_filtro: notificacao.regime_filtro || '',
            envio_imediato: notificacao.envio_imediato !== false,
            status: notificacao.status || 'rascunho'
          });
        } catch (error) {
          console.error('Erro ao carregar notificação:', error);
          setErrors({ submit: 'Erro ao carregar notificação.' });
        } finally {
          setLoading(false);
        }
      };
      carregarNotificacao();
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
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

    if (!formData.mensagem.trim()) {
      newErrors.mensagem = 'Mensagem é obrigatória';
    }

    if (formData.tipo_destinatario === 'cnae' && !formData.cnae_filtro.trim()) {
      newErrors.cnae_filtro = 'CNAE é obrigatório quando tipo é CNAE';
    }

    if (formData.tipo_destinatario === 'regime' && !formData.regime_filtro) {
      newErrors.regime_filtro = 'Regime tributário é obrigatório quando tipo é Regime';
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
      const notificacaoData = {
        titulo: formData.titulo.trim(),
        mensagem: formData.mensagem.trim(),
        tipo_destinatario: formData.tipo_destinatario,
        cnae_filtro: formData.tipo_destinatario === 'cnae' ? formData.cnae_filtro.trim() : null,
        regime_filtro: formData.tipo_destinatario === 'regime' ? formData.regime_filtro : null,
        envio_imediato: formData.envio_imediato,
        status: formData.status
      };

      if (isEdit) {
        await notificacoesService.atualizar(id, notificacaoData);
      } else {
        await notificacoesService.criar(notificacaoData);
      }

      navigate('/gestao/notificacoes');
    } catch (error) {
      console.error('Erro ao salvar notificação:', error);
      setErrors({ 
        submit: error.response?.data?.errors?.[0]?.message || 'Erro ao salvar notificação. Tente novamente.' 
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="notificacao-form-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando notificação...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="notificacao-form-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate('/gestao/notificacoes')}
            >
              Notificações
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">
              {isEdit ? 'Editar Notificação' : 'Nova Notificação'}
            </span>
          </div>
          <h1 className="page-title">
            {isEdit ? 'Editar Notificação' : 'Nova Notificação'}
          </h1>
        </div>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit} className="notificacao-form">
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
                  placeholder="Digite o título da notificação"
                  required
                  disabled={saving}
                />
                {errors.titulo && (
                  <span className="error-message">{errors.titulo}</span>
                )}
              </div>

              <div className="input-group full-width">
                <label htmlFor="mensagem" className="label">Mensagem *</label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  className={`input ${errors.mensagem ? 'input-error' : ''}`}
                  value={formData.mensagem}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Digite a mensagem da notificação"
                  required
                  disabled={saving}
                />
                {errors.mensagem && (
                  <span className="error-message">{errors.mensagem}</span>
                )}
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
                  <option value="rascunho">Rascunho</option>
                  <option value="agendada">Agendada</option>
                  <option value="enviada">Enviada</option>
                </select>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3 className="form-section-title">Destinatários</h3>
            <div className="form-grid">
              <div className="input-group">
                <label htmlFor="tipo_destinatario" className="label">Tipo de Destinatários *</label>
                <select
                  id="tipo_destinatario"
                  name="tipo_destinatario"
                  className="input"
                  value={formData.tipo_destinatario}
                  onChange={handleChange}
                  required
                  disabled={saving}
                >
                  <option value="todos">Todos os clientes</option>
                  <option value="cnae">Clientes com CNAE específico</option>
                  <option value="regime">Clientes com Regime Tributário específico</option>
                </select>
              </div>

              {formData.tipo_destinatario === 'cnae' && (
                <div className="input-group">
                  <label htmlFor="cnae_filtro" className="label">CNAE *</label>
                  <input
                    type="text"
                    id="cnae_filtro"
                    name="cnae_filtro"
                    className={`input ${errors.cnae_filtro ? 'input-error' : ''}`}
                    value={formData.cnae_filtro}
                    onChange={handleChange}
                    placeholder="Ex: 6201-5/00"
                    required={formData.tipo_destinatario === 'cnae'}
                    disabled={saving}
                  />
                  {errors.cnae_filtro && (
                    <span className="error-message">{errors.cnae_filtro}</span>
                  )}
                </div>
              )}

              {formData.tipo_destinatario === 'regime' && (
                <div className="input-group">
                  <label htmlFor="regime_filtro" className="label">Regime Tributário *</label>
                  <select
                    id="regime_filtro"
                    name="regime_filtro"
                    className={`input ${errors.regime_filtro ? 'input-error' : ''}`}
                    value={formData.regime_filtro}
                    onChange={handleChange}
                    required={formData.tipo_destinatario === 'regime'}
                    disabled={saving}
                  >
                    <option value="">Selecione</option>
                    <option value="simples">Simples Nacional</option>
                    <option value="presumido">Lucro Presumido</option>
                    <option value="real">Lucro Real</option>
                  </select>
                  {errors.regime_filtro && (
                    <span className="error-message">{errors.regime_filtro}</span>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="form-section">
            <h3 className="form-section-title">Configuração de Envio</h3>
            <div className="form-grid">
              <div className="input-group full-width">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="envio_imediato"
                    checked={formData.envio_imediato}
                    onChange={handleChange}
                    disabled={saving}
                  />
                  <div>
                    <span>Enviar imediatamente</span>
                    <p className="input-hint">
                      Se marcado, a notificação será enviada assim que for salva. 
                      Se desmarcado, será salva como rascunho ou agendada.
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
              onClick={() => navigate('/gestao/notificacoes')}
              disabled={saving}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={saving}
            >
              {saving ? 'Salvando...' : 'Salvar Notificação'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NotificacaoFormPage;
