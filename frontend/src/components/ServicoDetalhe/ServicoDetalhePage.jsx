import React from 'react';
import { Link } from 'react-router-dom';
import { useServico } from '../../hooks/useServico';
import '../../pages/Public/ServicoDetalhePage.css';

const ServicoDetalhePage = ({ url }) => {
  const { servico, whatsapp, loading, getWhatsAppUrl } = useServico(url);

  if (loading) {
    return (
      <div className="servico-detalhe-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando serviço...</p>
        </div>
      </div>
    );
  }

  // Fallback para conteúdo padrão se não encontrar no Directus
  const nome = servico?.nome || 'Serviço';
  const subtitulo = servico?.subtitulo || '';
  const sobreServico = servico?.sobre_servico || '';
  const conteudoCompleto = servico?.conteudo_completo || '';
  const caracteristicas = Array.isArray(servico?.caracteristicas) ? servico.caracteristicas : [];
  const beneficios = Array.isArray(servico?.beneficios) ? servico.beneficios : [];
  const imagemUrl = servico?.imagem 
    ? `${import.meta.env.VITE_DIRECTUS_URL || 'http://localhost:8055'}/assets/${servico.imagem}`
    : 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&h=600&fit=crop';
  const ctaTitulo = servico?.cta_titulo || 'Entre em contato e descubra como podemos ajudar sua empresa';
  const ctaTexto = servico?.cta_texto || '';

  return (
    <div className="servico-detalhe-page">
      <div className="container">
        <div className="servico-header">
          <div className="servico-image-large">
            <img 
              src={imagemUrl}
              alt={nome}
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&h=600&fit=crop';
              }}
            />
          </div>
          <h1 className="servico-title">{nome}</h1>
          {subtitulo && (
            <p className="servico-subtitle">{subtitulo}</p>
          )}
        </div>

        <div className="servico-content">
          {sobreServico && (
            <section className="servico-section">
              <h2>Sobre o Serviço</h2>
              <p>{sobreServico}</p>
            </section>
          )}

          {conteudoCompleto && (
            <section className="servico-section">
              <div dangerouslySetInnerHTML={{ __html: conteudoCompleto }} />
            </section>
          )}

          {caracteristicas.length > 0 && (
            <section className="servico-section">
              <h2>Principais serviços incluídos</h2>
              <div className="servico-features">
                {caracteristicas.map((caracteristica, index) => (
                  <div key={index} className="feature-item">
                    <div className="feature-icon">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16.667 5L7.5 14.167 3.333 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div>
                      <h3>{caracteristica.titulo || ''}</h3>
                      <p>{caracteristica.descricao || ''}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {beneficios.length > 0 && (
            <section className="servico-section">
              <h2>Benefícios</h2>
              <div className="servico-benefits">
                {beneficios.map((beneficio, index) => (
                  <div key={index} className="benefit-item">
                    <h3>{beneficio.titulo || ''}</h3>
                    <p>{beneficio.descricao || ''}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="servico-cta">
            <h2>{ctaTitulo}</h2>
            {ctaTexto && <p>{ctaTexto}</p>}
            <div className="servico-actions">
              <a 
                href={getWhatsAppUrl(whatsapp)}
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-primary btn-lg"
              >
                Falar no WhatsApp
              </a>
              <Link to="/simulacao" className="btn btn-secondary btn-lg">
                Simular Plano
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ServicoDetalhePage;

