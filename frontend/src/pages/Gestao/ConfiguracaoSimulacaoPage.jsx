import React, { useState, useEffect } from 'react';
import { configuracoesService, questionariosService, planosService } from '../../services/api';
import './ConfiguracaoSimulacaoPage.css';

const ConfiguracaoSimulacaoPage = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [questionarios, setQuestionarios] = useState([]);
  const [planos, setPlanos] = useState([]);
  const [config, setConfig] = useState({
    questionario_simulacao_id: null,
    regra_atribuicao: 'pontuacao', // pontuacao, manual, todos
    mostrar_valores: false,
    texto_cta: 'Entre em contato conosco'
  });
  const [regrasPlanos, setRegrasPlanos] = useState([]);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const carregarDados = async () => {
      setLoading(true);
      try {
        // Carregar configurações
        const configRes = await configuracoesService.obter();
        if (configRes.data.data) {
          setConfig({
            questionario_simulacao_id: configRes.data.data.questionario_simulacao_id || null,
            regra_atribuicao: configRes.data.data.regra_atribuicao || 'pontuacao',
            mostrar_valores: configRes.data.data.mostrar_valores || false,
            texto_cta: configRes.data.data.texto_cta || 'Entre em contato conosco'
          });
        }

        // Carregar questionários
        const questionariosRes = await questionariosService.listar({
          fields: ['*'],
          filter: { status: { _eq: 'ativo' } },
          sort: ['nome']
        });
        setQuestionarios(questionariosRes.data.data || []);

        // Carregar planos
        const planosRes = await planosService.listar({
          fields: ['*'],
          filter: { status: { _eq: 'ativo' } },
          sort: ['ordem', 'nome']
        });
        const planosData = planosRes.data.data || [];
        setPlanos(planosData);

        // Carregar regras de planos (se existirem)
        // Por enquanto, criar regras baseadas nos planos
        setRegrasPlanos(planosData.map(p => ({
          plano_id: p.id,
          plano_nome: p.nome,
          pontuacao_minima: p.pontuacao_minima || 0,
          pontuacao_maxima: p.pontuacao_maxima || null,
          ordem: p.ordem || 0,
          ativo: true
        })));
      } catch (error) {
        console.error('Erro ao carregar dados:', error);
        setErrors({ submit: 'Erro ao carregar configurações.' });
      } finally {
        setLoading(false);
      }
    };

    carregarDados();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setConfig(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleRegraChange = (planoId, field, value) => {
    setRegrasPlanos(prev => prev.map(regra => 
      regra.plano_id === planoId 
        ? { ...regra, [field]: value }
        : regra
    ));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrors({});

    try {
      // Atualizar configurações globais (singleton, sempre ID 1)
      const configData = {
        questionario_simulacao_id: config.questionario_simulacao_id ? parseInt(config.questionario_simulacao_id) : null,
        regra_atribuicao: config.regra_atribuicao,
        mostrar_valores: config.mostrar_valores,
        texto_cta: config.texto_cta
      };
      await configuracoesService.atualizar(configData);

      // Atualizar pontuação dos planos
      for (const regra of regrasPlanos) {
        await planosService.atualizar(regra.plano_id, {
          pontuacao_minima: parseFloat(regra.pontuacao_minima) || 0,
          pontuacao_maxima: regra.pontuacao_maxima ? parseFloat(regra.pontuacao_maxima) : null
        });
      }

      alert('Configurações salvas com sucesso!');
    } catch (error) {
      console.error('Erro ao salvar configurações:', error);
      setErrors({ submit: 'Erro ao salvar configurações. Tente novamente.' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="configuracao-simulacao-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando configurações...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="configuracao-simulacao-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Configuração da Simulação</h1>
          <p className="page-subtitle">
            Configure qual questionário usar na landing e como os planos são atribuídos
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="form-card">
        <div className="form-section">
          <h2 className="form-section-title">Questionário da Simulação</h2>
          <div className="form-grid">
            <div className="input-group full-width">
              <label htmlFor="questionario_simulacao_id" className="label">
                Questionário Ativo na Landing Page *
              </label>
              <select
                id="questionario_simulacao_id"
                name="questionario_simulacao_id"
                className="input"
                value={config.questionario_simulacao_id || ''}
                onChange={handleChange}
                required
                disabled={saving}
              >
                <option value="">Selecione um questionário</option>
                {questionarios
                  .filter(q => q.tipo === 'simulacao_prospect')
                  .map(q => (
                    <option key={q.id} value={q.id}>
                      {q.nome} {q.usar_pontuacao ? '(Com pontuação)' : '(Sem pontuação)'}
                    </option>
                  ))}
              </select>
              <p className="input-hint">
                Este questionário será usado quando o usuário clicar em "Simule o seu plano FN" na landing page
              </p>
            </div>
          </div>
        </div>

        <div className="form-section">
          <h2 className="form-section-title">Regras de Atribuição de Planos</h2>
          <div className="form-grid">
            <div className="input-group full-width">
              <label htmlFor="regra_atribuicao" className="label">
                Como os planos são atribuídos? *
              </label>
              <select
                id="regra_atribuicao"
                name="regra_atribuicao"
                className="input"
                value={config.regra_atribuicao}
                onChange={handleChange}
                required
                disabled={saving}
              >
                <option value="pontuacao">Por Pontuação (baseado nas respostas)</option>
                <option value="manual">Manual (sempre mostrar todos os planos)</option>
                <option value="todos">Mostrar Todos (sem filtro)</option>
              </select>
              <p className="input-hint">
                {config.regra_atribuicao === 'pontuacao' && 
                  'Os planos serão sugeridos baseados na pontuação calculada das respostas'}
                {config.regra_atribuicao === 'manual' && 
                  'Todos os planos serão mostrados, independente da pontuação'}
                {config.regra_atribuicao === 'todos' && 
                  'Todos os planos ativos serão exibidos'}
              </p>
            </div>

            <div className="input-group full-width">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="mostrar_valores"
                  checked={config.mostrar_valores}
                  onChange={handleChange}
                  disabled={saving}
                />
                <div>
                  <span>Mostrar valores dos planos na simulação</span>
                  <p className="input-hint">
                    Se desmarcado, mostrará apenas "Valor a partir de..." ou ocultará completamente
                  </p>
                </div>
              </label>
            </div>

            <div className="input-group full-width">
              <label htmlFor="texto_cta" className="label">
                Texto do Botão de Contato
              </label>
              <input
                type="text"
                id="texto_cta"
                name="texto_cta"
                className="input"
                value={config.texto_cta}
                onChange={handleChange}
                placeholder="Entre em contato conosco"
                disabled={saving}
              />
            </div>
          </div>
        </div>

        {config.regra_atribuicao === 'pontuacao' && (
          <div className="form-section">
            <h2 className="form-section-title">Configuração de Pontuação por Plano</h2>
            <p className="section-description">
              Defina a pontuação mínima e máxima para cada plano ser sugerido
            </p>
            
            <div className="regras-planos-list">
              {regrasPlanos
                .sort((a, b) => (a.ordem || 0) - (b.ordem || 0))
                .map((regra) => (
                  <div key={regra.plano_id} className="regra-plano-card">
                    <div className="regra-plano-header">
                      <h3 className="regra-plano-nome">{regra.plano_nome}</h3>
                    </div>
                    <div className="regra-plano-fields">
                      <div className="input-group">
                        <label className="label">Pontuação Mínima *</label>
                        <input
                          type="number"
                          step="0.1"
                          className="input"
                          value={regra.pontuacao_minima || 0}
                          onChange={(e) => handleRegraChange(regra.plano_id, 'pontuacao_minima', e.target.value)}
                          placeholder="0"
                          min="0"
                          disabled={saving}
                          required
                        />
                        <p className="input-hint">Plano será sugerido se pontuação ≥ este valor</p>
                      </div>
                      <div className="input-group">
                        <label className="label">Pontuação Máxima</label>
                        <input
                          type="number"
                          step="0.1"
                          className="input"
                          value={regra.pontuacao_maxima || ''}
                          onChange={(e) => handleRegraChange(regra.plano_id, 'pontuacao_maxima', e.target.value || null)}
                          placeholder="Sem limite"
                          min="0"
                          disabled={saving}
                        />
                        <p className="input-hint">Deixe vazio para sem limite superior</p>
                      </div>
                    </div>
                  </div>
                ))}
            </div>

            {regrasPlanos.length === 0 && (
              <div className="empty-state">
                <p>Nenhum plano ativo encontrado. Crie planos primeiro em "Planos".</p>
              </div>
            )}
          </div>
        )}

        {errors.submit && (
          <div className="error-message">{errors.submit}</div>
        )}

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={saving}
          >
            {saving ? 'Salvando...' : 'Salvar Configurações'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ConfiguracaoSimulacaoPage;

