import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './PesquisasListPage.css';

const PesquisasListPage = () => {
  const navigate = useNavigate();
  const [pesquisas, setPesquisas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    busca: '',
    momento: '',
    status: ''
  });

  useEffect(() => {
    const fetchPesquisas = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setPesquisas([
        {
          id: 1,
          nome: 'Pesquisa de Satisfação - Janeiro 2025',
          momento: 'onboarding',
          questionario: 'Pesquisa de Satisfação - Onboarding',
          clientes: 15,
          respostas: 12,
          dataEnvio: '2025-01-25',
          status: 'enviada'
        }
      ]);
      
      setLoading(false);
    };

    fetchPesquisas();
  }, [filtros]);

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNovaPesquisa = () => {
    navigate('/sucesso-cliente/pesquisas/nova');
  };

  return (
    <div className="pesquisas-list-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Pesquisas de Satisfação</h1>
          <p className="page-subtitle">
            Gerencie as pesquisas enviadas aos clientes
          </p>
        </div>
        <button className="btn btn-primary" onClick={handleNovaPesquisa}>
          + Nova Pesquisa
        </button>
      </div>

      <div className="filtros-card">
        <div className="filtros-grid">
          <div className="input-group">
            <input
              type="text"
              className="input"
              placeholder="Buscar por nome..."
              value={filtros.busca}
              onChange={(e) => handleFiltroChange('busca', e.target.value)}
            />
          </div>
          <div className="input-group">
            <select
              className="input"
              value={filtros.momento}
              onChange={(e) => handleFiltroChange('momento', e.target.value)}
            >
              <option value="">Todos os momentos</option>
              <option value="onboarding">Durante o Onboarding</option>
              <option value="fora_onboarding">Fora do Onboarding</option>
            </select>
          </div>
          <div className="input-group">
            <select
              className="input"
              value={filtros.status}
              onChange={(e) => handleFiltroChange('status', e.target.value)}
            >
              <option value="">Todos os status</option>
              <option value="enviada">Enviadas</option>
              <option value="agendada">Agendadas</option>
              <option value="rascunho">Rascunhos</option>
            </select>
          </div>
        </div>
      </div>

      <div className="table-card">
        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando pesquisas...</p>
          </div>
        ) : pesquisas.length === 0 ? (
          <div className="empty-state">
            <p>Nenhuma pesquisa encontrada</p>
            <button className="btn btn-primary" onClick={handleNovaPesquisa}>
              Criar primeira pesquisa
            </button>
          </div>
        ) : (
          <>
            <div className="table-header">
              <p className="table-count">
                {pesquisas.length} pesquisa(s) encontrada(s)
              </p>
            </div>
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>Nome</th>
                    <th>Momento</th>
                    <th>Questionário</th>
                    <th>Clientes</th>
                    <th>Respostas</th>
                    <th>Data de Envio</th>
                    <th>Status</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {pesquisas.map((pesquisa) => (
                    <tr key={pesquisa.id}>
                      <td>
                        <button
                          className="table-link"
                          onClick={() => navigate(`/sucesso-cliente/pesquisas/${pesquisa.id}`)}
                        >
                          {pesquisa.nome}
                        </button>
                      </td>
                      <td>
                        <span className="badge badge-info">
                          {pesquisa.momento === 'onboarding' ? 'Onboarding' : 'Fora do Onboarding'}
                        </span>
                      </td>
                      <td>{pesquisa.questionario}</td>
                      <td>{pesquisa.clientes}</td>
                      <td>
                        <div className="respostas-info">
                          <span>{pesquisa.respostas} / {pesquisa.clientes}</span>
                          <div className="progresso-bar-small">
                            <div
                              className="progresso-fill"
                              style={{ width: `${(pesquisa.respostas / pesquisa.clientes) * 100}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td>
                        {new Date(pesquisa.dataEnvio).toLocaleDateString('pt-BR')}
                      </td>
                      <td>
                        <span className={`badge badge-${pesquisa.status}`}>
                          {pesquisa.status === 'enviada' ? 'Enviada' :
                           pesquisa.status === 'agendada' ? 'Agendada' : 'Rascunho'}
                        </span>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => navigate(`/sucesso-cliente/pesquisas/${pesquisa.id}`)}
                            title="Ver detalhes"
                          >
                            👁️
                          </button>
                          {pesquisa.status === 'rascunho' && (
                            <button
                              className="btn btn-ghost btn-sm"
                              onClick={() => navigate(`/sucesso-cliente/pesquisas/${pesquisa.id}/editar`)}
                              title="Editar"
                            >
                              ✏️
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default PesquisasListPage;



