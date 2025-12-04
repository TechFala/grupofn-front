import React, { useState, useEffect } from 'react';
import './ChecklistOnboardingPage.css';

const ChecklistOnboardingPage = () => {
  const [etapas, setEtapas] = useState([]);
  const [documentos, setDocumentos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setEtapas([
        {
          id: 1,
          nome: 'Reunião de Implantação',
          descricao: 'Primeira etapa do processo',
          ordem: 1
        },
        {
          id: 2,
          nome: 'Envio de Documentos de Transição',
          descricao: 'Documentos iniciais',
          ordem: 2
        },
        // Mais etapas...
      ]);
      
      setDocumentos([
        {
          id: 1,
          nome: 'Certificado Digital',
          categoria: 'Transição',
          obrigatorio: true
        },
        {
          id: 2,
          nome: 'Contrato Social',
          categoria: 'Contábil',
          obrigatorio: true
        },
        // Mais documentos...
      ]);
      
      setLoading(false);
    };

    fetchData();
  }, []);

  return (
    <div className="checklist-onboarding-page">
      <div className="container">
        <div className="checklist-header">
          <h1 className="checklist-title">Checklist de Onboarding Antecipado</h1>
          <p className="checklist-subtitle">
            <strong>Este é um guia informativo para prospects.</strong> Aqui você encontrará informações sobre o processo de onboarding, 
            documentos necessários e etapas que serão realizadas quando você se tornar cliente do Grupo FN.
          </p>
          <div className="checklist-alert" style={{
            background: 'rgba(11, 21, 169, 0.1)',
            border: '1px solid rgba(11, 21, 169, 0.3)',
            borderRadius: '8px',
            padding: '1rem',
            marginTop: '1rem',
            fontSize: '0.95rem',
            color: 'var(--text-primary)'
          }}>
            <strong>⚠️ Importante:</strong> O onboarding real começa apenas após você se tornar cliente e fazer login na plataforma. 
            Este checklist é apenas uma prévia informativa do que será necessário.
          </div>
        </div>

        {loading ? (
          <div className="loading-container">
            <div className="loading"></div>
            <p>Carregando checklist...</p>
          </div>
        ) : (
          <>
            {/* Etapas do Onboarding */}
            <section className="checklist-section">
              <h2 className="section-title">Etapas do Processo</h2>
              <div className="etapas-timeline">
                {etapas.map((etapa, index) => (
                  <div key={etapa.id} className="etapa-item">
                    <div className="etapa-numero">{etapa.ordem}</div>
                    <div className="etapa-content">
                      <h3 className="etapa-nome">{etapa.nome}</h3>
                      <p className="etapa-descricao">{etapa.descricao}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Documentos Necessários */}
            <section className="checklist-section">
              <h2 className="section-title">Documentos Necessários</h2>
              <div className="documentos-grid">
                {documentos.map(documento => (
                  <div key={documento.id} className="documento-card">
                    <div className="documento-header">
                      <h3 className="documento-nome">{documento.nome}</h3>
                      {documento.obrigatorio && (
                        <span className="badge badge-error">Obrigatório</span>
                      )}
                    </div>
                    <div className="documento-categoria">
                      <span className="badge badge-info">{documento.categoria}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Informações Importantes */}
            <section className="checklist-section">
              <h2 className="section-title">Informações Importantes</h2>
              <div className="info-cards">
                <div className="info-card">
                  <div className="info-image">
                    <img 
                      src="https://images.unsplash.com/photo-1501139083538-0139583c060f?w=200&h=200&fit=crop" 
                      alt="Tempo Estimado"
                    />
                  </div>
                  <h3>Tempo Estimado</h3>
                  <p>O processo de onboarding leva em média 3 meses</p>
                </div>
                <div className="info-card">
                  <div className="info-image">
                    <img 
                      src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=200&h=200&fit=crop" 
                      alt="Documentação"
                    />
                  </div>
                  <h3>Documentação</h3>
                  <p>Todos os documentos devem estar atualizados</p>
                </div>
                <div className="info-card">
                  <div className="info-image">
                    <img 
                      src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=200&h=200&fit=crop" 
                      alt="Suporte"
                    />
                  </div>
                  <h3>Suporte</h3>
                  <p>Nossa equipe está pronta para ajudar</p>
                </div>
              </div>
            </section>

            {/* Contatos */}
            <section className="checklist-section">
              <h2 className="section-title">Contatos do Grupo FN</h2>
              <div className="contatos-grid">
                <div className="contato-item">
                  <div className="contato-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" fill="currentColor"/>
                    </svg>
                  </div>
                  <div>
                    <h3>WhatsApp</h3>
                    <a 
                      href="https://wa.me/5511999999999" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="contato-link"
                    >
                      (11) 99999-9999
                    </a>
                  </div>
                </div>
                <div className="contato-item">
                  <div className="contato-image-small">
                    <img 
                      src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=100&h=100&fit=crop" 
                      alt="Email"
                    />
                  </div>
                  <div>
                    <h3>E-mail</h3>
                    <a href="mailto:contato@gruponf.com" className="contato-link">
                      contato@gruponf.com
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
};

export default ChecklistOnboardingPage;


