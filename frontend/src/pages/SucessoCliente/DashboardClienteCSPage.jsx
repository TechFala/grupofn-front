import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './DashboardClienteCSPage.css';

const DashboardClienteCSPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [empresa, setEmpresa] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // CS-3: Dashboard PowerBI do cliente
      setEmpresa({
        id: id,
        razaoSocial: 'Empresa Exemplo 1',
        cnpj: '12.345.678/0001-90'
      });
      
      setLoading(false);
    };

    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="dashboard-cliente-cs-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-cliente-cs-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate('/cs/empresas')}
            >
              Empresas
            </button>
            <span className="breadcrumb-separator">/</span>
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate(`/cs/cliente/${id}`)}
            >
              {empresa?.razaoSocial}
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">Dashboard</span>
          </div>
          <h1 className="page-title">Dashboard - {empresa?.razaoSocial}</h1>
          <p className="page-subtitle">
            Visualização de métricas e indicadores do cliente
          </p>
        </div>
        <button
          className="btn btn-ghost"
          onClick={() => navigate(`/cs/cliente/${id}`)}
        >
          ← Voltar
        </button>
      </div>

      {/* Container do PowerBI */}
      <div className="powerbi-container">
        <div className="powerbi-placeholder">
          <div className="powerbi-icon">📊</div>
          <h3 className="powerbi-title">Dashboard PowerBI</h3>
          <p className="powerbi-description">
            O dashboard será integrado com PowerBI e exibirá métricas e gráficos
            relacionados ao cliente {empresa?.razaoSocial}.
          </p>
          <p className="powerbi-note">
            <strong>Nota:</strong> Esta integração será implementada com o embed do PowerBI.
            Os filtros interativos estarão disponíveis após a integração.
          </p>
          <div className="powerbi-filters">
            <h4 className="filters-title">Filtros Disponíveis:</h4>
            <div className="filters-list">
              <span className="filter-badge">Período</span>
              <span className="filter-badge">Categoria</span>
              <span className="filter-badge">Regime Tributário</span>
              <span className="filter-badge">UF</span>
            </div>
          </div>
        </div>
      </div>

      {/* Informações da Empresa */}
      <div className="empresa-info-card">
        <h2 className="card-title">Informações da Empresa</h2>
        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">Razão Social</span>
            <span className="info-value">{empresa?.razaoSocial}</span>
          </div>
          <div className="info-item">
            <span className="info-label">CNPJ</span>
            <span className="info-value">{empresa?.cnpj}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardClienteCSPage;



