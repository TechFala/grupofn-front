import React, { useState } from 'react';
import './ContatoPage.css';

const ContatoPage = () => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    cpf: '',
    mensagem: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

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

  const validate = () => {
    const newErrors = {};
    
    if (!formData.nome.trim()) {
      newErrors.nome = 'Nome é obrigatório';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'E-mail é obrigatório';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'E-mail inválido';
    }
    
    if (!formData.telefone.trim()) {
      newErrors.telefone = 'Telefone é obrigatório';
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
      // Enviar dados para API
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSuccess(true);
    } catch (error) {
      setErrors({ submit: 'Erro ao enviar mensagem. Tente novamente.' });
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="contato-page">
        <div className="container">
          <div className="contato-success">
            <div className="success-icon">
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="32" fill="#10B981"/>
                <path d="M20 32L28 40L44 24" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h2>Mensagem enviada com sucesso!</h2>
            <p>
              Recebemos sua mensagem e entraremos em contato em breve.
            </p>
            <a href="/" className="btn btn-primary">
              Voltar para a página inicial
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="contato-page">
      <div className="container">
        <div className="contato-header">
          <h1 className="contato-title">Entre em Contato</h1>
          <p className="contato-subtitle">
            Estamos prontos para ajudar você. Preencha o formulário abaixo ou entre em contato pelo WhatsApp.
          </p>
        </div>

        <div className="contato-content">
          <div className="contato-form-card">
            <h2 className="form-card-title">Envie sua Mensagem</h2>
            <form onSubmit={handleSubmit} className="contato-form">
              <div className="input-group">
                <label htmlFor="nome" className="label">Nome Completo *</label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  className={`input ${errors.nome ? 'input-error' : ''}`}
                  value={formData.nome}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />
                {errors.nome && (
                  <span className="error-message">{errors.nome}</span>
                )}
              </div>

              <div className="input-group">
                <label htmlFor="email" className="label">E-mail *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className={`input ${errors.email ? 'input-error' : ''}`}
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />
                {errors.email && (
                  <span className="error-message">{errors.email}</span>
                )}
              </div>

              <div className="input-group">
                <label htmlFor="telefone" className="label">Telefone *</label>
                <input
                  type="tel"
                  id="telefone"
                  name="telefone"
                  className={`input ${errors.telefone ? 'input-error' : ''}`}
                  value={formData.telefone}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />
                {errors.telefone && (
                  <span className="error-message">{errors.telefone}</span>
                )}
              </div>

              <div className="input-group">
                <label htmlFor="cpf" className="label">CPF</label>
                <input
                  type="text"
                  id="cpf"
                  name="cpf"
                  className="input"
                  value={formData.cpf}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              <div className="input-group">
                <label htmlFor="mensagem" className="label">Mensagem</label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  className="input"
                  value={formData.mensagem}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Digite sua mensagem..."
                  disabled={loading}
                />
              </div>

              {errors.submit && (
                <div className="error-message">{errors.submit}</div>
              )}

              <button
                type="submit"
                className="btn btn-primary btn-lg contato-submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="loading"></span>
                    Enviando...
                  </>
                ) : (
                  'Enviar Mensagem'
                )}
              </button>
            </form>
          </div>

          <div className="contato-info-card">
            <h2 className="info-card-title">Outras Formas de Contato</h2>
            <div className="contato-info">
              <div className="info-item">
                <div className="info-icon">📱</div>
                <div>
                  <h3>WhatsApp</h3>
                  <a 
                    href="https://wa.me/5511999999999" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="info-link"
                  >
                    (11) 99999-9999
                  </a>
                </div>
              </div>
              <div className="info-item">
                <div className="info-image-small">
                  <img 
                    src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=100&h=100&fit=crop" 
                    alt="Email"
                  />
                </div>
                <div>
                  <h3>E-mail</h3>
                  <a href="mailto:contato@gruponf.com" className="info-link">
                    contato@gruponf.com
                  </a>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">📍</div>
                <div>
                  <h3>Endereço</h3>
                  <p className="info-text">
                    Rua Exemplo, 123<br />
                    São Paulo - SP<br />
                    CEP: 01234-567
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContatoPage;


