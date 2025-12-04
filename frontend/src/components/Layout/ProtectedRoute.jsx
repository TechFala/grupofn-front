import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

// Rota protegida que verifica autenticação
const ProtectedRoute = ({ children, requiredProfile = null }) => {
  const { isAuthenticated, user, loading } = useAuth();

  // Mostrar loading enquanto verifica autenticação
  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh' 
      }}>
        <div>Carregando...</div>
      </div>
    );
  }

  // Redirecionar para login se não autenticado
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Verificar perfil se necessário
  if (requiredProfile && user?.perfil !== requiredProfile) {
    // Redirecionar para dashboard do perfil do usuário
    const profileDashboards = {
      'Admin': '/admin/dashboard',
      'Gestão': '/gestao/dashboard',
      'Comercial': '/comercial/dashboard',
      'Supervisor': '/supervisor/dashboard',
      'CS': '/cs/dashboard',
      'Cliente': '/cliente/dashboard'
    };
    
    const dashboard = profileDashboards[user?.perfil] || '/';
    return <Navigate to={dashboard} replace />;
  }

  return children;
};

export default ProtectedRoute;
