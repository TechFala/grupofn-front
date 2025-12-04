import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import './PrimeiroAcessoPage.css';

const PrimeiroAcessoPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    novaSenha: '',
    confirmarSenha: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Limpar erro do campo ao digitar
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.novaSenha) {
      newErrors.novaSenha = 'Campo obrigatório';
    } else if (formData.novaSenha.length < 8) {
      newErrors.novaSenha = 'A senha deve ter no mínimo 8 caracteres';
    }

    if (!formData.confirmarSenha) {
      newErrors.confirmarSenha = 'Campo obrigatório';
    } else if (formData.novaSenha !== formData.confirmarSenha) {
      newErrors.confirmarSenha = 'As senhas não coincidem';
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
      // GU-1: Definir senha de acesso
      const token = searchParams.get('token');
      if (!token) {
        alert('Token inválido ou expirado');
        return;
      }

      await new Promise(resolve => setTimeout(resolve, 2000));
      
      alert('Senha definida com sucesso! Você será redirecionado para o login.');
      navigate('/login');
    } catch (error) {
      alert('Erro ao definir senha. Verifique o token e tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="primeiro-acesso-page">
      <div className="primeiro-acesso-container">
        <div className="primeiro-acesso-branding">
          <div className="branding-content">
            <h1 className="branding-title">Bem-vindo ao Grupo FN</h1>
            <p className="branding-subtitle">
              Defina sua senha de acesso para começar a usar a plataforma
            </p>
          </div>
        </div>

        <div className="primeiro-acesso-form-container">
          <div className="form-wrapper">
            <h2 className="form-title">Primeiro Acesso</h2>
            <p className="form-subtitle">
              Crie uma senha segura para acessar sua conta
            </p>

            <form onSubmit={handleSubmit} className="primeiro-acesso-form">
              <div className="input-group">
                <label htmlFor="novaSenha" className="label">
                  Nova Senha *
                </label>
                <input
                  type="password"
                  id="novaSenha"
                  name="novaSenha"
                  className={`input ${errors.novaSenha ? 'input-error' : ''}`}
                  value={formData.novaSenha}
                  onChange={handleChange}
                  placeholder="Mínimo de 8 caracteres"
                  required
                  disabled={loading}
                />
                {errors.novaSenha && (
                  <span className="error-message">{errors.novaSenha}</span>
                )}
                <p className="input-hint">
                  A senha deve conter no mínimo 8 caracteres
                </p>
              </div>

              <div className="input-group">
                <label htmlFor="confirmarSenha" className="label">
                  Confirmar Nova Senha *
                </label>
                <input
                  type="password"
                  id="confirmarSenha"
                  name="confirmarSenha"
                  className={`input ${errors.confirmarSenha ? 'input-error' : ''}`}
                  value={formData.confirmarSenha}
                  onChange={handleChange}
                  placeholder="Digite a senha novamente"
                  required
                  disabled={loading}
                />
                {errors.confirmarSenha && (
                  <span className="error-message">{errors.confirmarSenha}</span>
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
                      Definindo senha...
                    </>
                  ) : (
                    'Definir Senha'
                  )}
                </button>
              </div>
            </form>

            <div className="form-footer">
              <p className="footer-text">
                Ao definir sua senha, você concorda com nossos{' '}
                <a href="/termos" className="footer-link">Termos de Uso</a> e{' '}
                <a href="/privacidade" className="footer-link">Política de Privacidade</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrimeiroAcessoPage;
