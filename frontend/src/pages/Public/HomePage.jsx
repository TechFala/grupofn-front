import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { bannersService, configuracoesService, videosService, sobreNosService } from '../../services/api';
import PublicHeader from '../../components/Layout/PublicHeader';
import Footer from '../../components/Layout/Footer';
import './HomePage.css';

const HomePage = () => {
  const [banners, setBanners] = useState([]);
  const [videoApresentacao, setVideoApresentacao] = useState('');
  const [whatsapp, setWhatsapp] = useState('5511999999999');
  const [treinamentosDestaque, setTreinamentosDestaque] = useState([]);
  const [tituloHero, setTituloHero] = useState('Bem-vindo ao Grupo FN');
  const [subtituloHero, setSubtituloHero] = useState('Soluções empresariais completas para o seu negócio crescer');
  const [tituloServicos, setTituloServicos] = useState('Nossos Serviços');
  const [tituloTreinamentos, setTituloTreinamentos] = useState('Conteúdo Educativo');
  const [sobreNos, setSobreNos] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Buscar banners ativos
        const bannersRes = await bannersService.listar({
          filter: { ativo: { _eq: true } },
          sort: ['ordem'],
          limit: 10
        });
        setBanners(bannersRes.data.data || []);

        // Buscar configurações globais
        const configRes = await configuracoesService.obter();
        if (configRes.data.data) {
          setVideoApresentacao(configRes.data.data.video_apresentacao_url || '');
          setWhatsapp(configRes.data.data.whatsapp_suporte || '5511999999999');
          setTituloHero(configRes.data.data.titulo_hero || 'Bem-vindo ao Grupo FN');
          setSubtituloHero(configRes.data.data.subtitulo_hero || 'Soluções empresariais completas para o seu negócio crescer');
          setTituloServicos(configRes.data.data.titulo_servicos || 'Nossos Serviços');
          setTituloTreinamentos(configRes.data.data.titulo_treinamentos || 'Conteúdo Educativo');
        }

        // Buscar conteúdo de Sobre Nós
        try {
          const sobreNosRes = await sobreNosService.obter();
          if (sobreNosRes.data.data) {
            setSobreNos(sobreNosRes.data.data);
          }
        } catch (error) {
          console.error('Erro ao carregar Sobre Nós:', error);
          // Continua sem dados de Sobre Nós
        }

        // Buscar vídeos públicos em destaque
        const videosRes = await videosService.listar({
          filter: { 
            exclusivo_cliente: { _eq: false },
            status: { _eq: 'ativo' }
          },
          sort: ['ordem_sequencia'],
          limit: 3
        });
        setTreinamentosDestaque(videosRes.data.data || []);

      } catch (error) {
        console.error('Erro ao carregar dados da home:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getWhatsAppUrl = (numero) => {
    const numeroLimpo = numero.replace(/\D/g, '');
    return `https://wa.me/${numeroLimpo}`;
  };

  return (
    <div className="home-page">
      {/* Public Header */}
      <PublicHeader />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <video 
            className="hero-video"
            autoPlay
            loop
            muted
            playsInline
          >
            <source src="/Uma nova identidade, o mesmo compromisso com o seu sucesso!O que começou como Contabilidade FN e.mp4" type="video/mp4" />
          </video>
          <div className="hero-overlay"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              {tituloHero.includes('Grupo FN') ? (
                <>
                  {tituloHero.replace('Grupo FN', '').trim()}
                  <span className="hero-title-accent"> Grupo FN</span>
                </>
              ) : tituloHero.includes('Grupo') ? (
                tituloHero.split('Grupo').map((part, i) => (
                  <React.Fragment key={i}>
                    {part}
                    {i === 0 && <span className="hero-title-accent">Grupo</span>}
                  </React.Fragment>
                ))
              ) : (
                tituloHero
              )}
            </h1>
            <p className="hero-subtitle">
              {subtituloHero}
            </p>
            <div className="hero-actions">
              <Link to="/simulacao" className="btn btn-primary btn-lg">
                Simule o seu plano FN
              </Link>
              <a 
                href={getWhatsAppUrl(whatsapp)} 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-secondary btn-lg"
              >
                Falar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Vídeo de Apresentação */}
      {videoApresentacao && (
        <section className="presentation-section">
          <div className="container">
            <div className="presentation-video-full">
              <iframe
                width="100%"
                height="500"
                src={videoApresentacao}
                title="Apresentação Grupo FN"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </section>
      )}

      {/* Sobre Nós */}
      {sobreNos ? (
        <section id="sobre-nos" className="sobre-nos-section">
          <div className="container">
            <div className="sobre-nos-header">
              <h2 className="section-title">
                {sobreNos.titulo_secao || 'Sobre o Grupo FN'}
              </h2>
              {sobreNos.subtitulo_secao && (
                <p className="sobre-nos-intro">
                  {sobreNos.subtitulo_secao}
                </p>
              )}
            </div>

            {/* Timeline */}
            <div className="sobre-nos-timeline">
              {sobreNos.etapa_1_titulo && (
                <div className="timeline-item">
                  <div className="timeline-content">
                    <div className="timeline-number">01</div>
                    <h3>{sobreNos.etapa_1_titulo}</h3>
                    {sobreNos.etapa_1_texto && (
                      <div 
                        dangerouslySetInnerHTML={{ __html: sobreNos.etapa_1_texto }}
                      />
                    )}
                  </div>
                </div>
              )}

              {sobreNos.etapa_2_titulo && (
                <div className="timeline-item">
                  <div className="timeline-content">
                    <div className="timeline-number">02</div>
                    <h3>{sobreNos.etapa_2_titulo}</h3>
                    {sobreNos.etapa_2_texto && (
                      <div 
                        dangerouslySetInnerHTML={{ __html: sobreNos.etapa_2_texto }}
                      />
                    )}
                  </div>
                </div>
              )}

              {sobreNos.etapa_3_titulo && (
                <div className="timeline-item">
                  <div className="timeline-content">
                    <div className="timeline-number">03</div>
                    <h3>{sobreNos.etapa_3_titulo}</h3>
                    {sobreNos.etapa_3_texto && (
                      <div 
                        dangerouslySetInnerHTML={{ __html: sobreNos.etapa_3_texto }}
                      />
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* CEO */}
            {(sobreNos.ceo_nome || sobreNos.ceo_foto) && (
              <div className="ceo-section">
                <div className="ceo-content">
                  {sobreNos.ceo_foto && (
                    <div className="ceo-image">
                      <img 
                        src={`${import.meta.env.VITE_DIRECTUS_URL || 'http://localhost:8055'}/assets/${sobreNos.ceo_foto}`}
                        alt={sobreNos.ceo_nome || 'CEO'}
                        onError={(e) => {
                          e.target.src = '/fabinho-nascimento.jpg';
                        }}
                      />
                    </div>
                  )}
                  <div className="ceo-info">
                    {sobreNos.ceo_nome && (
                      <h3>{sobreNos.ceo_nome}</h3>
                    )}
                    {sobreNos.ceo_cargo && (
                      <p className="ceo-role">{sobreNos.ceo_cargo}</p>
                    )}
                    {sobreNos.ceo_instagram && (
                      <div className="ceo-social">
                        <a 
                          href={`https://www.instagram.com/${sobreNos.ceo_instagram.replace('@', '')}/`}
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="social-link"
                        >
                          {sobreNos.ceo_instagram}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      ) : (
        <section id="sobre-nos" className="sobre-nos-section">
          <div className="container">
            <div className="sobre-nos-header">
              <h2 className="section-title">Sobre o Grupo FN</h2>
              <p className="sobre-nos-intro">
                Uma trajetória de transformação, inovação e crescimento contínuo
              </p>
            </div>

            {/* O Início */}
            <div className="sobre-nos-timeline">
              <div className="timeline-item">
                <div className="timeline-content">
                  <div className="timeline-number">01</div>
                  <h3>O Início</h3>
                  <p>
                    Quando Fábio Nascimento (Fabinho) assumiu a Contabilidade FN, trouxe consigo não apenas 
                    o compromisso com a tradição familiar, mas também uma visão inspiradora de crescimento e inovação. 
                    Com determinação e foco estratégico, conduziu a empresa de um modelo familiar para o status de 
                    grande grupo, modernizando processos e introduzindo a Contabilidade Consultiva e a Inteligência 
                    Tributária como diferencial.
                  </p>
                  <p>
                    Essa nova abordagem fortaleceu a relação com os empresários locais, ampliou a confiança no trabalho 
                    da FN e revelou o potencial da empresa em entregar soluções que transformam a gestão dos negócios. 
                    Sob sua liderança, a organização expandiu horizontes, consolidando-se como referência no setor e 
                    demonstrando que é possível crescer mantendo os valores e a proximidade com os clientes que marcaram 
                    sua origem. A trajetória da FN é, acima de tudo, uma história de resiliência e superação de limites, 
                    sempre em busca de novos patamares.
                  </p>
                </div>
              </div>

              {/* Transformação */}
              <div className="timeline-item">
                <div className="timeline-content">
                  <div className="timeline-number">02</div>
                  <h3>Transformação</h3>
                  <p>
                    Com o passar do tempo, Fabinho identificou que os empresários não queriam apenas serviços contábeis 
                    tradicionais: buscavam um parceiro estratégico capaz de compreender suas necessidades e oferecer 
                    soluções integradas e inovadoras.
                  </p>
                  <p>
                    Movido por essa visão, liderou a transformação da Contabilidade FN em um grande grupo de soluções 
                    empresariais, com mais de 50 serviços, que hoje reúne sete frentes essenciais para o sucesso dos 
                    negócios: Contabilidade Consultiva, BPO's (Business Process Outsourcing), Tributário e Legalização, 
                    ClickOn Treinamentos com o Encantamento Disney, Soluções de RH, Certificado Digital e FN EUA.
                  </p>
                  <p>
                    Essa evolução posicionou o Grupo FN como um hub de soluções empresariais, indo muito além da 
                    contabilidade tradicional. Sob a liderança de Fabinho, a organização se tornou referência em inovação, 
                    atendimento personalizado e parceria estratégica, transformando o sonho de cada empreendedor em 
                    resultados reais e sustentáveis.
                  </p>
                </div>
              </div>

              {/* O Presente e o Futuro */}
              <div className="timeline-item">
                <div className="timeline-content">
                  <div className="timeline-number">03</div>
                  <h3>O Presente e o Futuro</h3>
                  <p>
                    Hoje, o Grupo FN é mais do que uma marca: é um hub completo de soluções empresariais, ajudando 
                    empresas a superar desafios, simplificar processos e alcançar novos patamares. A marca se posiciona 
                    como a ponte entre empresários e o sucesso, oferecendo inovação, proximidade e impacto real em cada 
                    interação. Essa abordagem reflete um propósito claro: ser o parceiro que transforma negócios, 
                    impulsiona crescimento e cria legados.
                  </p>
                  <p>
                    Com os olhos voltados para o futuro, o Grupo FN continua a evoluir, guiado por sua essência de inovação 
                    e compromisso com resultados. A marca busca expandir ainda mais seu impacto, desenvolvendo novas 
                    soluções e fortalecendo suas relações com clientes, colaboradores e a comunidade.
                  </p>
                </div>
              </div>
            </div>

            {/* CEO */}
            <div className="ceo-section">
              <div className="ceo-content">
                <div className="ceo-image">
                  <img 
                    src="/fabinho-nascimento.jpg" 
                    alt="Fabinho Nascimento - CEO"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop';
                    }}
                  />
                </div>
                <div className="ceo-info">
                  <h3>Fabinho Nascimento</h3>
                  <p className="ceo-role">CEO Contabilidade FN e Grupo FN</p>
                  <p className="ceo-description">
                    Líder visionário que transformou uma empresa familiar em um grande grupo de soluções empresariais, 
                    sempre mantendo os valores de proximidade e excelência no atendimento.
                  </p>
                  <div className="ceo-social">
                    <a 
                      href="https://www.instagram.com/fabinho.contador" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="social-link"
                    >
                      @fabinho.contador
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Banners */}
      {banners.length > 0 && (
        <section className="banners-section">
          <div className="container">
            <div className="banners-slider">
              {banners.map((banner) => (
                <div key={banner.id} className="banner-item">
                  {banner.imagem && (
                    <img 
                      src={`${import.meta.env.VITE_DIRECTUS_URL || 'http://localhost:8055'}/assets/${banner.imagem}`} 
                      alt={banner.titulo || 'Banner'} 
                    />
                  )}
                  <div className="banner-overlay">
                    {banner.titulo && <h3>{banner.titulo}</h3>}
                    {banner.link && (
                      <a href={banner.link} className="btn btn-primary">
                        Saiba mais
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Serviços */}
      <section className="services-section">
        <div className="container">
          <h2 className="section-title">{tituloServicos}</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-image">
                <img 
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&h=300&fit=crop" 
                  alt="Consultoria"
                />
              </div>
              <h3>Consultoria</h3>
              <p>Consultoria estratégica para sua empresa crescer com segurança</p>
              <Link to="/servicos/consultoria" className="btn btn-outline">
                Saiba mais
              </Link>
            </div>
            <div className="service-card">
              <div className="service-image">
                <img 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop" 
                  alt="BPO's"
                />
              </div>
              <h3>BPO's</h3>
              <p>Terceirização estratégica das rotinas operacionais</p>
              <Link to="/servicos/bpos" className="btn btn-outline">
                Saiba mais
              </Link>
            </div>
            <div className="service-card">
              <div className="service-image">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop" 
                  alt="BPO RH"
                />
              </div>
              <h3>BPO RH</h3>
              <p>O time certo, no lugar certo</p>
              <Link to="/servicos/rh" className="btn btn-outline">
                Saiba mais
              </Link>
            </div>
            <div className="service-card">
              <div className="service-image">
                <img 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop" 
                  alt="BPO Estratégico"
                />
              </div>
              <h3>BPO Estratégico</h3>
              <p>Gestão estratégica e Business Intelligence para decisões inteligentes</p>
              <Link to="/servicos/bpo-estrategico" className="btn btn-outline">
                Saiba mais
              </Link>
            </div>
            <div className="service-card">
              <div className="service-image">
                <img 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop" 
                  alt="BPO Financeiro"
                />
              </div>
              <h3>BPO Financeiro</h3>
              <p>Transformamos números em decisões inteligentes e crescimento sustentável</p>
              <Link to="/servicos/bpo-financeiro" className="btn btn-outline">
                Saiba mais
              </Link>
            </div>
            <div className="service-card">
              <div className="service-image">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop" 
                  alt="ClickOn"
                />
              </div>
              <h3>ClickOn</h3>
              <p>Capacite sua equipe, multiplique seus resultados</p>
              <Link to="/servicos/clickon" className="btn btn-outline">
                Saiba mais
              </Link>
            </div>
            <div className="service-card">
              <div className="service-image">
                <img 
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&h=300&fit=crop" 
                  alt="Contabilidade"
                />
              </div>
              <h3>Contabilidade</h3>
              <p>Transformando números em decisões estratégicas</p>
              <Link to="/servicos/contabilidade" className="btn btn-outline">
                Saiba mais
              </Link>
            </div>
            <div className="service-card">
              <div className="service-image">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop" 
                  alt="Comunidade FN"
                />
              </div>
              <h3>Comunidade FN</h3>
              <p>Desenvolvimento contínuo para o seu crescimento</p>
              <Link to="/servicos/comunidade-fn" className="btn btn-outline">
                Saiba mais
              </Link>
            </div>
          </div>
          <div className="services-cta">
            <Link to="/servicos" className="btn btn-primary btn-lg">
              Ver todos os serviços
            </Link>
          </div>
        </div>
      </section>

      {/* Treinamentos - GU-11 */}
      <section className="trainings-section">
        <div className="container">
          <h2 className="section-title">{tituloTreinamentos}</h2>
          <p className="section-subtitle" style={{textAlign: 'center', marginBottom: '2rem', color: 'var(--text-secondary)'}}>
            Acesse vídeos, artigos e perguntas frequentes para se capacitar
          </p>
          {treinamentosDestaque.length > 0 ? (
            <>
              <div className="trainings-grid">
                {treinamentosDestaque.map((video) => (
                  <div key={video.id} className="training-card">
                    <div className="training-thumbnail">
                      <div className="training-placeholder">▶</div>
                      {video.duracao_segundos && (
                        <div className="training-duration">
                          {Math.floor(video.duracao_segundos / 60)}:{(video.duracao_segundos % 60).toString().padStart(2, '0')}
                        </div>
                      )}
                    </div>
                    <div className="training-content">
                      <h3>{video.titulo}</h3>
                      <p>{video.descricao || 'Treinamento disponível'}</p>
                      <Link to={`/treinamentos/video/${video.id}`} className="btn btn-ghost">
                        Assistir
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
              <div className="trainings-cta" style={{textAlign: 'center', marginTop: '2rem'}}>
                <Link to="/treinamentos" className="btn btn-primary btn-lg">
                  Ver todos os treinamentos
                </Link>
              </div>
            </>
          ) : (
            <div className="trainings-empty" style={{textAlign: 'center', padding: '3rem 0'}}>
              <p style={{color: 'var(--text-secondary)', marginBottom: '1.5rem'}}>
                Acesse nossa área de treinamentos para ver vídeos, artigos e perguntas frequentes
              </p>
              <Link to="/treinamentos" className="btn btn-primary btn-lg">
                Acessar Treinamentos
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default HomePage;


