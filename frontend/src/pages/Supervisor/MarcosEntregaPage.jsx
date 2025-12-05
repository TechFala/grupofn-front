import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './MarcosEntregaPage.css';

const MarcosEntregaPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [marcos, setMarcos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    descricao: '',
    porcentagem: 50,
    notificacao: null
  });

  useEffect(() => {
    const fetchMarcos = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // SD-6: Marcos de entrega para envio de notificações
      setMarcos([
        {
          id: 1,
          nome: '50% do Onboarding',
          descricao: 'Cliente completou 50% do onboarding',
          porcentagem: 50,
          notificacao: {
            id: 1,
            titulo: 'Parabéns! Você completou 50%!'
          }
        }
      ]);
      
      setLoading(false);
    };

    fetchMarcos();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'porcentagem' ? parseInt(value) : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Criar novo marco
    const novoMarco = {
      id: Date.now(),
      ...formData
    };
    setMarcos(prev => [...prev, novoMarco]);
    setMostrarForm(false);
    setFormData({ nome: '', descricao: '', porcentagem: 50, notificacao: null });
  };

  const handleRemover = (marcoId) => {
    setMarcos(prev => prev.filter(m => m.id !== marcoId));
  };

  return (
    <div className="marcos-entrega-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate(`/supervisor/onboarding/${id}`)}
            >
              Onboarding
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">Marcos de Entrega</span>
          </div>
          <h1 className="page-title">Marcos de Entrega</h1>
          <p className="page-subtitle">
            Configure marcos para envio de notificações e parabenizações
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => setMostrarForm(!mostrarForm)}
        >
          {mostrarForm ? 'Cancelar' : '+ Novo Marco'}
        </button>
      </div>

      {/* Formulário de Novo Marco */}
      {mostrarForm && (
        <div className="form-card">
          <h3 className="form-titulo">Criar Novo Marco</h3>
          <form onSubmit={handleSubmit} className="marco-form">
            <div className="form-grid">
              <div className="input-group">
                <label htmlFor="nome" className="label">Nome do Marco *</label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  className="input"
                  value={formData.nome}
                  onChange={handleChange}
                  placeholder="Ex: 50% do Onboarding"
                  required
                />
              </div>
              <div className="input-group">
                <label htmlFor="porcentagem" className="label">Porcentagem *</label>
                <input
                  type="number"
                  id="porcentagem"
                  name="porcentagem"
                  className="input"
                  value={formData.porcentagem}
                  onChange={handleChange}
                  min="0"
                  max="100"
                  required
                />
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
                  placeholder="Descrição do marco..."
                />
              </div>
              <div className="input-group full-width">
                <label htmlFor="notificacao" className="label">Notificação Associada</label>
                <select
                  id="notificacao"
                  name="notificacao"
                  className="input"
                  value={formData.notificacao || ''}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    notificacao: e.target.value ? { id: e.target.value } : null
                  }))}
                >
                  <option value="">Nenhuma (criar nova)</option>
                  <option value="1">Notificação 1</option>
                </select>
                <p className="input-hint">
                  Selecione uma notificação existente ou deixe em branco para criar nova
                </p>
              </div>
            </div>
            <div className="form-actions">
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setMostrarForm(false)}
              >
                Cancelar
              </button>
              <button type="submit" className="btn btn-primary">
                Criar Marco
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Lista de Marcos */}
      <div className="marcos-card">
        <h2 className="marcos-titulo">Marcos Configurados</h2>
        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando marcos...</p>
          </div>
        ) : marcos.length === 0 ? (
          <div className="empty-state">
            <p>Nenhum marco configurado</p>
            <p className="empty-hint">
              Crie marcos para enviar notificações e parabenizações quando o cliente 
              atingir determinadas porcentagens do onboarding.
            </p>
          </div>
        ) : (
          <div className="marcos-lista">
            {marcos.map(marco => (
              <div key={marco.id} className="marco-item">
                <div className="marco-content">
                  <div className="marco-header">
                    <h3 className="marco-nome">{marco.nome}</h3>
                    <span className="marco-porcentagem">{marco.porcentagem}%</span>
                  </div>
                  {marco.descricao && (
                    <p className="marco-descricao">{marco.descricao}</p>
                  )}
                  {marco.notificacao && (
                    <div className="marco-notificacao">
                      <span className="badge badge-info">
                        Notificação: {marco.notificacao.titulo}
                      </span>
                    </div>
                  )}
                </div>
                <div className="marco-actions">
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => navigate(`/supervisor/onboarding/${id}/marco/${marco.id}/editar`)}
                  >
                    Editar
                  </button>
                  <button
                    className="btn btn-error btn-sm"
                    onClick={() => handleRemover(marco.id)}
                  >
                    Remover
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MarcosEntregaPage;



