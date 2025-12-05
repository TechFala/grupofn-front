import React, { useState, useEffect } from 'react';
import { empresasService } from '../../services/api';
import './EmpresasListPage.css';

const EmpresasListPage = () => {
  const [empresas, setEmpresas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    busca: '',
    cnae: '',
    uf: '',
    regimeTributario: '',
    excecao: ''
  });
  const [itensSelecionados, setItensSelecionados] = useState([]);

  useEffect(() => {
    const fetchEmpresas = async () => {
      setLoading(true);
      try {
        const response = await empresasService.listar({
          fields: ['id', 'razao_social', 'cnpj', 'cnae', 'uf', 'regime_tributario', 'excecao_simulacao']
        });
        setEmpresas(response.data.data || []);
      } catch (error) {
        console.error('Erro ao carregar empresas:', error);
        setEmpresas([]);
      } finally {
        setLoading(false);
      }
    };

    fetchEmpresas();
  }, []);

  const handleFiltroChange = (campo, valor) => {
    setFiltros(prev => ({
      ...prev,
      [campo]: valor
    }));
  };

  const handleMarcarExcecao = async () => {
    if (itensSelecionados.length === 0) {
      alert('Selecione pelo menos uma empresa');
      return;
    }

    try {
      await empresasService.marcarExcecao(itensSelecionados);
      alert(`${itensSelecionados.length} empresa(s) marcada(s) como exceção`);
      setItensSelecionados([]);
      // Recarregar lista
      const response = await empresasService.listar({
        fields: ['id', 'razao_social', 'cnpj', 'cnae', 'uf', 'regime_tributario', 'excecao_simulacao']
      });
      setEmpresas(response.data.data || []);
    } catch (error) {
      console.error('Erro ao marcar exceção:', error);
      alert('Erro ao marcar empresas como exceção');
    }
  };

  const handleToggleSelecao = (id) => {
    setItensSelecionados(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const empresasFiltradas = empresas.filter(empresa => {
    if (filtros.busca && !empresa.razao_social?.toLowerCase().includes(filtros.busca.toLowerCase()) &&
        !empresa.cnpj?.includes(filtros.busca)) {
      return false;
    }
    if (filtros.cnae && empresa.cnae !== filtros.cnae) {
      return false;
    }
    if (filtros.uf && empresa.uf !== filtros.uf) {
      return false;
    }
    if (filtros.regimeTributario && empresa.regime_tributario !== filtros.regimeTributario) {
      return false;
    }
    if (filtros.excecao !== '' && empresa.excecao_simulacao !== (filtros.excecao === 'sim')) {
      return false;
    }
    return true;
  });

  return (
    <div className="empresas-list-page page-base">
      <div className="page-header">
        <div>
          <h1 className="page-title">Empresas</h1>
          <p className="page-subtitle">
            Visualize empresas cadastradas no Domínio
          </p>
        </div>
        {itensSelecionados.length > 0 && (
          <button
            className="btn btn-warning"
            onClick={handleMarcarExcecao}
          >
            Marcar {itensSelecionados.length} como Exceção
          </button>
        )}
      </div>

      <div className="filtros-card">
        <div className="filtros-grid">
          <div className="input-group">
            <label className="label">Buscar</label>
            <input
              type="text"
              className="input"
              placeholder="Razão social ou CNPJ..."
              value={filtros.busca}
              onChange={(e) => handleFiltroChange('busca', e.target.value)}
            />
          </div>
          <div className="input-group">
            <label className="label">CNAE</label>
            <input
              type="text"
              className="input"
              placeholder="CNAE..."
              value={filtros.cnae}
              onChange={(e) => handleFiltroChange('cnae', e.target.value)}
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
            <label className="label">Regime Tributário</label>
            <select
              className="input"
              value={filtros.regimeTributario}
              onChange={(e) => handleFiltroChange('regimeTributario', e.target.value)}
            >
              <option value="">Todos</option>
              <option value="Simples Nacional">Simples Nacional</option>
              <option value="Lucro Presumido">Lucro Presumido</option>
              <option value="Lucro Real">Lucro Real</option>
            </select>
          </div>
          <div className="input-group">
            <label className="label">Exceção</label>
            <select
              className="input"
              value={filtros.excecao}
              onChange={(e) => handleFiltroChange('excecao', e.target.value)}
            >
              <option value="">Todas</option>
              <option value="sim">Sim</option>
              <option value="nao">Não</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando empresas...</p>
        </div>
      ) : (
        <div className="empresas-table-container">
          <table className="empresas-table">
            <thead>
              <tr>
                <th>
                  <input
                    type="checkbox"
                    checked={itensSelecionados.length === empresasFiltradas.length && empresasFiltradas.length > 0}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setItensSelecionados(empresasFiltradas.map(e => e.id));
                      } else {
                        setItensSelecionados([]);
                      }
                    }}
                  />
                </th>
                <th>Razão Social</th>
                <th>CNPJ</th>
                <th>CNAE</th>
                <th>UF</th>
                <th>Regime Tributário</th>
                <th>Exceção</th>
              </tr>
            </thead>
            <tbody>
              {empresasFiltradas.map((empresa) => (
                <tr key={empresa.id}>
                  <td>
                    <input
                      type="checkbox"
                      checked={itensSelecionados.includes(empresa.id)}
                      onChange={() => handleToggleSelecao(empresa.id)}
                    />
                  </td>
                  <td className="razao-cell">{empresa.razao_social}</td>
                  <td>{empresa.cnpj}</td>
                  <td>{empresa.cnae}</td>
                  <td>{empresa.uf}</td>
                  <td>{empresa.regime_tributario}</td>
                  <td>
                    {empresa.excecao_simulacao ? (
                      <span className="badge badge-warning">Sim</span>
                    ) : (
                      <span className="badge badge-success">Não</span>
                    )}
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

export default EmpresasListPage;


