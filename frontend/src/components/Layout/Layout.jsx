import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import Header from './Header';
import Sidebar from './Sidebar';

const Layout = ({ children, menuItems }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true); // Inicia aberta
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
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        sidebarOpen={sidebarOpen}
      />
      <div className="app-content">
        <Sidebar 
          menuItems={menuItems}
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
        />
        <main className={`app-main ${!sidebarOpen ? 'sidebar-collapsed' : ''}`}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;

