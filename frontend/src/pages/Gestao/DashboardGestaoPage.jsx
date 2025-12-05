import React from 'react';
import './DashboardGestaoPage.css';

const DashboardGestaoPage = () => {
  // GS-2: Dashboard de apresentação para clientes (PowerBI)
  return (
    <div className="dashboard-gestao-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard - Gestão</h1>
          <p className="page-subtitle">
            Dashboard de apresentação para clientes
          </p>
        </div>
      </div>

      <div className="powerbi-container">
        <iframe
          src="https://app.powerbi.com/view?r=..."
          className="powerbi-iframe"
          title="Dashboard Power BI - Gestão"
          frameBorder="0"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
};

export default DashboardGestaoPage;



