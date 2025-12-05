import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { empresasService } from '../../services/api';
import './EmpresasListPage.css';

const EmpresasListPage = () => {
  const navigate = useNavigate();
  const [empresas, setEmpresas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedIds, setSelectedIds] = useState([]);
  const [filtros, setFiltros] = useState({
    busca: '',
    cnae: '',
    uf: '',
    regimeTributario: '',
    excecao: ''
  });

  useEffect(() => {
    const fetchEmpresas = async () => {
      setLoading(true);
      try {
        // Adm-13: Filtrar por CNAE, UF, Regime Tributário e Exceção
        const filterConditions = [];
        
        if (filtros.busca) {
          filterConditions.push({
            _or: [
              { razao_social: { _icontains: filtros.busca } },
              { cnpj: { _icontains: filtros.busca } }
            ]
          });
        }
        
        if (filtros.cnae) {
          filterConditions.push({ cnae: { _eq: filtros.cnae } });
        }
        
        if (filtros.uf) {
          filterConditions.push({ uf: { _eq: filtros.uf } });
        }
        
        if (filtros.regimeTributario) {
          filterConditions.push({ regime_tributario: { _eq: filtros.regimeTributario } });
        }
        
        if (filtros.excecao === 'sim') {
          filterConditions.push({ excecao_simulacao: { _eq: true } });
        } else if (filtros.excecao === 'nao') {
          filterConditions.push({ 
            _or: [
              { excecao_simulacao: { _eq: false } },
              { excecao_simulacao: { _null: true } }
            ]
          });
        }
        
        const query = {
          fields: ['id', 'razao_social', 'cnpj', 'cnae', 'uf', 'regime_tributario', 'excecao_simulacao']
        };
        
        if (filterConditions.length > 0) {
          query.filter = filterConditions.length === 1 
            ? filterConditions[0] 
            : { _and: filterConditions };
        }
        
        const response = await empresasService.listar(query);
        setEmpresas(response.data.data || []);
      } catch (error) {
        console.error('Erro ao carregar empresas:', error);
        setEmpresas([]);
      } finally {
        setLoading(false);
      }
    };

    fetchEmpresas();
  }, [filtros]);

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedIds(empresas.map(e => e.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectOne = (id) => {
    setSelectedIds(prev =>
      prev.includes(id)
        ? prev.filter(i => i !== id)
        : [...prev, id]
    );
  };

  const handleMarcarExcecao = async () => {
    if (selectedIds.length === 0) {
      alert('Selecione pelo menos uma empresa');
      return;
    }

    if (window.confirm(`Deseja marcar ${selectedIds.length} empresa(s) como exceção?`)) {
      try {
        await empresasService.marcarExcecao(selectedIds);
        setSelectedIds([]);
        // Recarregar empresas
        const response = await empresasService.listar({
          fields: ['id', 'razao_social', 'cnpj', 'cnae', 'uf', 'regime_tributario', 'excecao_simulacao']
        });
        setEmpresas(response.data.data || []);
      } catch (error) {
        console.error('Erro ao marcar exceção:', error);
        alert('Erro ao marcar empresas como exceção');
      }
    }
  };

  return (
    <div className="empresas-list-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Empresas</h1>
          <p className="page-subtitle">
            Listagem de empresas cadastradas no Domínio
          </p>
        </div>
        {selectedIds.length > 0 && (
          <button
            className="btn btn-accent"
            onClick={handleMarcarExcecao}
          >
            Marcar {selectedIds.length} como exceção
          </button>
        )}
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
              {/* Mais UFs */}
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
              <div className="table-select-all">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={selectedIds.length === empresas.length && empresas.length > 0}
                    onChange={handleSelectAll}
                  />
                  <span>Selecionar todas</span>
                </label>
              </div>
              <p className="table-count">
                {empresas.length} empresa(s) encontrada(s)
              </p>
            </div>
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th style={{ width: '40px' }}></th>
                    <th>Razão Social</th>
                    <th>CNPJ</th>
                    <th>CNAE</th>
                    <th>UF</th>
                    <th>Regime Tributário</th>
                    <th>Exceção</th>
                  </tr>
                </thead>
                <tbody>
                  {empresas.map((empresa) => (
                    <tr key={empresa.id}>
                      <td>
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(empresa.id)}
                          onChange={() => handleSelectOne(empresa.id)}
                        />
                      </td>
                      <td>{empresa.razao_social}</td>
                      <td>{empresa.cnpj}</td>
                      <td>{empresa.cnae}</td>
                      <td>{empresa.uf}</td>
                      <td>{empresa.regime_tributario}</td>
                      <td>
                        {empresa.excecao_simulacao ? (
                          <span className="badge badge-warning">Exceção</span>
                        ) : (
                          <span className="badge badge-success">Normal</span>
                        )}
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

export default EmpresasListPage;


