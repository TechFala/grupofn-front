import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import './UploadDocumentosPage.css';

const UploadDocumentosPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const linkId = searchParams.get('link');
  const [primeiraVez, setPrimeiraVez] = useState(true);
  const [linkValido, setLinkValido] = useState(true);
  const [linkExpirado, setLinkExpirado] = useState(false);
  const [documentos, setDocumentos] = useState([]);
  const [uploading, setUploading] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // CL-4, CL-15, CL-16, CL-17: Upload de documentos por link
      const primeiraVezLocal = localStorage.getItem('upload_tutorial_visto') !== 'true';
      setPrimeiraVez(primeiraVezLocal);
      
      // Verificar se link é válido
      if (linkId) {
        setLinkValido(true);
        setLinkExpirado(false);
      } else {
        setLinkValido(false);
      }
      
      setDocumentos([
        {
          id: 1,
          nome: 'Contrato Social',
          descricao: 'Contrato social atualizado da empresa',
          obrigatorio: true,
          status: 'pendente',
          arquivo: null
        },
        {
          id: 2,
          nome: 'Alvará de Funcionamento',
          descricao: 'Alvará de funcionamento válido',
          obrigatorio: true,
          status: 'pendente',
          arquivo: null
        },
        {
          id: 3,
          nome: 'CNPJ',
          descricao: 'Documento de CNPJ',
          obrigatorio: true,
          status: 'enviado',
          arquivo: 'cnpj.pdf',
          dataEnvio: '2025-01-20T10:00:00'
        }
      ]);
      
      setLoading(false);
    };

    fetchData();
  }, [linkId]);

  const handleFecharTutorial = () => {
    setPrimeiraVez(false);
    localStorage.setItem('upload_tutorial_visto', 'true');
  };

  const handleFileChange = async (documentoId, file) => {
    if (!file) return;

    setUploading(prev => ({ ...prev, [documentoId]: true }));

    try {
      // CL-16: Upload de documentos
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
    } catch (error) {
      alert('Erro ao fazer upload do arquivo. Tente novamente.');
    } finally {
      setUploading(prev => ({ ...prev, [documentoId]: false }));
    }
  };

  if (loading) {
    return (
      <div className="upload-documentos-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando documentos...</p>
        </div>
      </div>
    );
  }

  if (!linkValido || linkExpirado) {
    return (
      <div className="upload-documentos-page">
        <div className="page-header">
          <div>
            <h1 className="page-title">Upload de Documentos</h1>
            <p className="page-subtitle">
              Área de envio de documentos
            </p>
          </div>
        </div>
        <div className="link-invalido-card">
          <div className="link-invalido-icon">⚠️</div>
          <h2 className="link-invalido-titulo">
            {linkExpirado ? 'Link Expirado' : 'Link Não Disponível'}
          </h2>
          <p className="link-invalido-mensagem">
            {linkExpirado
              ? 'O link de upload expirou. Entre em contato com seu CS para gerar um novo link.'
              : 'Nenhum link de upload foi gerado ou o link não é válido. Entre em contato com seu CS responsável.'}
          </p>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/cliente/contato-cs')}
          >
            Contatar CS
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="upload-documentos-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Upload de Documentos</h1>
          <p className="page-subtitle">
            Envie os documentos solicitados para o processo de onboarding
          </p>
        </div>
      </div>

      {/* Tutorial Primeira Vez */}
      {primeiraVez && (
        <div className="tutorial-card">
          <div className="tutorial-header">
            <h2 className="tutorial-titulo">📚 Como usar esta área</h2>
            <button
              className="btn btn-ghost btn-sm"
              onClick={handleFecharTutorial}
            >
              ✕
            </button>
          </div>
          <div className="tutorial-content">
            <p className="tutorial-texto">
              <strong>Esta área é muito importante!</strong> Aqui você pode enviar todos os documentos
              necessários para o processo de onboarding da sua empresa.
            </p>
            <ul className="tutorial-lista">
              <li>Selecione o arquivo correspondente a cada documento solicitado</li>
              <li>Formatos aceitos: PDF, DOC, DOCX, JPG, PNG</li>
              <li>Os documentos serão analisados pela equipe do Grupo FN</li>
              <li>Você receberá notificações sobre o status de cada documento</li>
            </ul>
            <p className="tutorial-texto">
              <strong>Importante:</strong> Se o link não estiver disponível ou tiver expirado,
              entre em contato com seu CS responsável para gerar um novo link.
            </p>
          </div>
        </div>
      )}

      {/* Lista de Documentos */}
      <div className="documentos-card">
        <h2 className="card-title">Documentos Solicitados</h2>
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
                    documento.status === 'enviado' ? 'success' :
                    documento.status === 'aprovado' ? 'success' :
                    documento.status === 'reprovado' ? 'error' :
                    documento.status === 'em_analise' ? 'warning' :
                    'info'
                  }`}>
                    {documento.status === 'enviado' ? 'Enviado' :
                     documento.status === 'aprovado' ? 'Aprovado' :
                     documento.status === 'reprovado' ? 'Reprovado' :
                     documento.status === 'em_analise' ? 'Em Análise' :
                     'Pendente'}
                  </span>
                </div>
              </div>

              {documento.arquivo && (
                <div className="documento-arquivo">
                  <span className="arquivo-icon">📄</span>
                  <span className="arquivo-nome">{documento.arquivo}</span>
                  {documento.dataEnvio && (
                    <span className="arquivo-data">
                      Enviado em: {new Date(documento.dataEnvio).toLocaleDateString('pt-BR')}
                    </span>
                  )}
                </div>
              )}

              {documento.status === 'pendente' && (
                <div className="documento-upload">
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
                    className={`btn btn-primary ${uploading[documento.id] ? 'uploading' : ''}`}
                  >
                    {uploading[documento.id] ? (
                      <>
                        <span className="loading"></span>
                        Enviando...
                      </>
                    ) : (
                      '📤 Selecionar Arquivo'
                    )}
                  </label>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Informações */}
      <div className="info-card">
        <h3 className="info-title">ℹ️ Informações Importantes</h3>
        <ul className="info-list">
          <li>Formatos aceitos: PDF, DOC, DOCX, JPG, JPEG, PNG</li>
          <li>Tamanho máximo por arquivo: 10MB</li>
          <li>Os documentos serão analisados pela equipe do Grupo FN</li>
          <li>Você receberá notificações sobre o status de cada documento</li>
        </ul>
      </div>
    </div>
  );
};

export default UploadDocumentosPage;
