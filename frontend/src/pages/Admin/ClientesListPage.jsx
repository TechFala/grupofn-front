import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { clientesService } from '../../services/api';
import { useToast } from '../../contexts/ToastContext';
import LoadingSpinner from '../../components/Loading/LoadingSpinner';
import EmptyState from '../../components/EmptyState/EmptyState';
import Pagination from '../../components/Pagination/Pagination';
import './ClientesListPage.css';

const ClientesListPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { success, error: showError } = useToast();
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const itemsPerPage = 20;
  
  const [filtros, setFiltros] = useState({
    busca: '',
    uf: '',
    status: 'ativo',
    tipoContrato: searchParams.get('tipo') || '',
    resultadoSimulacao: '',
    statusSimulacao: '',
    excecao: ''
  });

  // Buscar clientes da API
  useEffect(() => {
    const fetchClientes = async () => {
      setLoading(true);
      try {
        // Construir query do Directus
        const query = {
          page: currentPage,
          limit: itemsPerPage,
          fields: ['*', 'empresas.*', 'simulacoes.*']
        };

        // Adicionar filtros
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

        if (filtros.status && filtros.status !== 'todos') {
          filterConditions.push({ status: { _eq: filtros.status } });
        }

        if (filtros.tipoContrato) {
          filterConditions.push({ tipo_contrato: { _eq: filtros.tipoContrato } });
        }

        // Adm-10: Filtros de resultado de simulação, status de simulação e exceção
        if (filtros.resultadoSimulacao) {
          // Buscar clientes com simulações que resultaram no plano especificado
          filterConditions.push({
            simulacoes: {
              _some: {
                plano_sugerido_id: { _eq: filtros.resultadoSimulacao }
              }
            }
          });
        }

        if (filtros.statusSimulacao) {
          filterConditions.push({
            simulacoes: {
              _some: {
                status: { _eq: filtros.statusSimulacao }
              }
            }
          });
        }

        if (filtros.excecao === 'sim') {
          // Clientes com empresas que têm exceção
          filterConditions.push({
            empresas: {
              _some: {
                excecao_simulacao: { _eq: true }
              }
            }
          });
        } else if (filtros.excecao === 'nao') {
          // Clientes sem empresas com exceção
          filterConditions.push({
            empresas: {
              _none: {
                excecao_simulacao: { _eq: true }
              }
            }
          });
        }

        if (filterConditions.length > 0) {
          query.filter = filterConditions.length === 1 
            ? filterConditions[0] 
            : { _and: filterConditions };
        }

        const response = await clientesService.listar(query);
        const data = response.data.data;
        
        setClientes(data || []);
        setTotalItems(response.data.meta?.filter_count || 0);
        setTotalPages(Math.ceil((response.data.meta?.filter_count || 0) / itemsPerPage));
      } catch (err) {
        console.error('Erro ao carregar clientes:', err);
        showError('Erro ao carregar clientes. Tente novamente.');
        setClientes([]);
      } finally {
        setLoading(false);
      }
    };

    fetchClientes();
  }, [filtros, currentPage, showError]);

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
    setCurrentPage(1); // Resetar para primeira página ao filtrar
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNovoCliente = () => {
    navigate('/admin/clientes/novo');
  };

  const handleEditarCliente = (id) => {
    navigate(`/admin/clientes/${id}/editar`);
  };

  const handleVerDetalhes = (id) => {
    navigate(`/admin/clientes/${id}`);
  };

  return (
    <div className="clientes-list-page page-base">
      <div className="page-header">
        <div>
          <h1 className="page-title">Clientes</h1>
          <p className="page-subtitle">
            Gerencie todos os clientes cadastrados
          </p>
        </div>
        <button className="btn btn-primary" onClick={handleNovoCliente}>
          + Novo Cliente
        </button>
      </div>

      {/* Filtros */}
      <div className="filtros-card">
        <div className="filtros-grid">
          <div className="input-group">
            <input
              type="text"
              className="input"
              placeholder="Buscar por nome, e-mail, CNPJ..."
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
              <option value="MG">MG</option>
              {/* Mais UFs */}
            </select>
          </div>
          
          <div className="input-group">
            <select
              className="input"
              value={filtros.status}
              onChange={(e) => handleFiltroChange('status', e.target.value)}
            >
              <option value="ativo">Ativos</option>
              <option value="inativo">Inativos</option>
              <option value="todos">Todos</option>
            </select>
          </div>
          
          <div className="input-group">
            <select
              className="input"
              value={filtros.tipoContrato}
              onChange={(e) => handleFiltroChange('tipoContrato', e.target.value)}
            >
              <option value="">Todos os contratos</option>
              <option value="digital">Digital</option>
              <option value="premium">Premium</option>
              <option value="standard">Standard</option>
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
          
          <div className="input-group">
            <select
              className="input"
              value={filtros.excecao}
              onChange={(e) => handleFiltroChange('excecao', e.target.value)}
            >
              <option value="">Todas</option>
              <option value="sim">Com exceção</option>
              <option value="nao">Sem exceção</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tabela */}
      <div className="table-card">
        {loading ? (
          <LoadingSpinner message="Carregando clientes..." />
        ) : clientes.length === 0 ? (
          <EmptyState
            icon=""
            title="Nenhum cliente encontrado"
            message="Não há clientes cadastrados ou os filtros não retornaram resultados."
            actionLabel="Criar primeiro cliente"
            onAction={handleNovoCliente}
          />
        ) : (
          <>
            <div className="table-header">
              <p className="table-count">
                {clientes.length} cliente(s) encontrado(s)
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
                    <th>CNPJs</th>
                    <th>Tipo de Contrato</th>
                    <th>Simulação</th>
                    <th>Status</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {clientes.map((cliente) => (
                    <tr key={cliente.id}>
                      <td>
                        <Link 
                          to={`/admin/clientes/${cliente.id}`}
                          className="table-link"
                        >
                          {cliente.nome}
                        </Link>
                      </td>
                      <td>{cliente.email}</td>
                      <td>{cliente.telefone}</td>
                      <td>
                        {cliente.logradouro ? `${cliente.logradouro}, ${cliente.uf || ''} - ${cliente.cep || ''}` : '-'}
                      </td>
                      <td>
                        <div className="cnpjs-list">
                          {cliente.empresas && cliente.empresas.length > 0 ? (
                            cliente.empresas.slice(0, 2).map((empresa, idx) => (
                              <span key={idx} className="badge badge-info">
                                {empresa.cnpj || empresa.id}
                              </span>
                            ))
                          ) : (
                            <span className="text-muted">-</span>
                          )}
                          {cliente.empresas && cliente.empresas.length > 2 && (
                            <span className="text-muted">+{cliente.empresas.length - 2}</span>
                          )}
                        </div>
                      </td>
                      <td>
                        <span className={`badge badge-${cliente.tipo_contrato || 'standard'}`}>
                          {cliente.tipo_contrato || 'Standard'}
                        </span>
                      </td>
                      <td>
                        <div className="simulacao-info">
                          {cliente.simulacoes && cliente.simulacoes.length > 0 ? (
                            <>
                              <span className="simulacao-resultado">
                                {cliente.simulacoes[0].plano_sugerido?.nome || '-'}
                              </span>
                              <span className={`badge badge-${cliente.simulacoes[0].status || 'pendente'}`}>
                                {cliente.simulacoes[0].status || 'Pendente'}
                              </span>
                            </>
                          ) : (
                            <span className="text-muted">-</span>
                          )}
                        </div>
                      </td>
                      <td>
                        <span className={`badge ${cliente.status === 'ativo' ? 'badge-success' : 'badge-error'}`}>
                          {cliente.status || 'ativo'}
                        </span>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => handleVerDetalhes(cliente.id)}
                            title="Ver detalhes"
                          >
                            👁️
                          </button>
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => handleEditarCliente(cliente.id)}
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
            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={totalItems}
                itemsPerPage={itemsPerPage}
                onPageChange={handlePageChange}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ClientesListPage;

