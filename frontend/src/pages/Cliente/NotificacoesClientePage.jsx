import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './NotificacoesClientePage.css';

const NotificacoesClientePage = () => {
  const navigate = useNavigate();
  const [notificacoes, setNotificacoes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtro, setFiltro] = useState('todas'); // todas, lidas, nao_lidas

  useEffect(() => {
    const fetchNotificacoes = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // CL-6: Notificações para cliente
      setNotificacoes([
        {
          id: 1,
          titulo: 'Parabéns! Você completou 50% do onboarding',
          mensagem: 'Continue assim! Você está no caminho certo.',
          tipo: 'parabenizacao',
          data: '2025-01-20T10:00:00',
          lida: false,
          canal: 'sistema'
        },
        {
          id: 2,
          titulo: 'Novo fechamento disponível',
          mensagem: 'O fechamento fiscal está disponível para envio de documentos.',
          tipo: 'informativa',
          data: '2025-01-19T14:30:00',
          lida: true,
          canal: 'sistema'
        },
        {
          id: 3,
          titulo: 'Documento aprovado',
          mensagem: 'Seu documento "Notas Fiscais de Entrada" foi aprovado.',
          tipo: 'sucesso',
          data: '2025-01-18T09:15:00',
          lida: true,
          canal: 'sistema'
        },
        {
          id: 4,
          titulo: 'Prazo próximo',
          mensagem: 'O prazo para envio de documentos do fechamento fiscal está próximo.',
          tipo: 'alerta',
          data: '2025-01-17T16:00:00',
          lida: false,
          canal: 'sistema'
        }
      ]);
      
      setLoading(false);
    };

    fetchNotificacoes();
  }, []);

  const handleMarcarLida = async (id) => {
    setNotificacoes(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, lida: true } : notif
      )
    );
  };

  const handleMarcarTodasLidas = async () => {
    setNotificacoes(prev =>
      prev.map(notif => ({ ...notif, lida: true }))
    );
  };

  const notificacoesFiltradas = notificacoes.filter(notif => {
    if (filtro === 'lidas') return notif.lida;
    if (filtro === 'nao_lidas') return !notif.lida;
    return true;
  });

  const naoLidas = notificacoes.filter(n => !n.lida).length;

  return (
    <div className="notificacoes-cliente-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Notificações</h1>
          <p className="page-subtitle">
            {naoLidas > 0 && (
              <span className="nao-lidas-badge">
                {naoLidas} não lida{naoLidas > 1 ? 's' : ''}
              </span>
            )}
          </p>
        </div>
        {naoLidas > 0 && (
          <button
            className="btn btn-ghost"
            onClick={handleMarcarTodasLidas}
          >
            Marcar todas como lidas
          </button>
        )}
      </div>

      <div className="filtros-card">
        <div className="filtros-tabs">
          <button
            className={`filtro-tab ${filtro === 'todas' ? 'active' : ''}`}
            onClick={() => setFiltro('todas')}
          >
            Todas ({notificacoes.length})
          </button>
          <button
            className={`filtro-tab ${filtro === 'nao_lidas' ? 'active' : ''}`}
            onClick={() => setFiltro('nao_lidas')}
          >
            Não Lidas ({naoLidas})
          </button>
          <button
            className={`filtro-tab ${filtro === 'lidas' ? 'active' : ''}`}
            onClick={() => setFiltro('lidas')}
          >
            Lidas ({notificacoes.length - naoLidas})
          </button>
        </div>
      </div>

      <div className="notificacoes-container">
        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando notificações...</p>
          </div>
        ) : notificacoesFiltradas.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🔔</div>
            <p>Nenhuma notificação encontrada</p>
          </div>
        ) : (
          <div className="notificacoes-list">
            {notificacoesFiltradas.map((notificacao) => (
              <div
                key={notificacao.id}
                className={`notificacao-item ${!notificacao.lida ? 'nao-lida' : ''} tipo-${notificacao.tipo}`}
                onClick={() => handleMarcarLida(notificacao.id)}
              >
                <div className="notificacao-icon">
                  {notificacao.tipo === 'parabenizacao' && '🎉'}
                  {notificacao.tipo === 'sucesso' && '✓'}
                  {notificacao.tipo === 'alerta' && '⚠️'}
                  {notificacao.tipo === 'informativa' && 'ℹ️'}
                </div>
                <div className="notificacao-content">
                  <div className="notificacao-header">
                    <h3 className="notificacao-titulo">{notificacao.titulo}</h3>
                    {!notificacao.lida && (
                      <span className="badge badge-primary badge-sm">Nova</span>
                    )}
                  </div>
                  <p className="notificacao-mensagem">{notificacao.mensagem}</p>
                  <div className="notificacao-meta">
                    <span className="notificacao-data">
                      {new Date(notificacao.data).toLocaleString('pt-BR', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                    <span className="notificacao-canal">
                      {notificacao.canal === 'sistema' && '💻 Sistema'}
                      {notificacao.canal === 'email' && '📧 E-mail'}
                      {notificacao.canal === 'whatsapp' && '💬 WhatsApp'}
                    </span>
                  </div>
                </div>
                {!notificacao.lida && (
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleMarcarLida(notificacao.id);
                    }}
                    title="Marcar como lida"
                  >
                    ✓
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificacoesClientePage;
