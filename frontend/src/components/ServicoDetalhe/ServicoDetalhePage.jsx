import React, { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useServico } from '../../hooks/useServico';
import { ChevronLeft, ChevronRight, Home } from 'lucide-react';
import './ServicoDetalhePage.css';

// Dados mockados específicos para cada serviço
const mockData = {
  '/servicos/consultoria': {
    nome: 'Consultoria Contábil Estratégica',
    subtitulo: 'Transforme sua gestão contábil em vantagem competitiva com consultoria especializada',
    sobreServico: 'Nossa consultoria contábil estratégica oferece análises profundas e soluções personalizadas para otimizar a gestão financeira e tributária da sua empresa. Com uma equipe de especialistas altamente qualificados, ajudamos você a tomar decisões mais inteligentes e estratégicas.',
    conteudoCompleto: '<p>Com anos de experiência no mercado, desenvolvemos metodologias exclusivas que combinam conhecimento técnico avançado com visão estratégica de negócios. Nossos consultores trabalham lado a lado com sua equipe para identificar oportunidades de otimização e implementar melhorias que geram resultados mensuráveis.</p>',
    caracteristicas: [
      { titulo: 'Análise Financeira Completa', descricao: 'Avaliação detalhada da situação financeira e identificação de pontos de melhoria' },
      { titulo: 'Planejamento Tributário', descricao: 'Estratégias legais para redução de carga tributária e otimização fiscal' },
      { titulo: 'Consultoria Estratégica', descricao: 'Orientações para tomada de decisões baseadas em dados e análises precisas' },
      { titulo: 'Relatórios Executivos', descricao: 'Dashboards e relatórios personalizados para acompanhamento de KPIs' }
    ],
    beneficios: [
      { titulo: 'Redução de Custos', descricao: 'Identificação de oportunidades de economia e otimização de processos' },
      { titulo: 'Conformidade Legal', descricao: 'Garantia de estar sempre em conformidade com a legislação vigente' },
      { titulo: 'Visão Estratégica', descricao: 'Insights valiosos para crescimento sustentável do seu negócio' }
    ],
    imagemUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900&h=450&fit=crop'
  },
  '/servicos/bpo-estrategico': {
    nome: 'BPO Estratégico',
    subtitulo: 'Terceirize processos estratégicos e foque no que realmente importa: o crescimento do seu negócio',
    sobreServico: 'O BPO Estratégico do Grupo FN vai além da terceirização tradicional. Oferecemos gestão completa de processos críticos do seu negócio, permitindo que você se concentre nas atividades que geram valor real para sua empresa.',
    conteudoCompleto: '<p>Nossa abordagem estratégica combina tecnologia de ponta, processos otimizados e equipe especializada para entregar resultados que superam expectativas. Trabalhamos como extensão da sua equipe, garantindo qualidade, agilidade e eficiência em cada processo gerenciado.</p>',
    caracteristicas: [
      { titulo: 'Gestão de Processos', descricao: 'Administração completa de processos estratégicos com metodologias comprovadas' },
      { titulo: 'Tecnologia Avançada', descricao: 'Uso de ferramentas e sistemas modernos para máxima eficiência' },
      { titulo: 'Equipe Especializada', descricao: 'Profissionais dedicados e treinados para cada área de atuação' },
      { titulo: 'Relatórios e Métricas', descricao: 'Acompanhamento constante com indicadores de performance e resultados' }
    ],
    beneficios: [
      { titulo: 'Foco no Core Business', descricao: 'Libere sua equipe para atividades estratégicas e de crescimento' },
      { titulo: 'Redução de Custos', descricao: 'Economia significativa comparada à manutenção de equipe interna' },
      { titulo: 'Escalabilidade', descricao: 'Capacidade de crescer sem aumentar proporcionalmente os custos operacionais' }
    ],
    imagemUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&h=450&fit=crop'
  },
  '/servicos/bpo-financeiro': {
    nome: 'BPO Financeiro',
    subtitulo: 'Gestão financeira completa e profissional para sua empresa crescer com segurança',
    sobreServico: 'O BPO Financeiro oferece uma solução completa para a gestão financeira da sua empresa. Desde o controle de contas a pagar e receber até análises estratégicas, nossa equipe especializada cuida de todos os aspectos financeiros do seu negócio.',
    conteudoCompleto: '<p>Com processos padronizados e tecnologia de ponta, garantimos precisão, agilidade e transparência em todas as operações financeiras. Nossa equipe trabalha com as melhores práticas do mercado, sempre em conformidade com a legislação vigente.</p>',
    caracteristicas: [
      { titulo: 'Contas a Pagar e Receber', descricao: 'Gestão completa do fluxo de caixa e controle de pagamentos' },
      { titulo: 'Conciliação Bancária', descricao: 'Conciliação automática e acompanhamento de movimentações financeiras' },
      { titulo: 'Relatórios Gerenciais', descricao: 'Dashboards e relatórios em tempo real para tomada de decisão' },
      { titulo: 'Análise Financeira', descricao: 'Análises profundas e insights para otimização financeira' }
    ],
    beneficios: [
      { titulo: 'Controle Total', descricao: 'Visibilidade completa da situação financeira em tempo real' },
      { titulo: 'Redução de Erros', descricao: 'Processos automatizados que minimizam falhas humanas' },
      { titulo: 'Economia de Tempo', descricao: 'Sua equipe pode focar em atividades estratégicas' }
    ],
    imagemUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900&h=450&fit=crop'
  },
  '/servicos/rh': {
    nome: 'BPO RH',
    subtitulo: 'Gestão completa de recursos humanos para empresas que valorizam seus colaboradores',
    sobreServico: 'O BPO RH do Grupo FN oferece soluções completas para gestão de pessoas, desde recrutamento e seleção até folha de pagamento e desenvolvimento organizacional. Transformamos a gestão de RH em uma vantagem competitiva para sua empresa.',
    conteudoCompleto: '<p>Nossa equipe especializada em recursos humanos trabalha com as melhores práticas do mercado para garantir que sua empresa tenha os processos de RH mais eficientes e alinhados com seus objetivos estratégicos.</p>',
    caracteristicas: [
      { titulo: 'Folha de Pagamento', descricao: 'Processamento completo e preciso de folha de pagamento' },
      { titulo: 'Recrutamento e Seleção', descricao: 'Processos de recrutamento otimizados para encontrar os melhores talentos' },
      { titulo: 'Gestão de Benefícios', descricao: 'Administração completa de benefícios e políticas de RH' },
      { titulo: 'Desenvolvimento Organizacional', descricao: 'Programas de treinamento e desenvolvimento de equipes' }
    ],
    beneficios: [
      { titulo: 'Conformidade Trabalhista', descricao: 'Garantia de estar sempre em conformidade com a CLT e legislação' },
      { titulo: 'Atração de Talentos', descricao: 'Processos que atraem e retêm os melhores profissionais' },
      { titulo: 'Redução de Riscos', descricao: 'Minimização de riscos trabalhistas e processos' }
    ],
    imagemUrl: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=900&h=450&fit=crop'
  },
  '/servicos/bpos': {
    nome: 'Soluções BPO',
    subtitulo: 'Terceirização inteligente de processos para empresas que buscam eficiência e crescimento',
    sobreServico: 'Nossas soluções BPO (Business Process Outsourcing) oferecem terceirização completa de processos não-core, permitindo que sua empresa se concentre no que realmente importa: gerar valor e crescer.',
    conteudoCompleto: '<p>Com uma ampla gama de serviços BPO, atendemos empresas de todos os portes e segmentos. Nossa experiência e tecnologia garantem processos otimizados, redução de custos e melhoria contínua.</p>',
    caracteristicas: [
      { titulo: 'BPO Financeiro', descricao: 'Gestão completa de processos financeiros e contábeis' },
      { titulo: 'BPO RH', descricao: 'Terceirização de processos de recursos humanos' },
      { titulo: 'BPO Estratégico', descricao: 'Gestão de processos estratégicos e operacionais' },
      { titulo: 'BPO Tecnológico', descricao: 'Terceirização de processos de TI e tecnologia' }
    ],
    beneficios: [
      { titulo: 'Foco no Negócio', descricao: 'Concentre-se no core business enquanto cuidamos dos processos operacionais' },
      { titulo: 'Escalabilidade', descricao: 'Cresça sem aumentar proporcionalmente a estrutura interna' },
      { titulo: 'Expertise Especializada', descricao: 'Acesso a profissionais especializados sem custos de contratação' }
    ],
    imagemUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&h=450&fit=crop'
  },
  '/servicos/clickon': {
    nome: 'ClickOn',
    subtitulo: 'Solução digital completa para gestão empresarial na palma da sua mão',
    sobreServico: 'O ClickOn é uma plataforma digital inovadora que centraliza todas as informações e processos da sua empresa em um único lugar. Acesse relatórios, documentos e dados importantes de qualquer lugar, a qualquer momento.',
    conteudoCompleto: '<p>Desenvolvida com tecnologia de ponta, o ClickOn oferece uma experiência intuitiva e moderna para gestão empresarial. Com interface responsiva e funcionalidades avançadas, transformamos a forma como você gerencia seu negócio.</p>',
    caracteristicas: [
      { titulo: 'Dashboard Personalizado', descricao: 'Visão completa do seu negócio em tempo real' },
      { titulo: 'Acesso Mobile', descricao: 'Acesse todas as informações pelo celular ou tablet' },
      { titulo: 'Documentos Digitais', descricao: 'Centralize e organize todos os documentos da empresa' },
      { titulo: 'Relatórios Automáticos', descricao: 'Geração automática de relatórios e análises' }
    ],
    beneficios: [
      { titulo: 'Mobilidade', descricao: 'Gerencie seu negócio de qualquer lugar, a qualquer hora' },
      { titulo: 'Agilidade', descricao: 'Acesso rápido a informações importantes para tomada de decisão' },
      { titulo: 'Organização', descricao: 'Tudo organizado e acessível em um único lugar' }
    ],
    imagemUrl: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=900&h=450&fit=crop'
  },
  '/servicos/contabilidade': {
    nome: 'Contabilidade Completa',
    subtitulo: 'Serviços contábeis completos para empresas que buscam excelência e conformidade',
    sobreServico: 'Nossa contabilidade completa oferece todos os serviços necessários para manter sua empresa em dia com as obrigações fiscais e contábeis. Com uma equipe experiente e tecnologia avançada, garantimos precisão e agilidade em todos os processos.',
    conteudoCompleto: '<p>Desde a abertura de empresa até o encerramento, oferecemos suporte completo em todas as etapas da vida empresarial. Nossos processos são otimizados e automatizados para garantir máxima eficiência e conformidade.</p>',
    caracteristicas: [
      { titulo: 'Abertura de Empresa', descricao: 'Processo completo e ágil para abertura de empresas' },
      { titulo: 'Escrituração Contábil', descricao: 'Registro completo e preciso de todas as operações' },
      { titulo: 'Obrigações Fiscais', descricao: 'Cumprimento de todas as obrigações junto aos órgãos fiscais' },
      { titulo: 'Relatórios Contábeis', descricao: 'Demonstrações financeiras e relatórios gerenciais' }
    ],
    beneficios: [
      { titulo: 'Conformidade Total', descricao: 'Garantia de estar sempre em dia com todas as obrigações' },
      { titulo: 'Tranquilidade', descricao: 'Tenha a certeza de que tudo está sendo feito corretamente' },
      { titulo: 'Suporte Especializado', descricao: 'Equipe dedicada para tirar dúvidas e oferecer suporte' }
    ],
    imagemUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=900&h=450&fit=crop'
  },
  '/servicos/comunidade-fn': {
    nome: 'Comunidade FN',
    subtitulo: 'Uma comunidade de empreendedores unidos pelo crescimento e sucesso',
    sobreServico: 'A Comunidade FN é um espaço exclusivo para networking, aprendizado e crescimento. Conecte-se com outros empreendedores, participe de eventos, workshops e tenha acesso a conteúdos exclusivos que vão acelerar o crescimento do seu negócio.',
    conteudoCompleto: '<p>Faça parte de uma rede de profissionais e empresários que compartilham conhecimento, experiências e oportunidades. Nossa comunidade oferece eventos presenciais e online, materiais exclusivos e um ambiente colaborativo para crescimento mútuo.</p>',
    caracteristicas: [
      { titulo: 'Networking Exclusivo', descricao: 'Conecte-se com outros empreendedores e profissionais' },
      { titulo: 'Eventos e Workshops', descricao: 'Acesso a eventos presenciais e online exclusivos' },
      { titulo: 'Conteúdo Premium', descricao: 'Materiais e conteúdos exclusivos para membros' },
      { titulo: 'Mentoria e Suporte', descricao: 'Acesso a mentores e especialistas para orientação' }
    ],
    beneficios: [
      { titulo: 'Crescimento de Negócio', descricao: 'Acelere o crescimento através de networking e aprendizado' },
      { titulo: 'Oportunidades', descricao: 'Acesse oportunidades de negócios e parcerias' },
      { titulo: 'Conhecimento', descricao: 'Aprenda com os melhores e compartilhe suas experiências' }
    ],
    imagemUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&h=450&fit=crop'
  }
};

