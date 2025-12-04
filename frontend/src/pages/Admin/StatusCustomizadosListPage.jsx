import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { statusCustomizadosService } from '../../services/api';
import './StatusCustomizadosListPage.css';

const StatusCustomizadosListPage = () => {
  const navigate = useNavigate();
  const [status, setStatus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    busca: '',
    finalidade: '',
    ativo: ''
  });

  useEffect(() => {
    const fetchStatus = async () => {
      setLoading(true);
      try {
        const filter = {};
        if (filtros.finalidade) {
          filter.finalidade = { _eq: filtros.finalidade };
        }
        if (filtros.ativo !== '') {
          filter.ativo = { _eq: filtros.ativo === 'true' };
        }
        
        const response = await statusCustomizadosService.listar({
          fields: ['id', 'nome', 'finalidade', 'cor', 'ativo'],
          filter: Object.keys(filter).length > 0 ? filter : undefined
        });
        
        setStatus(response.data.data || []);
      } catch (error) {
        console.error('Erro ao carregar status:', error);
        setStatus([]);
      } finally {
        setLoading(false);
      }
    };

    fetchStatus();
  }, [filtros]);

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNovoStatus = () => {
    navigate('/admin/status/novo');
  };

  return (
    <div className="status-list-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Status Customizados</h1>
          <p className="page-subtitle">
            Gerencie os status configuráveis do sistema
          </p>
        </div>
        <button className="btn btn-primary" onClick={handleNovoStatus}>
          + Novo Status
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
              value={filtros.finalidade}
              onChange={(e) => handleFiltroChange('finalidade', e.target.value)}
            >
              <option value="">Todas as finalidades</option>
              <option value="prospects">Prospects</option>
              <option value="clientes">Clientes</option>
              <option value="onboarding">Onboarding</option>
            </select>
          </div>
          
          <div className="input-group">
            <select
              className="input"
              value={filtros.ativo}
              onChange={(e) => handleFiltroChange('ativo', e.target.value)}
            >
              <option value="">Todos</option>
              <option value="true">Ativos</option>
              <option value="false">Inativos</option>
            </select>
          </div>
        </div>
      </div>

      <div className="status-grid">
        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando status...</p>
          </div>
        ) : status.length === 0 ? (
          <div className="empty-state">
            <p>Nenhum status encontrado</p>
            <button className="btn btn-primary" onClick={handleNovoStatus}>
              Criar primeiro status
            </button>
          </div>
        ) : (
          status.map((item) => (
            <div key={item.id} className="status-card">
              <div className="status-header">
                <div
                  className="status-color"
                  style={{ backgroundColor: item.cor }}
                ></div>
                <h3 className="status-nome">{item.nome}</h3>
                <span className={`badge ${item.ativo ? 'badge-success' : 'badge-error'}`}>
                  {item.ativo ? 'Ativo' : 'Inativo'}
                </span>
              </div>
              <div className="status-info">
                <div className="status-item">
                  <span className="status-label">Finalidade:</span>
                  <span className="status-value">{item.finalidade}</span>
                </div>
              </div>
              <div className="status-actions">
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => navigate(`/admin/status/${item.id}/editar`)}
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

export default StatusCustomizadosListPage;


