import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './OnboardingDetalhesPage.css';

const OnboardingDetalhesPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [empresa, setEmpresa] = useState(null);
  const [fechamentos, setFechamentos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // SD-1, SD-5: Gestão detalhada do onboarding
      setEmpresa({
        id: id,
        nomeCliente: 'Maria Santos',
        razaoSocial: 'Empresa Exemplo 1',
        cnpj: '12.345.678/0001-90',
        tipoContrato: 'Premium',
        regimeTributario: 'Simples Nacional',
        dataInicial: '2025-01-15',
        progressoGeral: 45,
        status: 'em_andamento',
        csResponsavel: 'Ana Silva'
      });
      
      setFechamentos([
        {
          id: 1,
          nome: 'Primeiro Fechamento - Contábil',
          tipo: 'Contábil',
          ordem: 1,
          prazo: '2025-01-25',
          progresso: 100,
          status: 'finalizado',
          documentosEnviados: 5,
          documentosAprovados: 5,
          documentosPendentes: 0
        },
        {
          id: 2,
          nome: 'Primeiro Fechamento - Fiscal',
          tipo: 'Fiscal',
          ordem: 2,
          prazo: '2025-01-30',
          progresso: 45,
          status: 'em_andamento',
          documentosEnviados: 3,
          documentosAprovados: 1,
          documentosPendentes: 2
        },
        {
          id: 3,
          nome: 'Primeiro Fechamento - Legalização',
          tipo: 'Legalização',
          ordem: 3,
          prazo: '2025-02-05',
          progresso: 0,
          status: 'pendente',
          documentosEnviados: 0,
          documentosAprovados: 0,
          documentosPendentes: 5
        }
      ]);
      
      setLoading(false);
    };

    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="onboarding-detalhes-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando informações do onboarding...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="onboarding-detalhes-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate('/supervisor/onboarding')}
            >
              Onboarding
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">{empresa?.razaoSocial}</span>
          </div>
          <h1 className="page-title">Onboarding - {empresa?.razaoSocial}</h1>
          <p className="page-subtitle">
            Gerencie o processo de onboarding desta empresa
          </p>
        </div>
        <div className="header-actions">
          <button
            className="btn btn-ghost"
            onClick={() => navigate(`/supervisor/onboarding/${id}/criar-fechamento`)}
          >
            + Criar Etapa
          </button>
          <button
            className="btn btn-primary"
            onClick={() => navigate(`/supervisor/onboarding/${id}/gerenciar`)}
          >
            ⚙️ Gerenciar
          </button>
        </div>
      </div>

      {/* Informações da Empresa */}
      <div className="empresa-info-card">
        <h2 className="card-title">Informações da Empresa</h2>
        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">Cliente</span>
            <span className="info-value">{empresa?.nomeCliente}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Razão Social</span>
            <span className="info-value">{empresa?.razaoSocial}</span>
          </div>
          <div className="info-item">
            <span className="info-label">CNPJ</span>
            <span className="info-value">{empresa?.cnpj}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Tipo de Contrato</span>
            <span className="info-value">
              <span className="badge badge-info">{empresa?.tipoContrato}</span>
            </span>
          </div>
          <div className="info-item">
            <span className="info-label">Regime Tributário</span>
            <span className="info-value">{empresa?.regimeTributario}</span>
          </div>
          <div className="info-item">
            <span className="info-label">CS Responsável</span>
            <span className="info-value">
              {empresa?.csResponsavel || (
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => navigate(`/supervisor/onboarding/${id}/atribuir-cs`)}
                >
                  Atribuir CS
                </button>
              )}
            </span>
          </div>
        </div>
      </div>

      {/* Progresso Geral */}
      <div className="progresso-card">
        <div className="progresso-header">
          <h2 className="card-title">Progresso Geral</h2>
          <span className="progresso-porcentagem">{empresa?.progressoGeral}%</span>
        </div>
        <div className="progresso-bar-grande">
          <div
            className="progresso-fill"
            style={{ width: `${empresa?.progressoGeral || 0}%` }}
          />
        </div>
        <div className="progresso-info">
          <span>Data Inicial: {new Date(empresa?.dataInicial).toLocaleDateString('pt-BR')}</span>
          <span className={`badge badge-${empresa?.status === 'finalizado' ? 'success' : 'warning'}`}>
            {empresa?.status === 'finalizado' ? 'Finalizado' : 'Em Andamento'}
          </span>
        </div>
      </div>

      {/* Fechamentos */}
      <div className="fechamentos-card">
        <div className="card-header">
          <h2 className="card-title">Etapas de Onboarding (Fechamentos)</h2>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => navigate(`/supervisor/onboarding/${id}/criar-fechamento`)}
          >
            + Criar Etapa
          </button>
        </div>
        <div className="fechamentos-list">
          {fechamentos.map((fechamento) => (
            <div key={fechamento.id} className="fechamento-item">
              <div className="fechamento-header">
                <div className="fechamento-info">
                  <div className="fechamento-numero">#{fechamento.ordem}</div>
                  <div className="fechamento-content">
                    <h3 className="fechamento-nome">{fechamento.nome}</h3>
                    <div className="fechamento-meta">
                      <span className="badge badge-info">{fechamento.tipo}</span>
                      <span className="fechamento-prazo">
                        Prazo: {new Date(fechamento.prazo).toLocaleDateString('pt-BR')}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="fechamento-status">
                  <span className={`badge badge-${
                    fechamento.status === 'finalizado' ? 'success' :
                    fechamento.status === 'em_andamento' ? 'warning' :
                    'secondary'
                  }`}>
                    {fechamento.status === 'finalizado' ? 'Finalizado' :
                     fechamento.status === 'em_andamento' ? 'Em Andamento' :
                     'Pendente'}
                  </span>
                </div>
              </div>
              
              <div className="fechamento-documentos">
                <div className="documentos-stats">
                  <span className="stat-item">
                    📤 Enviados: {fechamento.documentosEnviados}
                  </span>
                  <span className="stat-item">
                    ✓ Aprovados: {fechamento.documentosAprovados}
                  </span>
                  <span className="stat-item">
                    ⏳ Pendentes: {fechamento.documentosPendentes}
                  </span>
                </div>
              </div>

              <div className="fechamento-progresso">
                <div className="progresso-bar-small">
                  <div
                    className="progresso-fill"
                    style={{ width: `${fechamento.progresso}%` }}
                  />
                </div>
                <span className="progresso-texto">{fechamento.progresso}%</span>
              </div>

              <div className="fechamento-actions">
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => navigate(`/supervisor/onboarding/${id}/fechamento/${fechamento.id}`)}
                >
                  👁️ Ver Detalhes
                </button>
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => navigate(`/supervisor/aprovacao-documentos?fechamento=${fechamento.id}`)}
                >
                  📋 Aprovar Documentos
                </button>
                {fechamento.status === 'finalizado' && (
                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => {
                      if (window.confirm('Deseja realmente encerrar este fechamento?')) {
                        alert('Fechamento encerrado!');
                      }
                    }}
                  >
                    ✓ Encerrar
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ações Rápidas */}
      <div className="acoes-card">
        <h2 className="card-title">Ações Rápidas</h2>
        <div className="acoes-grid">
          <button
            className="acao-card"
            onClick={() => navigate(`/supervisor/onboarding/${id}/criar-fechamento`)}
          >
            <span className="acao-icon">➕</span>
            <span className="acao-texto">Criar Nova Etapa</span>
          </button>
          <button
            className="acao-card"
            onClick={() => navigate(`/supervisor/onboarding/${id}/atribuir-cs`)}
          >
            <span className="acao-icon">👤</span>
            <span className="acao-texto">Atribuir CS</span>
          </button>
          <button
            className="acao-card"
            onClick={() => navigate(`/supervisor/marcos-entrega?empresa=${id}`)}
          >
            <span className="acao-icon">🎯</span>
            <span className="acao-texto">Definir Marcos</span>
          </button>
          <button
            className="acao-card"
            onClick={() => navigate(`/supervisor/aprovacao-documentos?empresa=${id}`)}
          >
            <span className="acao-icon">📋</span>
            <span className="acao-texto">Aprovar Documentos</span>
          </button>
          <button
            className="acao-card"
            onClick={() => {
              if (window.confirm('Deseja realmente encerrar o onboarding desta empresa?')) {
                alert('Onboarding encerrado!');
              }
            }}
          >
            <span className="acao-icon">🏁</span>
            <span className="acao-texto">Encerrar Onboarding</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingDetalhesPage;
