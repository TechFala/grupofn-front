import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './PesquisaSatisfacaoFormPage.css';

const PesquisaSatisfacaoFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;
  
  const [formData, setFormData] = useState({
    nome: '',
    descricao: '',
    momento: 'onboarding',
    clientes: [],
    dataEnvio: '',
    questionario: ''
  });
  const [questionariosDisponiveis, setQuestionariosDisponiveis] = useState([]);
  const [clientesDisponiveis, setClientesDisponiveis] = useState([]);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    // Carregar questionários e clientes disponíveis
    setQuestionariosDisponiveis([
      { id: 1, nome: 'Pesquisa de Satisfação - Onboarding' },
      { id: 2, nome: 'Pesquisa de Satisfação - Geral' }
    ]);
    
    setClientesDisponiveis([
      { id: 1, nome: 'Maria Santos', empresa: 'Empresa Exemplo 1' },
      { id: 2, nome: 'João Silva', empresa: 'Empresa Exemplo 2' }
    ]);

    if (isEdit) {
      // Carregar dados da pesquisa
      setFormData({
        nome: 'Pesquisa de Satisfação - Janeiro 2025',
        descricao: 'Pesquisa para clientes em onboarding',
        momento: 'onboarding',
        clientes: ['1', '2'],
        dataEnvio: '2025-01-25',
        questionario: '1'
      });
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleClienteToggle = (clienteId) => {
    setFormData(prev => ({
      ...prev,
      clientes: prev.clientes.includes(clienteId)
        ? prev.clientes.filter(id => id !== clienteId)
        : [...prev.clientes, clienteId]
    }));
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.nome.trim()) {
      newErrors.nome = 'Nome é obrigatório';
    }
    
    if (!formData.questionario) {
      newErrors.questionario = 'Selecione um questionário';
    }
    
    if (formData.clientes.length === 0) {
      newErrors.clientes = 'Selecione pelo menos um cliente';
    }
    
    if (!formData.dataEnvio) {
      newErrors.dataEnvio = 'Data de envio é obrigatória';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }
    
    setSaving(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      navigate('/sucesso-cliente/pesquisas');
    } catch (error) {
      setErrors({ submit: 'Erro ao salvar pesquisa.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="pesquisa-satisfacao-form-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate('/sucesso-cliente/pesquisas')}
            >
              Pesquisas de Satisfação
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">
              {isEdit ? 'Editar Pesquisa' : 'Nova Pesquisa'}
            </span>
          </div>
          <h1 className="page-title">
            {isEdit ? 'Editar Pesquisa de Satisfação' : 'Nova Pesquisa de Satisfação'}
          </h1>
        </div>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit} className="pesquisa-form">
          <div className="form-section">
            <h3 className="form-section-title">Informações Básicas</h3>
            <div className="form-grid">
              <div className="input-group">
                <label htmlFor="nome" className="label">Nome da Pesquisa *</label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  className={`input ${errors.nome ? 'input-error' : ''}`}
                  value={formData.nome}
                  onChange={handleChange}
                  placeholder="Ex: Pesquisa de Satisfação - Janeiro 2025"
                  required
                  disabled={saving}
                />
                {errors.nome && (
                  <span className="error-message">{errors.nome}</span>
                )}
              </div>

              <div className="input-group">
                <label htmlFor="momento" className="label">Momento *</label>
                <select
                  id="momento"
                  name="momento"
                  className="input"
                  value={formData.momento}
                  onChange={handleChange}
                  required
                  disabled={saving}
                >
                  <option value="onboarding">Durante o Onboarding</option>
                  <option value="fora_onboarding">Fora do Onboarding</option>
                </select>
              </div>

              <div className="input-group full-width">
                <label htmlFor="descricao" className="label">Descrição</label>
                <textarea
                  id="descricao"
                  name="descricao"
                  className="input"
                  value={formData.descricao}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Descrição opcional da pesquisa"
                  disabled={saving}
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3 className="form-section-title">Questionário</h3>
            <div className="input-group">
              <label htmlFor="questionario" className="label">Questionário *</label>
              <select
                id="questionario"
                name="questionario"
                className={`input ${errors.questionario ? 'input-error' : ''}`}
                value={formData.questionario}
                onChange={handleChange}
                required
                disabled={saving}
              >
                <option value="">Selecione um questionário</option>
                {questionariosDisponiveis.map(q => (
                  <option key={q.id} value={q.id}>
                    {q.nome}
                  </option>
                ))}
              </select>
              {errors.questionario && (
                <span className="error-message">{errors.questionario}</span>
              )}
            </div>
          </div>

          <div className="form-section">
            <h3 className="form-section-title">Clientes</h3>
            <div className="input-group full-width">
              <p className="section-hint">
                Selecione os clientes que receberão esta pesquisa
              </p>
              <div className="clientes-list">
                {clientesDisponiveis.map(cliente => (
                  <label key={cliente.id} className="checkbox-label-large">
                    <input
                      type="checkbox"
                      checked={formData.clientes.includes(cliente.id.toString())}
                      onChange={() => handleClienteToggle(cliente.id.toString())}
                      disabled={saving}
                    />
                    <div>
                      <span>{cliente.nome}</span>
                      <span className="cliente-empresa">{cliente.empresa}</span>
                    </div>
                  </label>
                ))}
              </div>
              {errors.clientes && (
                <span className="error-message">{errors.clientes}</span>
              )}
            </div>
          </div>

          <div className="form-section">
            <h3 className="form-section-title">Agendamento</h3>
            <div className="input-group">
              <label htmlFor="dataEnvio" className="label">Data de Envio *</label>
              <input
                type="datetime-local"
                id="dataEnvio"
                name="dataEnvio"
                className={`input ${errors.dataEnvio ? 'input-error' : ''}`}
                value={formData.dataEnvio}
                onChange={handleChange}
                required
                disabled={saving}
              />
              {errors.dataEnvio && (
                <span className="error-message">{errors.dataEnvio}</span>
              )}
            </div>
          </div>

          {errors.submit && (
            <div className="error-message">{errors.submit}</div>
          )}

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => navigate('/sucesso-cliente/pesquisas')}
              disabled={saving}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={saving}
            >
              {saving ? (
                <>
                  <span className="loading"></span>
                  Salvando...
                </>
              ) : (
                'Salvar e Agendar Envio'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PesquisaSatisfacaoFormPage;



