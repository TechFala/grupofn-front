import React, { useState } from 'react';
import './DashboardClientePage.css';

const DashboardClientePage = () => {
  const [empresaSelecionada, setEmpresaSelecionada] = useState(null);
  const [empresas, setEmpresas] = useState([
    { id: 1, razaoSocial: 'Empresa Exemplo 1', cnpj: '12.345.678/0001-90' },
    { id: 2, razaoSocial: 'Empresa Exemplo 2', cnpj: '98.765.432/0001-10' }
  ]);

  return (
    <div className="dashboard-cliente-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">
            Acompanhe os indicadores da sua empresa
          </p>
        </div>
        {empresas.length > 1 && (
          <div className="empresa-selector">
            <select
              className="input"
              value={empresaSelecionada?.id || ''}
              onChange={(e) => {
                const empresa = empresas.find(emp => emp.id === parseInt(e.target.value));
                setEmpresaSelecionada(empresa);
              }}
            >
              <option value="">Selecione uma empresa</option>
              {empresas.map(emp => (
                <option key={emp.id} value={emp.id}>
                  {emp.razaoSocial} - {emp.cnpj}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="dashboard-content">
        <div className="powerbi-container">
          <iframe
            src="https://app.powerbi.com/view?r=..."
            className="powerbi-iframe"
            title="Dashboard Power BI"
            frameBorder="0"
            allowFullScreen
          ></iframe>
        </div>

        <div className="dashboard-actions">
          <a
            href="https://wa.me/5511999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            📱 Contatar CS via WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default DashboardClientePage;



