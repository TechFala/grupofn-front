import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './FechamentoDetalhesPage.css';

const FechamentoDetalhesPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [fechamento, setFechamento] = useState(null);
  const [documentos, setDocumentos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // CL-3: Detalhes do fechamento
      setFechamento({
        id: id,
        nome: 'Primeiro Fechamento - Fiscal',
        tipo: 'Fiscal',
        progresso: 45,
        prazo: '2025-01-25',
        status: 'em_andamento'
      });
      
      setDocumentos([
        {
          id: 1,
          nome: 'Notas Fiscais de Entrada',
          descricao: 'Todas as notas fiscais de entrada do período',
          obrigatorio: true,
          status: 'pendente',
          arquivo: null
        },
        {
          id: 2,
          nome: 'Notas Fiscais de Saída',
          descricao: 'Todas as notas fiscais de saída do período',
          obrigatorio: true,
          status: 'enviado',
          arquivo: 'notas_saida.pdf',
          dataEnvio: '2025-01-20T10:00:00'
        },
        {
          id: 3,
          nome: 'Declaração de Impostos',
          descricao: 'Declaração mensal de impostos',
          obrigatorio: true,
          status: 'em_analise',
          arquivo: 'declaracao.pdf',
          dataEnvio: '2025-01-19T15:30:00'
        },
        {
          id: 4,
          nome: 'Documento Complementar',
          descricao: 'Documento opcional',
          obrigatorio: false,
          status: 'pendente',
          arquivo: null
        }
      ]);
      
      setLoading(false);
    };

    fetchData();
  }, [id]);

  const handleFileChange = async (documentoId, file) => {
    if (!file) return;

    setUploading(prev => ({ ...prev, [documentoId]: true }));

    try {
      // CL-4: Upload de documentos
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setDocumentos(prev =>
        prev.map(doc =>
          doc.id === documentoId
            ? {
                ...doc,
                arquivo: file.name,
                status: 'enviado',
                dataEnvio: new Date().toISOString()
              }
            : doc
        )
      );
      
      // Atualizar progresso do fechamento
      const documentosAtualizados = documentos.map(doc =>
        doc.id === documentoId
          ? { ...doc, status: 'enviado' }
          : doc
      );
      const concluidos = documentosAtualizados.filter(d => d.status === 'concluido' || d.status === 'enviado').length;
      const progresso = Math.round((concluidos / documentosAtualizados.length) * 100);
      
      setFechamento(prev => ({
        ...prev,
        progresso: progresso
      }));
    } catch (error) {
      alert('Erro ao fazer upload do arquivo. Tente novamente.');
    } finally {
      setUploading(prev => ({ ...prev, [documentoId]: false }));
    }
  };

  const handleMarcarNaoTenho = (documentoId) => {
    // CL-3: Marcar documento como "não tenho" com justificativa
    const justificativa = prompt('Informe a justificativa para não ter este documento:');
    if (justificativa) {
      setDocumentos(prev =>
        prev.map(doc =>
          doc.id === documentoId
            ? {
                ...doc,
                status: 'nao_disponivel',
                justificativa: justificativa
              }
            : doc
        )
      );
    }
  };

  if (loading) {
    return (
      <div className="fechamento-detalhes-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando fechamento...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fechamento-detalhes-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate('/cliente/onboarding')}
            >
              Onboarding
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">{fechamento?.nome}</span>
          </div>
          <h1 className="page-title">{fechamento?.nome}</h1>
          <p className="page-subtitle">
            Tipo: {fechamento?.tipo} | Prazo: {new Date(fechamento?.prazo).toLocaleDateString('pt-BR')}
          </p>
        </div>
      </div>

      {/* Informações do Fechamento */}
      <div className="info-card">
        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">Progresso</span>
            <span className="info-value">{fechamento?.progresso}%</span>
          </div>
          <div className="info-item">
            <span className="info-label">Prazo</span>
            <span className="info-value">
              {new Date(fechamento?.prazo).toLocaleDateString('pt-BR')}
            </span>
          </div>
          <div className="info-item">
            <span className="info-label">Status</span>
            <span className="info-value">
              <span className={`badge badge-${fechamento?.status === 'finalizado' ? 'success' : 'warning'}`}>
                {fechamento?.status === 'finalizado' ? 'Finalizado' : 'Em Andamento'}
              </span>
            </span>
          </div>
        </div>
        <div className="progresso-bar-container">
          <div className="progresso-bar">
            <div
              className="progresso-fill"
              style={{ width: `${fechamento?.progresso || 0}%` }}
            />
          </div>
        </div>
      </div>

      {/* Documentos Necessários */}
      <div className="documentos-card">
        <h2 className="card-title">Documentos Necessários</h2>
        <div className="documentos-lista">
          {documentos.map((documento) => (
            <div key={documento.id} className="documento-item">
              <div className="documento-header">
                <div className="documento-info">
                  <h3 className="documento-nome">
                    {documento.nome}
                    {documento.obrigatorio && (
                      <span className="badge badge-error badge-sm">Obrigatório</span>
                    )}
                  </h3>
                  {documento.descricao && (
                    <p className="documento-descricao">{documento.descricao}</p>
                  )}
                </div>
                <div className="documento-status">
                  <span className={`badge badge-${
                    documento.status === 'concluido' ? 'success' :
                    documento.status === 'em_analise' ? 'warning' :
                    documento.status === 'nao_disponivel' ? 'error' :
                    'info'
                  }`}>
                    {documento.status === 'concluido' ? 'Concluído' :
                     documento.status === 'em_analise' ? 'Em Análise' :
                     documento.status === 'enviado' ? 'Enviado' :
                     documento.status === 'nao_disponivel' ? 'Não Disponível' :
                     'Pendente'}
                  </span>
                </div>
              </div>

              {documento.justificativa && (
                <div className="documento-justificativa">
                  <p className="justificativa-label">Justificativa:</p>
                  <p className="justificativa-texto">{documento.justificativa}</p>
                </div>
              )}

              {documento.arquivo && (
                <div className="documento-arquivo">
                  <span className="arquivo-icon">📄</span>
                  <span className="arquivo-nome">{documento.arquivo}</span>
                  <span className="arquivo-data">
                    Enviado em: {new Date(documento.dataEnvio).toLocaleDateString('pt-BR')}
                  </span>
                </div>
              )}

              <div className="documento-actions">
                {documento.status === 'pendente' && (
                  <>
                    <input
                      type="file"
                      id={`file-${documento.id}`}
                      className="file-input"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          handleFileChange(documento.id, file);
                        }
                      }}
                      disabled={uploading[documento.id]}
                      accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                    />
                    <label
                      htmlFor={`file-${documento.id}`}
                      className={`btn btn-primary btn-sm ${uploading[documento.id] ? 'uploading' : ''}`}
                    >
                      {uploading[documento.id] ? (
                        <>
                          <span className="loading"></span>
                          Enviando...
                        </>
                      ) : (
                        '📤 Enviar Documento'
                      )}
                    </label>
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => handleMarcarNaoTenho(documento.id)}
                    >
                      Não tenho este documento
                    </button>
                  </>
                )}
                {documento.status === 'enviado' && (
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => {
                      // Reenviar documento
                      document.getElementById(`file-${documento.id}`).click();
                    }}
                  >
                    Trocar Documento
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ações */}
      <div className="acoes-card">
        <div className="acoes-buttons">
          <button
            className="btn btn-ghost"
            onClick={() => navigate('/cliente/onboarding')}
          >
            ← Voltar
          </button>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/cliente/upload')}
          >
            Upload em Lote
          </button>
        </div>
      </div>
    </div>
  );
};

export default FechamentoDetalhesPage;
