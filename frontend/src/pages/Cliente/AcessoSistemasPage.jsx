import React, { useState, useEffect } from 'react';
import './AcessoSistemasPage.css';

const AcessoSistemasPage = () => {
  const [sistemas, setSistemas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSistemas = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // CL-21: Acesso a sistemas externos do Grupo FN
      setSistemas([
        {
          id: 1,
          nome: 'Portal do Cliente',
          descricao: 'Acesso ao portal completo do cliente',
          url: 'https://portal.grupofn.com.br',
          icone: '🌐',
          cor: '#0B15A9'
        },
        {
          id: 2,
          nome: 'Sieg',
          descricao: 'Sistema de gestão integrada',
          url: 'https://sieg.grupofn.com.br',
          icone: '📊',
          cor: '#7689FF'
        },
        {
          id: 3,
          nome: 'Unicont',
          descricao: 'Sistema de contabilidade unificada',
          url: 'https://unicont.grupofn.com.br',
          icone: '💼',
          cor: '#F1B7A1'
        }
      ]);
      
      setLoading(false);
    };

    fetchSistemas();
  }, []);

  const handleAcessar = (sistema) => {
    window.open(sistema.url, '_blank');
  };

  if (loading) {
    return (
      <div className="acesso-sistemas-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando sistemas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="acesso-sistemas-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Acesso a Sistemas</h1>
          <p className="page-subtitle">
            Acesse os sistemas disponibilizados pelo Grupo FN
          </p>
        </div>
      </div>

      <div className="sistemas-grid">
        {sistemas.map((sistema) => (
          <div
            key={sistema.id}
            className="sistema-card"
            onClick={() => handleAcessar(sistema)}
          >
            <div className="sistema-icon" style={{ color: sistema.cor }}>
              {sistema.icone}
            </div>
            <h3 className="sistema-nome">{sistema.nome}</h3>
            <p className="sistema-descricao">{sistema.descricao}</p>
            <button className="btn btn-primary sistema-btn">
              Acessar Sistema →
            </button>
          </div>
        ))}
      </div>

      <div className="info-card">
        <h3 className="info-title">ℹ️ Informações</h3>
        <ul className="info-list">
          <li>Os sistemas abrem em uma nova aba do navegador</li>
          <li>Você precisará fazer login em cada sistema separadamente</li>
          <li>Em caso de problemas de acesso, entre em contato com seu CS</li>
        </ul>
      </div>
    </div>
  );
};

export default AcessoSistemasPage;