// Lista de todas as soluções disponíveis
const todasSolucoes = [
  { path: '/servicos/consultoria', nome: 'Consultoria Contábil Estratégica' },
  { path: '/servicos/bpo-estrategico', nome: 'BPO Estratégico' },
  { path: '/servicos/bpo-financeiro', nome: 'BPO Financeiro' },
  { path: '/servicos/rh', nome: 'BPO RH' },
  { path: '/servicos/bpos', nome: 'Soluções BPO' },
  { path: '/servicos/clickon', nome: 'ClickOn' },
  { path: '/servicos/contabilidade', nome: 'Contabilidade Completa' },
  { path: '/servicos/comunidade-fn', nome: 'Comunidade FN' }
];

const ServicoDetalhePage = ({ url }) => {
  const { servico, whatsapp, loading, getWhatsAppUrl } = useServico(url);
  const location = useLocation();

  // Encontrar a solução atual e navegação
  const navegacao = useMemo(() => {
    const indexAtual = todasSolucoes.findIndex(s => s.path === url);
    if (indexAtual === -1) return { anterior: null, proxima: null, atual: null };
    
    return {
      anterior: indexAtual > 0 ? todasSolucoes[indexAtual - 1] : null,
      proxima: indexAtual < todasSolucoes.length - 1 ? todasSolucoes[indexAtual + 1] : null,
      atual: todasSolucoes[indexAtual]
    };
  }, [url]);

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

  // Usar dados do Directus se disponíveis, senão usar mock
  const mockServico = mockData[url] || {};
  const nome = servico?.nome || mockServico.nome || 'Serviço';
  const subtitulo = servico?.subtitulo || mockServico.subtitulo || '';
  const sobreServico = servico?.sobre_servico || mockServico.sobreServico || '';
  const conteudoCompleto = servico?.conteudo_completo || mockServico.conteudoCompleto || '';
  const caracteristicas = Array.isArray(servico?.caracteristicas) && servico.caracteristicas.length > 0 
    ? servico.caracteristicas 
    : (mockServico.caracteristicas || []);
  const beneficios = Array.isArray(servico?.beneficios) && servico.beneficios.length > 0
    ? servico.beneficios
    : (mockServico.beneficios || []);
  const imagemUrl = servico?.imagem 
    ? `${import.meta.env.VITE_DIRECTUS_URL || 'http://localhost:8055'}/assets/${servico.imagem}`
    : (mockServico.imagemUrl || 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&h=600&fit=crop');
  const ctaTitulo = servico?.cta_titulo || 'Entre em contato e descubra como podemos ajudar sua empresa';
  const ctaTexto = servico?.cta_texto || '';
  
  // Verificar se está usando dados mockados (não veio do Directus)
  const isMocked = !servico;

  return (
    <div className="servico-detalhe-page">
      <div className="container">
        {/* Breadcrumbs */}
        <nav className="servico-breadcrumbs">
          <Link to="/" className="breadcrumb-link">
            <Home size={16} />
            <span>Home</span>
          </Link>
          <span className="breadcrumb-separator">/</span>
          <Link to="/servicos" className="breadcrumb-link">
            Soluções
          </Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">{nome}</span>
        </nav>

        {/* Navegação entre soluções */}
        <div className="servico-navigation">
          {navegacao.anterior && (
            <Link to={navegacao.anterior.path} className="nav-solucao nav-anterior">
              <ChevronLeft size={20} />
              <div className="nav-solucao-content">
                <span className="nav-solucao-label">Anterior</span>
                <span className="nav-solucao-nome">{navegacao.anterior.nome}</span>
              </div>
            </Link>
          )}
          
          <div className="nav-solucao-selector">
            <select 
              className="solucao-select"
              value={url}
              onChange={(e) => window.location.href = e.target.value}
            >
              {todasSolucoes.map((solucao) => (
                <option key={solucao.path} value={solucao.path}>
                  {solucao.nome}
                </option>
              ))}
            </select>
          </div>

          {navegacao.proxima && (
            <Link to={navegacao.proxima.path} className="nav-solucao nav-proxima">
              <div className="nav-solucao-content">
                <span className="nav-solucao-label">Próxima</span>
                <span className="nav-solucao-nome">{navegacao.proxima.nome}</span>
              </div>
              <ChevronRight size={20} />
            </Link>
          )}
        </div>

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
          <div className="servico-title-wrapper">
            <h1 className="servico-title">{nome}</h1>
            {isMocked && (
              <span className="servico-editable-badge">Editável no sistema</span>
            )}
          </div>
          {subtitulo && (
            <p className="servico-subtitle">{subtitulo}</p>
          )}
          {isMocked && (
            <p className="servico-edit-notice">
              <em>Esta página é totalmente editável através do sistema de gestão de conteúdo. Você pode alterar o título, subtítulo, textos, imagens, características, benefícios e links dos botões sem precisar de programadores. Por enquanto, este conteúdo está sendo exibido como exemplo para demonstrar a estrutura da página.</em>
            </p>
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

