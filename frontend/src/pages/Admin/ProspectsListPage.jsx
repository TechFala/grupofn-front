import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { prospectsService, simulacoesService } from '../../services/api';
import './ProspectsListPage.css';

const ProspectsListPage = () => {
  const navigate = useNavigate();
  const [prospects, setProspects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    busca: '',
    uf: '',
    resultadoSimulacao: '',
    statusSimulacao: ''
  });

  useEffect(() => {
    const fetchProspects = async () => {
      setLoading(true);
      try {
        // Adm-16: Filtrar por resultado de simulação, status de simulação e UF
        const filterConditions = [];
        
        if (filtros.busca) {
          filterConditions.push({
            _or: [
              { nome: { _icontains: filtros.busca } },
              { email: { _icontains: filtros.busca } },
              { telefone: { _icontains: filtros.busca } }
            ]
          });
        }
        
        if (filtros.uf) {
          filterConditions.push({ uf: { _eq: filtros.uf } });
        }
        
        const query = {
          fields: ['id', 'nome', 'email', 'telefone', 'logradouro', 'uf', 'status']
        };
        
        if (filterConditions.length > 0) {
          query.filter = filterConditions.length === 1 
            ? filterConditions[0] 
            : { _and: filterConditions };
        }
        
        const response = await prospectsService.listar(query);
        const prospectsData = response.data.data || [];
        
        // Buscar simulações para cada prospect
        const prospectsComSimulacoes = await Promise.all(
          prospectsData.map(async (prospect) => {
            try {
              const simFilter = { prospect_id: { _eq: prospect.id } };
              
              // Aplicar filtros de simulação
              if (filtros.resultadoSimulacao) {
                simFilter.plano_sugerido_id = { _eq: filtros.resultadoSimulacao };
              }
              
              if (filtros.statusSimulacao) {
                simFilter.status = { _eq: filtros.statusSimulacao };
              }
              
              const simResponse = await simulacoesService.listar({
                filter: simFilter,
                fields: ['id', 'plano_sugerido_id', 'status', 'pontuacao_total'],
                sort: ['-data_criacao'],
                limit: 1
              });
              const simulacao = simResponse.data.data?.[0];
              
              // Se há filtros de simulação e não encontrou, não incluir o prospect
              if ((filtros.resultadoSimulacao || filtros.statusSimulacao) && !simulacao) {
                return null;
              }
              
              return {
                ...prospect,
                simulacao: simulacao ? {
                  resultado: simulacao.plano_sugerido_id || 'N/A',
                  status: simulacao.status || 'pendente'
                } : null
              };
            } catch (error) {
              return { ...prospect, simulacao: null };
            }
          })
        );
        
        // Remover nulls (prospects que não passaram nos filtros de simulação)
        setProspects(prospectsComSimulacoes.filter(p => p !== null));
      } catch (error) {
        console.error('Erro ao carregar prospects:', error);
        setProspects([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProspects();
  }, [filtros]);

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNovoProspect = () => {
    navigate('/admin/prospects/novo');
  };

  return (
    <div className="prospects-list-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Prospects</h1>
          <p className="page-subtitle">
            Gerencie todos os prospects cadastrados
          </p>
        </div>
        <button className="btn btn-primary" onClick={handleNovoProspect}>
          + Novo Prospect
        </button>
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
              value={filtros.uf}
              onChange={(e) => handleFiltroChange('uf', e.target.value)}
            >
              <option value="">Todas as UFs</option>
              <option value="SP">SP</option>
              <option value="RJ">RJ</option>
              {/* Mais UFs */}
            </select>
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
              <option value="em_andamento">Em Andamento</option>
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
            <button className="btn btn-primary" onClick={handleNovoProspect}>
              Criar primeiro prospect
            </button>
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
                    <th>Endereço</th>
                    <th>Simulação</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {prospects.map((prospect) => (
                    <tr key={prospect.id}>
                      <td>
                        <Link 
                          to={`/admin/prospects/${prospect.id}`}
                          className="table-link"
                        >
                          {prospect.nome}
                        </Link>
                      </td>
                      <td>{prospect.email}</td>
                      <td>{prospect.telefone}</td>
                      <td>
                        {prospect.logradouro ? `${prospect.logradouro}, ${prospect.uf}` : '-'}
                      </td>
                      <td>
                        {prospect.simulacao ? (
                          <div className="simulacao-info">
                            <span className="simulacao-resultado">
                              Plano {prospect.simulacao.resultado}
                            </span>
                            <span className={`badge badge-${prospect.simulacao.status || 'pendente'}`}>
                              {prospect.simulacao.status || 'Pendente'}
                            </span>
                          </div>
                        ) : (
                          <span className="badge badge-secondary">Sem simulação</span>
                        )}
                      </td>
                      <td>
                        <div className="table-actions">
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => navigate(`/admin/prospects/${prospect.id}`)}
                            title="Ver detalhes"
                          >
                            Ver
                          </button>
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => navigate(`/admin/prospects/${prospect.id}/editar`)}
                            title="Editar"
                          >
                            Editar
                          </button>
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

export default ProspectsListPage;


