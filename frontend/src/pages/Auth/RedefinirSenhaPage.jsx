import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import './RedefinirSenhaPage.css';

const RedefinirSenhaPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    novaSenha: '',
    confirmarSenha: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [sucesso, setSucesso] = useState(false);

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
      // GU-2: Redefinir senha usando token do link
      const token = searchParams.get('token');
      if (!token) {
        alert('Token inválido ou expirado');
        return;
      }

      await new Promise(resolve => setTimeout(resolve, 2000));
      setSucesso(true);
    } catch (error) {
      alert('Erro ao redefinir senha. Verifique o token e tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  if (sucesso) {
    return (
      <div className="redefinir-senha-page">
        <div className="redefinir-senha-container">
          <div className="sucesso-mensagem">
            <div className="sucesso-icon">✓</div>
            <h1 className="sucesso-titulo">Senha Redefinida!</h1>
            <p className="sucesso-texto">
              Sua senha foi redefinida com sucesso. Você já pode fazer login com sua nova senha.
            </p>
            <div className="sucesso-actions">
              <button
                className="btn btn-primary"
                onClick={() => navigate('/login')}
              >
                Ir para Login
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="redefinir-senha-page">
      <div className="redefinir-senha-container">
        <div className="redefinir-senha-branding">
          <div className="branding-content">
            <h1 className="branding-title">Redefinir Senha</h1>
            <p className="branding-subtitle">
              Crie uma nova senha segura para sua conta
            </p>
          </div>
        </div>

        <div className="redefinir-senha-form-container">
          <div className="form-wrapper">
            <h2 className="form-title">Nova Senha</h2>
            <p className="form-subtitle">
              Digite sua nova senha nos campos abaixo
            </p>

            <form onSubmit={handleSubmit} className="redefinir-senha-form">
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
                      Redefinindo...
                    </>
                  ) : (
                    'Redefinir Senha'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RedefinirSenhaPage;
