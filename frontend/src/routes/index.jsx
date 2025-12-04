// Arquivo central que exporta todas as rotas organizadas
import { publicRoutes } from './publicRoutes';
import { authRoutes } from './authRoutes';
import { adminRoutes } from './adminRoutes';
import { gestaoRoutes } from './gestaoRoutes';
import { comercialRoutes } from './comercialRoutes';
import { supervisorRoutes } from './supervisorRoutes';
import { csRoutes } from './csRoutes';
import { clienteRoutes } from './clienteRoutes';
import { sharedRoutes } from './sharedRoutes';

// Agrupa todas as rotas por categoria
export const allRoutes = {
  public: publicRoutes,
  auth: authRoutes,
  admin: adminRoutes,
  gestao: gestaoRoutes,
  comercial: comercialRoutes,
  supervisor: supervisorRoutes,
  cs: csRoutes,
  cliente: clienteRoutes,
  shared: sharedRoutes
};

// Exporta arrays individuais
export {
  publicRoutes,
  authRoutes,
  adminRoutes,
  gestaoRoutes,
  comercialRoutes,
  supervisorRoutes,
  csRoutes,
  clienteRoutes,
  sharedRoutes
};

// Função helper para obter rotas baseado no perfil
export const getRoutesByProfile = (profile) => {
  const profileRoutes = {
    'Admin': adminRoutes,
    'Gestão': gestaoRoutes,
    'Comercial': comercialRoutes,
    'Supervisor': supervisorRoutes,
    'CS': csRoutes,
    'Cliente': clienteRoutes
  };
  
  return profileRoutes[profile] || [];
};

