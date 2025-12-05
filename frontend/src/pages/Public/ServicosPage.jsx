import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { servicosService, slidesService, depoimentosService } from '../../services/api';
import './ServicosPage.css';

const ServicosPage = () => {
  const [servicos, setServicos] = useState([]);
  const [servicosDestaque, setServicosDestaque] = useState([]);
  const [slides, setSlides] = useState([]);
  const [depoimentos, setDepoimentos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Buscar serviços
        const servicosRes = await servicosService.listar({
          filter: { ativo: { _eq: true } },
          sort: ['ordem']
        });
        setServicos(servicosRes.data.data || []);

        // Buscar serviços em destaque
        const destaqueRes = await servicosService.listar({
          filter: { 
            ativo: { _eq: true },
            destaque: { _eq: true }
          },
          sort: ['ordem'],
          limit: 3
        });
        setServicosDestaque(destaqueRes.data.data || []);

        // Buscar slides ativos
        const slidesRes = await slidesService.listar({
          filter: { 
            status: { _eq: 'ativo' },
            _or: [
              { permanente: { _eq: true } },
              { 
                _and: [
                  { data_inicio: { _lte: '$NOW' } },
                  { data_fim: { _gte: '$NOW' } }
                ]
              }
            ]
          },
          sort: ['ordem']
        });
        setSlides(slidesRes.data.data || []);

        // Buscar depoimentos
        const depoimentosRes = await depoimentosService.listar({
          filter: { ativo: { _eq: true } },
          sort: ['-data_criacao'],
          limit: 6
        });
        setDepoimentos(depoimentosRes.data.data || []);

      } catch (error) {
        console.error('Erro ao carregar dados de serviços:', error);
        // Fallback para dados mockados
        setServicos([
          {
            id: 1,
            nome: 'Consultoria',
            descricao: 'Consultoria estratégica para sua empresa crescer com segurança',
            imagem_url: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&h=300&fit=crop',
            url: '/servicos/consultoria'
          },
          {
            id: 2,
            nome: 'BPO\'s',
            descricao: 'Terceirização estratégica das rotinas operacionais',
            imagem_url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
            url: '/servicos/bpos'
          },
          {
            id: 3,
            nome: 'BPO RH',
            descricao: 'O time certo, no lugar certo',
            imagem_url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop',
            url: '/servicos/rh'
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="servicos-page">
      {/* Slides/Posters */}
      {slides.length > 0 && (
        <section className="servicos-slides">
          <div className="slides-container">
            {slides.map(slide => (
              <div key={slide.id} className="slide-item">
                {slide.imagem_url && (
                  <img src={slide.imagem_url} alt={slide.titulo || 'Slide'} />
                )}
                <div className="slide-overlay" style={{
                  backgroundColor: slide.cor_fundo || 'rgba(0,0,0,0.5)',
                  color: slide.cor_fonte || '#FFFFFF',
                  opacity: slide.transparencia || 0.9
                }}>
                  {slide.titulo && <h3>{slide.titulo}</h3>}
                  {slide.descricao && <p>{slide.descricao}</p>}
                  {slide.link_destino && (
                    <Link to={slide.link_destino} className="btn btn-primary">
                      Saiba mais
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="container">
        {/* Serviços em Destaque */}
        {servicosDestaque.length > 0 && (
          <section className="servicos-destaque-section">
            <h2 className="section-title">Serviços em Destaque</h2>
            <div className="servicos-destaque-grid">
              {servicosDestaque.map(servico => (
                  <div key={servico.id} className="servico-destaque-card">
                  <div className="servico-image-large">
                    <img 
                      src={servico.imagem_url || servico.imagem?.url || 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&h=300&fit=crop'} 
                      alt={servico.nome}
                    />
                  </div>
                  <h3 className="servico-nome">{servico.nome}</h3>
                  <p className="servico-descricao">{servico.descricao}</p>
                  <Link to={servico.url || `/servicos/${servico.slug || servico.id}`} className="btn btn-primary">
                    Saiba mais
                  </Link>
                  </div>
                ))}
            </div>
          </section>
        )}

        {/* Todos os Serviços */}
        <section className="servicos-todos-section">
          <h2 className="section-title">Nossos Serviços</h2>
          <div className="servicos-grid">
            {loading ? (
              <div className="loading-container">
                <div className="loading"></div>
                <p>Carregando serviços...</p>
              </div>
            ) : (
              servicos.map(servico => (
                <div key={servico.id} className="servico-card">
                  <div className="servico-image">
                    <img 
                      src={servico.imagem_url || servico.imagem?.url || 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&h=300&fit=crop'} 
                      alt={servico.nome}
                    />
                  </div>
                  <h3 className="servico-nome">{servico.nome}</h3>
                  <p className="servico-descricao">{servico.descricao}</p>
                  <Link to={servico.url || `/servicos/${servico.slug || servico.id}`} className="btn btn-outline">
                    Saiba mais
                  </Link>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Depoimentos */}
        {depoimentos.length > 0 && (
          <section className="depoimentos-section">
            <h2 className="section-title">O que nossos clientes dizem</h2>
            <div className="depoimentos-grid">
              {depoimentos.map(depoimento => (
                <div key={depoimento.id} className="depoimento-card">
                  <div className="depoimento-avaliacao">
                    {Array.from({ length: depoimento.avaliacao || 5 }).map((_, i) => (
                      <svg key={i} width="20" height="20" viewBox="0 0 20 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.514-.948L10 0l2.997 5.962 6.514.948-4.756 4.635 1.123 6.545z"/>
                      </svg>
                    ))}
                  </div>
                  <p className="depoimento-texto">"{depoimento.depoimento}"</p>
                  <div className="depoimento-autor">
                    <strong>{depoimento.nomeCliente}</strong>
                    <span>{depoimento.empresa}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Links para Sistemas Externos */}
        <section className="sistemas-externos-section">
          <h2 className="section-title">Acesse Nossos Sistemas</h2>
          <div className="sistemas-grid">
            <a
              href="https://portal.grupofn.com"
              target="_blank"
              rel="noopener noreferrer"
              className="sistema-card"
            >
              <div className="sistema-image">
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=200&fit=crop" 
                  alt="Portal do Cliente"
                />
              </div>
              <h3>Portal do Cliente</h3>
              <p>Acesse seu portal</p>
            </a>
            <a
              href="https://sieg.grupofn.com"
              target="_blank"
              rel="noopener noreferrer"
              className="sistema-card"
            >
              <div className="sistema-image">
                <img 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=200&h=200&fit=crop" 
                  alt="Sistema"
                />
              </div>
              <h3>Sieg</h3>
              <p>Sistema de gestão</p>
            </a>
            <a
              href="https://unicont.grupofn.com"
              target="_blank"
              rel="noopener noreferrer"
              className="sistema-card"
            >
              <div className="sistema-image">
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=200&fit=crop" 
                  alt="Unicont"
                />
              </div>
              <h3>Unicont</h3>
              <p>Contabilidade online</p>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ServicosPage;


