import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './DepoimentosListPage.css';

const DepoimentosListPage = () => {
  const navigate = useNavigate();
  const [depoimentos, setDepoimentos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    busca: '',
    destaque: ''
  });

  useEffect(() => {
    const fetchDepoimentos = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setDepoimentos([
        {
          id: 1,
          nomeCliente: 'João Silva',
          empresa: 'Empresa Exemplo 1',
          depoimento: 'Excelente serviço!',
          avaliacao: 5,
          destaque: true
        }
      ]);
      
      setLoading(false);
    };

    fetchDepoimentos();
  }, [filtros]);

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNovoDepoimento = () => {
    navigate('/supervisor/depoimentos/novo');
  };

  return (
    <div className="depoimentos-list-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Depoimentos de Clientes</h1>
          <p className="page-subtitle">
            Gerencie os depoimentos exibidos na página "Nossos Serviços"
          </p>
        </div>
        <button className="btn btn-primary" onClick={handleNovoDepoimento}>
          + Novo Depoimento
        </button>
      </div>

      <div className="filtros-card">
        <div className="filtros-grid">
          <div className="input-group">
            <input
              type="text"
              className="input"
              placeholder="Buscar por cliente, empresa..."
              value={filtros.busca}
              onChange={(e) => handleFiltroChange('busca', e.target.value)}
            />
          </div>
          <div className="input-group">
            <select
              className="input"
              value={filtros.destaque}
              onChange={(e) => handleFiltroChange('destaque', e.target.value)}
            >
              <option value="">Todos</option>
              <option value="sim">Em destaque</option>
              <option value="nao">Sem destaque</option>
            </select>
          </div>
        </div>
      </div>

      <div className="depoimentos-grid">
        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando depoimentos...</p>
          </div>
        ) : depoimentos.length === 0 ? (
          <div className="empty-state">
            <p>Nenhum depoimento encontrado</p>
            <button className="btn btn-primary" onClick={handleNovoDepoimento}>
              Criar primeiro depoimento
            </button>
          </div>
        ) : (
          depoimentos.map((depoimento) => (
            <div key={depoimento.id} className="depoimento-card">
              <div className="depoimento-header">
                <div className="depoimento-avaliacao">
                  {'⭐'.repeat(depoimento.avaliacao)}
                </div>
                {depoimento.destaque && (
                  <span className="badge badge-warning">Destaque</span>
                )}
              </div>
              <p className="depoimento-texto">"{depoimento.depoimento}"</p>
              <div className="depoimento-autor">
                <strong>{depoimento.nomeCliente}</strong>
                <span>{depoimento.empresa}</span>
              </div>
              <div className="depoimento-actions">
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => navigate(`/supervisor/depoimentos/${depoimento.id}/editar`)}
                >
                  Editar
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default DepoimentosListPage;



