import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './LoginPage.css';

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    senha: '',
    duasEtapas: false
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Limpar erro do campo quando usuário começar a digitar
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.email) {
      newErrors.email = 'E-mail é obrigatório';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'E-mail inválido';
    }
    
    // MODO TEMPORÁRIO: Senha não é mais obrigatória (login apenas com email)
    // if (!formData.senha) {
    //   newErrors.senha = 'Senha é obrigatória';
    // }
    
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
      const result = await login(formData.email, formData.senha);
      
      if (result.success) {
        // Redirecionar baseado no perfil do usuário
        const profileDashboards = {
          'Admin': '/admin/dashboard',
          'Gestão': '/gestao/dashboard',
          'Comercial': '/comercial/dashboard',
          'Supervisor': '/supervisor/dashboard',
          'CS': '/cs/dashboard',
          'Cliente': '/cliente/dashboard'
        };
        
        const dashboard = profileDashboards[result.user?.perfil] || '/';
        navigate(dashboard);
      } else {
        setErrors({ submit: result.error || 'E-mail ou senha incorretos' });
      }
    } catch (error) {
      setErrors({ submit: 'Erro ao fazer login. Tente novamente.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      {/* Video Background */}
      <video 
        className="login-background-video"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/Está preparado para viver a magia!.mp4" type="video/mp4" />
      </video>
      <div className="login-background-overlay"></div>
      
      <div className="login-container">
        <div className="login-left">
          <div className="login-brand">
            <h1 className="login-brand-title">
              Grupo FN
            </h1>
            <p className="login-brand-subtitle">
              Hub de Soluções Empresariais
            </p>
          </div>
          <div className="login-features">
            <div className="login-feature">
              <div className="login-feature-icon">✓</div>
              <div>
                <h3>Acesso aos serviços contratados</h3>
                <p>Gerencie seus serviços em um só lugar</p>
              </div>
            </div>
            <div className="login-feature">
              <div className="login-feature-icon">✓</div>
              <div>
                <h3>Simulação de planos</h3>
                <p>Descubra o melhor plano para seu negócio</p>
              </div>
            </div>
            <div className="login-feature">
              <div className="login-feature-icon">✓</div>
              <div>
                <h3>Treinamentos e suporte</h3>
                <p>Aprenda e receba suporte especializado</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="login-right">
          <div className="login-form-container">
            <h2 className="login-title">Bem-vindo de volta</h2>
            <p className="login-subtitle">
              Entre com suas credenciais para acessar a plataforma
            </p>
            
            <form onSubmit={handleSubmit} className="login-form">
              <div className="input-group">
                <label htmlFor="email" className="label">
                  E-mail
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className={`input ${errors.email ? 'input-error' : ''}`}
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="seu@email.com"
                  disabled={loading}
                />
                {errors.email && (
                  <span className="error-message">{errors.email}</span>
                )}
              </div>
              
              <div className="input-group">
                <label htmlFor="senha" className="label">
                  Senha <span style={{ fontSize: '0.85rem', opacity: 0.7, fontWeight: 'normal' }}>(opcional - modo temporário)</span>
                </label>
                <input
                  type="password"
                  id="senha"
                  name="senha"
                  className={`input ${errors.senha ? 'input-error' : ''}`}
                  value={formData.senha}
                  onChange={handleChange}
                  placeholder="Opcional (modo temporário)"
                  disabled={loading}
                />
                {errors.senha && (
                  <span className="error-message">{errors.senha}</span>
                )}
              </div>
              
              <div className="login-options">
                <label className="checkbox-label-custom">
                  <input
                    type="checkbox"
                    name="duasEtapas"
                    checked={formData.duasEtapas}
                    onChange={handleChange}
                    disabled={loading}
                    className="checkbox-input"
                  />
                  <span className="checkbox-custom"></span>
                  <span className="checkbox-text">Ativar verificação em duas etapas</span>
                </label>
                <Link to="/recuperar-senha" className="login-forgot">
                  Esqueci minha senha
                </Link>
              </div>
              
              {errors.submit && (
                <div className="error-message">{errors.submit}</div>
              )}
              
              <button
                type="submit"
                className="btn btn-primary btn-lg login-submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="loading"></span>
                    Entrando...
                  </>
                ) : (
                  'Entrar'
                )}
              </button>
            </form>
            
            <div className="login-footer">
              <p>
                Não tem uma conta?{' '}
                <Link to="/cadastro" className="login-link">
                  Entre em contato conosco
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

