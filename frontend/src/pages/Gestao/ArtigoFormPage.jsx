import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { artigosService } from '../../services/api';
import './ArtigoFormPage.css';

const ArtigoFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id && id !== 'novo';
  const [loading, setLoading] = useState(isEdit);
  
  const [formData, setFormData] = useState({
    titulo: '',
    conteudo: '',
    imagem_capa: '',
    categoria: '',
    exclusivo_cliente: false,
    status: 'ativo'
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEdit && id) {
      const carregarArtigo = async () => {
        setLoading(true);
        try {
          const response = await artigosService.obter(id);
          const artigo = response.data.data;
          
          setFormData({
            titulo: artigo.titulo || '',
            conteudo: artigo.conteudo || '',
            imagem_capa: artigo.imagem_capa || '',
            categoria: artigo.categoria || '',
            exclusivo_cliente: artigo.exclusivo_cliente || false,
            status: artigo.status || 'ativo'
          });
        } catch (error) {
          console.error('Erro ao carregar artigo:', error);
          setErrors({ submit: 'Erro ao carregar artigo.' });
        } finally {
          setLoading(false);
        }
      };
      carregarArtigo();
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

    if (!formData.conteudo.trim()) {
      newErrors.conteudo = 'Conteúdo é obrigatório';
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
      const artigoData = {
        titulo: formData.titulo.trim(),
        conteudo: formData.conteudo.trim(),
        imagem_capa: formData.imagem_capa?.trim() || null,
        categoria: formData.categoria?.trim() || null,
        exclusivo_cliente: formData.exclusivo_cliente || false,
        status: formData.status || 'ativo'
      };

      if (isEdit) {
        await artigosService.atualizar(id, artigoData);
      } else {
        await artigosService.criar(artigoData);
      }

      navigate('/gestao/artigos');
    } catch (error) {
      console.error('Erro ao salvar artigo:', error);
      setErrors({ 
        submit: error.response?.data?.errors?.[0]?.message || 'Erro ao salvar artigo. Tente novamente.' 
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="artigo-form-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando artigo...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="artigo-form-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate('/gestao/artigos')}
            >
              Artigos
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">
              {isEdit ? 'Editar Artigo' : 'Novo Artigo'}
            </span>
          </div>
          <h1 className="page-title">
            {isEdit ? 'Editar Artigo' : 'Novo Artigo'}
          </h1>
        </div>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit} className="artigo-form">
          <div className="form-section">
            <h3 className="form-section-title">Informações do Artigo</h3>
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
                  placeholder="Ex: Guia Completo de Impostos"
                  required
                  disabled={saving}
                />
                {errors.titulo && (
                  <span className="error-message">{errors.titulo}</span>
                )}
              </div>

              <div className="input-group">
                <label htmlFor="categoria" className="label">Categoria</label>
                <select
                  id="categoria"
                  name="categoria"
                  className="input"
                  value={formData.categoria}
                  onChange={handleChange}
                  disabled={saving}
                >
                  <option value="">Selecione</option>
                  <option value="Contábil">Contábil</option>
                  <option value="Fiscal">Fiscal</option>
                  <option value="Gestão">Gestão</option>
                  <option value="Legalização">Legalização</option>
                </select>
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
                <label htmlFor="imagem_capa" className="label">URL da Imagem de Capa</label>
                <input
                  type="url"
                  id="imagem_capa"
                  name="imagem_capa"
                  className="input"
                  value={formData.imagem_capa}
                  onChange={handleChange}
                  placeholder="https://..."
                  disabled={saving}
                />
                <p className="input-hint">URL da imagem de capa do artigo</p>
              </div>

              <div className="input-group full-width">
                <label htmlFor="conteudo" className="label">Conteúdo *</label>
                <textarea
                  id="conteudo"
                  name="conteudo"
                  className={`input ${errors.conteudo ? 'input-error' : ''}`}
                  value={formData.conteudo}
                  onChange={handleChange}
                  rows={15}
                  placeholder="Digite o conteúdo do artigo (suporta Markdown)..."
                  required
                  disabled={saving}
                />
                {errors.conteudo && (
                  <span className="error-message">{errors.conteudo}</span>
                )}
                <p className="input-hint">O conteúdo pode incluir Markdown para formatação</p>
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
                    <span>Artigo exclusivo para clientes</span>
                    <p className="input-hint">
                      Se marcado, o artigo não aparecerá para prospects (usuários não logados)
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
              onClick={() => navigate('/gestao/artigos')}
              disabled={saving}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={saving}
            >
              {saving ? 'Salvando...' : 'Salvar Artigo'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ArtigoFormPage;
