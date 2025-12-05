import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { authService } from '../../services/api';
import './PerfilUsuarioPage.css';

const PerfilUsuarioPage = () => {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState(null);
  const [formData, setFormData] = useState({
    senhaAtual: '',
    novaSenha: '',
    confirmarSenha: '',
    duasEtapas: false
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});
  const [activeTab, setActiveTab] = useState('perfil');

  const { user } = useAuth();

  useEffect(() => {
    const fetchUsuario = async () => {
      setLoading(true);
      try {
        // GU-3: Visualizar perfil do usuário
        const response = await authService.me();
        const userData = response.data.data;
        
        setUsuario({
          id: userData.id,
          nome: userData.first_name && userData.last_name 
            ? `${userData.first_name} ${userData.last_name}`.trim()
            : userData.email || 'Usuário',
          email: userData.email,
          setor: userData.role?.name || 'N/A',
          perfil: userData.role?.name || 'Cliente',
          duasEtapas: userData.tfa_secret ? true : false,
          dataCriacao: userData.created_on || new Date().toISOString()
        });
        
        setFormData(prev => ({
          ...prev,
          duasEtapas: userData.tfa_secret ? true : false
        }));
      } catch (error) {
        console.error('Erro ao carregar perfil:', error);
        // Usar dados do contexto como fallback
        if (user) {
          setUsuario({
            id: user.id,
            nome: user.nome,
            email: user.email,
            setor: user.perfil,
            perfil: user.perfil,
            duasEtapas: false,
            dataCriacao: new Date().toISOString()
          });
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUsuario();
  }, [user]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateSenha = () => {
    const newErrors = {};

    if (!formData.senhaAtual) {
      newErrors.senhaAtual = 'Senha atual é obrigatória';
    }

    if (!formData.novaSenha) {
      newErrors.novaSenha = 'Nova senha é obrigatória';
    } else if (formData.novaSenha.length < 8) {
      newErrors.novaSenha = 'Senha deve ter no mínimo 8 caracteres';
    }

    if (formData.novaSenha !== formData.confirmarSenha) {
      newErrors.confirmarSenha = 'As senhas não coincidem';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAlterarSenha = async (e) => {
    e.preventDefault();

    if (!validateSenha()) {
      return;
    }

    setSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      alert('Senha alterada com sucesso!');
      setFormData({
        senhaAtual: '',
        novaSenha: '',
        confirmarSenha: '',
        duasEtapas: formData.duasEtapas
      });
    } catch (error) {
      alert('Erro ao alterar senha: ' + error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleSalvarConfiguracoes = async (e) => {
    e.preventDefault();

    setSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      alert('Configurações salvas com sucesso!');
    } catch (error) {
      alert('Erro ao salvar configurações: ' + error.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="perfil-usuario-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando perfil...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="perfil-usuario-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Meu Perfil</h1>
          <p className="page-subtitle">
            Gerencie suas informações pessoais e configurações
          </p>
        </div>
      </div>

      <div className="perfil-tabs">
        <button
          className={`tab-button ${activeTab === 'perfil' ? 'active' : ''}`}
          onClick={() => setActiveTab('perfil')}
        >
          Informações Pessoais
        </button>
        <button
          className={`tab-button ${activeTab === 'senha' ? 'active' : ''}`}
          onClick={() => setActiveTab('senha')}
        >
          Alterar Senha
        </button>
        <button
          className={`tab-button ${activeTab === 'seguranca' ? 'active' : ''}`}
          onClick={() => setActiveTab('seguranca')}
        >
          Segurança
        </button>
      </div>

      <div className="perfil-content">
        {activeTab === 'perfil' && (
          <div className="perfil-card">
            <h2 className="card-title">Informações Pessoais</h2>
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">Nome</span>
                <span className="info-value">{usuario?.nome}</span>
              </div>
              <div className="info-item">
                <span className="info-label">E-mail</span>
                <span className="info-value">{usuario?.email}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Setor</span>
                <span className="info-value">{usuario?.setor}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Perfil</span>
                <span className="info-value">
                  <span className="badge badge-info">{usuario?.perfil}</span>
                </span>
              </div>
              <div className="info-item">
                <span className="info-label">Data de Criação</span>
                <span className="info-value">
                  {new Date(usuario?.dataCriacao).toLocaleDateString('pt-BR')}
                </span>
              </div>
            </div>
            <p className="info-note">
              ℹ️ As informações pessoais são somente visualização. 
              Entre em contato com o administrador para alterações.
            </p>
          </div>
        )}

        {activeTab === 'senha' && (
          <form onSubmit={handleAlterarSenha} className="senha-form">
            <div className="form-card">
              <h2 className="card-title">Alterar Senha</h2>
              <div className="form-grid">
                <div className="input-group">
                  <label className="label">
                    Senha Atual <span className="required">*</span>
                  </label>
                  <input
                    type="password"
                    className={`input ${errors.senhaAtual ? 'error' : ''}`}
                    name="senhaAtual"
                    value={formData.senhaAtual}
                    onChange={handleChange}
                  />
                  {errors.senhaAtual && (
                    <span className="error-message">{errors.senhaAtual}</span>
                  )}
                </div>

                <div className="input-group">
                  <label className="label">
                    Nova Senha <span className="required">*</span>
                  </label>
                  <input
                    type="password"
                    className={`input ${errors.novaSenha ? 'error' : ''}`}
                    name="novaSenha"
                    value={formData.novaSenha}
                    onChange={handleChange}
                  />
                  {errors.novaSenha && (
                    <span className="error-message">{errors.novaSenha}</span>
                  )}
                  <p className="input-hint">
                    Mínimo de 8 caracteres
                  </p>
                </div>

                <div className="input-group">
                  <label className="label">
                    Confirmar Nova Senha <span className="required">*</span>
                  </label>
                  <input
                    type="password"
                    className={`input ${errors.confirmarSenha ? 'error' : ''}`}
                    name="confirmarSenha"
                    value={formData.confirmarSenha}
                    onChange={handleChange}
                  />
                  {errors.confirmarSenha && (
                    <span className="error-message">{errors.confirmarSenha}</span>
                  )}
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={saving}
                >
                  {saving ? 'Salvando...' : 'Alterar Senha'}
                </button>
              </div>
            </div>
          </form>
        )}

        {activeTab === 'seguranca' && (
          <form onSubmit={handleSalvarConfiguracoes} className="seguranca-form">
            <div className="form-card">
              <h2 className="card-title">Configurações de Segurança</h2>
              
              <div className="config-item">
                <div className="config-info">
                  <h3 className="config-title">Verificação em Duas Etapas</h3>
                  <p className="config-description">
                    Adicione uma camada extra de segurança à sua conta
                  </p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    name="duasEtapas"
                    checked={formData.duasEtapas}
                    onChange={handleChange}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>

              <div className="form-actions">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={saving}
                >
                  {saving ? 'Salvando...' : 'Salvar Configurações'}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default PerfilUsuarioPage;
