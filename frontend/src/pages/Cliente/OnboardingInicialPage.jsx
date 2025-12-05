import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { clientesService, onboardingService } from '../../services/api';
import ProgressTimeline from '../../components/Onboarding/ProgressTimeline';
import './OnboardingInicialPage.css';

const OnboardingInicialPage = () => {
  const navigate = useNavigate();
  const [cnpjs, setCnpjs] = useState([]);
  const [cnpjSelecionado, setCnpjSelecionado] = useState('');
  const [onboarding, setOnboarding] = useState(null);
  const [loading, setLoading] = useState(true);

  const { user } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // CL-5: Buscar empresas do cliente
        if (user?.id) {
          const clienteRes = await clientesService.obter(user.id);
          const cliente = clienteRes.data.data;
          
          if (cliente?.empresas) {
            const empresasData = cliente.empresas.map(emp => ({
              id: emp.id,
              cnpj: emp.cnpj,
              razaoSocial: emp.razao_social,
              progresso: 0 // Será calculado
            }));
            
            setCnpjs(empresasData);
            if (empresasData.length > 0) {
              setCnpjSelecionado(empresasData[0].id.toString());
            }
          }
        }
        
        // CL-2, CL-3: Buscar dados do onboarding
        if (cnpjSelecionado) {
          const onboardingRes = await onboardingService.listar({
            filter: {
              empresa_id: { _eq: cnpjSelecionado },
              cliente_id: { _eq: user?.id }
            },
            fields: ['*', 'etapas.*', 'etapas.documentos.*']
          });
          
          const onboardingData = onboardingRes.data.data?.[0];
          
          if (onboardingData) {
            // Calcular progresso geral
            const etapas = onboardingData.etapas || [];
            const etapasFinalizadas = etapas.filter(e => e.status === 'finalizado');
            const progressoGeral = etapas.length > 0 
              ? Math.round((etapasFinalizadas.length / etapas.length) * 100)
              : 0;
            
            // Separar fechamentos finalizados e abertos
            const fechamentosFinalizados = etapasFinalizadas.map(etapa => ({
              id: etapa.id,
              nome: etapa.nome || `Fechamento - ${etapa.tipo}`,
              tipo: etapa.tipo,
              progresso: 100,
              dataFinalizacao: etapa.data_finalizacao,
              status: 'finalizado',
              ordem: etapa.ordem || 1
            }));
            
            const fechamentosAbertos = etapas
              .filter(e => e.status !== 'finalizado')
              .map(etapa => {
                const documentos = etapa.documentos || [];
                const documentosPendentes = documentos.filter(d => d.status !== 'aprovado').length;
                const prazo = new Date(etapa.prazo);
                const hoje = new Date();
                const diasRestantes = Math.ceil((prazo - hoje) / (1000 * 60 * 60 * 24));
                const alertaPrazo = diasRestantes <= 7 && diasRestantes > 0;
                
                return {
                  id: etapa.id,
                  nome: etapa.nome || `Fechamento - ${etapa.tipo}`,
                  tipo: etapa.tipo,
                  progresso: etapa.progresso || 0,
                  prazo: etapa.prazo,
                  documentosPendentes,
                  alertaPrazo,
                  status: etapa.status || 'em_andamento',
                  ordem: etapa.ordem || 1
                };
              });
            
            setOnboarding({
              progressoGeral,
              fechamentosFinalizados,
              fechamentosAbertos
            });
          }
        }
      } catch (error) {
        console.error('Erro ao carregar onboarding:', error);
        // Manter dados vazios em caso de erro
        setOnboarding({
          progressoGeral: 0,
          fechamentosFinalizados: [],
          fechamentosAbertos: []
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user, cnpjSelecionado]);

  const handleCnpjChange = (cnpjId) => {
    setCnpjSelecionado(cnpjId);
    // Recarregar dados do onboarding para o CNPJ selecionado
    // O useEffect vai detectar a mudança e recarregar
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

      {/* Timeline de Progresso (CL-2) */}
      <ProgressTimeline
        progresso={onboarding?.progressoGeral || 0}
        fechamentos={[
          ...(onboarding?.fechamentosFinalizados || []),
          ...(onboarding?.fechamentosAbertos || [])
        ]}
      />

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
