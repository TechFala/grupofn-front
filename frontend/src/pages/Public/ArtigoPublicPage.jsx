import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { artigosService } from '../../services/api';
import './ArtigoPublicPage.css';

const ArtigoPublicPage = () => {
  const { id } = useParams();
  const [artigo, setArtigo] = useState(null);
  const [artigosRelacionados, setArtigosRelacionados] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock de artigos para demonstração
  const mockArtigos = {
    '1': {
      id: 1,
      titulo: 'Guia Completo: Como Escolher o Regime Tributário Ideal para sua Empresa',
      conteudo: `
        <h2>Introdução</h2>
        <p>Escolher o regime tributário adequado é uma das decisões mais importantes para qualquer empresa. Esta escolha impacta diretamente na carga tributária, na complexidade das obrigações acessórias e na capacidade de crescimento do negócio.</p>
        
        <h2>Principais Regimes Tributários no Brasil</h2>
        
        <h3>1. Simples Nacional</h3>
        <p>O Simples Nacional é um regime tributário simplificado que unifica o pagamento de diversos impostos em uma única guia. Ideal para micro e pequenas empresas, oferece:</p>
        <ul>
          <li>Redução da carga tributária</li>
          <li>Menos obrigações acessórias</li>
          <li>Facilidade no pagamento de impostos</li>
        </ul>
        
        <h3>2. Lucro Presumido</h3>
        <p>No regime de Lucro Presumido, a Receita Federal presume um percentual de lucro sobre o faturamento para calcular o Imposto de Renda e a CSLL. É indicado para empresas que:</p>
        <ul>
          <li>Possuem margem de lucro menor que a presumida</li>
          <li>Faturam até R$ 78 milhões anuais</li>
          <li>Buscam simplificação sem perder benefícios</li>
        </ul>
        
        <h3>3. Lucro Real</h3>
        <p>O Lucro Real é o regime mais complexo, onde os impostos são calculados sobre o lucro efetivo da empresa. Recomendado para:</p>
        <ul>
          <li>Empresas com faturamento acima de R$ 78 milhões</li>
          <li>Empresas com margem de lucro alta</li>
          <li>Empresas que precisam de planejamento tributário avançado</li>
        </ul>
        
        <h2>Como Escolher o Regime Ideal?</h2>
        <p>A escolha do regime tributário deve considerar diversos fatores, incluindo faturamento, margem de lucro, setor de atuação e projeções de crescimento. Recomendamos sempre consultar um contador especializado para fazer a melhor escolha.</p>
        
        <h2>Conclusão</h2>
        <p>Escolher o regime tributário correto pode resultar em economia significativa e maior eficiência operacional. A equipe do Grupo FN está pronta para ajudar sua empresa a fazer a melhor escolha.</p>
      `,
      imagemCapa: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=400&fit=crop',
      categoria: 'Fiscal',
      dataCriacao: '2024-01-15'
    },
    '2': {
      id: 2,
      titulo: '5 Dicas Essenciais para Organizar a Documentação Contábil',
      conteudo: `
        <h2>Por que a Organização é Fundamental?</h2>
        <p>Manter a documentação contábil organizada não é apenas uma obrigação legal, mas também uma ferramenta poderosa para gestão empresarial. Documentos bem organizados facilitam a tomada de decisões, reduzem riscos fiscais e economizam tempo e recursos.</p>
        
        <h2>1. Crie um Sistema de Classificação</h2>
        <p>Organize os documentos por tipo e período. Utilize pastas físicas ou digitais separadas para:</p>
        <ul>
          <li>Notas fiscais de entrada e saída</li>
          <li>Comprovantes de pagamento</li>
          <li>Declarações e obrigações acessórias</li>
          <li>Contratos e documentos legais</li>
        </ul>
        
        <h2>2. Digitalize Tudo</h2>
        <p>A digitalização de documentos não apenas economiza espaço físico, mas também facilita a busca e o compartilhamento. Utilize sistemas de gestão documental para manter tudo organizado e acessível.</p>
        
        <h2>3. Estabeleça Rotinas</h2>
        <p>Defina processos claros para arquivamento diário, semanal e mensal. A consistência é a chave para manter a organização a longo prazo.</p>
        
        <h2>4. Use a Tecnologia a Seu Favor</h2>
        <p>Sistemas de gestão integrados podem automatizar grande parte do processo de organização, reduzindo erros e economizando tempo.</p>
        
        <h2>5. Faça Backups Regulares</h2>
        <p>Proteja seus documentos com backups em nuvem e sistemas redundantes. A perda de documentos pode causar sérios problemas fiscais e operacionais.</p>
      `,
      imagemCapa: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=400&fit=crop',
      categoria: 'Contábil',
      dataCriacao: '2024-01-20'
    },
    '3': {
      id: 3,
      titulo: 'Entendendo o eSocial: O que Toda Empresa Precisa Saber',
      conteudo: `
        <h2>O que é o eSocial?</h2>
        <p>O eSocial é um sistema unificado de escrituração digital das obrigações fiscais, previdenciárias e trabalhistas. Ele centraliza o envio de informações que antes eram feitas em sistemas separados.</p>
        
        <h2>Quem Precisa Usar o eSocial?</h2>
        <p>Todas as empresas que possuem funcionários registrados devem utilizar o eSocial. O sistema é obrigatório e substitui diversas obrigações acessórias anteriores.</p>
        
        <h2>Principais Eventos do eSocial</h2>
        <ul>
          <li><strong>S-1000:</strong> Cadastro do empregador</li>
          <li><strong>S-1010:</strong> Tabelas de rubricas</li>
          <li><strong>S-2200:</strong> Cadastro de trabalhador</li>
          <li><strong>S-1200:</strong> Remuneração de trabalhador</li>
          <li><strong>S-2299:</strong> Desligamento</li>
        </ul>
        
        <h2>Benefícios do eSocial</h2>
        <p>Embora inicialmente possa parecer complexo, o eSocial traz benefícios significativos:</p>
        <ul>
          <li>Redução de burocracia</li>
          <li>Maior transparência</li>
          <li>Redução de erros</li>
          <li>Facilitação da fiscalização</li>
        </ul>
        
        <h2>Como se Preparar</h2>
        <p>Para garantir o cumprimento correto das obrigações do eSocial, é essencial contar com um sistema de gestão adequado e equipe treinada. O Grupo FN oferece soluções completas para gestão do eSocial.</p>
      `,
      imagemCapa: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop',
      categoria: 'RH',
      dataCriacao: '2024-01-25'
    },
    '4': {
      id: 4,
      titulo: 'Planejamento Tributário: Estratégias para Reduzir Impostos Legalmente',
      conteudo: `
        <h2>O que é Planejamento Tributário?</h2>
        <p>O planejamento tributário é o conjunto de estratégias legais utilizadas para reduzir a carga fiscal de uma empresa, sempre dentro dos limites da legislação vigente.</p>
        
        <h2>Principais Estratégias</h2>
        
        <h3>1. Escolha do Regime Tributário Adequado</h3>
        <p>A escolha correta do regime tributário pode resultar em economia significativa. É essencial analisar qual regime oferece menor carga fiscal para o perfil da empresa.</p>
        
        <h3>2. Aproveitamento de Incentivos Fiscais</h3>
        <p>Diversos programas governamentais oferecem incentivos fiscais para empresas que investem em pesquisa, desenvolvimento ou em determinadas regiões. Conhecer e aproveitar esses incentivos é fundamental.</p>
        
        <h3>3. Otimização da Estrutura Societária</h3>
        <p>A estrutura societária pode impactar significativamente na carga tributária. Em alguns casos, a criação de holdings ou a divisão de atividades pode resultar em economia.</p>
        
        <h2>Importante</h2>
        <p>O planejamento tributário deve sempre ser feito com o auxílio de profissionais qualificados e dentro da legalidade. Práticas de evasão fiscal são ilegais e podem resultar em sérias consequências.</p>
      `,
      imagemCapa: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop',
      categoria: 'Fiscal',
      dataCriacao: '2024-02-01'
    },
    '5': {
      id: 5,
      titulo: 'Como Calcular o PIS e COFINS Corretamente',
      conteudo: `
        <h2>Entendendo o PIS e COFINS</h2>
        <p>O PIS (Programa de Integração Social) e a COFINS (Contribuição para o Financiamento da Seguridade Social) são contribuições sociais que incidem sobre o faturamento das empresas.</p>
        
        <h2>Regimes de Apuração</h2>
        
        <h3>Regime Cumulativo</h3>
        <p>No regime cumulativo, as alíquotas são de 0,65% para PIS e 3% para COFINS, totalizando 3,65%. Não há direito a crédito sobre as compras.</p>
        
        <h3>Regime Não Cumulativo</h3>
        <p>No regime não cumulativo, as alíquotas são de 1,65% para PIS e 7,6% para COFINS, totalizando 9,25%. Neste regime, a empresa pode creditar-se dos valores pagos nas compras.</p>
        
        <h2>Como Calcular</h2>
        <p>O cálculo do PIS e COFINS varia conforme o regime tributário da empresa. É essencial verificar qual regime se aplica e calcular corretamente para evitar erros e multas.</p>
        
        <h2>Dicas Importantes</h2>
        <ul>
          <li>Mantenha todos os documentos de compra organizados</li>
          <li>Verifique regularmente se está no regime correto</li>
          <li>Consulte um contador para garantir cálculos corretos</li>
        </ul>
      `,
      imagemCapa: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=800&h=400&fit=crop',
      categoria: 'Fiscal',
      dataCriacao: '2024-02-05'
    },
    '6': {
      id: 6,
      titulo: 'Gestão de Folha de Pagamento: Melhores Práticas',
      conteudo: `
        <h2>A Importância de uma Boa Gestão de Folha</h2>
        <p>A gestão eficiente da folha de pagamento é fundamental para qualquer empresa. Além de garantir o cumprimento das obrigações trabalhistas, uma boa gestão evita erros, multas e problemas com funcionários.</p>
        
        <h2>Principais Desafios</h2>
        <ul>
          <li>Cálculo correto de salários e benefícios</li>
          <li>Gestão de descontos e adiantamentos</li>
          <li>Cumprimento de prazos legais</li>
          <li>Integração com o eSocial</li>
        </ul>
        
        <h2>Melhores Práticas</h2>
        
        <h3>1. Automatize os Processos</h3>
        <p>Utilize sistemas de gestão de folha que automatizem cálculos e reduzam erros manuais.</p>
        
        <h3>2. Mantenha-se Atualizado</h2>
        <p>A legislação trabalhista muda frequentemente. É essencial estar sempre atualizado sobre novas regras e prazos.</p>
        
        <h3>3. Organize a Documentação</h3>
        <p>Mantenha todos os documentos relacionados à folha organizados e acessíveis para facilitar auditorias e consultas.</p>
        
        <h2>Conclusão</h2>
        <p>Uma gestão eficiente de folha de pagamento não apenas garante o cumprimento legal, mas também contribui para a satisfação dos funcionários e a saúde financeira da empresa.</p>
      `,
      imagemCapa: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop',
      categoria: 'RH',
      dataCriacao: '2024-02-10'
    }
  };

  useEffect(() => {
    const fetchArtigo = async () => {
      setLoading(true);
      try {
        // Buscar artigo específico
        const artigoRes = await artigosService.obter(id);
        if (artigoRes.data.data) {
          const artigoData = artigoRes.data.data;
          setArtigo({
            id: artigoData.id,
            titulo: artigoData.titulo,
            conteudo: artigoData.conteudo || artigoData.texto || '<p>Conteúdo não disponível.</p>',
            imagemCapa: artigoData.imagem_capa 
              ? `${import.meta.env.VITE_DIRECTUS_URL || 'http://localhost:8055'}/assets/${artigoData.imagem_capa}`
              : 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=400&fit=crop',
            categoria: artigoData.categoria || 'Geral',
            dataCriacao: artigoData.date_created || artigoData.data_criacao
          });

          // Buscar artigos relacionados (mesma categoria, excluindo o atual)
          const relacionadosRes = await artigosService.listar({
            filter: {
              exclusivo_cliente: { _eq: false },
              status: { _eq: 'ativo' },
              id: { _neq: id },
              categoria: artigoData.categoria ? { _eq: artigoData.categoria } : undefined
            },
            sort: ['-data_criacao'],
            limit: 5
          });
          setArtigosRelacionados((relacionadosRes.data.data || []).map(art => ({
            id: art.id,
            titulo: art.titulo
          })));
        } else {
          // Usar mock se não encontrar
          const mockArtigo = mockArtigos[id];
          if (mockArtigo) {
            setArtigo(mockArtigo);
          } else {
            setArtigo(null);
          }
        }
      } catch (error) {
        console.error('Erro ao carregar artigo:', error);
        // Tentar usar mock em caso de erro
        const mockArtigo = mockArtigos[id];
        if (mockArtigo) {
          setArtigo(mockArtigo);
        } else {
          setArtigo(null);
        }
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchArtigo();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="artigo-public-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando artigo...</p>
        </div>
      </div>
    );
  }

  if (!artigo) {
    return (
      <div className="artigo-public-page">
        <div className="empty-state">
          <p>Artigo não encontrado</p>
          <Link to="/treinamentos" className="btn btn-primary">
            Voltar para treinamentos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="artigo-public-page">
      <div className="container">
        <div className="artigo-content-layout">
          <article className="artigo-main">
            <div className="artigo-header">
              <div className="artigo-breadcrumb">
                <Link to="/treinamentos" className="breadcrumb-link">
                  Treinamentos
                </Link>
                <span className="breadcrumb-separator">/</span>
                <span className="breadcrumb-current">{artigo.titulo}</span>
              </div>
              <h1 className="artigo-titulo">{artigo.titulo}</h1>
              <div className="artigo-meta">
                <span className="artigo-categoria">{artigo.categoria}</span>
              </div>
            </div>

            {artigo.imagemCapa && (
              <div className="artigo-imagem-capa">
                <img src={artigo.imagemCapa} alt={artigo.titulo} />
              </div>
            )}

            <div 
              className="artigo-conteudo"
              dangerouslySetInnerHTML={{ __html: artigo.conteudo }}
            />
            <p className="editavel-disclaimer">
              <em>📝 Este conteúdo é facilmente editável através do sistema de gestão, permitindo alterar textos, imagens e informações sem necessidade de programadores.</em>
            </p>

            <div className="artigo-comentarios">
              <h3 className="comentarios-title">Comentários</h3>
              <div className="comentarios-list">
                <p className="no-comments">Nenhum comentário ainda. Seja o primeiro!</p>
              </div>
            </div>
          </article>

          <aside className="artigo-sidebar">
            <div className="sidebar-section">
              <h3 className="sidebar-title">Artigos Relacionados</h3>
              <div className="artigos-relacionados">
                {artigosRelacionados.map(art => (
                  <Link
                    key={art.id}
                    to={`/treinamentos/artigos/${art.id}`}
                    className="artigo-relacionado-item"
                  >
                    <h4 className="artigo-relacionado-titulo">{art.titulo}</h4>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default ArtigoPublicPage;


