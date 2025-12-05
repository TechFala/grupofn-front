import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './UploadNaoRecorrentePage.css';

const UploadNaoRecorrentePage = () => {
  const navigate = useNavigate();
  const [documentos, setDocumentos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState({});

  useEffect(() => {
    const fetchDocumentos = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // CL-8.14: Área de upload para clientes não recorrentes
      setDocumentos([
        {
          id: 1,
          nome: 'Documento Fiscal 1',
          descricao: 'Documento necessário para processamento',
          obrigatorio: true,
          status: 'pendente',
          arquivo: null
        },
        {
          id: 2,
          nome: 'Documento Fiscal 2',
          descricao: 'Documento complementar',
          obrigatorio: false,
          status: 'pendente',
          arquivo: null
        }
      ]);
      
      setLoading(false);
    };

    fetchDocumentos();
  }, []);

  const handleFileChange = async (documentoId, file) => {
    if (!file) return;

    setUploading(prev => ({ ...prev, [documentoId]: true }));

    try {
      // Simular upload
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setDocumentos(prev =>
        prev.map(doc =>
          doc.id === documentoId
            ? {
                ...doc,
                arquivo: file.name,
                status: 'enviado'
              }
            : doc
        )
      );
    } catch (error) {
      alert('Erro ao fazer upload do arquivo. Tente novamente.');
    } finally {
      setUploading(prev => ({ ...prev, [documentoId]: false }));
    }
  };

  const handleRemoverArquivo = (documentoId) => {
    setDocumentos(prev =>
      prev.map(doc =>
        doc.id === documentoId
          ? { ...doc, arquivo: null, status: 'pendente' }
          : doc
      )
    );
  };

  const handleEnviarTodos = async () => {
    const documentosPendentes = documentos.filter(d => d.status === 'pendente' && d.obrigatorio);
    
    if (documentosPendentes.length > 0) {
      alert('Por favor, envie todos os documentos obrigatórios antes de finalizar.');
      return;
    }

    try {
      // Enviar todos os documentos
      alert('Documentos enviados com sucesso!');
    } catch (error) {
      alert('Erro ao enviar documentos. Tente novamente.');
    }
  };

  return (
    <div className="upload-nao-recorrente-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Upload de Documentação</h1>
          <p className="page-subtitle">
            Envie os documentos solicitados para processamento
          </p>
        </div>
      </div>

      <div className="upload-container">
        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando documentos...</p>
          </div>
        ) : (
          <>
            <div className="documentos-lista">
              {documentos.map((documento) => (
                <div key={documento.id} className="documento-card">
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
                      <span className={`badge badge-${documento.status === 'enviado' ? 'success' : 'warning'}`}>
                        {documento.status === 'enviado' ? 'Enviado' : 'Pendente'}
                      </span>
                    </div>
                  </div>

                  <div className="documento-upload">
                    {documento.arquivo ? (
                      <div className="arquivo-enviado">
                        <div className="arquivo-info">
                          <span className="arquivo-icon">📄</span>
                          <span className="arquivo-nome">{documento.arquivo}</span>
                        </div>
                        <button
                          className="btn btn-ghost btn-sm"
                          onClick={() => handleRemoverArquivo(documento.id)}
                          disabled={uploading[documento.id]}
                        >
                          Remover
                        </button>
                      </div>
                    ) : (
                      <div className="upload-area">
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
                          className={`upload-label ${uploading[documento.id] ? 'uploading' : ''}`}
                        >
                          {uploading[documento.id] ? (
                            <>
                              <span className="loading"></span>
                              Enviando...
                            </>
                          ) : (
                            <>
                              <span className="upload-icon">📤</span>
                              Clique para selecionar ou arraste o arquivo aqui
                            </>
                          )}
                        </label>
                        <p className="upload-hint">
                          Formatos aceitos: PDF, DOC, DOCX, JPG, PNG (máx. 10MB)
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="upload-actions">
              <button
                className="btn btn-ghost"
                onClick={() => navigate('/cliente/dashboard')}
              >
                Voltar
              </button>
              <button
                className="btn btn-primary"
                onClick={handleEnviarTodos}
                disabled={documentos.some(d => d.obrigatorio && d.status === 'pendente')}
              >
                Enviar Documentos
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default UploadNaoRecorrentePage;



