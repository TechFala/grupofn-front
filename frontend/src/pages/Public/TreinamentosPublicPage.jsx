import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Home, LogIn } from 'lucide-react';
import { artigosService, videosService, faqsService } from '../../services/api';
import VideoModal from '../../components/Video/VideoModal';
import VideoPreview from '../../components/Video/VideoPreview';
import './TreinamentosPublicPage.css';

const TreinamentosPublicPage = () => {
  const [activeTab, setActiveTab] = useState('videos');
  const [videos, setVideos] = useState([]);
  const [artigos, setArtigos] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filtros, setFiltros] = useState({
    busca: '',
    categoria: ''
  });

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Buscar vídeos públicos (não exclusivos para clientes)
        const videosRes = await videosService.listar({
          filter: {
            exclusivo_cliente: { _eq: false },
            status: { _eq: 'ativo' }
          },
          sort: ['ordem_sequencia'],
          limit: 20
        });
        setVideos((videosRes.data.data || []).map(video => ({
          id: video.id,
          titulo: video.titulo,
          descricao: video.descricao || '',
          url: video.url || video.video_url || '',
          duracao: video.duracao_segundos 
            ? `${Math.floor(video.duracao_segundos / 60)}:${(video.duracao_segundos % 60).toString().padStart(2, '0')}`
            : '',
          thumbnail: video.thumbnail || '/video-thumb-default.jpg',
          exclusivoCliente: video.exclusivo_cliente || false
        })));

        // Buscar artigos públicos (não exclusivos para clientes)
        const artigosRes = await artigosService.listar({
          filter: {
            exclusivo_cliente: { _eq: false },
            status: { _eq: 'ativo' }
          },
          sort: ['-data_criacao'],
          limit: 20
        });
        setArtigos((artigosRes.data.data || []).map(artigo => ({
          id: artigo.id,
          titulo: artigo.titulo,
          descricao: artigo.descricao || artigo.resumo || '',
          imagemCapa: artigo.imagem_capa 
            ? `${import.meta.env.VITE_DIRECTUS_URL || 'http://localhost:8055'}/assets/${artigo.imagem_capa}`
            : 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop',
          exclusivoCliente: artigo.exclusivo_cliente || false,
          categoria: artigo.categoria || 'Geral'
        })));

        // Buscar FAQs
        const faqsRes = await faqsService.listar({
          filter: {
            ativo: { _eq: true }
          },
          sort: ['ordem'],
          limit: 50
        });
        setFaqs((faqsRes.data.data || []).map(faq => ({
          id: faq.id,
          pergunta: faq.pergunta,
          resposta: faq.resposta,
          categoria: faq.categoria || 'geral',
          video_id: faq.video_id
        })));

      } catch (error) {
        console.error('Erro ao carregar treinamentos:', error);
        // Em caso de erro, não definir dados vazios aqui - será feito no useEffect abaixo
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [filtros]);

  // Mock de dados quando não há dados do Directus
  useEffect(() => {
    if (!loading) {
      // Mock de vídeos se não houver
      if (videos.length === 0) {
        setVideos([
          {
            id: 1,
            titulo: 'Introdução ao Sistema Contábil',
            descricao: 'Aprenda os conceitos básicos do sistema contábil',
            url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
            duracao: '10:30',
            exclusivoCliente: false
          },
          {
            id: 2,
            titulo: 'Como Emitir Notas Fiscais',
            descricao: 'Tutorial completo sobre emissão de notas fiscais',
            url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
            duracao: '15:45',
            exclusivoCliente: false
          },
          {
            id: 3,
            titulo: 'Gestão de Impostos',
            descricao: 'Entenda como gerenciar seus impostos corretamente',
            url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
            duracao: '20:15',
            exclusivoCliente: false
          }
        ]);
      }

      // Mock de artigos se não houver
      if (artigos.length === 0) {
        setArtigos([
          {
            id: 1,
            titulo: 'Guia Completo: Como Escolher o Regime Tributário Ideal',
            descricao: 'Aprenda a escolher o melhor regime tributário para sua empresa e reduza sua carga fiscal',
            imagemCapa: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop',
            exclusivoCliente: false,
            categoria: 'Fiscal'
          },
          {
            id: 2,
            titulo: '5 Dicas Essenciais para Organizar a Documentação Contábil',
            descricao: 'Descubra como manter seus documentos organizados e facilitar a gestão contábil',
            imagemCapa: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop',
            exclusivoCliente: false,
            categoria: 'Contábil'
          },
          {
            id: 3,
            titulo: 'Entendendo o eSocial: O que Toda Empresa Precisa Saber',
            descricao: 'Guia completo sobre o sistema eSocial e suas obrigações',
            imagemCapa: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
            exclusivoCliente: false,
            categoria: 'RH'
          },
          {
            id: 4,
            titulo: 'Planejamento Tributário: Estratégias para Reduzir Impostos Legalmente',
            descricao: 'Conheça as principais estratégias de planejamento tributário para sua empresa',
            imagemCapa: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
            exclusivoCliente: false,
            categoria: 'Fiscal'
          },
          {
            id: 5,
            titulo: 'Como Calcular o PIS e COFINS Corretamente',
            descricao: 'Aprenda a calcular e recolher os impostos PIS e COFINS sem erros',
            imagemCapa: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=400&h=300&fit=crop',
            exclusivoCliente: false,
            categoria: 'Fiscal'
          },
          {
            id: 6,
            titulo: 'Gestão de Folha de Pagamento: Melhores Práticas',
            descricao: 'Dicas essenciais para uma gestão eficiente da folha de pagamento',
            imagemCapa: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
            exclusivoCliente: false,
            categoria: 'RH'
          }
        ]);
      }

      // Mock de FAQs se não houver
      if (faqs.length === 0) {
        setFaqs([
          {
            id: 1,
            pergunta: 'Qual a diferença entre Simples Nacional e Lucro Presumido?',
            resposta: 'O Simples Nacional unifica diversos impostos em uma única guia e é ideal para micro e pequenas empresas. O Lucro Presumido calcula os impostos sobre uma margem de lucro presumida pela Receita Federal e é indicado para empresas de médio porte.',
            categoria: 'fiscal',
            video_id: null
          },
          {
            id: 2,
            pergunta: 'Quando devo emitir uma nota fiscal?',
            resposta: 'A nota fiscal deve ser emitida sempre que houver uma operação comercial, seja venda de produtos ou prestação de serviços. A emissão é obrigatória e deve seguir as regras do regime tributário da empresa.',
            categoria: 'fiscal',
            video_id: null
          },
          {
            id: 3,
            pergunta: 'O que é o eSocial e quem precisa usar?',
            resposta: 'O eSocial é um sistema unificado de escrituração digital das obrigações fiscais, previdenciárias e trabalhistas. Todas as empresas com funcionários registrados devem utilizar o sistema.',
            categoria: 'rh',
            video_id: null
          },
          {
            id: 4,
            pergunta: 'Como calcular o pró-labore?',
            resposta: 'O pró-labore é a remuneração dos sócios de uma empresa. Deve ser calculado considerando o valor mínimo necessário para a atividade exercida e está sujeito ao recolhimento de INSS e Imposto de Renda.',
            categoria: 'contabil',
            video_id: null
          },
          {
            id: 5,
            pergunta: 'Qual a importância do planejamento tributário?',
            resposta: 'O planejamento tributário permite reduzir a carga fiscal de forma legal, otimizando os recursos da empresa e melhorando sua competitividade no mercado.',
            categoria: 'fiscal',
            video_id: null
          },
          {
            id: 6,
            pergunta: 'Preciso guardar documentos fiscais por quanto tempo?',
            resposta: 'Os documentos fiscais devem ser guardados por pelo menos 5 anos, conforme estabelecido pela legislação. Alguns documentos podem ter prazos maiores, dependendo do tipo.',
            categoria: 'contabil',
            video_id: null
          }
        ]);
      }
    }
  }, [loading, artigos.length, faqs.length]);

  const handleFiltroChange = (name, value) => {
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    // Limpar vídeo após animação
    setTimeout(() => setSelectedVideo(null), 300);
  };

  // Função para extrair ID do YouTube e gerar thumbnail
  const getYouTubeThumbnail = (url) => {
    if (!url) return null;
    
    let videoId = '';
    
    if (url.includes('youtube.com/embed/')) {
      videoId = url.split('/embed/')[1].split('?')[0];
    } else if (url.includes('youtube.com/watch?v=')) {
      videoId = url.split('v=')[1].split('&')[0];
    } else if (url.includes('youtu.be/')) {
      videoId = url.split('youtu.be/')[1].split('?')[0];
    }
    
    if (videoId) {
      return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
    }
    
    return null;
  };

  return (
    <div className="treinamentos-public-page">
      <div className="container">
        {/* Botões de navegação */}
        <div className="treinamentos-nav-buttons">
          <Link to="/" className="nav-btn nav-btn-home">
            <Home size={18} />
            <span>Voltar ao Site</span>
          </Link>
          <Link to="/login" className="nav-btn nav-btn-login">
            <LogIn size={18} />
            <span>Fazer Login</span>
          </Link>
        </div>

        <div className="treinamentos-header">
          <h1 className="treinamentos-title">Treinamentos e Conteúdo</h1>
          <p className="treinamentos-subtitle">
            Aprenda e se capacite com nossos materiais educativos
          </p>
          <p className="editavel-disclaimer">
            <em>📝 Todo o conteúdo desta página (vídeos, artigos e perguntas frequentes) é facilmente editável através do sistema de gestão, permitindo alterar textos, imagens e informações sem necessidade de programadores.</em>
          </p>
        </div>

        <div className="treinamentos-tabs">
          <button
            className={`treinamento-tab ${activeTab === 'videos' ? 'active' : ''}`}
            onClick={() => setActiveTab('videos')}
          >
            Vídeos
          </button>
          <button
            className={`treinamento-tab ${activeTab === 'artigos' ? 'active' : ''}`}
            onClick={() => setActiveTab('artigos')}
          >
            Artigos
          </button>
          <button
            className={`treinamento-tab ${activeTab === 'faqs' ? 'active' : ''}`}
            onClick={() => setActiveTab('faqs')}
          >
            Perguntas Frequentes
          </button>
        </div>

        <div className="filtros-section">
          <div className="filtros-row">
            <input
              type="text"
              className="input"
              placeholder="Buscar conteúdo..."
              value={filtros.busca}
              onChange={(e) => handleFiltroChange('busca', e.target.value)}
            />
            <select
              className="input"
              value={filtros.categoria}
              onChange={(e) => handleFiltroChange('categoria', e.target.value)}
            >
              <option value="">Todas as categorias</option>
              <option value="sistemas">Sistemas</option>
              <option value="fiscal">Fiscal</option>
              <option value="contabil">Contábil</option>
            </select>
          </div>
        </div>

        <div className="treinamentos-content">
          {loading ? (
            <div className="loading-container">
              <div className="loading"></div>
              <p>Carregando conteúdo...</p>
            </div>
          ) : (
            <>
              {activeTab === 'videos' && (
                <>
                  {videos.length > 0 ? (
                    <>
                      <div className="videos-grid">
                        {videos.map(video => (
                          <div
                            key={video.id}
                            className="video-item"
                          >
                            <VideoPreview
                              video={video}
                              thumbnail={video.thumbnail || getYouTubeThumbnail(video.url)}
                              onOpenModal={() => {
                                setSelectedVideo(video);
                                setIsModalOpen(true);
                              }}
                            />
                            {video.duracao && (
                              <div className="video-duration">{video.duracao}</div>
                            )}
                          </div>
                        ))}
                      </div>
                      <VideoModal 
                        video={selectedVideo}
                        isOpen={isModalOpen}
                        onClose={handleCloseModal}
                      />
                    </>
                  ) : (
                    <div className="empty-state">
                      <p>Nenhum vídeo disponível no momento.</p>
                    </div>
                  )}
                </>
              )}

              {activeTab === 'artigos' && (
                <>
                  {artigos.length > 0 ? (
                    <div className="artigos-grid">
                      {artigos.map(artigo => (
                        <Link
                          key={artigo.id}
                          to={`/treinamentos/artigo/${artigo.id}`}
                          className="artigo-card"
                        >
                          <div className="artigo-imagem">
                            <img 
                              src={artigo.imagemCapa} 
                              alt={artigo.titulo}
                              onError={(e) => {
                                e.target.src = 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop';
                              }}
                            />
                          </div>
                          <div className="artigo-content">
                            <h3 className="artigo-titulo">{artigo.titulo}</h3>
                            <p className="artigo-descricao">{artigo.descricao}</p>
                            {artigo.categoria && (
                              <span className="artigo-categoria">{artigo.categoria}</span>
                            )}
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="empty-state">
                      <p>Nenhum artigo disponível no momento.</p>
                    </div>
                  )}
                </>
              )}

              {activeTab === 'faqs' && (
                <>
                  {faqs.length > 0 ? (
                    <div className="faqs-list">
                      {faqs.map(faq => (
                        <div key={faq.id} className="faq-item">
                          <h3 className="faq-pergunta">{faq.pergunta}</h3>
                          <p className="faq-resposta">{faq.resposta}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="empty-state">
                      <p>Nenhuma pergunta frequente disponível no momento.</p>
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default TreinamentosPublicPage;


