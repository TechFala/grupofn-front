import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './ResultadoSimulacaoPage.css';

const ResultadoSimulacaoPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    cpf: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Pegar planos sugeridos do estado anterior ou simulação
  const planosSugeridos = location.state?.planos || [
    { id: 1, nome: 'Plano Digital', funcionalidades: 'Funcionalidade 1, Funcionalidade 2' },
    { id: 2, nome: 'Plano Premium', funcionalidades: 'Funcionalidade 1, Funcionalidade 2, Funcionalidade 3' }
  ];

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
      navigate('/simulacao/sucesso');
    } catch (error) {
      setErrors({ submit: 'Erro ao enviar dados. Tente novamente.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="resultado-simulacao-page">
      <div className="container">
        <div className="resultado-header">
          <h1 className="resultado-title">Planos Sugeridos para Você</h1>
          <p className="resultado-subtitle">
            Com base nas suas respostas, estes são os planos mais indicados
          </p>
        </div>

        <div className="planos-sugeridos">
          {planosSugeridos.map((plano) => (
            <div key={plano.id} className="plano-sugerido-card">
              <div className="plano-sugerido-header">
                <h3 className="plano-sugerido-nome">{plano.nome}</h3>
                <div className="plano-sugerido-badge">Recomendado</div>
              </div>
              <div className="plano-sugerido-funcionalidades">
                <p><strong>Funcionalidades incluídas:</strong></p>
                <ul>
                  {plano.funcionalidades.split(',').map((func, idx) => (
                    <li key={idx}>{func.trim()}</li>
                  ))}
                </ul>
              </div>
              <div className="plano-sugerido-valor">
                <p className="valor-texto">Valor a partir de: R$ ***</p>
                <p className="valor-hint">Entre em contato para conhecer os valores</p>
              </div>
            </div>
          ))}
        </div>

        <div className="contato-section">
          <div className="contato-card">
            <h2 className="contato-title">Entre em Contato</h2>
            <p className="contato-subtitle">
              Preencha seus dados e nossa equipe entrará em contato para apresentar 
              os valores e condições dos planos.
            </p>

            <form onSubmit={handleSubmit} className="contato-form">
              <div className="form-grid">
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
                  'Enviar Dados'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultadoSimulacaoPage;



