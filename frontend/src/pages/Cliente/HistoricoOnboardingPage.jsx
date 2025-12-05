import React, { useState, useEffect } from 'react';
import './HistoricoOnboardingPage.css';

const HistoricoOnboardingPage = () => {
  const [empresaSelecionada, setEmpresaSelecionada] = useState(null);
  const [empresas, setEmpresas] = useState([]);
  const [historico, setHistorico] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setEmpresas([
        { id: 1, razaoSocial: 'Empresa Exemplo 1', cnpj: '12.345.678/0001-90' }
      ]);
      setEmpresaSelecionada({ id: 1, razaoSocial: 'Empresa Exemplo 1', cnpj: '12.345.678/0001-90' });
      
      setHistorico([
        {
          id: 1,
          data: '2025-01-15',
          evento: 'Início do Onboarding',
          descricao: 'Processo de onboarding iniciado para a empresa',
          tipo: 'inicio'
        },
        {
          id: 2,
          data: '2025-01-20',
          evento: 'Primeiro Fechamento Concluído',
          descricao: 'Todos os documentos do primeiro fechamento foram enviados e aprovados',
          tipo: 'fechamento'
        },
        {
          id: 3,
          data: '2025-01-25',
          evento: 'CS Atribuído',
          descricao: 'João Silva foi atribuído como CS responsável',
          tipo: 'atribuicao'
        }
      ]);
      
      setLoading(false);
    };

    fetchData();
  }, []);

  const getTipoIcon = (tipo) => {
    const icons = {
      inicio: '🚀',
      fechamento: '✅',
      atribuicao: '👤',
      documento: '📄',
      notificacao: '🔔'
    };
    return icons[tipo] || '📋';
  };

  const getTipoCor = (tipo) => {
    const cores = {
      inicio: 'var(--color-primary)',
      fechamento: 'var(--color-success)',
      atribuicao: 'var(--color-primary-light)',
      documento: 'var(--color-warning)',
      notificacao: 'var(--color-accent)'
    };
    return cores[tipo] || 'var(--text-secondary)';
  };

  return (
    <div className="historico-onboarding-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Histórico do Onboarding</h1>
          <p className="page-subtitle">
            Acompanhe todo o histórico do processo de onboarding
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
              {empresas.map(emp => (
                <option key={emp.id} value={emp.id}>
                  {emp.razaoSocial} - {emp.cnpj}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando histórico...</p>
        </div>
      ) : historico.length === 0 ? (
        <div className="empty-state">
          <p>Nenhum histórico encontrado</p>
        </div>
      ) : (
        <div className="historico-timeline">
          {historico.map((item, index) => (
            <div key={item.id} className="timeline-item">
              <div className="timeline-marker">
                <div
                  className="timeline-icon"
                  style={{ backgroundColor: getTipoCor(item.tipo) }}
                >
                  {getTipoIcon(item.tipo)}
                </div>
                {index < historico.length - 1 && <div className="timeline-line" />}
              </div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3 className="timeline-evento">{item.evento}</h3>
                  <span className="timeline-data">
                    {new Date(item.data).toLocaleDateString('pt-BR')}
                  </span>
                </div>
                <p className="timeline-descricao">{item.descricao}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HistoricoOnboardingPage;



