import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ServicosClientePage.css';

const ServicosClientePage = () => {
  const navigate = useNavigate();
  const [servicos, setServicos] = useState([]);
  const [servicosDestaque, setServicosDestaque] = useState([]);
  const [slides, setSlides] = useState([]);
  const [depoimentos, setDepoimentos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // CL-13, CL-14: Nossos Serviços para cliente
      setServicos([
        {
          id: 1,
          nome: 'Gestão Contábil',
          descricao: 'Serviços completos de contabilidade para sua empresa',
          icone: '📊',
          emDestaque: true
        },
        {
          id: 2,
          nome: 'Gestão Fiscal',
          descricao: 'Cuidamos de toda a parte fiscal da sua empresa',
          icone: '📋',
          emDestaque: true
        },
        {
          id: 3,
          nome: 'Departamento Pessoal',
          descricao: 'Gestão completa de recursos humanos',
          icone: '👥',
          emDestaque: false
        },
        {
          id: 4,
          nome: 'Consultoria Tributária',
          descricao: 'Orientação especializada em questões tributárias',
          icone: '💼',
          emDestaque: false
        }
      ]);
      
      setServicosDestaque(servicos.filter(s => s.emDestaque));
      
      setSlides([
        {
          id: 1,
          titulo: 'Promoção Especial',
          imagem: null,
          linkDestino: '/simulacao'
        }
      ]);
      
      setDepoimentos([
        {
          id: 1,
          nome: 'João Silva',
          empresa: 'Empresa Exemplo',
          cargo: 'CEO',
          foto: null,
          depoimento: 'Excelente atendimento e serviços de qualidade!',
          avaliacao: 5
        }
      ]);
      
      setLoading(false);
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="servicos-cliente-page">
        <div className="loading-container">
          <div className="loading"></div>
          <p>Carregando serviços...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="servicos-cliente-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Nossos Serviços</h1>
          <p className="page-subtitle">
            Conheça todos os serviços oferecidos pelo Grupo FN
          </p>
        </div>
      </div>

      {/* Slides/Posters */}
      {slides.length > 0 && (
        <div className="slides-section">
          <div className="slide-carousel">
            {slides.map((slide) => (
              <div
                key={slide.id}
                className="slide-item"
                onClick={() => slide.linkDestino && navigate(slide.linkDestino)}
              >
                <div className="slide-placeholder">
                  <span className="slide-icon">🖼️</span>
                  <p className="slide-text">{slide.titulo}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Serviços em Destaque */}
      {servicosDestaque.length > 0 && (
        <div className="destaque-section">
          <h2 className="section-title">Serviços em Destaque</h2>
          <div className="servicos-grid destaque">
            {servicosDestaque.map((servico) => (
              <div key={servico.id} className="servico-card destaque">
                <div className="servico-icon">{servico.icone}</div>
                <h3 className="servico-nome">{servico.nome}</h3>
                <p className="servico-descricao">{servico.descricao}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Todos os Serviços */}
      <div className="servicos-section">
        <h2 className="section-title">Todos os Serviços</h2>
        <div className="servicos-grid">
          {servicos.map((servico) => (
            <div key={servico.id} className="servico-card">
              <div className="servico-icon">{servico.icone}</div>
              <h3 className="servico-nome">{servico.nome}</h3>
              <p className="servico-descricao">{servico.descricao}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Depoimentos */}
      {depoimentos.length > 0 && (
        <div className="depoimentos-section">
          <h2 className="section-title">O que nossos clientes dizem</h2>
          <div className="depoimentos-grid">
            {depoimentos.map((depoimento) => (
              <div key={depoimento.id} className="depoimento-card">
                <div className="depoimento-header">
                  <div className="depoimento-avatar">
                    {depoimento.foto ? (
                      <img src={depoimento.foto} alt={depoimento.nome} />
                    ) : (
                      <span className="avatar-placeholder">
                        {depoimento.nome.charAt(0)}
                      </span>
                    )}
                  </div>
                  <div className="depoimento-info">
                    <h4 className="depoimento-nome">{depoimento.nome}</h4>
                    <p className="depoimento-empresa">{depoimento.empresa}</p>
                    <p className="depoimento-cargo">{depoimento.cargo}</p>
                  </div>
                </div>
                <div className="depoimento-avaliacao">
                  {'⭐'.repeat(depoimento.avaliacao)}
                </div>
                <p className="depoimento-texto">"{depoimento.depoimento}"</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Links para Sistemas Externos */}
      <div className="sistemas-section">
        <h2 className="section-title">Acesso a Sistemas</h2>
        <div className="sistemas-grid">
          <button
            className="sistema-card"
            onClick={() => navigate('/cliente/sistemas')}
          >
            <span className="sistema-icon">🌐</span>
            <span className="sistema-nome">Portal FN</span>
          </button>
          <button
            className="sistema-card"
            onClick={() => navigate('/cliente/sistemas')}
          >
            <span className="sistema-icon">📊</span>
            <span className="sistema-nome">Sieg</span>
          </button>
          <button
            className="sistema-card"
            onClick={() => navigate('/cliente/sistemas')}
          >
            <span className="sistema-icon">💼</span>
            <span className="sistema-nome">Unicont</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServicosClientePage;
