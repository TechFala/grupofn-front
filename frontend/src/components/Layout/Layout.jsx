import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Header from './Header';
import Sidebar from './Sidebar';

const Layout = ({ children, menuItems }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Usar usuário real do contexto de autenticação
  const currentUser = user;

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleProfileClick = () => {
    navigate('/perfil');
  };

  return (
    <div className="app-layout">
      <Header 
        user={currentUser}
        onLogout={handleLogout}
        onProfileClick={handleProfileClick}
      />
      <div className="app-content">
        <Sidebar 
          menuItems={menuItems}
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
        />
        <main className="app-main" style={{ marginLeft: '260px' }}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;

