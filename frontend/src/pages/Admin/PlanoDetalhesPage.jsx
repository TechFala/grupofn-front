import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { planosService } from '../../services/api';
import './PlanoDetalhesPage.css';

const PlanoDetalhesPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [plano, setPlano] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlano = async () => {
      setLoading(true);
      try {
        const response = await planosService.obter(id);
        const planoData = response.data.data;
        
        // Processar funcionalidades e documentos
        const funcionalidades = planoData.funcionalidades 
          ? planoData.funcionalidades.split(/[,;]/).map(f => f.trim()).filter(f => f)
          : [];
        const documentosNecessarios = planoData.documentos_necessarios
          ? planoData.documentos_necessarios.split(/[,;]/).map(d => d.trim()).filter(d => d)
          : [];
        
        setPlano({
          ...planoData,
          funcionalidades,
          documentosNecessarios,
          tempoOnboarding: planoData.tempo_onboarding ? `${planoData.tempo_onboarding} dias` : 'N/A',
          pontuacaoMinima: planoData.pontuacao_minima
        });
      } catch (error) {
        console.error('Erro ao carregar plano:', error);
        alert('Erro ao carregar plano');
      } finally {
        setLoading(false);
      }
    };

    fetchPlano();
  }, [id]);

  if (loading) {
    return (
      <div className="plano-detalhes-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando plano...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="plano-detalhes-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate('/admin/planos')}
            >
              Planos
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">{plano?.nome}</span>
          </div>
          <h1 className="page-title">{plano?.nome}</h1>
          <p className="page-subtitle">
            Informações completas do plano
          </p>
        </div>
        <div className="header-actions">
          <button
            className="btn btn-ghost"
            onClick={() => navigate(`/admin/planos/${id}/editar`)}
          >
            Editar
          </button>
        </div>
      </div>

      {/* Informações Básicas */}
      <div className="info-card">
        <h2 className="card-title">Informações Básicas</h2>
        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">Nome do Plano</span>
            <span className="info-value">{plano?.nome}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Preço</span>
            <span className="info-value">
              R$ {parseFloat(plano?.preco || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
          <div className="info-item">
            <span className="info-label">Pontuação Mínima</span>
            <span className="info-value">
              <span className="pontuacao-badge">{plano?.pontuacaoMinima} pontos</span>
            </span>
          </div>
          <div className="info-item">
            <span className="info-label">Tempo de Onboarding</span>
            <span className="info-value">{plano?.tempoOnboarding}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Status</span>
            <span className="info-value">
              <span className={`badge badge-${plano?.status === 'ativo' ? 'success' : 'warning'}`}>
                {plano?.status === 'ativo' ? 'Ativo' : 'Inativo'}
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Funcionalidades */}
      <div className="funcionalidades-card">
        <h2 className="card-title">Funcionalidades</h2>
        <div className="lista-itens">
          {plano?.funcionalidades.map((funcionalidade, index) => (
            <div key={index} className="item-lista">
              <span className="item-icon">✓</span>
              <span className="item-texto">{funcionalidade}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Documentos Necessários */}
      <div className="documentos-card">
        <h2 className="card-title">Documentos Necessários</h2>
        <div className="lista-itens">
          {plano?.documentosNecessarios.map((documento, index) => (
            <div key={index} className="item-lista">
              <span className="item-icon"></span>
              <span className="item-texto">{documento}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlanoDetalhesPage;


