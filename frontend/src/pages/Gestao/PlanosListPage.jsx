import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { planosService } from '../../services/api';
import './PlanosListPage.css';

const PlanosListPage = () => {
  const navigate = useNavigate();
  const [planos, setPlanos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtro, setFiltro] = useState('todos');

  useEffect(() => {
    const fetchPlanos = async () => {
      setLoading(true);
      try {
        const response = await planosService.listar({
          fields: ['id', 'nome', 'preco', 'pontuacao_minima', 'status', 'funcionalidades', 'documentos_necessarios']
        });
        const planosData = response.data.data || [];
        setPlanos(planosData.map(plano => ({
          ...plano,
          funcionalidades: plano.funcionalidades ? plano.funcionalidades.split(/[,;]/).length : 0,
          documentos: plano.documentos_necessarios ? plano.documentos_necessarios.split(/[,;]/).length : 0
        })));
      } catch (error) {
        console.error('Erro ao carregar planos:', error);
        setPlanos([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPlanos();
  }, []);

  const planosFiltrados = planos.filter(plano => {
    if (filtro === 'todos') return true;
    return plano.status === filtro;
  });

  return (
    <div className="planos-list-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Planos</h1>
          <p className="page-subtitle">
            Gerencie os planos disponíveis para simulação
          </p>
        </div>
        <div className="header-actions">
          <select
            className="input"
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
          >
            <option value="todos">Todos</option>
            <option value="ativo">Ativos</option>
            <option value="inativo">Inativos</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando planos...</p>
        </div>
      ) : (
        <div className="planos-grid">
          {planosFiltrados.map((plano) => (
            <div key={plano.id} className="plano-card">
              <div className="plano-header">
                <h3 className="plano-nome">{plano.nome}</h3>
                <span className={`badge badge-${plano.status === 'ativo' ? 'success' : 'info'}`}>
                  {plano.status === 'ativo' ? 'Ativo' : 'Inativo'}
                </span>
              </div>
              
              <div className="plano-preco">
                <span className="preco-valor">R$ {parseFloat(plano.preco || 0).toFixed(2)}</span>
              </div>

              <div className="plano-info">
                <div className="info-item">
                  <span className="info-label">Pontuação Mínima:</span>
                  <span className="info-value">{plano.pontuacao_minima || 0} pontos</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Funcionalidades:</span>
                  <span className="info-value">{plano.funcionalidades}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Documentos:</span>
                  <span className="info-value">{plano.documentos}</span>
                </div>
              </div>

              <div className="plano-actions">
                <button
                  className="btn btn-primary"
                  onClick={() => navigate(`/gestao/planos/${plano.id}/editar`)}
                >
                  Editar
                </button>
                <button
                  className="btn btn-ghost"
                  onClick={() => navigate(`/admin/planos/${plano.id}`)}
                >
                  Ver Detalhes
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PlanosListPage;


