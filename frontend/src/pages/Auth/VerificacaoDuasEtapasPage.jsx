import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './VerificacaoDuasEtapasPage.css';

const VerificacaoDuasEtapasPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [codigo, setCodigo] = useState(['', '', '', '', '', '']);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [reenviando, setReenviando] = useState(false);
  const [tempoRestante, setTempoRestante] = useState(0);
  const inputRefs = useRef([]);

  useEffect(() => {
    // Iniciar timer de 60 segundos para reenvio
    setTempoRestante(60);
    const timer = setInterval(() => {
      setTempoRestante(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleChange = (index, value) => {
    // Aceitar apenas números
    if (value && !/^\d$/.test(value)) {
      return;
    }

    const newCodigo = [...codigo];
    newCodigo[index] = value;
    setCodigo(newCodigo);

    // Mover para o próximo campo automaticamente
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Limpar erro
    if (errors.codigo) {
      setErrors(prev => ({ ...prev, codigo: '' }));
    }
  };

  const handleKeyDown = (index, e) => {
    // Voltar para o campo anterior ao pressionar Backspace
    if (e.key === 'Backspace' && !codigo[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').trim();
    
    if (/^\d{6}$/.test(pastedData)) {
      const newCodigo = pastedData.split('');
      setCodigo(newCodigo);
      inputRefs.current[5]?.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const codigoCompleto = codigo.join('');
    
    if (codigoCompleto.length !== 6) {
      setErrors({ codigo: 'Digite o código completo de 6 dígitos' });
      return;
    }

    setLoading(true);

    try {
      // GU-5: Verificação em duas etapas
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simular verificação
      if (codigoCompleto === '123456') {
        // Redirecionar para a página que o usuário tentou acessar
        const from = location.state?.from?.pathname || '/admin/dashboard';
        navigate(from, { replace: true });
      } else {
        setErrors({ codigo: 'Código inválido. Tente novamente.' });
        setCodigo(['', '', '', '', '', '']);
        inputRefs.current[0]?.focus();
      }
    } catch (error) {
      setErrors({ codigo: 'Erro ao verificar código. Tente novamente.' });
    } finally {
      setLoading(false);
    }
  };

  const handleReenviar = async () => {
    if (tempoRestante > 0) return;

    setReenviando(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setTempoRestante(60);
      alert('Código reenviado com sucesso!');
    } catch (error) {
      alert('Erro ao reenviar código. Tente novamente.');
    } finally {
      setReenviando(false);
    }
  };

  return (
    <div className="verificacao-duas-etapas-page">
      <div className="verificacao-container">
        <div className="verificacao-branding">
          <div className="branding-content">
            <div className="branding-icon">🔐</div>
            <h1 className="branding-title">Verificação em Duas Etapas</h1>
            <p className="branding-subtitle">
              Digite o código de 6 dígitos enviado para seu e-mail
            </p>
          </div>
        </div>

        <div className="verificacao-form-container">
          <div className="form-wrapper">
            <h2 className="form-title">Código de Verificação</h2>
            <p className="form-subtitle">
              Enviamos um código de verificação para seu e-mail cadastrado
            </p>

            <form onSubmit={handleSubmit} className="verificacao-form" onPaste={handlePaste}>
              <div className="codigo-inputs">
                {codigo.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => (inputRefs.current[index] = el)}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    className={`codigo-input ${errors.codigo ? 'input-error' : ''}`}
                    value={digit}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    disabled={loading}
                    autoFocus={index === 0}
                  />
                ))}
              </div>
              
              {errors.codigo && (
                <span className="error-message">{errors.codigo}</span>
              )}

              <div className="form-actions">
                <button
                  type="submit"
                  className="btn btn-primary btn-full"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="loading"></span>
                      Verificando...
                    </>
                  ) : (
                    'Verificar Código'
                  )}
                </button>
              </div>
            </form>

            <div className="form-footer">
              <p className="footer-text">
                Não recebeu o código?{' '}
                <button
                  type="button"
                  className="footer-link"
                  onClick={handleReenviar}
                  disabled={tempoRestante > 0 || reenviando}
                >
                  {tempoRestante > 0
                    ? `Reenviar em ${tempoRestante}s`
                    : reenviando
                    ? 'Enviando...'
                    : 'Reenviar código'}
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerificacaoDuasEtapasPage;
