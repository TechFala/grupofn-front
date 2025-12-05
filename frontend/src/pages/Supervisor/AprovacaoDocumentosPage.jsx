import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AprovacaoDocumentosPage.css';

const AprovacaoDocumentosPage = () => {
  const navigate = useNavigate();
  const [documentos, setDocumentos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    busca: '',
    empresa: '',
    fechamento: '',
    status: 'pendente'
  });

  useEffect(() => {
    const fetchDocumentos = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // SD-7: Documentos pendentes de aprovação
      setDocumentos([
        {
          id: 1,
          empresa: 'Empresa Exemplo 1',
          razaoSocial: 'Razão Social Exemplo',
          cnpj: '12.345.678/0001-90',
          fechamento: 'Primeiro Fechamento - Contábil',
          documento: 'Balanço Patrimonial',
          enviadoPor: 'Maria Santos',
          dataEnvio: '2025-01-20T10:00:00',
          status: 'pendente',
          arquivo: '/documento-1.pdf',
          justificativa: null
        }
      ]);
      
      setLoading(false);
    };

    fetchDocumentos();
  }, [filtros]);

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAprovar = async (documentoId) => {
    // SD-7: Aprovar documento
    setDocumentos(prev =>
      prev.map(doc =>
        doc.id === documentoId ? { ...doc, status: 'aprovado' } : doc
      )
    );
  };

  const handleReprovar = async (documentoId, motivo) => {
    // SD-7: Reprovar documento
    setDocumentos(prev =>
      prev.map(doc =>
        doc.id === documentoId ? { ...doc, status: 'reprovado', motivoReprovacao: motivo } : doc
      )
    );
  };

  const handleVisualizar = (documentoId) => {
    const documento = documentos.find(d => d.id === documentoId);
    if (documento?.arquivo) {
      window.open(documento.arquivo, '_blank');
    }
  };

  return (
    <div className="aprovacao-documentos-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Aprovação de Documentos</h1>
          <p className="page-subtitle">
            Aprove ou reprove documentos enviados pelos clientes
          </p>
        </div>
      </div>

      <div className="filtros-card">
        <div className="filtros-grid">
          <div className="input-group">
            <input
              type="text"
              className="input"
              placeholder="Buscar por empresa, documento..."
              value={filtros.busca}
              onChange={(e) => handleFiltroChange('busca', e.target.value)}
            />
          </div>
          <div className="input-group">
            <select
              className="input"
              value={filtros.status}
              onChange={(e) => handleFiltroChange('status', e.target.value)}
            >
              <option value="pendente">Pendentes</option>
              <option value="aprovado">Aprovados</option>
              <option value="reprovado">Reprovados</option>
              <option value="">Todos</option>
            </select>
          </div>
          <div className="input-group">
            <select
              className="input"
              value={filtros.fechamento}
              onChange={(e) => handleFiltroChange('fechamento', e.target.value)}
            >
              <option value="">Todos os fechamentos</option>
              <option value="contabil">Contábil</option>
              <option value="fiscal">Fiscal</option>
              <option value="legalizacao">Legalização</option>
              <option value="dp">Departamento Pessoal</option>
            </select>
          </div>
        </div>
      </div>

      <div className="documentos-container">
        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando documentos...</p>
          </div>
        ) : documentos.filter(d => filtros.status === '' || d.status === filtros.status).length === 0 ? (
          <div className="empty-state">
            <p>Nenhum documento encontrado</p>
          </div>
        ) : (
          <div className="documentos-lista">
            {documentos
              .filter(d => filtros.status === '' || d.status === filtros.status)
              .map((documento) => (
                <div key={documento.id} className="documento-card">
                  <div className="documento-header">
                    <div className="documento-info-principal">
                      <h3 className="documento-nome">{documento.documento}</h3>
                      <p className="documento-empresa">
                        {documento.empresa} - {documento.cnpj}
                      </p>
                      <p className="documento-fechamento">
                        <strong>Fechamento:</strong> {documento.fechamento}
                      </p>
                    </div>
                    <div className="documento-status-badge">
                      <span className={`badge badge-${documento.status}`}>
                        {documento.status === 'pendente' ? 'Pendente' :
                         documento.status === 'aprovado' ? 'Aprovado' : 'Reprovado'}
                      </span>
                    </div>
                  </div>

                  <div className="documento-meta">
                    <div className="meta-item">
                      <span className="meta-label">Enviado por:</span>
                      <span className="meta-valor">{documento.enviadoPor}</span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-label">Data de envio:</span>
                      <span className="meta-valor">
                        {new Date(documento.dataEnvio).toLocaleDateString('pt-BR', {
                          day: '2-digit',
                          month: '2-digit',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                  </div>

                  {documento.motivoReprovacao && (
                    <div className="documento-reprovacao">
                      <p className="reprovacao-label">Motivo da reprovação:</p>
                      <p className="reprovacao-texto">{documento.motivoReprovacao}</p>
                    </div>
                  )}

                  <div className="documento-actions">
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => handleVisualizar(documento.id)}
                      title="Visualizar documento"
                    >
                      👁️ Visualizar
                    </button>
                    {documento.status === 'pendente' && (
                      <>
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => handleAprovar(documento.id)}
                          title="Aprovar documento"
                        >
                          ✓ Aprovar
                        </button>
                        <button
                          className="btn btn-error btn-sm"
                          onClick={() => {
                            const motivo = prompt('Informe o motivo da reprovação:');
                            if (motivo) {
                              handleReprovar(documento.id, motivo);
                            }
                          }}
                          title="Reprovar documento"
                        >
                          × Reprovar
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AprovacaoDocumentosPage;



