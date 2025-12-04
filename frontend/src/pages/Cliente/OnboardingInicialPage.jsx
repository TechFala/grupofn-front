import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './OnboardingInicialPage.css';

const OnboardingInicialPage = () => {
  const navigate = useNavigate();
  const [cnpjs, setCnpjs] = useState([]);
  const [cnpjSelecionado, setCnpjSelecionado] = useState('');
  const [onboarding, setOnboarding] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // CL-2, CL-3, CL-5: Tela inicial do onboarding
      setCnpjs([
        {
          id: 1,
          cnpj: '12.345.678/0001-90',
          razaoSocial: 'Empresa Exemplo 1',
          progresso: 45
        },
        {
          id: 2,
          cnpj: '98.765.432/0001-10',
          razaoSocial: 'Empresa Exemplo 2',
          progresso: 75
        }
      ]);
      
      setCnpjSelecionado('1');
      
      setOnboarding({
        progressoGeral: 45,
        fechamentosFinalizados: [
          {
            id: 1,
            nome: 'Primeiro Fechamento - Contábil',
            tipo: 'Contábil',
            progresso: 100,
            dataFinalizacao: '2025-01-18'
          }
        ],
        fechamentosAbertos: [
          {
            id: 2,
            nome: 'Primeiro Fechamento - Fiscal',
            tipo: 'Fiscal',
            progresso: 45,
            prazo: '2025-01-25',
            documentosPendentes: 3,
            alertaPrazo: true
          },
          {
            id: 3,
            nome: 'Primeiro Fechamento - Legalização',
            tipo: 'Legalização',
            progresso: 0,
            prazo: '2025-02-01',
            documentosPendentes: 5,
            alertaPrazo: false
          }
        ]
      });
      
      setLoading(false);
    };

    fetchData();
  }, []);

  const handleCnpjChange = (cnpjId) => {
    setCnpjSelecionado(cnpjId);
    // Recarregar dados do onboarding para o CNPJ selecionado
  };

  if (loading) {
    return (
      <div className="onboarding-inicial-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando onboarding...</p>
        </div>
      </div>
    );
  }

  const cnpjAtual = cnpjs.find(c => c.id.toString() === cnpjSelecionado);

  return (
    <div className="onboarding-inicial-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Onboarding</h1>
          <p className="page-subtitle">
            Acompanhe o progresso do seu onboarding
          </p>
        </div>
        {cnpjs.length > 1 && (
          <div className="cnpj-selector">
            <label className="label">Selecionar CNPJ:</label>
            <select
              className="input"
              value={cnpjSelecionado}
              onChange={(e) => handleCnpjChange(e.target.value)}
            >
              {cnpjs.map(cnpj => (
                <option key={cnpj.id} value={cnpj.id}>
                  {cnpj.razaoSocial} - {cnpj.cnpj}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Barra de Progresso Geral */}
      <div className="progresso-geral-card">
        <div className="progresso-header">
          <h2 className="progresso-titulo">Progresso Geral</h2>
          <span className="progresso-porcentagem">{onboarding?.progressoGeral}%</span>
        </div>
        <div className="progresso-bar-grande">
          <div
            className="progresso-fill"
            style={{ width: `${onboarding?.progressoGeral || 0}%` }}
          />
        </div>
      </div>

      {/* Layout de Fechamentos */}
      <div className="fechamentos-layout">
        {/* Fechamentos Finalizados */}
        <div className="fechamentos-coluna">
          <h2 className="coluna-titulo">
            Fechamentos Finalizados ({onboarding?.fechamentosFinalizados.length || 0})
          </h2>
          <div className="fechamentos-lista">
            {onboarding?.fechamentosFinalizados.length === 0 ? (
              <div className="empty-state-small">
                <p>Nenhum fechamento finalizado ainda</p>
              </div>
            ) : (
              onboarding.fechamentosFinalizados.map((fechamento) => (
                <div
                  key={fechamento.id}
                  className="fechamento-card finalizado"
                  onClick={() => navigate(`/cliente/onboarding/fechamento/${fechamento.id}`)}
                >
                  <div className="fechamento-header">
                    <h3 className="fechamento-nome">{fechamento.nome}</h3>
                    <span className="badge badge-success">✓ Finalizado</span>
                  </div>
                  <div className="fechamento-meta">
                    <span className="badge badge-info">{fechamento.tipo}</span>
                    <span className="fechamento-data">
                      Finalizado em: {new Date(fechamento.dataFinalizacao).toLocaleDateString('pt-BR')}
                    </span>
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
                </div>
              ))
            )}
          </div>
        </div>

        {/* Fechamentos Abertos */}
        <div className="fechamentos-coluna">
          <h2 className="coluna-titulo">
            Fechamentos Abertos ({onboarding?.fechamentosAbertos.length || 0})
          </h2>
          <div className="fechamentos-lista">
            {onboarding?.fechamentosAbertos.length === 0 ? (
              <div className="empty-state-small">
                <p>Nenhum fechamento em andamento</p>
              </div>
            ) : (
              onboarding.fechamentosAbertos.map((fechamento) => (
                <div
                  key={fechamento.id}
                  className={`fechamento-card aberto ${fechamento.alertaPrazo ? 'alerta-prazo' : ''}`}
                  onClick={() => navigate(`/cliente/onboarding/fechamento/${fechamento.id}`)}
                >
                  <div className="fechamento-header">
                    <h3 className="fechamento-nome">{fechamento.nome}</h3>
                    {fechamento.alertaPrazo && (
                      <span className="badge badge-error">⚠️ Prazo próximo</span>
                    )}
                  </div>
                  <div className="fechamento-meta">
                    <span className="badge badge-info">{fechamento.tipo}</span>
                    <span className="fechamento-prazo">
                      Prazo: {new Date(fechamento.prazo).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                  <div className="fechamento-info">
                    <p className="documentos-pendentes">
                      📄 {fechamento.documentosPendentes} documento(s) pendente(s)
                    </p>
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
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Ações Rápidas */}
      <div className="acoes-rapidas">
        <button
          className="acao-btn"
          onClick={() => navigate('/cliente/upload')}
        >
          📤 Upload de Documentos
        </button>
        <button
          className="acao-btn"
          onClick={() => navigate('/cliente/contato-cs')}
        >
          💬 Contatar CS
        </button>
        <button
          className="acao-btn"
          onClick={() => navigate('/cliente/notificacoes')}
        >
          🔔 Notificações
        </button>
      </div>
    </div>
  );
};

export default OnboardingInicialPage;
