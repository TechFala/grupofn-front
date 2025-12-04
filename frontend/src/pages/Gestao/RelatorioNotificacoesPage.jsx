import React, { useState, useEffect } from 'react';
import { notificacoesService } from '../../services/api';
import './RelatorioNotificacoesPage.css';

const RelatorioNotificacoesPage = () => {
  const [notificacoes, setNotificacoes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    dataInicio: '',
    dataFim: '',
    status: 'todos'
  });

  useEffect(() => {
    const fetchNotificacoes = async () => {
      setLoading(true);
      try {
        const filter = {};
        if (filtros.dataInicio || filtros.dataFim) {
          filter.date_created = {};
          if (filtros.dataInicio) {
            filter.date_created._gte = `${filtros.dataInicio}T00:00:00`;
          }
          if (filtros.dataFim) {
            filter.date_created._lte = `${filtros.dataFim}T23:59:59`;
          }
        }
        if (filtros.status && filtros.status !== 'todos') {
          filter.status = { _eq: filtros.status };
        }
        
        const response = await notificacoesService.listar({
          fields: ['id', 'titulo', 'mensagem', 'tipo_destinatario', 'envio_imediato', 'status', 'date_created'],
          filter: Object.keys(filter).length > 0 ? filter : undefined,
          sort: ['-date_created']
        });
        
        const notificacoesData = response.data.data || [];
        setNotificacoes(notificacoesData.map(notif => ({
          ...notif,
          dataEnvio: notif.date_created,
          canais: notif.envio_imediato ? ['sistema'] : ['agendado'],
          destinatarios: 0 // Seria necessário buscar de notificacoes_enviadas
        })));
      } catch (error) {
        console.error('Erro ao carregar notificações:', error);
        setNotificacoes([]);
      } finally {
        setLoading(false);
      }
    };

    fetchNotificacoes();
  }, [filtros]);

  const handleFiltroChange = (campo, valor) => {
    setFiltros(prev => ({
      ...prev,
      [campo]: valor
    }));
  };

  const notificacoesFiltradas = notificacoes.filter(notif => {
    if (filtros.status !== 'todos' && notif.status !== filtros.status) {
      return false;
    }
    // Filtros de data podem ser adicionados aqui
    return true;
  });

  return (
    <div className="relatorio-notificacoes-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Relatório de Notificações</h1>
          <p className="page-subtitle">
            Visualize todas as notificações enviadas
          </p>
        </div>
      </div>

      <div className="filtros-card">
        <h2 className="filtros-title">Filtros</h2>
        <div className="filtros-grid">
          <div className="input-group">
            <label className="label">Data Início</label>
            <input
              type="date"
              className="input"
              value={filtros.dataInicio}
              onChange={(e) => handleFiltroChange('dataInicio', e.target.value)}
            />
          </div>
          <div className="input-group">
            <label className="label">Data Fim</label>
            <input
              type="date"
              className="input"
              value={filtros.dataFim}
              onChange={(e) => handleFiltroChange('dataFim', e.target.value)}
            />
          </div>
          <div className="input-group">
            <label className="label">Status</label>
            <select
              className="input"
              value={filtros.status}
              onChange={(e) => handleFiltroChange('status', e.target.value)}
            >
              <option value="todos">Todos</option>
              <option value="enviada">Enviadas</option>
              <option value="agendada">Agendadas</option>
              <option value="cancelada">Canceladas</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando notificações...</p>
        </div>
      ) : (
        <div className="notificacoes-table-container">
          <table className="notificacoes-table">
            <thead>
              <tr>
                <th>Título</th>
                <th>Data de Envio</th>
                <th>Status</th>
                <th>Canais</th>
                <th>Destinatários</th>
              </tr>
            </thead>
            <tbody>
              {notificacoesFiltradas.map((notificacao) => (
                <tr key={notificacao.id}>
                  <td className="titulo-cell">
                    <strong>{notificacao.titulo}</strong>
                  </td>
                  <td>
                    {new Date(notificacao.dataEnvio).toLocaleString('pt-BR', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </td>
                  <td>
                    <span className={`badge badge-${
                      notificacao.status === 'enviada' ? 'success' :
                      notificacao.status === 'agendada' ? 'warning' :
                      'error'
                    }`}>
                      {notificacao.status === 'enviada' ? 'Enviada' :
                       notificacao.status === 'agendada' ? 'Agendada' :
                       'Cancelada'}
                    </span>
                  </td>
                  <td>
                    <div className="canais-list">
                      {notificacao.canais.map((canal, idx) => (
                        <span key={idx} className="canal-badge">
                          {canal}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="destinatarios-cell">
                    {notificacao.destinatarios} clientes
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

export default RelatorioNotificacoesPage;


