import React, { useState, useEffect } from 'react';
import './ConfiguracoesPage.css';

const ConfiguracoesPage = () => {
  const [configuracoes, setConfiguracoes] = useState({
    notificacoes: {
      email: true,
      sistema: true,
      whatsapp: false
    },
    preferencias: {
      tema: 'claro',
      idioma: 'pt-BR',
      timezone: 'America/Sao_Paulo'
    },
    integracoes: {
      powerbi: true,
      quatroC: true
    }
  });
  const [saving, setSaving] = useState(false);

  const handleChange = (categoria, campo, value) => {
    setConfiguracoes(prev => ({
      ...prev,
      [categoria]: {
        ...prev[categoria],
        [campo]: value
      }
    }));
  };

  const handleSalvar = async () => {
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

  return (
    <div className="configuracoes-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Configurações</h1>
          <p className="page-subtitle">
            Gerencie suas preferências e configurações da plataforma
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={handleSalvar}
          disabled={saving}
        >
          {saving ? 'Salvando...' : 'Salvar Configurações'}
        </button>
      </div>

      <div className="configuracoes-content">
        {/* Notificações */}
        <div className="config-section">
          <h2 className="section-title">Notificações</h2>
          <div className="config-items">
            <div className="config-item">
              <div className="config-info">
                <h3 className="config-title">Notificações por E-mail</h3>
                <p className="config-description">
                  Receba notificações importantes por e-mail
                </p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={configuracoes.notificacoes.email}
                  onChange={(e) => handleChange('notificacoes', 'email', e.target.checked)}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="config-item">
              <div className="config-info">
                <h3 className="config-title">Notificações no Sistema</h3>
                <p className="config-description">
                  Receba notificações dentro da plataforma
                </p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={configuracoes.notificacoes.sistema}
                  onChange={(e) => handleChange('notificacoes', 'sistema', e.target.checked)}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="config-item">
              <div className="config-info">
                <h3 className="config-title">Notificações por WhatsApp</h3>
                <p className="config-description">
                  Receba notificações via WhatsApp
                </p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={configuracoes.notificacoes.whatsapp}
                  onChange={(e) => handleChange('notificacoes', 'whatsapp', e.target.checked)}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>
          </div>
        </div>

        {/* Preferências */}
        <div className="config-section">
          <h2 className="section-title">Preferências</h2>
          <div className="config-items">
            <div className="config-item">
              <div className="config-info">
                <h3 className="config-title">Tema</h3>
                <p className="config-description">
                  Escolha o tema de exibição da plataforma
                </p>
              </div>
              <select
                className="input"
                value={configuracoes.preferencias.tema}
                onChange={(e) => handleChange('preferencias', 'tema', e.target.value)}
              >
                <option value="claro">Claro</option>
                <option value="escuro">Escuro</option>
                <option value="auto">Automático</option>
              </select>
            </div>

            <div className="config-item">
              <div className="config-info">
                <h3 className="config-title">Idioma</h3>
                <p className="config-description">
                  Selecione o idioma da interface
                </p>
              </div>
              <select
                className="input"
                value={configuracoes.preferencias.idioma}
                onChange={(e) => handleChange('preferencias', 'idioma', e.target.value)}
              >
                <option value="pt-BR">Português (Brasil)</option>
                <option value="en-US">English</option>
                <option value="es-ES">Español</option>
              </select>
            </div>

            <div className="config-item">
              <div className="config-info">
                <h3 className="config-title">Fuso Horário</h3>
                <p className="config-description">
                  Configure o fuso horário para datas e horários
                </p>
              </div>
              <select
                className="input"
                value={configuracoes.preferencias.timezone}
                onChange={(e) => handleChange('preferencias', 'timezone', e.target.value)}
              >
                <option value="America/Sao_Paulo">America/São Paulo (GMT-3)</option>
                <option value="America/Manaus">America/Manaus (GMT-4)</option>
                <option value="America/Rio_Branco">America/Rio Branco (GMT-5)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Integrações */}
        <div className="config-section">
          <h2 className="section-title">Integrações</h2>
          <div className="config-items">
            <div className="config-item">
              <div className="config-info">
                <h3 className="config-title">PowerBI</h3>
                <p className="config-description">
                  Habilitar visualização de dashboards PowerBI
                </p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={configuracoes.integracoes.powerbi}
                  onChange={(e) => handleChange('integracoes', 'powerbi', e.target.checked)}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="config-item">
              <div className="config-info">
                <h3 className="config-title">4C</h3>
                <p className="config-description">
                  Habilitar sincronização com sistema 4C
                </p>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={configuracoes.integracoes.quatroC}
                  onChange={(e) => handleChange('integracoes', 'quatroC', e.target.checked)}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfiguracoesPage;
