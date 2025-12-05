import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import './ProspectsComercialPage.css';

const ProspectsComercialPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const semComercial = searchParams.get('semComercial') === 'true';
  
  const [prospects, setProspects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    busca: '',
    resultadoSimulacao: '',
    statusSimulacao: '',
    uf: ''
  });
  const [temPermissaoAtribuir, setTemPermissaoAtribuir] = useState(false);

  useEffect(() => {
    const fetchProspects = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setProspects([
        {
          id: 1,
          nome: 'João Prospect',
          email: 'joao@prospect.com',
          telefone: '(11) 99999-9999',
          uf: 'SP',
          simulacao: {
            resultado: 'Plano Premium',
            status: 'concluida'
          },
          comercialResponsavel: semComercial ? null : 'Maria Silva',
          temComercial: !semComercial
        }
      ]);
      
      setTemPermissaoAtribuir(true);
      setLoading(false);
    };

    fetchProspects();
  }, [filtros, semComercial]);

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAtribuirComercial = (prospectId) => {
    navigate(`/comercial/prospects/${prospectId}/atribuir`);
  };

  const handlePreencherSimulacao = (prospectId) => {
    navigate(`/comercial/prospects/${prospectId}/simulacao`);
  };

  return (
    <div className="prospects-comercial-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">
            {semComercial ? 'Prospects sem Comercial' : 'Prospects'}
          </h1>
          <p className="page-subtitle">
            {semComercial 
              ? 'Prospects que ainda não têm um comercial responsável atribuído'
              : 'Gerencie seus prospects e simulações'}
          </p>
        </div>
        {temPermissaoAtribuir && semComercial && (
          <button
            className="btn btn-primary"
            onClick={() => navigate('/comercial/prospects/atribuir-lote')}
          >
            Atribuir em Lote
          </button>
        )}
      </div>

      <div className="filtros-card">
        <div className="filtros-grid">
          <div className="input-group">
            <input
              type="text"
              className="input"
              placeholder="Buscar por nome, e-mail..."
              value={filtros.busca}
              onChange={(e) => handleFiltroChange('busca', e.target.value)}
            />
          </div>
          <div className="input-group">
            <select
              className="input"
              value={filtros.resultadoSimulacao}
              onChange={(e) => handleFiltroChange('resultadoSimulacao', e.target.value)}
            >
              <option value="">Todos os resultados</option>
              <option value="digital">Plano Digital</option>
              <option value="premium">Plano Premium</option>
              <option value="standard">Plano Standard</option>
            </select>
          </div>
          <div className="input-group">
            <select
              className="input"
              value={filtros.statusSimulacao}
              onChange={(e) => handleFiltroChange('statusSimulacao', e.target.value)}
            >
              <option value="">Todos os status</option>
              <option value="concluida">Concluída</option>
              <option value="pendente">Pendente</option>
            </select>
          </div>
          <div className="input-group">
            <select
              className="input"
              value={filtros.uf}
              onChange={(e) => handleFiltroChange('uf', e.target.value)}
            >
              <option value="">Todas as UFs</option>
              <option value="SP">SP</option>
              <option value="RJ">RJ</option>
            </select>
          </div>
        </div>
      </div>

      <div className="table-card">
        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando prospects...</p>
          </div>
        ) : prospects.length === 0 ? (
          <div className="empty-state">
            <p>Nenhum prospect encontrado</p>
          </div>
        ) : (
          <>
            <div className="table-header">
              <p className="table-count">
                {prospects.length} prospect(s) encontrado(s)
              </p>
            </div>
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>Nome</th>
                    <th>E-mail</th>
                    <th>Telefone</th>
                    <th>UF</th>
                    <th>Simulação</th>
                    {semComercial && <th>Comercial</th>}
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {prospects.map((prospect) => (
                    <tr key={prospect.id}>
                      <td>
                        <button
                          className="table-link"
                          onClick={() => navigate(`/comercial/prospects/${prospect.id}`)}
                        >
                          {prospect.nome}
                        </button>
                      </td>
                      <td>{prospect.email}</td>
                      <td>{prospect.telefone}</td>
                      <td>{prospect.uf}</td>
                      <td>
                        <div className="simulacao-info">
                          <span className="simulacao-resultado">
                            {prospect.simulacao?.resultado || '-'}
                          </span>
                          <span className={`badge badge-${prospect.simulacao?.status || 'pendente'}`}>
                            {prospect.simulacao?.status || 'Pendente'}
                          </span>
                        </div>
                      </td>
                      {semComercial && (
                        <td>
                          {prospect.temComercial ? (
                            <span className="badge badge-success">
                              {prospect.comercialResponsavel}
                            </span>
                          ) : (
                            <span className="badge badge-error">Sem comercial</span>
                          )}
                        </td>
                      )}
                      <td>
                        <div className="table-actions">
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => navigate(`/comercial/prospects/${prospect.id}`)}
                            title="Ver detalhes"
                          >
                            👁️
                          </button>
                          {!prospect.simulacao && (
                            <button
                              className="btn btn-ghost btn-sm"
                              onClick={() => handlePreencherSimulacao(prospect.id)}
                              title="Preencher simulação"
                            >
                              📝
                            </button>
                          )}
                          {semComercial && !prospect.temComercial && temPermissaoAtribuir && (
                            <button
                              className="btn btn-primary btn-sm"
                              onClick={() => handleAtribuirComercial(prospect.id)}
                              title="Atribuir comercial"
                            >
                              👤
                            </button>
                          )}
                          <a
                            href={`https://wa.me/55${prospect.telefone.replace(/\D/g, '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-ghost btn-sm"
                            title="WhatsApp"
                          >
                            📱
                          </a>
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

export default ProspectsComercialPage;



