import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import './ClienteDashboardComercialPage.css';

const ClienteDashboardComercialPage = () => {
  const { id } = useParams();
  const [cliente, setCliente] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCliente = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setCliente({
        id: id,
        nome: 'Maria Santos',
        empresa: 'Empresa Exemplo 1'
      });
      
      setLoading(false);
    };

    fetchCliente();
  }, [id]);

  if (loading) {
    return (
      <div className="cliente-dashboard-comercial-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cliente-dashboard-comercial-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard - {cliente?.nome}</h1>
          <p className="page-subtitle">
            Dashboard Power BI do cliente
          </p>
        </div>
      </div>

      <div className="powerbi-container">
        <iframe
          src="https://app.powerbi.com/view?r=..."
          className="powerbi-iframe"
          title={`Dashboard ${cliente?.nome}`}
          frameBorder="0"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
};

export default ClienteDashboardComercialPage;



