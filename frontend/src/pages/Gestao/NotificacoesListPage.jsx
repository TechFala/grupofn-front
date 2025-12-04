import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { notificacoesService } from '../../services/api';
import './NotificacoesListPage.css';

const NotificacoesListPage = () => {
  const navigate = useNavigate();
  const [notificacoes, setNotificacoes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    busca: '',
    status: ''
  });

  useEffect(() => {
    const fetchNotificacoes = async () => {
      setLoading(true);
      try {
        const params = {
          fields: ['*', 'criado_por.*'],
          sort: ['-data_criacao']
        };

        // Adicionar filtros
        const filterConditions = [];
        if (filtros.busca) {
          filterConditions.push({
            _or: [
              { titulo: { _icontains: filtros.busca } },
              { mensagem: { _icontains: filtros.busca } }
            ]
          });
        }
        if (filtros.status) {
          filterConditions.push({ status: { _eq: filtros.status } });
        }

        if (filterConditions.length > 0) {
          params.filter = filterConditions.length === 1 
            ? filterConditions[0] 
            : { _and: filterConditions };
        }

        const response = await notificacoesService.listar(params);
        const data = response.data.data || [];
        setNotificacoes(data);
      } catch (error) {
        console.error('Erro ao carregar notificações:', error);
        setNotificacoes([]);
      } finally {
        setLoading(false);
      }
    };

    fetchNotificacoes();
  }, [filtros]);

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNovaNotificacao = () => {
    navigate('/gestao/notificacoes/novo');
  };

  const getDestinatariosLabel = (notificacao) => {
    if (notificacao.tipo_destinatario === 'todos') return 'Todos os clientes';
    if (notificacao.tipo_destinatario === 'cnae' && notificacao.cnae_filtro) {
      return `CNAE: ${notificacao.cnae_filtro}`;
    }
    if (notificacao.tipo_destinatario === 'regime' && notificacao.regime_filtro) {
      return `Regime: ${notificacao.regime_filtro}`;
    }
    return 'Clientes específicos';
  };

  const getStatusLabel = (status) => {
    const statusMap = {
      'enviada': 'Enviada',
      'agendada': 'Agendada',
      'rascunho': 'Rascunho',
      'ativo': 'Ativo',
      'inativo': 'Inativo'
    };
    return statusMap[status] || status;
  };

  return (
    <div className="notificacoes-list-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Notificações para Clientes</h1>
          <p className="page-subtitle">
            Gerencie as notificações enviadas aos clientes
          </p>
        </div>
        <button className="btn btn-primary" onClick={handleNovaNotificacao}>
          + Nova Notificação
        </button>
      </div>

      <div className="filtros-card">
        <div className="filtros-grid">
          <div className="input-group">
            <input
              type="text"
              className="input"
              placeholder="Buscar por título..."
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
              <option value="enviada">Enviadas</option>
              <option value="agendada">Agendadas</option>
              <option value="rascunho">Rascunhos</option>
              <option value="ativo">Ativo</option>
              <option value="inativo">Inativo</option>
            </select>
          </div>
        </div>
      </div>

      <div className="table-card">
        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando notificações...</p>
          </div>
        ) : notificacoes.length === 0 ? (
          <div className="empty-state">
            <p>Nenhuma notificação encontrada</p>
            <button className="btn btn-primary" onClick={handleNovaNotificacao}>
              Criar primeira notificação
            </button>
          </div>
        ) : (
          <>
            <div className="table-header">
              <p className="table-count">
                {notificacoes.length} notificação(ões) encontrada(s)
              </p>
            </div>
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>Título</th>
                    <th>Destinatários</th>
                    <th>Data de Criação</th>
                    <th>Status</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {notificacoes.map((notificacao) => (
                    <tr key={notificacao.id}>
                      <td>
                        <button
                          className="table-link"
                          onClick={() => navigate(`/gestao/notificacoes/${notificacao.id}`)}
                        >
                          {notificacao.titulo}
                        </button>
                      </td>
                      <td>{getDestinatariosLabel(notificacao)}</td>
                      <td>
                        {notificacao.data_criacao 
                          ? new Date(notificacao.data_criacao).toLocaleDateString('pt-BR')
                          : '-'}
                      </td>
                      <td>
                        <span className={`badge badge-${notificacao.status === 'enviada' || notificacao.status === 'ativo' ? 'success' : notificacao.status === 'agendada' ? 'warning' : 'secondary'}`}>
                          {getStatusLabel(notificacao.status)}
                        </span>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={() => navigate(`/gestao/notificacoes/${notificacao.id}`)}
                            title="Ver detalhes"
                          >
                            Visualizar
                          </button>
                          {(notificacao.status === 'rascunho' || !notificacao.status) && (
                            <button
                              className="btn btn-ghost btn-sm"
                              onClick={() => navigate(`/gestao/notificacoes/${notificacao.id}`)}
                              title="Editar"
                            >
                              Editar
                            </button>
                          )}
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

export default NotificacoesListPage;
