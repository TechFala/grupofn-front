import React, { createContext, useState, useContext, useEffect, useRef } from 'react';
import { authService } from '../services/api';

// Valor padrão do contexto (usado quando não há provider)
const AuthContext = createContext({
  user: null,
  isAuthenticated: false,
  loading: true,
  login: async () => ({ success: false, error: 'AuthProvider não encontrado' }),
  logout: async () => {}
});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const hasCheckedAuth = useRef(false);

  useEffect(() => {
    // Verificar autenticação apenas uma vez na montagem do componente
    // Usar ref para evitar múltiplas execuções mesmo se o componente for remontado
    if (hasCheckedAuth.current) {
      return;
    }

    const checkAuth = async () => {
      hasCheckedAuth.current = true;
      const token = localStorage.getItem('directus_token');
      
      if (token && token.startsWith('mock-token-')) {
        // MODO TEMPORÁRIO: Se for token mockado, restaurar usuário do localStorage
        try {
          const savedUser = localStorage.getItem('mock_user');
          if (savedUser) {
            const user = JSON.parse(savedUser);
            setUser(user);
            setIsAuthenticated(true);
          }
        } catch (error) {
          console.error('Erro ao restaurar usuário mockado:', error);
          localStorage.removeItem('directus_token');
          localStorage.removeItem('mock_user');
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };

    checkAuth();
  }, []); // Executar apenas uma vez na montagem

  const login = async (email, password) => {
    // MODO TEMPORÁRIO: Login apenas com email (sem senha) para demonstração
    // Mapeia o email para o perfil do usuário
    
    // Mapeamento de emails para perfis
    const emailToProfile = {
      'admin@gruponf.com': { perfil: 'Admin', nome: 'Administrador' },
      'gestao@gruponf.com': { perfil: 'Gestão', nome: 'Gestão' },
      'comercial@gruponf.com': { perfil: 'Comercial', nome: 'Comercial' },
      'supervisor@gruponf.com': { perfil: 'Supervisor', nome: 'Supervisor' },
      'cs@gruponf.com': { perfil: 'CS', nome: 'Sucesso do Cliente' },
      'cliente@gruponf.com': { perfil: 'Cliente', nome: 'Cliente' },
    };
    
    // Verificar se o email está no mapeamento
    const userData = emailToProfile[email.toLowerCase()];
    
    if (!userData) {
      // Se não estiver no mapeamento, usar padrão baseado no domínio ou Admin
      const domain = email.split('@')[1];
      if (domain === 'gruponf.com') {
        userData = { perfil: 'Admin', nome: 'Usuário' };
      } else {
        userData = { perfil: 'Cliente', nome: 'Cliente' };
      }
    }
    
    // Criar usuário mockado (sem autenticação real)
    const mockUser = {
      id: `user-${email.toLowerCase().replace('@', '-').replace('.', '-')}`,
      nome: userData.nome,
      email: email,
      perfil: userData.perfil
    };
    
    // Salvar token mockado e usuário para manter compatibilidade
    localStorage.setItem('directus_token', `mock-token-${email.toLowerCase()}`);
    localStorage.setItem('mock_user', JSON.stringify(mockUser));
    
    setUser(mockUser);
    setIsAuthenticated(true);
    
    console.log('✅ Login temporário (sem senha):', mockUser);
    
    return { success: true, user: mockUser };
  };

  const logout = async () => {
    // Limpar tokens e dados do usuário
    localStorage.removeItem('directus_token');
    localStorage.removeItem('directus_refresh_token');
    localStorage.removeItem('mock_user');
    setUser(null);
    setIsAuthenticated(false);
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    logout
  };

  // Sempre renderizar o provider, mesmo durante loading
  // O loading é tratado individualmente pelos componentes que precisam
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

