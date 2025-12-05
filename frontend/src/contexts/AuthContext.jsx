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

  // Verificar autenticação ao montar e sempre que necessário
  useEffect(() => {
    const checkAuth = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('directus_token');
        const savedUser = localStorage.getItem('mock_user');
        
        console.log('🔍 Verificando autenticação...', { token: token ? 'existe' : 'não existe', savedUser: savedUser ? 'existe' : 'não existe' });
        
        if (token && token.startsWith('mock-token-')) {
          // MODO TEMPORÁRIO: Se for token mockado, restaurar usuário do localStorage
          if (savedUser) {
            try {
              const user = JSON.parse(savedUser);
              setUser(user);
              setIsAuthenticated(true);
              console.log('✅ Usuário restaurado do localStorage:', user);
            } catch (parseError) {
              console.error('❌ Erro ao fazer parse do usuário salvo:', parseError);
              // Limpar dados inválidos
              localStorage.removeItem('directus_token');
              localStorage.removeItem('mock_user');
              setUser(null);
              setIsAuthenticated(false);
            }
          } else {
            console.warn('⚠️ Token mockado encontrado mas usuário não salvo');
            // Tentar recriar usuário do token
            const email = token.replace('mock-token-', '');
            const emailToProfile = {
              'admin@grupofn.com': { perfil: 'Admin', nome: 'Administrador' },
              'gestao@grupofn.com': { perfil: 'Gestão', nome: 'Gestão' },
              'comercial@grupofn.com': { perfil: 'Comercial', nome: 'Comercial' },
              'supervisor@grupofn.com': { perfil: 'Supervisor', nome: 'Supervisor' },
              'cs@grupofn.com': { perfil: 'CS', nome: 'Sucesso do Cliente' },
              'cliente@grupofn.com': { perfil: 'Cliente', nome: 'Cliente' },
            };
            const userData = emailToProfile[email.toLowerCase()] || { perfil: 'Cliente', nome: 'Cliente' };
            const mockUser = {
              id: `user-${email.toLowerCase().replace('@', '-').replace(/\./g, '-')}`,
              nome: userData.nome,
              email: email,
              perfil: userData.perfil
            };
            localStorage.setItem('mock_user', JSON.stringify(mockUser));
            setUser(mockUser);
            setIsAuthenticated(true);
            console.log('✅ Usuário recriado do token:', mockUser);
          }
        } else if (token) {
          // Token real do Directus - tentar validar
          try {
            const response = await authService.me();
            if (response?.data?.data) {
              const userData = response.data.data;
              const user = {
                id: userData.id,
                nome: `${userData.first_name || ''} ${userData.last_name || ''}`.trim() || userData.email,
                email: userData.email,
                perfil: userData.role?.name || 'Cliente'
              };
              setUser(user);
              setIsAuthenticated(true);
              console.log('✅ Usuário autenticado via Directus:', user);
            }
          } catch (error) {
            console.error('❌ Erro ao validar token:', error);
            // Token inválido - limpar
            localStorage.removeItem('directus_token');
            localStorage.removeItem('directus_refresh_token');
            setUser(null);
            setIsAuthenticated(false);
          }
        } else {
          console.log('ℹ️ Nenhum token encontrado');
          setUser(null);
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.error('❌ Erro ao verificar autenticação:', error);
        setUser(null);
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []); // Executar ao montar o componente

  const login = async (email, password) => {
    // MODO TEMPORÁRIO: Login apenas com email (sem senha) para demonstração
    // Mapeia o email para o perfil do usuário
    
    // Mapeamento de emails para perfis
    const emailToProfile = {
      'admin@grupofn.com': { perfil: 'Admin', nome: 'Administrador' },
      'gestao@grupofn.com': { perfil: 'Gestão', nome: 'Gestão' },
      'comercial@grupofn.com': { perfil: 'Comercial', nome: 'Comercial' },
      'supervisor@grupofn.com': { perfil: 'Supervisor', nome: 'Supervisor' },
      'cs@grupofn.com': { perfil: 'CS', nome: 'Sucesso do Cliente' },
      'cliente@grupofn.com': { perfil: 'Cliente', nome: 'Cliente' },
    };
    
    // Verificar se o email está no mapeamento
    const userData = emailToProfile[email.toLowerCase()];
    
    if (!userData) {
      // Se não estiver no mapeamento, usar padrão baseado no domínio ou Admin
      const domain = email.split('@')[1];
      if (domain === 'grupofn.com') {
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

