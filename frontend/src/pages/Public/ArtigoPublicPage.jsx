import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { artigosService } from '../../services/api';
import './ArtigoPublicPage.css';

const ArtigoPublicPage = () => {
  const { id } = useParams();
  const [artigo, setArtigo] = useState(null);
  const [artigosRelacionados, setArtigosRelacionados] = useState([]);
  const [loading, setLoading] = useState(true);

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
          setArtigo(null);
        }
      } catch (error) {
        console.error('Erro ao carregar artigo:', error);
        setArtigo(null);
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


