import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ClientesComercialPage.css';

const ClientesComercialPage = () => {
  const navigate = useNavigate();
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    busca: '',
    uf: '',
    tipoContrato: '',
    resultadoSimulacao: '',
    statusSimulacao: ''
  });
  const [temPermissaoAtribuir, setTemPermissaoAtribuir] = useState(false);

  useEffect(() => {
    const fetchClientes = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setClientes([
        {
          id: 1,
          nome: 'Maria Santos',
          email: 'maria@empresa.com',
          telefone: '(11) 99999-9999',
          uf: 'SP',
          tipoContrato: 'premium',
          simulacao: {
            resultado: 'Plano Premium',
            status: 'concluida'
          },
          comercialResponsavel: 'João Silva',
          temComercial: true
        }
      ]);
      
      setTemPermissaoAtribuir(true);
      setLoading(false);
    };

    fetchClientes();
  }, [filtros]);

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleVerDashboard = (clienteId) => {
    navigate(`/comercial/clientes/${clienteId}/dashboard`);
  };

  return (
    <div className="clientes-comercial-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Clientes</h1>
          <p className="page-subtitle">
            Gerencie seus clientes e simulações
          </p>
        </div>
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
            </select>
          </div>
        </div>
      </div>

      <div className="table-card">
        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando clientes...</p>
          </div>
        ) : clientes.length === 0 ? (
          <div className="empty-state">
            <p>Nenhum cliente encontrado</p>
          </div>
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
                    <th>UF</th>
                    <th>Tipo Contrato</th>
                    <th>Simulação</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {clientes.map((cliente) => (
                    <tr key={cliente.id}>
                      <td>
                        <button
                          className="table-link"
                          onClick={() => navigate(`/comercial/clientes/${cliente.id}`)}
                        >
                          {cliente.nome}
                        </button>
                      </td>
                      <td>{cliente.email}</td>
                      <td>{cliente.telefone}</td>
                      <td>{cliente.uf}</td>
                      <td>
                        <span className={`badge badge-${cliente.tipoContrato}`}>
                          {cliente.tipoContrato}
                        </span>
                      </td>
                      <td>
                        <div className="simulacao-info">
                          <span className="simulacao-resultado">
                            {cliente.simulacao?.resultado || '-'}
                          </span>
                          <span className={`badge badge-${cliente.simulacao?.status || 'pendente'}`}>
                            {cliente.simulacao?.status || 'Pendente'}
                          </span>
                        </div>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => navigate(`/comercial/clientes/${cliente.id}`)}
                            title="Ver detalhes"
                          >
                            👁️
                          </button>
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => handleVerDashboard(cliente.id)}
                            title="Ver dashboard Power BI"
                          >
                            📊
                          </button>
                          <a
                            href={`https://wa.me/55${cliente.telefone.replace(/\D/g, '')}`}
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

export default ClientesComercialPage;



