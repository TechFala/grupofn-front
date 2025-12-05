import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { clientesService, simulacoesService } from '../../services/api';
import './ClientesListPage.css';

const ClientesListPage = () => {
  const navigate = useNavigate();
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    busca: '',
    uf: '',
    status: 'ativo',
    tipoContrato: '',
    resultadoSimulacao: '',
    statusSimulacao: '',
    excecao: ''
  });

  useEffect(() => {
    const fetchClientes = async () => {
      setLoading(true);
      try {
        const response = await clientesService.listar({
          fields: ['id', 'nome', 'email', 'telefone', 'logradouro', 'uf', 'tipo_contrato', 'status'],
          filter: filtros.status && filtros.status !== 'todos' ? { status: { _eq: filtros.status } } : undefined
        });
        const clientesData = response.data.data || [];
        
        // Buscar simulações para cada cliente
        const clientesComSimulacoes = await Promise.all(
          clientesData.map(async (cliente) => {
            try {
              const simResponse = await simulacoesService.listar({
                filter: { cliente_id: { _eq: cliente.id } },
                fields: ['id', 'plano_sugerido_id', 'status', 'pontuacao_total'],
                sort: ['-data_criacao'],
                limit: 1
              });
              const simulacao = simResponse.data.data?.[0];
              return {
                ...cliente,
                temSimulacao: !!simulacao,
                resultadoSimulacao: simulacao?.plano_sugerido_id || null,
                statusSimulacao: simulacao?.status || null
              };
            } catch (error) {
              return { ...cliente, temSimulacao: false };
            }
          })
        );
        
        setClientes(clientesComSimulacoes);
      } catch (error) {
        console.error('Erro ao carregar clientes:', error);
        setClientes([]);
      } finally {
        setLoading(false);
      }
    };

    fetchClientes();
  }, [filtros.status]);

  const handleFiltroChange = (campo, valor) => {
    setFiltros(prev => ({
      ...prev,
      [campo]: valor
    }));
  };

  const clientesFiltrados = clientes.filter(cliente => {
    if (filtros.busca && !cliente.nome?.toLowerCase().includes(filtros.busca.toLowerCase()) &&
        !cliente.email?.toLowerCase().includes(filtros.busca.toLowerCase())) {
      return false;
    }
    if (filtros.uf && cliente.uf !== filtros.uf) {
      return false;
    }
    if (filtros.status && filtros.status !== 'todos' && cliente.status !== filtros.status) {
      return false;
    }
    if (filtros.tipoContrato && cliente.tipo_contrato !== filtros.tipoContrato) {
      return false;
    }
    if (filtros.resultadoSimulacao && cliente.resultadoSimulacao?.toString() !== filtros.resultadoSimulacao) {
      return false;
    }
    if (filtros.statusSimulacao && cliente.statusSimulacao !== filtros.statusSimulacao) {
      return false;
    }
    return true;
  });

  return (
    <div className="clientes-list-page page-base">
      <div className="page-header">
        <div>
          <h1 className="page-title">Clientes</h1>
          <p className="page-subtitle">
            Gerencie os clientes cadastrados
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => navigate('/admin/clientes/novo')}
        >
          + Novo Cliente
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
          <div className="input-group">
            <label className="label">Status</label>
            <select
              className="input"
              value={filtros.status}
              onChange={(e) => handleFiltroChange('status', e.target.value)}
            >
              <option value="ativo">Ativo</option>
              <option value="inativo">Inativo</option>
              <option value="todos">Todos</option>
            </select>
          </div>
          <div className="input-group">
            <label className="label">Tipo de Contrato</label>
            <select
              className="input"
              value={filtros.tipoContrato}
              onChange={(e) => handleFiltroChange('tipoContrato', e.target.value)}
            >
              <option value="">Todos</option>
              <option value="Digital">Digital</option>
              <option value="Premium">Premium</option>
              <option value="Standard">Standard</option>
            </select>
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
        </div>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando clientes...</p>
        </div>
      ) : (
        <div className="clientes-table-container">
          <table className="clientes-table">
            <thead>
              <tr>
                <th>Nome</th>
                <th>E-mail</th>
                <th>Telefone</th>
                <th>Endereço</th>
                <th>CNPJs</th>
                <th>Tipo Contrato</th>
                <th>Simulação</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {clientesFiltrados.map((cliente) => (
                <tr key={cliente.id}>
                  <td className="nome-cell">{cliente.nome}</td>
                  <td>{cliente.email}</td>
                  <td>{cliente.telefone}</td>
                  <td>{cliente.logradouro} {cliente.uf ? `- ${cliente.uf}` : ''}</td>
                  <td>
                    <span className="badge badge-secondary">CNPJ vinculado</span>
                  </td>
                  <td>
                    <span className="badge badge-info">{cliente.tipo_contrato || 'N/A'}</span>
                  </td>
                  <td>
                    {cliente.temSimulacao ? (
                      <div className="simulacao-info">
                        <span className="badge badge-info">Plano {cliente.resultadoSimulacao}</span>
                        <span className="badge badge-success badge-sm">{cliente.statusSimulacao}</span>
                      </div>
                    ) : (
                      <span className="badge badge-secondary">Sem simulação</span>
                    )}
                  </td>
                  <td>
                    <div className="actions-cell">
                      <button
                        className="btn btn-ghost btn-sm"
                        onClick={() => navigate(`/admin/clientes/${cliente.id}`)}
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

export default ClientesListPage;


