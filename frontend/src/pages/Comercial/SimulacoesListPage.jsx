import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './SimulacoesListPage.css';

const SimulacoesListPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('clientes');
  const [simulacoesClientes, setSimulacoesClientes] = useState([]);
  const [simulacoesProspects, setSimulacoesProspects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    busca: '',
    status: ''
  });

  useEffect(() => {
    const fetchSimulacoes = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // CM-2.2.1.2 e CM-2.2.2.2: Lista de simulações
      // Conforme card do 4C: Tipo, Botão WhatsApp, Nome de contato, CPF/CNPJ
      setSimulacoesClientes([
        {
          id: 1,
          tipo: 'Cliente',
          nomeContato: 'Maria Santos',
          cpfCnpj: '123.456.789-00',
          telefone: '(11) 99999-9999',
          status: 'pendente',
          dataSimulacao: '2025-01-20',
          planosSugeridos: ['Plano Premium']
        }
      ]);
      
      setSimulacoesProspects([
        {
          id: 2,
          tipo: 'Prospect',
          nomeContato: 'João Prospect',
          cpfCnpj: '987.654.321-00',
          telefone: '(11) 88888-8888',
          status: 'concluida',
          dataSimulacao: '2025-01-19',
          planosSugeridos: ['Plano Digital']
        }
      ]);
      
      setLoading(false);
    };

    fetchSimulacoes();
  }, [filtros]);

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEnviar4C = async (simulacaoId) => {
    // CM-2.2.1.1.1 e CM-2.2.2.1.1: Levar para plataforma 4C
    alert('Enviando simulação para 4C...');
  };

  const simulacoesAtuais = activeTab === 'clientes' 
    ? simulacoesClientes 
    : simulacoesProspects;

  return (
    <div className="simulacoes-list-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Simulações</h1>
          <p className="page-subtitle">
            Gerencie as simulações realizadas por clientes e prospects
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs-container">
        <button
          className={`tab ${activeTab === 'clientes' ? 'active' : ''}`}
          onClick={() => setActiveTab('clientes')}
        >
          Simulações de Clientes ({simulacoesClientes.length})
        </button>
        <button
          className={`tab ${activeTab === 'prospects' ? 'active' : ''}`}
          onClick={() => setActiveTab('prospects')}
        >
          Simulações de Prospects ({simulacoesProspects.length})
        </button>
      </div>

      <div className="filtros-card">
        <div className="filtros-grid">
          <div className="input-group">
            <input
              type="text"
              className="input"
              placeholder="Buscar por nome, CPF/CNPJ..."
              value={filtros.busca}
              onChange={(e) => handleFiltroChange('busca', e.target.value)}
            />
          </div>
          <div className="input-group">
            <select
              className="input"
              value={filtros.status}
              onChange={(e) => handleFiltroChange('status', e.target.value)}
            >
              <option value="">Todos os status</option>
              <option value="pendente">Pendentes de resposta</option>
              <option value="concluida">Concluídas</option>
            </select>
          </div>
        </div>
      </div>

      <div className="simulacoes-container">
        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando simulações...</p>
          </div>
        ) : simulacoesAtuais.length === 0 ? (
          <div className="empty-state">
            <p>Nenhuma simulação encontrada</p>
          </div>
        ) : (
          <div className="simulacoes-grid">
            {simulacoesAtuais.map((simulacao) => (
              <div key={simulacao.id} className="simulacao-card">
                <div className="simulacao-header">
                  <span className={`badge badge-${simulacao.tipo.toLowerCase()}`}>
                    {simulacao.tipo}
                  </span>
                  <span className={`badge badge-${simulacao.status}`}>
                    {simulacao.status === 'pendente' ? 'Pendente' : 'Concluída'}
                  </span>
                </div>
                <div className="simulacao-content">
                  <h3 className="simulacao-nome">{simulacao.nomeContato}</h3>
                  <div className="simulacao-info">
                    <p className="info-item">
                      <strong>CPF/CNPJ:</strong> {simulacao.cpfCnpj}
                    </p>
                    <p className="info-item">
                      <strong>Data:</strong> {new Date(simulacao.dataSimulacao).toLocaleDateString('pt-BR')}
                    </p>
                    {simulacao.planosSugeridos && (
                      <div className="planos-sugeridos">
                        <strong>Planos sugeridos:</strong>
                        <div className="planos-badges">
                          {simulacao.planosSugeridos.map((plano, idx) => (
                            <span key={idx} className="badge badge-info badge-sm">
                              {plano}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="simulacao-actions">
                  <a
                    href={`https://wa.me/55${simulacao.telefone.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-success btn-sm"
                    title="WhatsApp"
                  >
                    📱 WhatsApp
                  </a>
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => navigate(`/comercial/simulacoes/${simulacao.id}`)}
                    title="Ver detalhes"
                  >
                    👁️ Detalhes
                  </button>
                  {simulacao.status === 'pendente' && (
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => handleEnviar4C(simulacao.id)}
                      title="Enviar para 4C"
                    >
                      📤 Enviar 4C
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SimulacoesListPage;



