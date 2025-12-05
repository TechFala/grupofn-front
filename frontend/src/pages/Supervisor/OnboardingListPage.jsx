import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './OnboardingListPage.css';

const OnboardingListPage = () => {
  const navigate = useNavigate();
  const [empresas, setEmpresas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    busca: '',
    tipoContrato: '',
    regimeTributario: '',
    status: '',
    progresso: ''
  });

  useEffect(() => {
    const fetchEmpresas = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // SD-4: Lista de empresas em onboarding
      setEmpresas([
        {
          id: 1,
          nomeCliente: 'Maria Santos',
          razaoSocial: 'Empresa Exemplo 1',
          tipoContrato: 'premium',
          cnpj: '12.345.678/0001-90',
          dataInicial: '2025-01-15',
          etapa: 'Primeiro Fechamento - Fiscal',
          progresso: 45,
          status: 'em_andamento'
        },
        {
          id: 2,
          nomeCliente: 'João Silva',
          razaoSocial: 'Empresa Exemplo 2',
          tipoContrato: 'digital',
          cnpj: '98.765.432/0001-10',
          dataInicial: '2025-01-10',
          etapa: 'Segundo Fechamento - Contábil',
          progresso: 75,
          status: 'em_andamento'
        }
      ]);
      
      setLoading(false);
    };

    fetchEmpresas();
  }, [filtros]);

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const empresasFiltradas = empresas.filter(emp => {
    if (filtros.tipoContrato && emp.tipoContrato !== filtros.tipoContrato) return false;
    if (filtros.status && emp.status !== filtros.status) return false;
    if (filtros.progresso) {
      if (filtros.progresso === 'menos50' && emp.progresso >= 50) return false;
      if (filtros.progresso === '50a100' && (emp.progresso < 50 || emp.progresso >= 100)) return false;
      if (filtros.progresso === '100' && emp.progresso < 100) return false;
    }
    if (filtros.busca && !emp.razaoSocial.toLowerCase().includes(filtros.busca.toLowerCase()) &&
        !emp.nomeCliente.toLowerCase().includes(filtros.busca.toLowerCase()) &&
        !emp.cnpj.includes(filtros.busca)) return false;
    return true;
  });

  return (
    <div className="onboarding-list-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Onboarding de Empresas</h1>
          <p className="page-subtitle">
            Gerencie o processo de onboarding das empresas entrantes
          </p>
        </div>
      </div>

      <div className="filtros-card">
        <div className="filtros-grid">
          <div className="input-group">
            <input
              type="text"
              className="input"
              placeholder="Buscar por cliente, empresa, CNPJ..."
              value={filtros.busca}
              onChange={(e) => handleFiltroChange('busca', e.target.value)}
            />
          </div>
          <div className="input-group">
            <select
              className="input"
              value={filtros.tipoContrato}
              onChange={(e) => handleFiltroChange('tipoContrato', e.target.value)}
            >
              <option value="">Todos os tipos de contrato</option>
              <option value="digital">Digital</option>
              <option value="premium">Premium</option>
              <option value="standard">Standard</option>
            </select>
          </div>
          <div className="input-group">
            <select
              className="input"
              value={filtros.progresso}
              onChange={(e) => handleFiltroChange('progresso', e.target.value)}
            >
              <option value="">Todos os progressos</option>
              <option value="menos50">Menos de 50%</option>
              <option value="50a100">50% a 100%</option>
              <option value="100">100% (Finalizado)</option>
            </select>
          </div>
          <div className="input-group">
            <select
              className="input"
              value={filtros.status}
              onChange={(e) => handleFiltroChange('status', e.target.value)}
            >
              <option value="">Todos os status</option>
              <option value="em_andamento">Em Andamento</option>
              <option value="finalizado">Finalizado</option>
            </select>
          </div>
        </div>
      </div>

      <div className="empresas-container">
        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando empresas...</p>
          </div>
        ) : empresasFiltradas.length === 0 ? (
          <div className="empty-state">
            <p>Nenhuma empresa encontrada</p>
          </div>
        ) : (
          <div className="empresas-table">
            <table>
              <thead>
                <tr>
                  <th>Cliente</th>
                  <th>Razão Social</th>
                  <th>Tipo de Contrato</th>
                  <th>CNPJ</th>
                  <th>Data Inicial</th>
                  <th>Etapa</th>
                  <th>Progresso</th>
                  <th>Status</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {empresasFiltradas.map((empresa) => (
                  <tr key={empresa.id}>
                    <td>{empresa.nomeCliente}</td>
                    <td>{empresa.razaoSocial}</td>
                    <td>
                      <span className={`badge badge-${empresa.tipoContrato}`}>
                        {empresa.tipoContrato}
                      </span>
                    </td>
                    <td>{empresa.cnpj}</td>
                    <td>
                      {new Date(empresa.dataInicial).toLocaleDateString('pt-BR')}
                    </td>
                    <td>{empresa.etapa}</td>
                    <td>
                      <div className="progresso-cell">
                        <div className="progresso-bar-small">
                          <div
                            className="progresso-fill"
                            style={{ width: `${empresa.progresso}%` }}
                          />
                        </div>
                        <span className="progresso-texto">{empresa.progresso}%</span>
                      </div>
                    </td>
                    <td>
                      <span className={`badge badge-${empresa.status === 'finalizado' ? 'success' : 'warning'}`}>
                        {empresa.status === 'finalizado' ? 'Finalizado' : 'Em Andamento'}
                      </span>
                    </td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="btn btn-ghost btn-sm"
                          onClick={() => navigate(`/supervisor/onboarding/${empresa.id}`)}
                          title="Ver detalhes"
                        >
                          👁️
                        </button>
                        <button
                          className="btn btn-ghost btn-sm"
                          onClick={() => navigate(`/supervisor/onboarding/${empresa.id}/gerenciar`)}
                          title="Gerenciar onboarding"
                        >
                          ⚙️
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
    </div>
  );
};

export default OnboardingListPage;



