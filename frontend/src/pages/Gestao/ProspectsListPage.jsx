import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { prospectsService, simulacoesService } from '../../services/api';
import './ProspectsListPage.css';

const ProspectsListPage = () => {
  const navigate = useNavigate();
  const [prospects, setProspects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    busca: '',
    resultadoSimulacao: '',
    statusSimulacao: '',
    uf: ''
  });

  useEffect(() => {
    const fetchProspects = async () => {
      setLoading(true);
      try {
        const response = await prospectsService.listar({
          fields: ['id', 'nome', 'email', 'telefone', 'logradouro', 'uf', 'status']
        });
        const prospectsData = response.data.data || [];
        
        // Buscar simulações para cada prospect
        const prospectsComSimulacoes = await Promise.all(
          prospectsData.map(async (prospect) => {
            try {
              const simResponse = await simulacoesService.listar({
                filter: { prospect_id: { _eq: prospect.id } },
                fields: ['id', 'plano_sugerido_id', 'status', 'pontuacao_total'],
                sort: ['-data_criacao'],
                limit: 1
              });
              const simulacao = simResponse.data.data?.[0];
              return {
                ...prospect,
                temSimulacao: !!simulacao,
                resultadoSimulacao: simulacao?.plano_sugerido_id || null,
                statusSimulacao: simulacao?.status || null
              };
            } catch (error) {
              return { ...prospect, temSimulacao: false };
            }
          })
        );
        
        setProspects(prospectsComSimulacoes);
      } catch (error) {
        console.error('Erro ao carregar prospects:', error);
        setProspects([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProspects();
  }, []);

  const handleFiltroChange = (campo, valor) => {
    setFiltros(prev => ({
      ...prev,
      [campo]: valor
    }));
  };

  const prospectsFiltrados = prospects.filter(prospect => {
    if (filtros.busca && !prospect.nome?.toLowerCase().includes(filtros.busca.toLowerCase()) &&
        !prospect.email?.toLowerCase().includes(filtros.busca.toLowerCase())) {
      return false;
    }
    if (filtros.resultadoSimulacao && prospect.resultadoSimulacao?.toString() !== filtros.resultadoSimulacao) {
      return false;
    }
    if (filtros.statusSimulacao && prospect.statusSimulacao !== filtros.statusSimulacao) {
      return false;
    }
    if (filtros.uf && prospect.uf !== filtros.uf) {
      return false;
    }
    return true;
  });

  return (
    <div className="prospects-list-page page-base">
      <div className="page-header">
        <div>
          <h1 className="page-title">Prospects</h1>
          <p className="page-subtitle">
            Gerencie os prospects cadastrados
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => navigate('/admin/prospects/novo')}
        >
          + Novo Prospect
        </button>
      </div>

      <div className="filtros-card">
        <div className="filtros-grid">
          <div className="input-group">
            <label className="label">Buscar</label>
            <input
              type="text"
              className="input"
              placeholder="Nome ou e-mail..."
              value={filtros.busca}
              onChange={(e) => handleFiltroChange('busca', e.target.value)}
            />
          </div>
          <div className="input-group">
            <label className="label">Resultado Simulação</label>
            <select
              className="input"
              value={filtros.resultadoSimulacao}
              onChange={(e) => handleFiltroChange('resultadoSimulacao', e.target.value)}
            >
              <option value="">Todos</option>
              <option value="Plano Básico">Plano Básico</option>
              <option value="Plano Premium">Plano Premium</option>
              <option value="Plano Enterprise">Plano Enterprise</option>
            </select>
          </div>
          <div className="input-group">
            <label className="label">Status Simulação</label>
            <select
              className="input"
              value={filtros.statusSimulacao}
              onChange={(e) => handleFiltroChange('statusSimulacao', e.target.value)}
            >
              <option value="">Todos</option>
              <option value="pendente">Pendente</option>
              <option value="respondida">Respondida</option>
            </select>
          </div>
          <div className="input-group">
            <label className="label">UF</label>
            <select
              className="input"
              value={filtros.uf}
              onChange={(e) => handleFiltroChange('uf', e.target.value)}
            >
              <option value="">Todas</option>
              <option value="SP">SP</option>
              <option value="RJ">RJ</option>
              <option value="MG">MG</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando prospects...</p>
        </div>
      ) : (
        <div className="prospects-table-container">
          <table className="prospects-table">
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
              {prospectsFiltrados.map((prospect) => (
                <tr key={prospect.id}>
                  <td className="nome-cell">{prospect.nome}</td>
                  <td>{prospect.email}</td>
                  <td>{prospect.telefone}</td>
                  <td>{prospect.logradouro} {prospect.uf ? `- ${prospect.uf}` : ''}</td>
                  <td>
                    {prospect.temSimulacao ? (
                      <div className="simulacao-info">
                        <span className="badge badge-info">Plano {prospect.resultadoSimulacao}</span>
                        <span className="badge badge-warning badge-sm">{prospect.statusSimulacao}</span>
                      </div>
                    ) : (
                      <span className="badge badge-secondary">Sem simulação</span>
                    )}
                  </td>
                  <td>
                    <div className="actions-cell">
                      <button
                        className="btn btn-ghost btn-sm"
                        onClick={() => navigate(`/admin/prospects/${prospect.id}`)}
                      >
                        Ver
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ProspectsListPage;


