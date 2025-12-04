import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { sobreNosService } from '../../services/api';
import './SobreNosPage.css';

const SobreNosPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    titulo_secao: '',
    subtitulo_secao: '',
    etapa_1_titulo: '',
    etapa_1_texto: '',
    etapa_2_titulo: '',
    etapa_2_texto: '',
    etapa_3_titulo: '',
    etapa_3_texto: '',
    ceo_nome: '',
    ceo_cargo: '',
    ceo_instagram: '',
    ceo_foto: null
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSobreNos();
  }, []);

  const fetchSobreNos = async () => {
    setLoading(true);
    try {
      const res = await sobreNosService.obter();
      if (res.data.data) {
        setFormData({
          titulo_secao: res.data.data.titulo_secao || '',
          subtitulo_secao: res.data.data.subtitulo_secao || '',
          etapa_1_titulo: res.data.data.etapa_1_titulo || '',
          etapa_1_texto: res.data.data.etapa_1_texto || '',
          etapa_2_titulo: res.data.data.etapa_2_titulo || '',
          etapa_2_texto: res.data.data.etapa_2_texto || '',
          etapa_3_titulo: res.data.data.etapa_3_titulo || '',
          etapa_3_texto: res.data.data.etapa_3_texto || '',
          ceo_nome: res.data.data.ceo_nome || '',
          ceo_cargo: res.data.data.ceo_cargo || '',
          ceo_instagram: res.data.data.ceo_instagram || '',
          ceo_foto: res.data.data.ceo_foto || null
        });
      }
    } catch (error) {
      console.error('Erro ao carregar Sobre Nós:', error);
      // Se não existir registro, continua com campos vazios
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrors({});
    
    try {
      await sobreNosService.atualizar(formData);
      alert('Conteúdo "Sobre Nós" salvo com sucesso!');
    } catch (error) {
      console.error('Erro ao salvar Sobre Nós:', error);
      setErrors({ submit: 'Erro ao salvar. Verifique os dados e tente novamente.' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="sobre-nos-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando conteúdo...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="sobre-nos-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Editar Sobre Nós</h1>
          <p className="page-subtitle">
            Gerencie o conteúdo da seção "Sobre Nós" na landing page
          </p>
        </div>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit} className="sobre-nos-form">
          <div className="form-section">
            <h3 className="form-section-title">Cabeçalho da Seção</h3>
            <div className="form-grid">
              <div className="input-group full-width">
                <label htmlFor="titulo_secao" className="label">Título da Seção</label>
                <input
                  type="text"
                  id="titulo_secao"
                  name="titulo_secao"
                  className="input"
                  value={formData.titulo_secao}
                  onChange={handleChange}
                  disabled={saving}
                  placeholder="Ex: Sobre o Grupo FN"
                />
              </div>

              <div className="input-group full-width">
                <label htmlFor="subtitulo_secao" className="label">Subtítulo/Introdução</label>
                <textarea
                  id="subtitulo_secao"
                  name="subtitulo_secao"
                  className="input"
                  value={formData.subtitulo_secao}
                  onChange={handleChange}
                  rows={3}
                  disabled={saving}
                  placeholder="Ex: Uma trajetória de transformação, inovação e crescimento contínuo"
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3 className="form-section-title">Etapa 1 - O Início</h3>
            <div className="form-grid">
              <div className="input-group full-width">
                <label htmlFor="etapa_1_titulo" className="label">Título</label>
                <input
                  type="text"
                  id="etapa_1_titulo"
                  name="etapa_1_titulo"
                  className="input"
                  value={formData.etapa_1_titulo}
                  onChange={handleChange}
                  disabled={saving}
                  placeholder="Ex: O Início"
                />
              </div>

              <div className="input-group full-width">
                <label htmlFor="etapa_1_texto" className="label">Texto (HTML permitido)</label>
                <textarea
                  id="etapa_1_texto"
                  name="etapa_1_texto"
                  className="input"
                  value={formData.etapa_1_texto}
                  onChange={handleChange}
                  rows={8}
                  disabled={saving}
                  placeholder="Conteúdo da primeira etapa..."
                />
                <p className="input-hint">O conteúdo pode incluir HTML para formatação</p>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3 className="form-section-title">Etapa 2 - Transformação</h3>
            <div className="form-grid">
              <div className="input-group full-width">
                <label htmlFor="etapa_2_titulo" className="label">Título</label>
                <input
                  type="text"
                  id="etapa_2_titulo"
                  name="etapa_2_titulo"
                  className="input"
                  value={formData.etapa_2_titulo}
                  onChange={handleChange}
                  disabled={saving}
                  placeholder="Ex: Transformação"
                />
              </div>

              <div className="input-group full-width">
                <label htmlFor="etapa_2_texto" className="label">Texto (HTML permitido)</label>
                <textarea
                  id="etapa_2_texto"
                  name="etapa_2_texto"
                  className="input"
                  value={formData.etapa_2_texto}
                  onChange={handleChange}
                  rows={8}
                  disabled={saving}
                  placeholder="Conteúdo da segunda etapa..."
                />
                <p className="input-hint">O conteúdo pode incluir HTML para formatação</p>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3 className="form-section-title">Etapa 3 - O Presente e o Futuro</h3>
            <div className="form-grid">
              <div className="input-group full-width">
                <label htmlFor="etapa_3_titulo" className="label">Título</label>
                <input
                  type="text"
                  id="etapa_3_titulo"
                  name="etapa_3_titulo"
                  className="input"
                  value={formData.etapa_3_titulo}
                  onChange={handleChange}
                  disabled={saving}
                  placeholder="Ex: O Presente e o Futuro"
                />
              </div>

              <div className="input-group full-width">
                <label htmlFor="etapa_3_texto" className="label">Texto (HTML permitido)</label>
                <textarea
                  id="etapa_3_texto"
                  name="etapa_3_texto"
                  className="input"
                  value={formData.etapa_3_texto}
                  onChange={handleChange}
                  rows={8}
                  disabled={saving}
                  placeholder="Conteúdo da terceira etapa..."
                />
                <p className="input-hint">O conteúdo pode incluir HTML para formatação</p>
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3 className="form-section-title">Informações do CEO</h3>
            <div className="form-grid">
              <div className="input-group">
                <label htmlFor="ceo_nome" className="label">Nome do CEO</label>
                <input
                  type="text"
                  id="ceo_nome"
                  name="ceo_nome"
                  className="input"
                  value={formData.ceo_nome}
                  onChange={handleChange}
                  disabled={saving}
                  placeholder="Ex: Fábio Nascimento"
                />
              </div>

              <div className="input-group">
                <label htmlFor="ceo_cargo" className="label">Cargo</label>
                <input
                  type="text"
                  id="ceo_cargo"
                  name="ceo_cargo"
                  className="input"
                  value={formData.ceo_cargo}
                  onChange={handleChange}
                  disabled={saving}
                  placeholder="Ex: CEO e Fundador"
                />
              </div>

              <div className="input-group">
                <label htmlFor="ceo_instagram" className="label">Instagram</label>
                <input
                  type="text"
                  id="ceo_instagram"
                  name="ceo_instagram"
                  className="input"
                  value={formData.ceo_instagram}
                  onChange={handleChange}
                  disabled={saving}
                  placeholder="Ex: @fabinho.contador"
                />
              </div>

              <div className="input-group">
                <label htmlFor="ceo_foto" className="label">Foto do CEO</label>
                <p className="input-hint">
                  A foto deve ser editada diretamente no Directus Admin, 
                  na collection "Sobre Nós" (campo: ceo_foto)
                </p>
                <p className="input-hint">
                  <a href="http://135.181.144.117:8055/admin/content/sobre_nos" target="_blank" rel="noopener noreferrer">
                    Abrir no Directus Admin
                  </a>
                </p>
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
              onClick={() => navigate('/gestao/dashboard')}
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

export default SobreNosPage;

