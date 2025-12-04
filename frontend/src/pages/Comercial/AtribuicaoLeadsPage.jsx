import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AtribuicaoLeadsPage.css';

const AtribuicaoLeadsPage = () => {
  const navigate = useNavigate();
  const [prospectsSemComercial, setProspectsSemComercial] = useState([]);
  const [clientesSemComercial, setClientesSemComercial] = useState([]);
  const [comerciais, setComerciais] = useState([]);
  const [tipoSelecionado, setTipoSelecionado] = useState('prospects');
  const [itensSelecionados, setItensSelecionados] = useState([]);
  const [comercialSelecionado, setComercialSelecionado] = useState('');
  const [loading, setLoading] = useState(true);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // CM-5: Prospects e clientes sem comercial responsável
      setProspectsSemComercial([
        {
          id: 1,
          nome: 'Prospect Exemplo 1',
          email: 'prospect1@email.com',
          telefone: '(11) 99999-9999'
        }
      ]);
      
      setClientesSemComercial([
        {
          id: 1,
          nome: 'Cliente Exemplo 1',
          email: 'cliente1@email.com',
          telefone: '(11) 88888-8888'
        }
      ]);
      
      setComerciais([
        { id: 1, nome: 'João Silva', email: 'joao@gruponf.com' },
        { id: 2, nome: 'Maria Santos', email: 'maria@gruponf.com' }
      ]);
      
      setLoading(false);
    };

    fetchData();
  }, []);

  const handleToggleItem = (itemId) => {
    setItensSelecionados(prev =>
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleSelecionarTodos = () => {
    const itens = tipoSelecionado === 'prospects' 
      ? prospectsSemComercial 
      : clientesSemComercial;
    setItensSelecionados(itens.map(item => item.id));
  };

  const handleAtribuir = async () => {
    if (itensSelecionados.length === 0) {
      alert('Selecione pelo menos um item');
      return;
    }
    
    if (!comercialSelecionado) {
      alert('Selecione um comercial');
      return;
    }

    setSalvando(true);
    
    try {
      // CM-5: Atribuir em massa
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert(`${itensSelecionados.length} item(s) atribuído(s) com sucesso!`);
      navigate('/comercial/dashboard');
    } catch (error) {
      alert('Erro ao atribuir. Tente novamente.');
    } finally {
      setSalvando(false);
    }
  };

  const itensAtuais = tipoSelecionado === 'prospects' 
    ? prospectsSemComercial 
    : clientesSemComercial;

  return (
    <div className="atribuicao-leads-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate('/comercial/dashboard')}
            >
              Dashboard
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">Atribuir Leads</span>
          </div>
          <h1 className="page-title">Atribuir Leads</h1>
          <p className="page-subtitle">
            Atribua prospects e clientes sem comercial responsável
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs-container">
        <button
          className={`tab ${tipoSelecionado === 'prospects' ? 'active' : ''}`}
          onClick={() => {
            setTipoSelecionado('prospects');
            setItensSelecionados([]);
          }}
        >
          Prospects ({prospectsSemComercial.length})
        </button>
        <button
          className={`tab ${tipoSelecionado === 'clientes' ? 'active' : ''}`}
          onClick={() => {
            setTipoSelecionado('clientes');
            setItensSelecionados([]);
          }}
        >
          Clientes ({clientesSemComercial.length})
        </button>
      </div>

      <div className="atribuicao-layout">
        <div className="itens-section">
          <div className="section-header">
            <h2 className="section-title">
              {tipoSelecionado === 'prospects' ? 'Prospects' : 'Clientes'} sem Comercial
            </h2>
            <button
              className="btn btn-ghost btn-sm"
              onClick={handleSelecionarTodos}
            >
              Selecionar Todos
            </button>
          </div>

          <div className="itens-lista">
            {loading ? (
              <div className="loading-container">
                <div className="loading"></div>
                <p>Carregando...</p>
              </div>
            ) : itensAtuais.length === 0 ? (
              <div className="empty-state">
                <p>Nenhum {tipoSelecionado === 'prospects' ? 'prospect' : 'cliente'} sem comercial encontrado</p>
              </div>
            ) : (
              itensAtuais.map(item => (
                <label
                  key={item.id}
                  className={`item-card ${itensSelecionados.includes(item.id) ? 'selecionado' : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={itensSelecionados.includes(item.id)}
                    onChange={() => handleToggleItem(item.id)}
                  />
                  <div className="item-info">
                    <h3 className="item-nome">{item.nome}</h3>
                    <p className="item-email">{item.email}</p>
                    <p className="item-telefone">{item.telefone}</p>
                  </div>
                </label>
              ))
            )}
          </div>
        </div>

        <div className="atribuicao-section">
          <div className="atribuicao-card">
            <h3 className="atribuicao-titulo">Atribuir para</h3>
            <div className="input-group">
              <label className="label">Comercial *</label>
              <select
                className="input"
                value={comercialSelecionado}
                onChange={(e) => setComercialSelecionado(e.target.value)}
                required
                disabled={salvando}
              >
                <option value="">Selecione um comercial</option>
                {comerciais.map(comercial => (
                  <option key={comercial.id} value={comercial.id}>
                    {comercial.nome} - {comercial.email}
                  </option>
                ))}
              </select>
            </div>

            <div className="atribuicao-resumo">
              <p className="resumo-texto">
                <strong>{itensSelecionados.length}</strong> {tipoSelecionado === 'prospects' ? 'prospect(s)' : 'cliente(s)'} selecionado(s)
              </p>
            </div>

            <div className="atribuicao-actions">
              <button
                className="btn btn-ghost"
                onClick={() => navigate('/comercial/dashboard')}
                disabled={salvando}
              >
                Cancelar
              </button>
              <button
                className="btn btn-primary"
                onClick={handleAtribuir}
                disabled={salvando || itensSelecionados.length === 0 || !comercialSelecionado}
              >
                {salvando ? (
                  <>
                    <span className="loading"></span>
                    Atribuindo...
                  </>
                ) : (
                  'Atribuir'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AtribuicaoLeadsPage;


