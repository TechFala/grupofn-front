import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './RecuperarSenhaPage.css';

const RecuperarSenhaPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [enviado, setEnviado] = useState(false);

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!email) {
      newErrors.email = 'Campo obrigatório';
    } else if (!validateEmail(email)) {
      newErrors.email = 'E-mail inválido';
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setLoading(true);

    try {
      // GU-2: Recuperar senha usando conta de e-mail
      await new Promise(resolve => setTimeout(resolve, 2000));
      setEnviado(true);
    } catch (error) {
      alert('Erro ao enviar e-mail. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  if (enviado) {
    return (
      <div className="recuperar-senha-page">
        <div className="recuperar-senha-container">
          <div className="sucesso-mensagem">
            <div className="sucesso-icon">✓</div>
            <h1 className="sucesso-titulo">E-mail Enviado!</h1>
            <p className="sucesso-texto">
              Enviamos um link de recuperação de senha para <strong>{email}</strong>
            </p>
            <p className="sucesso-hint">
              Verifique sua caixa de entrada e siga as instruções para redefinir sua senha.
              O link expira em 1 hora.
            </p>
            <div className="sucesso-actions">
              <button
                className="btn btn-primary"
                onClick={() => navigate('/login')}
              >
                Voltar para Login
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="recuperar-senha-page">
      <div className="recuperar-senha-container">
        <div className="recuperar-senha-branding">
          <div className="branding-content">
            <h1 className="branding-title">Recuperar Senha</h1>
            <p className="branding-subtitle">
              Digite seu e-mail e enviaremos um link para redefinir sua senha
            </p>
          </div>
        </div>

        <div className="recuperar-senha-form-container">
          <div className="form-wrapper">
            <h2 className="form-title">Esqueceu sua senha?</h2>
            <p className="form-subtitle">
              Não se preocupe! Digite seu e-mail cadastrado e enviaremos as instruções
            </p>

            <form onSubmit={handleSubmit} className="recuperar-senha-form">
              <div className="input-group">
                <label htmlFor="email" className="label">
                  E-mail *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className={`input ${errors.email ? 'input-error' : ''}`}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) {
                      setErrors(prev => ({ ...prev, email: '' }));
                    }
                  }}
                  placeholder="seu@email.com"
                  required
                  disabled={loading}
                />
                {errors.email && (
                  <span className="error-message">{errors.email}</span>
                )}
              </div>

              <div className="form-actions">
                <button
                  type="submit"
                  className="btn btn-primary btn-full"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="loading"></span>
                      Enviando...
                    </>
                  ) : (
                    'Enviar Link de Recuperação'
                  )}
                </button>
              </div>
            </form>

            <div className="form-footer">
              <p className="footer-text">
                Lembrou sua senha?{' '}
                <Link to="/login" className="footer-link">
                  Voltar para Login
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecuperarSenhaPage;
