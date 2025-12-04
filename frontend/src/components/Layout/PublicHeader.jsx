import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './PublicHeader.css';

const PublicHeader = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [solutionsDropdownOpen, setSolutionsDropdownOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const toggleSolutionsDropdown = () => {
    setSolutionsDropdownOpen(!solutionsDropdownOpen);
  };

  return (
    <header className="public-header" id="header-white">
      <div className="public-header-container">
        <div className="public-header-inner">
          {/* Logo */}
          <div className="public-header-logo">
            <Link to="/">
              <img 
                src="/Camada_1-2-300x78.webp" 
                alt="Grupo FN"
                onError={(e) => {
                  e.target.src = "/logo-fn.svg";
                }}
              />
            </Link>
          </div>

          {/* Navigation */}
          <nav className="public-header-nav" aria-label="Menu">
            <ul className="public-nav-menu">
              <li className={`nav-item ${isActive('/') && location.pathname === '/' ? 'active' : ''}`}>
                <Link to="/" className="nav-link">
                  Início
                </Link>
              </li>
              <li className={`nav-item ${location.hash === '#sobre-nos' || (location.pathname === '/' && !location.hash) ? 'active' : ''}`}>
                <a href="/#sobre-nos" className="nav-link" onClick={(e) => {
                  if (location.pathname === '/') {
                    e.preventDefault();
                    document.getElementById('sobre-nos')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}>
                  Sobre Nós
                </a>
              </li>
              <li 
                className={`nav-item nav-item-has-children ${solutionsDropdownOpen ? 'open' : ''}`}
                onMouseEnter={() => setSolutionsDropdownOpen(true)}
                onMouseLeave={() => setSolutionsDropdownOpen(false)}
              >
                <button 
                  className="nav-link has-submenu"
                  onClick={toggleSolutionsDropdown}
                  aria-haspopup="true"
                  aria-expanded={solutionsDropdownOpen}
                >
                  Soluções
                  <svg aria-hidden="true" viewBox="0 0 320 512" xmlns="http://www.w3.org/2000/svg">
                    <path d="M31.3 192h257.3c17.8 0 26.7 21.5 14.1 34.1L174.1 354.8c-7.8 7.8-20.5 7.8-28.3 0L17.2 226.1C4.6 213.5 13.5 192 31.3 192z" fill="currentColor"/>
                  </svg>
                </button>
                <ul className="sub-menu" role="group" aria-hidden={!solutionsDropdownOpen}>
                  <li>
                    <Link to="/servicos/bpo-estrategico" className="sub-item">BPO Estratégico</Link>
                  </li>
                  <li>
                    <Link to="/servicos/bpo-financeiro" className="sub-item">BPO Financeiro</Link>
                  </li>
                  <li>
                    <Link to="/servicos/rh" className="sub-item">BPO RH</Link>
                  </li>
                  <li>
                    <Link to="/servicos/bpos" className="sub-item">Soluções BPO</Link>
                  </li>
                  <li>
                    <Link to="/servicos/clickon" className="sub-item">ClickOn</Link>
                  </li>
                  <li>
                    <Link to="/servicos/comunidade-fn" className="sub-item">Comunidade FN</Link>
                  </li>
                  <li>
                    <Link to="/servicos/contabilidade" className="sub-item">Contabilidade</Link>
                  </li>
                  <li>
                    <Link to="/servicos/consultoria" className="sub-item">Consultoria</Link>
                  </li>
                </ul>
              </li>
              <li className={`nav-item ${isActive('/treinamentos') ? 'active' : ''}`}>
                <Link to="/treinamentos" className="nav-link">
                  Treinamentos
                </Link>
              </li>
            </ul>
          </nav>

          {/* Login Button */}
          <div className="public-header-actions">
            <Link to="/login" className="btn-login">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
                <polyline points="10 17 15 12 10 7"></polyline>
                <line x1="15" y1="12" x2="3" y2="12"></line>
              </svg>
              <span>Login</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="mobile-menu-toggle"
            onClick={toggleMobileMenu}
            aria-label="Alternar menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <svg aria-hidden="true" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
                <path d="M742 167L500 408 258 167C246 154 233 150 217 150 196 150 179 158 167 167 154 179 150 196 150 212 150 229 154 242 171 254L408 500 167 742C138 771 138 800 167 829 196 858 225 858 254 829L496 587 738 829C750 842 767 846 783 846 800 846 817 842 829 829 842 817 846 804 846 783 846 767 842 750 829 737L588 500 833 258C863 229 863 200 833 171 804 137 775 137 742 167Z" fill="currentColor"/>
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
                <path d="M104 333H896C929 333 958 304 958 271S929 208 896 208H104C71 208 42 237 42 271S71 333 104 333ZM104 583H896C929 583 958 554 958 521S929 458 896 458H104C71 458 42 487 42 521S71 583 104 583ZM104 833H896C929 833 958 804 958 771S929 708 896 708H104C71 708 42 737 42 771S71 833 104 833Z" fill="currentColor"/>
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <nav 
          className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`}
          aria-hidden={!mobileMenuOpen}
        >
          <ul className="mobile-nav-menu">
            <li>
              <Link to="/" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
                Início
              </Link>
            </li>
            <li>
              <a 
                href="/#sobre-nos" 
                className="mobile-nav-link" 
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  if (location.pathname === '/') {
                    e.preventDefault();
                    document.getElementById('sobre-nos')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                Sobre Nós
              </a>
            </li>
            <li className="mobile-nav-item-has-children">
              <button 
                className="mobile-nav-link has-submenu"
                onClick={toggleSolutionsDropdown}
              >
                Soluções
                <svg aria-hidden="true" viewBox="0 0 320 512" xmlns="http://www.w3.org/2000/svg">
                  <path d="M31.3 192h257.3c17.8 0 26.7 21.5 14.1 34.1L174.1 354.8c-7.8 7.8-20.5 7.8-28.3 0L17.2 226.1C4.6 213.5 13.5 192 31.3 192z" fill="currentColor"/>
                </svg>
              </button>
              <ul className={`mobile-sub-menu ${solutionsDropdownOpen ? 'open' : ''}`}>
                <li>
                  <Link to="/servicos/bpo-estrategico" className="mobile-sub-item" onClick={() => setMobileMenuOpen(false)}>BPO Estratégico</Link>
                </li>
                <li>
                  <Link to="/servicos/bpo-financeiro" className="mobile-sub-item" onClick={() => setMobileMenuOpen(false)}>BPO Financeiro</Link>
                </li>
                <li>
                  <Link to="/servicos/rh" className="mobile-sub-item" onClick={() => setMobileMenuOpen(false)}>BPO RH</Link>
                </li>
                <li>
                  <Link to="/servicos/bpos" className="mobile-sub-item" onClick={() => setMobileMenuOpen(false)}>Soluções BPO</Link>
                </li>
                <li>
                  <Link to="/servicos/clickon" className="mobile-sub-item" onClick={() => setMobileMenuOpen(false)}>ClickOn</Link>
                </li>
                <li>
                  <Link to="/servicos/comunidade-fn" className="mobile-sub-item" onClick={() => setMobileMenuOpen(false)}>Comunidade FN</Link>
                </li>
                <li>
                  <Link to="/servicos/contabilidade" className="mobile-sub-item" onClick={() => setMobileMenuOpen(false)}>Contabilidade</Link>
                </li>
                <li>
                  <Link to="/servicos/consultoria" className="mobile-sub-item" onClick={() => setMobileMenuOpen(false)}>Consultoria</Link>
                </li>
              </ul>
            </li>
            <li>
              <Link to="/treinamentos" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
                Treinamentos
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default PublicHeader;

