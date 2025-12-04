import React, { useState, useEffect } from 'react';
import './ContatoCSPage.css';

const ContatoCSPage = () => {
  const [cs, setCs] = useState(null);
  const [interacoes, setInteracoes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // CL-7: Contato com CS responsável via WhatsApp
      setCs({
        id: 1,
        nome: 'Ana Silva',
        email: 'ana.silva@grupofn.com.br',
        telefone: '(11) 98765-4321',
        cargo: 'Sucesso do Cliente',
        foto: null
      });
      
      setInteracoes([
        {
          id: 1,
          tipo: 'contato',
          data: '2025-01-20T10:00:00',
          descricao: 'Contato via WhatsApp sobre dúvidas de onboarding',
          canal: 'whatsapp'
        },
        {
          id: 2,
          tipo: 'reuniao',
          data: '2025-01-15T14:30:00',
          descricao: 'Reunião de alinhamento',
          canal: 'video'
        }
      ]);
      
      setLoading(false);
    };

    fetchData();
  }, []);

  const handleWhatsApp = () => {
    const numero = cs?.telefone.replace(/\D/g, '');
    window.open(`https://wa.me/55${numero}`, '_blank');
  };

  const handleEmail = () => {
    window.location.href = `mailto:${cs?.email}`;
  };

  if (loading) {
    return (
      <div className="contato-cs-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando informações do CS...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="contato-cs-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Contato com CS</h1>
          <p className="page-subtitle">
            Entre em contato com seu CS responsável
          </p>
        </div>
      </div>

      {/* Card do CS */}
      <div className="cs-card">
        <div className="cs-header">
          <div className="cs-avatar">
            {cs?.foto ? (
              <img src={cs.foto} alt={cs.nome} />
            ) : (
              <span className="avatar-placeholder">
                {cs?.nome.charAt(0)}
              </span>
            )}
          </div>
          <div className="cs-info">
            <h2 className="cs-nome">{cs?.nome}</h2>
            <p className="cs-cargo">{cs?.cargo}</p>
          </div>
        </div>

        <div className="cs-contatos">
          <button
            className="btn btn-success btn-lg contato-btn"
            onClick={handleWhatsApp}
          >
            💬 WhatsApp
          </button>
          <button
            className="btn btn-primary btn-lg contato-btn"
            onClick={handleEmail}
          >
            📧 E-mail
          </button>
        </div>

        <div className="cs-detalhes">
          <div className="detalhe-item">
            <span className="detalhe-label">E-mail:</span>
            <span className="detalhe-value">{cs?.email}</span>
          </div>
          <div className="detalhe-item">
            <span className="detalhe-label">Telefone:</span>
            <span className="detalhe-value">{cs?.telefone}</span>
          </div>
        </div>
      </div>

      {/* Histórico de Interações */}
      {interacoes.length > 0 && (
        <div className="interacoes-card">
          <h2 className="card-title">Histórico de Interações</h2>
          <div className="interacoes-list">
            {interacoes.map((interacao) => (
              <div key={interacao.id} className="interacao-item">
                <div className="interacao-icon">
                  {interacao.canal === 'whatsapp' && '💬'}
                  {interacao.canal === 'email' && '📧'}
                  {interacao.canal === 'video' && '📹'}
                  {interacao.canal === 'telefone' && '📞'}
                </div>
                <div className="interacao-content">
                  <p className="interacao-descricao">{interacao.descricao}</p>
                  <span className="interacao-data">
                    {new Date(interacao.data).toLocaleString('pt-BR', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Informações Úteis */}
      <div className="info-card">
        <h3 className="info-title">ℹ️ Informações Úteis</h3>
        <ul className="info-list">
          <li>O CS está disponível de segunda a sexta, das 9h às 18h</li>
          <li>Para urgências, utilize o WhatsApp</li>
          <li>Respostas por e-mail podem levar até 24 horas</li>
        </ul>
      </div>
    </div>
  );
};

export default ContatoCSPage;
