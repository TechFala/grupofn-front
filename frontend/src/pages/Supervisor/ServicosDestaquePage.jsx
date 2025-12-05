import React, { useState, useEffect } from 'react';
import './ServicosDestaquePage.css';

const ServicosDestaquePage = () => {
  const [servicos, setServicos] = useState([]);
  const [servicosDestaque, setServicosDestaque] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setServicos([
        { id: 1, nome: 'Consultoria', url: '/servicos/consultoria' },
        { id: 2, nome: 'BPO', url: '/servicos/bpo' },
        { id: 3, nome: 'Treinamentos', url: '/servicos/treinamentos' }
      ]);
      
      setServicosDestaque([1, 2]);
      
      setLoading(false);
    };

    fetchData();
  }, []);

  const handleToggleDestaque = async (servicoId) => {
    setSaving(true);
    setServicosDestaque(prev => {
      if (prev.includes(servicoId)) {
        return prev.filter(id => id !== servicoId);
      } else {
        return [...prev, servicoId];
      }
    });
    
    await new Promise(resolve => setTimeout(resolve, 500));
    setSaving(false);
  };

  if (loading) {
    return (
      <div className="servicos-destaque-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando serviços...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="servicos-destaque-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Serviços em Destaque</h1>
          <p className="page-subtitle">
            Defina quais serviços aparecerão em destaque na página "Nossos Serviços"
          </p>
        </div>
      </div>

      <div className="servicos-list-card">
        <h2 className="card-title">Serviços Disponíveis</h2>
        <div className="servicos-lista">
          {servicos.map(servico => (
            <div key={servico.id} className="servico-item">
              <div className="servico-info">
                <h3 className="servico-nome">{servico.nome}</h3>
                <span className="servico-url">{servico.url}</span>
              </div>
              <div className="servico-actions">
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={servicosDestaque.includes(servico.id)}
                    onChange={() => handleToggleDestaque(servico.id)}
                    disabled={saving}
                  />
                  <span className="toggle-slider"></span>
                </label>
                <span className="toggle-label">
                  {servicosDestaque.includes(servico.id) ? 'Em destaque' : 'Sem destaque'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="info-card">
        <h3 className="info-titulo">ℹ️ Informação</h3>
        <p className="info-texto">
          Os serviços marcados como "Em destaque" aparecerão de forma destacada na página 
          "Nossos Serviços" para todos os clientes. Você pode marcar quantos serviços 
          desejar como destaque.
        </p>
      </div>
    </div>
  );
};

export default ServicosDestaquePage;



