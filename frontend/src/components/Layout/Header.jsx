import React from 'react';
import './Header.css';

const Header = ({ user, onLogout, onProfileClick }) => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <div className="logo">
            <img src="/Camada_1-2.webp" alt="Grupo FN" className="logo-img" />
            <span className="logo-text">Grupo FN</span>
          </div>
        </div>
        
        <div className="header-right">
          <div className="header-user">
            <button className="header-user-btn" onClick={onProfileClick}>
              <div className="header-user-avatar">
                {user?.nome?.charAt(0) || 'U'}
              </div>
              <div className="header-user-info">
                <span className="header-user-name">{user?.nome || 'Usuário'}</span>
                <span className="header-user-role">{user?.perfil || 'Cliente'}</span>
              </div>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
            
            <div className="header-dropdown">
              <button className="header-dropdown-item" onClick={onProfileClick}>
                Meu Perfil
              </button>
              <button className="header-dropdown-item" onClick={onLogout}>
                Sair
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;


