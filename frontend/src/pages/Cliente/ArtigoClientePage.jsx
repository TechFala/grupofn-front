import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './ArtigoClientePage.css';

const ArtigoClientePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [artigo, setArtigo] = useState(null);
  const [artigosRelacionados, setArtigosRelacionados] = useState([]);
  const [comentarios, setComentarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [novoComentario, setNovoComentario] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // CL-8: Artigo para cliente
      setArtigo({
        id: id,
        titulo: 'Como organizar documentos contábeis',
        conteudo: `
          <p>Organizar documentos contábeis é fundamental para manter a saúde financeira da sua empresa.</p>
          <h2>1. Separação por Categoria</h2>
          <p>Separe os documentos por categoria: fiscal, contábil, trabalhista, etc.</p>
          <h2>2. Organização Cronológica</h2>
          <p>Mantenha os documentos organizados por data para facilitar a localização.</p>
          <h2>3. Digitalização</h2>
          <p>Digitalize todos os documentos importantes para garantir segurança e acesso rápido.</p>
        `,
        categoria: 'Contábil',
        dataPublicacao: '2025-01-15',
        imagemCapa: null
      });
      
      setArtigosRelacionados([
        {
          id: 2,
          titulo: 'Guia completo de regime tributário',
          categoria: 'Fiscal'
        },
        {
          id: 3,
          titulo: 'Dicas de gestão financeira',
          categoria: 'Gestão'
        }
      ]);
      
      setComentarios([
        {
          id: 1,
          autor: 'Maria Silva',
          comentario: 'Artigo muito útil!',
          data: '2025-01-20T10:00:00',
          aprovado: true
        }
      ]);
      
      setLoading(false);
    };

    fetchData();
  }, [id]);

  const handleEnviarComentario = async (e) => {
    e.preventDefault();
    if (!novoComentario.trim()) return;

    const comentario = {
      id: Date.now(),
      autor: 'Você',
      comentario: novoComentario,
      data: new Date().toISOString(),
      aprovado: false
    };

    setComentarios(prev => [...prev, comentario]);
    setNovoComentario('');
    alert('Comentário enviado! Aguardando aprovação.');
  };

  if (loading) {
    return (
      <div className="artigo-cliente-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando artigo...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="artigo-cliente-page">
      <div className="page-header">
        <div>
          <div className="header-breadcrumb">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => navigate('/cliente/treinamentos')}
            >
              Treinamentos
            </button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">{artigo?.titulo}</span>
          </div>
          <h1 className="page-title">{artigo?.titulo}</h1>
          <div className="artigo-meta">
            <span className="badge badge-info">{artigo?.categoria}</span>
            <span className="artigo-data">
              Publicado em: {new Date(artigo?.dataPublicacao).toLocaleDateString('pt-BR')}
            </span>
          </div>
        </div>
      </div>

      <div className="artigo-layout">
        {/* Conteúdo Principal */}
        <div className="artigo-main">
          {artigo?.imagemCapa && (
            <div className="artigo-imagem">
              <img src={artigo.imagemCapa} alt={artigo.titulo} />
            </div>
          )}

          <div className="artigo-conteudo">
            <div
              className="artigo-texto"
              dangerouslySetInnerHTML={{ __html: artigo?.conteudo }}
            />
          </div>

          {/* Comentários */}
          <div className="artigo-comentarios">
            <h2 className="comentarios-title">Comentários</h2>
            <div className="comentarios-list">
              {comentarios.filter(c => c.aprovado).map((comentario) => (
                <div key={comentario.id} className="comentario-item">
                  <div className="comentario-header">
                    <span className="comentario-autor">{comentario.autor}</span>
                    <span className="comentario-data">
                      {new Date(comentario.data).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                  <p className="comentario-texto">{comentario.comentario}</p>
                </div>
              ))}
            </div>
            <form onSubmit={handleEnviarComentario} className="comentario-form">
              <textarea
                className="input"
                value={novoComentario}
                onChange={(e) => setNovoComentario(e.target.value)}
                placeholder="Escreva seu comentário..."
                rows="3"
              />
              <button type="submit" className="btn btn-primary btn-sm">
                Enviar Comentário
              </button>
            </form>
          </div>
        </div>

        {/* Sidebar - Artigos Relacionados */}
        <div className="artigo-sidebar">
          <h3 className="sidebar-title">Artigos Relacionados</h3>
          <div className="artigos-relacionados-list">
            {artigosRelacionados.map((artigoRel) => (
              <div
                key={artigoRel.id}
                className="artigo-relacionado-item"
                onClick={() => navigate(`/cliente/artigo/${artigoRel.id}`)}
              >
                <h4 className="artigo-relacionado-titulo">{artigoRel.titulo}</h4>
                <span className="badge badge-info badge-sm">{artigoRel.categoria}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtigoClientePage;
