import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = ({ menuItems, isOpen, onToggle }) => {
  const location = useLocation();

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'active' : ''}`} onClick={onToggle}></div>
      <aside className={`sidebar ${isOpen ? 'open' : 'collapsed'}`}>
        <div className="sidebar-header">
          {isOpen && <h2 className="sidebar-title">Menu</h2>}
          <button 
            className="sidebar-close" 
            onClick={onToggle}
            aria-label="Fechar menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        
        <nav className="sidebar-nav">
          {menuItems.map((item, index) => (
            <div key={index} className="sidebar-group">
              {item.group && (
                <div className="sidebar-group-title">{item.group}</div>
              )}
              {item.items && item.items.length > 0 ? (
                <div className="sidebar-submenu">
                  {item.items.map((subItem, subIndex) => (
                    <Link
                      key={subIndex}
                      to={subItem.path}
                      className={`sidebar-link ${location.pathname === subItem.path ? 'active' : ''}`}
                    >
                      {subItem.icon && <span className="sidebar-icon">{subItem.icon}</span>}
                      <span className="sidebar-text">{subItem.label}</span>
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  to={item.path}
                  className={`sidebar-link ${location.pathname === item.path ? 'active' : ''}`}
                >
                  {item.icon && <span className="sidebar-icon">{item.icon}</span>}
                  <span className="sidebar-text">{item.label}</span>
                </Link>
              )}
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;


