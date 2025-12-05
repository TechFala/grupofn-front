import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AtribuirCSPage.css';

const AtribuirCSPage = () => {
  const navigate = useNavigate();
  const [empresas, setEmpresas] = useState([]);
  const [empresasSelecionadas, setEmpresasSelecionadas] = useState([]);
  const [csDisponiveis, setCsDisponiveis] = useState([]);
  const [csSelecionado, setCsSelecionado] = useState('');
  const [loading, setLoading] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [filtros, setFiltros] = useState({
    busca: '',
    semCS: true
  });

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setEmpresas([
        {
          id: 1,
          razaoSocial: 'Empresa Exemplo 1',
          cnpj: '12.345.678/0001-90',
          cliente: 'Maria Santos',
          csResponsavel: null
        },
        {
          id: 2,
          razaoSocial: 'Empresa Exemplo 2',
          cnpj: '98.765.432/0001-10',
          cliente: 'João Silva',
          csResponsavel: 'CS Atual'
        }
      ]);
      
      setCsDisponiveis([
        { id: 1, nome: 'João Silva', email: 'joao@grupofn.com' },
        { id: 2, nome: 'Maria Santos', email: 'maria@grupofn.com' }
      ]);
      
      setLoading(false);
    };

    fetchData();
  }, [filtros]);

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleToggleEmpresa = (empresaId) => {
    setEmpresasSelecionadas(prev =>
      prev.includes(empresaId)
        ? prev.filter(id => id !== empresaId)
        : [...prev, empresaId]
    );
  };

  const handleSelecionarTodas = () => {
    const empresasFiltradas = empresas.filter(emp => 
      filtros.semCS ? !emp.csResponsavel : true
    );
    setEmpresasSelecionadas(empresasFiltradas.map(e => e.id));
  };

  const handleDesselecionarTodas = () => {
    setEmpresasSelecionadas([]);
  };

  const handleAtribuir = async () => {
    if (empresasSelecionadas.length === 0) {
      alert('Selecione pelo menos uma empresa');
      return;
    }
    
    if (!csSelecionado) {
      alert('Selecione um CS responsável');
      return;
    }

    setSalvando(true);
    
    try {
      // SD-8: Atribuir CS em lote
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert(`${empresasSelecionadas.length} empresa(s) atribuída(s) com sucesso!`);
      navigate('/supervisor/onboarding');
    } catch (error) {
      alert('Erro ao atribuir CS. Tente novamente.');
    } finally {
      setSalvando(false);
    }
  };

  const empresasFiltradas = empresas.filter(emp => {
    if (filtros.semCS && emp.csResponsavel) return false;
    if (filtros.busca && !emp.razaoSocial.toLowerCase().includes(filtros.busca.toLowerCase()) &&
        !emp.cnpj.includes(filtros.busca)) return false;
    return true;
  });

  return (
    <div className="atribuir-cs-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate('/supervisor/onboarding')}
            >
              Onboarding
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">Atribuir CS</span>
          </div>
          <h1 className="page-title">Atribuir CS Responsável</h1>
          <p className="page-subtitle">
            Atribua CS responsável para empresas em lote
          </p>
        </div>
      </div>

      <div className="atribuicao-layout">
        <div className="empresas-section">
          <div className="section-header">
            <h2 className="section-title">
              Empresas ({empresasFiltradas.length})
            </h2>
            <div className="section-actions">
              <button
                className="btn btn-ghost btn-sm"
                onClick={handleSelecionarTodas}
              >
                Selecionar Todas
              </button>
              <button
                className="btn btn-ghost btn-sm"
                onClick={handleDesselecionarTodas}
              >
                Desselecionar Todas
              </button>
            </div>
          </div>

          <div className="filtros-card">
            <div className="filtros-grid">
              <div className="input-group">
                <input
                  type="text"
                  className="input"
                  placeholder="Buscar por empresa, CNPJ..."
                  value={filtros.busca}
                  onChange={(e) => handleFiltroChange('busca', e.target.value)}
                />
              </div>
              <div className="input-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={filtros.semCS}
                    onChange={(e) => handleFiltroChange('semCS', e.target.checked)}
                  />
                  <span>Apenas empresas sem CS</span>
                </label>
              </div>
            </div>
          </div>

          <div className="empresas-lista">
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
              empresasFiltradas.map(empresa => (
                <label
                  key={empresa.id}
                  className={`empresa-item ${empresasSelecionadas.includes(empresa.id) ? 'selecionada' : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={empresasSelecionadas.includes(empresa.id)}
                    onChange={() => handleToggleEmpresa(empresa.id)}
                  />
                  <div className="empresa-info">
                    <h3 className="empresa-razao">{empresa.razaoSocial}</h3>
                    <p className="empresa-cnpj">{empresa.cnpj}</p>
                    <p className="empresa-cliente">Cliente: {empresa.cliente}</p>
                    {empresa.csResponsavel && (
                      <span className="badge badge-info">
                        CS atual: {empresa.csResponsavel}
                      </span>
                    )}
                    {!empresa.csResponsavel && (
                      <span className="badge badge-error">Sem CS</span>
                    )}
                  </div>
                </label>
              ))
            )}
          </div>
        </div>

        <div className="atribuicao-section">
          <div className="atribuicao-card">
            <h3 className="atribuicao-titulo">Atribuir para</h3>
            <div className="input-group">
              <label className="label">CS Responsável *</label>
              <select
                className="input"
                value={csSelecionado}
                onChange={(e) => setCsSelecionado(e.target.value)}
                required
                disabled={salvando}
              >
                <option value="">Selecione um CS</option>
                {csDisponiveis.map(cs => (
                  <option key={cs.id} value={cs.id}>
                    {cs.nome} - {cs.email}
                  </option>
                ))}
              </select>
            </div>

            <div className="atribuicao-resumo">
              <p className="resumo-texto">
                <strong>{empresasSelecionadas.length}</strong> empresa(s) selecionada(s)
              </p>
            </div>

            <div className="atribuicao-actions">
              <button
                className="btn btn-ghost"
                onClick={() => navigate('/supervisor/onboarding')}
                disabled={salvando}
              >
                Cancelar
              </button>
              <button
                className="btn btn-primary"
                onClick={handleAtribuir}
                disabled={salvando || empresasSelecionadas.length === 0 || !csSelecionado}
              >
                {salvando ? (
                  <>
                    <span className="loading"></span>
                    Atribuindo...
                  </>
                ) : (
                  'Atribuir CS'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AtribuirCSPage;


