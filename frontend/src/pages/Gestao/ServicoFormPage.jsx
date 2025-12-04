import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { servicosService } from '../../services/api';
import './ServicoFormPage.css';

const ServicoFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;
  
  const [formData, setFormData] = useState({
    nome: '',
    subtitulo: '',
    descricao: '',
    url: '',
    imagem: null,
    sobre_servico: '',
    conteudo_completo: '',
    caracteristicas: [],
    beneficios: [],
    cta_titulo: '',
    cta_texto: '',
    ordem: 0,
    status: 'ativo',
    destaque: false
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(isEdit);

  useEffect(() => {
    if (isEdit) {
      fetchServico();
    }
  }, [id, isEdit]);

  const fetchServico = async () => {
    setLoading(true);
    try {
      const res = await servicosService.obter(id);
      if (res.data.data) {
        const data = res.data.data;
        setFormData({
          nome: data.nome || '',
          subtitulo: data.subtitulo || '',
          descricao: data.descricao || '',
          url: data.url || '',
          imagem: data.imagem || null,
          sobre_servico: data.sobre_servico || '',
          conteudo_completo: data.conteudo_completo || '',
          caracteristicas: Array.isArray(data.caracteristicas) ? data.caracteristicas : [],
          beneficios: Array.isArray(data.beneficios) ? data.beneficios : [],
          cta_titulo: data.cta_titulo || '',
          cta_texto: data.cta_texto || '',
          ordem: data.ordem || 0,
          status: data.status || 'ativo',
          destaque: data.destaque || false
        });
      }
    } catch (error) {
      console.error('Erro ao carregar serviço:', error);
      setErrors({ submit: 'Erro ao carregar serviço.' });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : (type === 'number' ? parseInt(value) || 0 : value)
    }));
  };

  const handleArrayChange = (field, index, key, value) => {
    setFormData(prev => {
      const newArray = [...prev[field]];
      newArray[index] = { ...newArray[index], [key]: value };
      return { ...prev, [field]: newArray };
    });
  };

  const addArrayItem = (field) => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], { titulo: '', descricao: '' }]
    }));
  };

  const removeArrayItem = (field, index) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrors({});
    
    try {
      const dataToSave = {
        ...formData,
        imagem: formData.imagem || null
      };

      if (isEdit) {
        await servicosService.atualizar(id, dataToSave);
      } else {
        await servicosService.criar(dataToSave);
      }
      
      navigate('/gestao/servicos');
    } catch (error) {
      console.error('Erro ao salvar serviço:', error);
      setErrors({ submit: 'Erro ao salvar serviço. Verifique os dados e tente novamente.' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="servico-form-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando serviço...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="servico-form-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate('/gestao/servicos')}
            >
              Serviços
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">
              {isEdit ? 'Editar Serviço' : 'Novo Serviço'}
            </span>
          </div>
          <h1 className="page-title">
            {isEdit ? 'Editar Serviço' : 'Novo Serviço'}
          </h1>
        </div>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit} className="servico-form">
          <div className="form-section">
            <h3 className="form-section-title">Informações Básicas</h3>
            <div className="form-grid">
              <div className="input-group full-width">
                <label htmlFor="nome" className="label">Nome do Serviço *</label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  className="input"
                  value={formData.nome}
                  onChange={handleChange}
                  required
                  disabled={saving}
                />
              </div>

              <div className="input-group full-width">
                <label htmlFor="subtitulo" className="label">Subtítulo</label>
                <input
                  type="text"
                  id="subtitulo"
                  name="subtitulo"
                  className="input"
                  value={formData.subtitulo}
                  onChange={handleChange}
                  disabled={saving}
                  placeholder="Aparece abaixo do nome na página do serviço"
                />
              </div>

              <div className="input-group full-width">
                <label htmlFor="descricao" className="label">Descrição Curta</label>
                <textarea
                  id="descricao"
                  name="descricao"
                  className="input"
                  value={formData.descricao}
                  onChange={handleChange}
                  rows={3}
                  disabled={saving}
                  placeholder="Descrição que aparece nos cards de serviços"
                />
              </div>

              <div className="input-group">
                <label htmlFor="url" className="label">URL *</label>
                <input
                  type="text"
                  id="url"
                  name="url"
                  className="input"
                  value={formData.url}
                  onChange={handleChange}
                  required
                  disabled={saving}
                  placeholder="/servicos/consultoria"
                />
                <p className="input-hint">URL da página do serviço (ex: /servicos/consultoria)</p>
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

              <div className="input-group full-width">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="destaque"
                    checked={formData.destaque}
                    onChange={handleChange}
                    disabled={saving}
                  />
                  <span>Exibir em destaque na página de serviços</span>
                </label>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3 className="form-section-title">Conteúdo do Serviço</h3>
            <div className="form-grid">
              <div className="input-group full-width">
                <label htmlFor="sobre_servico" className="label">Sobre o Serviço</label>
                <textarea
                  id="sobre_servico"
                  name="sobre_servico"
                  className="input"
                  value={formData.sobre_servico}
                  onChange={handleChange}
                  rows={5}
                  disabled={saving}
                  placeholder="Texto da seção 'Sobre o Serviço'"
                />
              </div>

              <div className="input-group full-width">
                <label htmlFor="conteudo_completo" className="label">Conteúdo Completo (HTML)</label>
                <textarea
                  id="conteudo_completo"
                  name="conteudo_completo"
                  className="input"
                  value={formData.conteudo_completo}
                  onChange={handleChange}
                  rows={10}
                  disabled={saving}
                  placeholder="Conteúdo completo do serviço (suporta HTML)"
                />
                <p className="input-hint">O conteúdo pode incluir HTML para formatação</p>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3 className="form-section-title">Características</h3>
            {formData.caracteristicas.map((item, index) => (
              <div key={index} className="array-item">
                <div className="array-item-header">
                  <h4>Característica {index + 1}</h4>
                  <button
                    type="button"
                    className="btn-icon-small"
                    onClick={() => removeArrayItem('caracteristicas', index)}
                  >
                    ×
                  </button>
                </div>
                <div className="form-grid">
                  <div className="input-group">
                    <input
                      type="text"
                      className="input"
                      placeholder="Título"
                      value={item.titulo || ''}
                      onChange={(e) => handleArrayChange('caracteristicas', index, 'titulo', e.target.value)}
                    />
                  </div>
                  <div className="input-group">
                    <textarea
                      className="input"
                      placeholder="Descrição"
                      rows={2}
                      value={item.descricao || ''}
                      onChange={(e) => handleArrayChange('caracteristicas', index, 'descricao', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            ))}
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => addArrayItem('caracteristicas')}
            >
              + Adicionar Característica
            </button>
          </div>

          <div className="form-section">
            <h3 className="form-section-title">Benefícios</h3>
            {formData.beneficios.map((item, index) => (
              <div key={index} className="array-item">
                <div className="array-item-header">
                  <h4>Benefício {index + 1}</h4>
                  <button
                    type="button"
                    className="btn-icon-small"
                    onClick={() => removeArrayItem('beneficios', index)}
                  >
                    ×
                  </button>
                </div>
                <div className="form-grid">
                  <div className="input-group">
                    <input
                      type="text"
                      className="input"
                      placeholder="Título"
                      value={item.titulo || ''}
                      onChange={(e) => handleArrayChange('beneficios', index, 'titulo', e.target.value)}
                    />
                  </div>
                  <div className="input-group">
                    <textarea
                      className="input"
                      placeholder="Descrição"
                      rows={2}
                      value={item.descricao || ''}
                      onChange={(e) => handleArrayChange('beneficios', index, 'descricao', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            ))}
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => addArrayItem('beneficios')}
            >
              + Adicionar Benefício
            </button>
          </div>

          <div className="form-section">
            <h3 className="form-section-title">Call to Action</h3>
            <div className="form-grid">
              <div className="input-group full-width">
                <label htmlFor="cta_titulo" className="label">Título do CTA</label>
                <input
                  type="text"
                  id="cta_titulo"
                  name="cta_titulo"
                  className="input"
                  value={formData.cta_titulo}
                  onChange={handleChange}
                  disabled={saving}
                  placeholder="Ex: Otimize processos e reduza custos com a Consultoria FN"
                />
              </div>

              <div className="input-group full-width">
                <label htmlFor="cta_texto" className="label">Texto do CTA</label>
                <textarea
                  id="cta_texto"
                  name="cta_texto"
                  className="input"
                  value={formData.cta_texto}
                  onChange={handleChange}
                  rows={3}
                  disabled={saving}
                  placeholder="Ex: Entre em contato e descubra como podemos ajudar sua empresa"
                />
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
              onClick={() => navigate('/gestao/servicos')}
              disabled={saving}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={saving}
            >
              {saving ? 'Salvando...' : 'Salvar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ServicoFormPage;

