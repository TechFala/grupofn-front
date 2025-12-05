import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './LinkFormPage.css';

const LinkFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;
  
  const [formData, setFormData] = useState({
    empresa: '',
    contatos: [],
    documentos: [],
    dataExpiracao: '',
    enviarEmail: true,
    enviarWhatsapp: false
  });
  const [empresasDisponiveis, setEmpresasDisponiveis] = useState([]);
  const [contatosDisponiveis, setContatosDisponiveis] = useState([]);
  const [documentosDisponiveis, setDocumentosDisponiveis] = useState([]);
  const [buscaEmpresa, setBuscaEmpresa] = useState('');
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    // Carregar empresas, contatos e documentos disponíveis
    setEmpresasDisponiveis([
      { id: 1, razaoSocial: 'Empresa Exemplo 1', cnpj: '12.345.678/0001-90' }
    ]);
    
    setContatosDisponiveis([
      { id: 1, nome: 'Maria Santos', email: 'maria@empresa.com', telefone: '(11) 99999-9999' },
      { id: 2, nome: 'João Silva', email: 'joao@empresa.com', telefone: '(11) 88888-8888' }
    ]);
    
    setDocumentosDisponiveis([
      { id: 1, nome: 'Balanço Patrimonial', categoria: 'Contábil' },
      { id: 2, nome: 'Demonstração de Resultados', categoria: 'Contábil' },
      { id: 3, nome: 'Certificado Digital', categoria: 'Transição' }
    ]);

    if (isEdit) {
      // Carregar dados do link
      setFormData({
        empresa: '1',
        contatos: ['1', '2'],
        documentos: ['1', '2'],
        dataExpiracao: '2025-02-28',
        enviarEmail: true,
        enviarWhatsapp: false
      });
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleContatoToggle = (contatoId) => {
    setFormData(prev => ({
      ...prev,
      contatos: prev.contatos.includes(contatoId)
        ? prev.contatos.filter(id => id !== contatoId)
        : [...prev.contatos, contatoId]
    }));
  };

  const handleDocumentoToggle = (documentoId) => {
    setFormData(prev => ({
      ...prev,
      documentos: prev.documentos.includes(documentoId)
        ? prev.documentos.filter(id => id !== documentoId)
        : [...prev.documentos, documentoId]
    }));
  };

  const empresaSelecionada = empresasDisponiveis.find(emp => emp.id === formData.empresa);
  const contatosFiltrados = empresaSelecionada 
    ? contatosDisponiveis.filter(c => c.empresaId === empresaSelecionada.id)
    : contatosDisponiveis;

  const validate = () => {
    const newErrors = {};
    
    if (!formData.empresa) {
      newErrors.empresa = 'Selecione uma empresa';
    }
    
    if (formData.contatos.length === 0) {
      newErrors.contatos = 'Selecione pelo menos um contato';
    }
    
    if (formData.documentos.length === 0) {
      newErrors.documentos = 'Selecione pelo menos um documento';
    }
    
    if (!formData.dataExpiracao) {
      newErrors.dataExpiracao = 'Data de expiração é obrigatória';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }
    
    setSaving(true);
    
    try {
      // Criar/atualizar link e enviar notificações
      await new Promise(resolve => setTimeout(resolve, 2000));
      navigate('/supervisor/links');
    } catch (error) {
      setErrors({ submit: 'Erro ao salvar link. Tente novamente.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="link-form-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate('/supervisor/links')}
            >
              Links de Upload
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">
              {isEdit ? 'Editar Link' : 'Novo Link'}
            </span>
          </div>
          <h1 className="page-title">
            {isEdit ? 'Editar Link de Upload' : 'Criar Novo Link de Upload'}
          </h1>
        </div>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit} className="link-form">
          <div className="form-section">
            <h3 className="form-section-title">Empresa</h3>
            <div className="input-group">
              <label htmlFor="empresa" className="label">Empresa *</label>
              <input
                type="text"
                className="input"
                placeholder="Buscar empresa..."
                value={buscaEmpresa}
                onChange={(e) => setBuscaEmpresa(e.target.value)}
              />
              <select
                id="empresa"
                name="empresa"
                className={`input ${errors.empresa ? 'input-error' : ''}`}
                value={formData.empresa}
                onChange={handleChange}
                required
                disabled={saving}
              >
                <option value="">Selecione uma empresa</option>
                {empresasDisponiveis
                  .filter(emp => 
                    emp.razaoSocial.toLowerCase().includes(buscaEmpresa.toLowerCase()) ||
                    emp.cnpj.includes(buscaEmpresa)
                  )
                  .map(emp => (
                    <option key={emp.id} value={emp.id}>
                      {emp.razaoSocial} - {emp.cnpj}
                    </option>
                  ))}
              </select>
              {errors.empresa && (
                <span className="error-message">{errors.empresa}</span>
              )}
            </div>
          </div>

          <div className="form-section">
            <h3 className="form-section-title">Contatos que Receberão o Link</h3>
            <div className="input-group full-width">
              <p className="section-hint">
                Selecione os contatos da empresa que receberão o link por e-mail
              </p>
              <div className="contatos-list">
                {contatosFiltrados.map(contato => (
                  <label key={contato.id} className="checkbox-label-large">
                    <input
                      type="checkbox"
                      checked={formData.contatos.includes(contato.id.toString())}
                      onChange={() => handleContatoToggle(contato.id.toString())}
                      disabled={saving || !formData.empresa}
                    />
                    <div>
                      <span>{contato.nome}</span>
                      <span className="contato-email">{contato.email}</span>
                    </div>
                  </label>
                ))}
              </div>
              {errors.contatos && (
                <span className="error-message">{errors.contatos}</span>
              )}
            </div>
          </div>

          <div className="form-section">
            <h3 className="form-section-title">Documentos para Upload</h3>
            <div className="input-group full-width">
              <p className="section-hint">
                Selecione os documentos que devem ser anexados através deste link
              </p>
              <div className="documentos-list">
                {documentosDisponiveis.map(documento => (
                  <label key={documento.id} className="checkbox-label-large">
                    <input
                      type="checkbox"
                      checked={formData.documentos.includes(documento.id.toString())}
                      onChange={() => handleDocumentoToggle(documento.id.toString())}
                      disabled={saving}
                    />
                    <div>
                      <span>{documento.nome}</span>
                      <span className="documento-categoria">{documento.categoria}</span>
                    </div>
                  </label>
                ))}
              </div>
              {errors.documentos && (
                <span className="error-message">{errors.documentos}</span>
              )}
            </div>
          </div>

          <div className="form-section">
            <h3 className="form-section-title">Configurações</h3>
            <div className="form-grid">
              <div className="input-group">
                <label htmlFor="dataExpiracao" className="label">
                  Data de Expiração *
                </label>
                <input
                  type="date"
                  id="dataExpiracao"
                  name="dataExpiracao"
                  className={`input ${errors.dataExpiracao ? 'input-error' : ''}`}
                  value={formData.dataExpiracao}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                  disabled={saving}
                />
                {errors.dataExpiracao && (
                  <span className="error-message">{errors.dataExpiracao}</span>
                )}
              </div>

              <div className="input-group full-width">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="enviarEmail"
                    checked={formData.enviarEmail}
                    onChange={handleChange}
                    disabled={saving}
                  />
                  <span>Enviar link por e-mail para os contatos selecionados</span>
                </label>
              </div>

              <div className="input-group full-width">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="enviarWhatsapp"
                    checked={formData.enviarWhatsapp}
                    onChange={handleChange}
                    disabled={saving}
                  />
                  <span>Enviar link por WhatsApp para os contatos selecionados</span>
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
              onClick={() => navigate('/supervisor/links')}
              disabled={saving}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={saving}
            >
              {saving ? (
                <>
                  <span className="loading"></span>
                  {isEdit ? 'Atualizando...' : 'Criando e Enviando...'}
                </>
              ) : (
                isEdit ? 'Atualizar Link' : 'Criar e Enviar Link'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LinkFormPage;



