import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { planosService } from '../../services/api';
import './PlanosListPage.css';

const PlanosListPage = () => {
  const navigate = useNavigate();
  const [planos, setPlanos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    busca: '',
    status: ''
  });

  useEffect(() => {
    const fetchPlanos = async () => {
      setLoading(true);
      try {
        const params = {
          fields: ['*'],
          sort: ['ordem', 'nome']
        };

        // Adicionar filtros
        if (filtros.busca) {
          params.filter = { nome: { _icontains: filtros.busca } };
        }
        if (filtros.status) {
          params.filter = { ...params.filter, status: { _eq: filtros.status } };
        }

        const response = await planosService.listar(params);
        const planosData = (response.data.data || []).map(p => ({
          id: p.id,
          nome: p.nome || 'Sem nome',
          preco: p.preco || 0,
          pontuacaoMinima: p.pontuacao_minima || p.pontuacao || 0,
          status: p.status || 'inativo'
        }));
        setPlanos(planosData);
      } catch (error) {
        console.error('Erro ao carregar planos:', error);
        setPlanos([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPlanos();
  }, [filtros]);

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNovoPlano = () => {
    navigate('/admin/planos/novo');
  };

  return (
    <div className="planos-list-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Planos</h1>
          <p className="page-subtitle">
            Gerencie os planos disponíveis
          </p>
        </div>
        <button className="btn btn-primary" onClick={handleNovoPlano}>
          + Novo Plano
        </button>
      </div>

      <div className="filtros-card">
        <div className="filtros-grid">
          <div className="input-group">
            <input
              type="text"
              className="input"
              placeholder="Buscar por nome..."
              value={filtros.busca}
              onChange={(e) => handleFiltroChange('busca', e.target.value)}
            />
          </div>
          
          <div className="input-group">
            <select
              className="input"
              value={filtros.status}
              onChange={(e) => handleFiltroChange('status', e.target.value)}
            >
              <option value="">Todos os status</option>
              <option value="ativo">Ativos</option>
              <option value="inativo">Inativos</option>
            </select>
          </div>
        </div>
      </div>

      <div className="planos-grid">
        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando planos...</p>
          </div>
        ) : planos.length === 0 ? (
          <div className="empty-state">
            <p>Nenhum plano encontrado</p>
            <button className="btn btn-primary" onClick={handleNovoPlano}>
              Criar primeiro plano
            </button>
          </div>
        ) : (
          planos.map((plano) => (
            <div key={plano.id} className="plano-card">
              <div className="plano-header">
                <h3 className="plano-nome">{plano.nome}</h3>
                <span className={`badge ${plano.status === 'ativo' ? 'badge-success' : 'badge-error'}`}>
                  {plano.status}
                </span>
              </div>
              <div className="plano-info">
                <div className="plano-item">
                  <span className="plano-label">Preço:</span>
                  <span className="plano-value">R$ {plano.preco.toFixed(2)}</span>
                </div>
                <div className="plano-item">
                  <span className="plano-label">Pontuação Mínima:</span>
                  <span className="plano-value">{plano.pontuacaoMinima} pontos</span>
                </div>
              </div>
              <div className="plano-actions">
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => navigate(`/admin/planos/${plano.id}`)}
                >
                  Visualizar
                </button>
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => navigate(`/admin/planos/${plano.id}/editar`)}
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

export default PlanosListPage;


