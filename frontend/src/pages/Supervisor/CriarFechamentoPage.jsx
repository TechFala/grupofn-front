import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './CriarFechamentoPage.css';

const CriarFechamentoPage = () => {
  const { empresaId } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nome: '',
    tipo: '',
    descricao: '',
    ordem: 1,
    prazo: '',
    documentosNecessarios: []
  });
  const [documentos, setDocumentos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchDocumentos = async () => {
      // SD-4: Criar/Editar etapa de onboarding
      setDocumentos([
        { id: 1, nome: 'Notas Fiscais de Entrada', obrigatorio: true },
        { id: 2, nome: 'Notas Fiscais de Saída', obrigatorio: true },
        { id: 3, nome: 'Declaração de Impostos', obrigatorio: true },
        { id: 4, nome: 'Contrato Social', obrigatorio: false },
        { id: 5, nome: 'Alvará de Funcionamento', obrigatorio: false }
      ]);
    };

    fetchDocumentos();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleDocumentoToggle = (documentoId) => {
    setFormData(prev => ({
      ...prev,
      documentosNecessarios: prev.documentosNecessarios.includes(documentoId)
        ? prev.documentosNecessarios.filter(id => id !== documentoId)
        : [...prev.documentosNecessarios, documentoId]
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.nome.trim()) {
      newErrors.nome = 'Nome é obrigatório';
    }

    if (!formData.tipo) {
      newErrors.tipo = 'Tipo é obrigatório';
    }

    if (!formData.prazo) {
      newErrors.prazo = 'Prazo é obrigatório';
    }

    if (formData.documentosNecessarios.length === 0) {
      newErrors.documentosNecessarios = 'Selecione pelo menos um documento';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setLoading(true);
    try {
      // SD-4: Salvar etapa de onboarding
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      alert('Fechamento criado com sucesso!');
      navigate(`/supervisor/onboarding/${empresaId}`);
    } catch (error) {
      alert('Erro ao criar fechamento: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="criar-fechamento-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate(`/supervisor/onboarding/${empresaId}`)}
            >
              Onboarding
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">Criar Fechamento</span>
          </div>
          <h1 className="page-title">Criar Nova Etapa de Onboarding</h1>
          <p className="page-subtitle">
            Defina uma nova etapa (fechamento) para o processo de onboarding
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="fechamento-form">
        <div className="form-section">
          <h2 className="section-title">Informações Básicas</h2>
          <div className="form-grid">
            <div className="input-group">
              <label className="label">
                Nome do Fechamento <span className="required">*</span>
              </label>
              <input
                type="text"
                className={`input ${errors.nome ? 'error' : ''}`}
                name="nome"
                value={formData.nome}
                onChange={handleChange}
                placeholder="Ex: Primeiro Fechamento - Fiscal"
              />
              {errors.nome && <span className="error-message">{errors.nome}</span>}
            </div>

            <div className="input-group">
              <label className="label">
                Tipo <span className="required">*</span>
              </label>
              <select
                className={`input ${errors.tipo ? 'error' : ''}`}
                name="tipo"
                value={formData.tipo}
                onChange={handleChange}
              >
                <option value="">Selecione o tipo</option>
                <option value="Contábil">Contábil</option>
                <option value="Fiscal">Fiscal</option>
                <option value="Legalização">Legalização</option>
                <option value="Departamento Pessoal">Departamento Pessoal</option>
              </select>
              {errors.tipo && <span className="error-message">{errors.tipo}</span>}
            </div>

            <div className="input-group">
              <label className="label">
                Ordem <span className="required">*</span>
              </label>
              <input
                type="number"
                className="input"
                name="ordem"
                value={formData.ordem}
                onChange={handleChange}
                min="1"
              />
            </div>

            <div className="input-group">
              <label className="label">
                Prazo <span className="required">*</span>
              </label>
              <input
                type="date"
                className={`input ${errors.prazo ? 'error' : ''}`}
                name="prazo"
                value={formData.prazo}
                onChange={handleChange}
              />
              {errors.prazo && <span className="error-message">{errors.prazo}</span>}
            </div>
          </div>

          <div className="input-group full-width">
            <label className="label">Descrição</label>
            <textarea
              className="input"
              name="descricao"
              value={formData.descricao}
              onChange={handleChange}
              rows="4"
              placeholder="Descreva o que é necessário para este fechamento..."
            />
          </div>
        </div>

        <div className="form-section">
          <h2 className="section-title">
            Documentos Necessários <span className="required">*</span>
          </h2>
          {errors.documentosNecessarios && (
            <span className="error-message">{errors.documentosNecessarios}</span>
          )}
          <div className="documentos-list">
            {documentos.map((documento) => (
              <label key={documento.id} className="documento-checkbox">
                <input
                  type="checkbox"
                  checked={formData.documentosNecessarios.includes(documento.id)}
                  onChange={() => handleDocumentoToggle(documento.id)}
                />
                <div className="documento-info">
                  <span className="documento-nome">{documento.nome}</span>
                  {documento.obrigatorio && (
                    <span className="badge badge-error badge-sm">Obrigatório</span>
                  )}
                </div>
              </label>
            ))}
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => navigate(`/supervisor/onboarding/${empresaId}`)}
            disabled={loading}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Salvando...' : 'Criar Fechamento'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CriarFechamentoPage;


