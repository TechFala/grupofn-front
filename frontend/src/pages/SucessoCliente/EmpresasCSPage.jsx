import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './EmpresasCSPage.css';

const EmpresasCSPage = () => {
  const navigate = useNavigate();
  const [empresas, setEmpresas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    busca: '',
    cnae: '',
    uf: '',
    regimeTributario: ''
  });
  const [relacionamento, setRelacionamento] = useState({});

  useEffect(() => {
    const fetchEmpresas = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setEmpresas([
        {
          id: 1,
          razaoSocial: 'Empresa Exemplo 1',
          cnpj: '12.345.678/0001-90',
          cnae: '6201-5/00',
          uf: 'SP',
          regimeTributario: 'Simples Nacional',
          grupo: '',
          dadosSaida: ''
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

  const handleEditarRelacionamento = (empresaId) => {
    navigate(`/sucesso-cliente/empresas/${empresaId}/relacionamento`);
  };

  const handleExportar = () => {
    // Exportar para Excel
    alert('Exportando relatório...');
  };

  return (
    <div className="empresas-cs-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Empresas da Carteira</h1>
          <p className="page-subtitle">
            Visualize e gerencie as empresas da sua carteira
          </p>
        </div>
        <button className="btn btn-primary" onClick={handleExportar}>
          📊 Exportar Relatório
        </button>
      </div>

      <div className="filtros-card">
        <div className="filtros-grid">
          <div className="input-group">
            <input
              type="text"
              className="input"
              placeholder="Buscar por razão social, CNPJ..."
              value={filtros.busca}
              onChange={(e) => handleFiltroChange('busca', e.target.value)}
            />
          </div>
          <div className="input-group">
            <input
              type="text"
              className="input"
              placeholder="CNAE"
              value={filtros.cnae}
              onChange={(e) => handleFiltroChange('cnae', e.target.value)}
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
              value={filtros.regimeTributario}
              onChange={(e) => handleFiltroChange('regimeTributario', e.target.value)}
            >
              <option value="">Todos os regimes</option>
              <option value="simples">Simples Nacional</option>
              <option value="presumido">Lucro Presumido</option>
              <option value="real">Lucro Real</option>
            </select>
          </div>
        </div>
      </div>

      <div className="table-card">
        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando empresas...</p>
          </div>
        ) : empresas.length === 0 ? (
          <div className="empty-state">
            <p>Nenhuma empresa encontrada</p>
          </div>
        ) : (
          <>
            <div className="table-header">
              <p className="table-count">
                {empresas.length} empresa(s) encontrada(s)
              </p>
            </div>
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>Razão Social</th>
                    <th>CNPJ</th>
                    <th>CNAE</th>
                    <th>UF</th>
                    <th>Regime Tributário</th>
                    <th>Grupo</th>
                    <th>Dados da Saída</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {empresas.map((empresa) => (
                    <tr key={empresa.id}>
                      <td>{empresa.razaoSocial}</td>
                      <td>{empresa.cnpj}</td>
                      <td>{empresa.cnae}</td>
                      <td>{empresa.uf}</td>
                      <td>{empresa.regimeTributario}</td>
                      <td>{empresa.grupo || '-'}</td>
                      <td>{empresa.dadosSaida || '-'}</td>
                      <td>
                        <div className="table-actions">
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => navigate(`/sucesso-cliente/empresas/${empresa.id}`)}
                            title="Ver detalhes"
                          >
                            👁️
                          </button>
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => handleEditarRelacionamento(empresa.id)}
                            title="Editar relacionamento"
                          >
                            ✏️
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

export default EmpresasCSPage;



