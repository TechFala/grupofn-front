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
      
      if (token) {
        try {
          // Verificar se o token ainda é válido e buscar dados do usuário
          const response = await authService.me();
          const userData = response.data.data;
          
          // Buscar nome do role se necessário
          let perfil = 'Cliente';
          if (userData.role) {
            // Se role é um objeto com name, usar diretamente
            if (typeof userData.role === 'object' && userData.role.name) {
              perfil = userData.role.name;
            } else if (typeof userData.role === 'string') {
              // Se role é apenas o ID, precisamos buscar o nome (por enquanto usar ID)
              perfil = userData.role;
            }
          }
          
          // Mapear dados do Directus para o formato esperado
          const mappedUser = {
            id: userData.id,
            nome: userData.first_name && userData.last_name 
              ? `${userData.first_name} ${userData.last_name}`.trim()
              : userData.email || 'Usuário',
            email: userData.email,
            perfil: perfil
          };
          
          setUser(mappedUser);
          setIsAuthenticated(true);
        } catch (error) {
          // Token inválido ou expirado
          console.error('Token inválido ou expirado:', error);
          // Limpar tokens apenas se for erro 401 (não autorizado)
          if (error.response?.status === 401) {
            localStorage.removeItem('directus_token');
            localStorage.removeItem('directus_refresh_token');
            setUser(null);
            setIsAuthenticated(false);
          } else {
            // Outros erros (rede, etc) - manter token mas não autenticar
            setUser(null);
            setIsAuthenticated(false);
          }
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
    try {
      const response = await authService.login(email, password);
      const { access_token, refresh_token, expires } = response.data.data;
      
      // Salvar tokens
      localStorage.setItem('directus_token', access_token);
      if (refresh_token) {
        localStorage.setItem('directus_refresh_token', refresh_token);
      }
      
      // Buscar dados do usuário
      const userResponse = await authService.me();
      const userData = userResponse.data.data;
      
      // Buscar nome do role se necessário
      let perfil = 'Cliente';
      if (userData.role) {
        // Se role é um objeto com name, usar diretamente
        if (typeof userData.role === 'object' && userData.role.name) {
          perfil = userData.role.name;
        } else if (typeof userData.role === 'string') {
          // Se role é apenas o ID, precisamos buscar o nome (por enquanto usar ID)
          perfil = userData.role;
        }
      }
      
      // Mapear dados do Directus para o formato esperado
      const mappedUser = {
        id: userData.id,
        nome: userData.first_name && userData.last_name 
          ? `${userData.first_name} ${userData.last_name}`.trim()
          : userData.email || 'Usuário',
        email: userData.email,
        perfil: perfil
      };
      
      setUser(mappedUser);
      setIsAuthenticated(true);
      
      return { success: true, user: mappedUser };
    } catch (error) {
      console.error('Erro ao fazer login:', error);
      return { 
        success: false, 
        error: error.response?.data?.errors?.[0]?.message || 'E-mail ou senha incorretos' 
      };
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    } finally {
      localStorage.removeItem('directus_token');
      localStorage.removeItem('directus_refresh_token');
      setUser(null);
      setIsAuthenticated(false);
    }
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

