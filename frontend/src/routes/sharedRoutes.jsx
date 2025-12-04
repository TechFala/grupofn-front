// Rotas compartilhadas (disponíveis para todos os perfis autenticados)
import React from 'react';
import PerfilUsuarioPage from '../pages/Shared/PerfilUsuarioPage';
import BuscaGlobalPage from '../pages/Shared/BuscaGlobalPage';
import ConfiguracoesPage from '../pages/Shared/ConfiguracoesPage';

export const sharedRoutes = [
  {
    path: '/perfil',
    element: <PerfilUsuarioPage />
  },
  {
    path: '/busca',
    element: <BuscaGlobalPage />
  },
  {
    path: '/configuracoes',
    element: <ConfiguracoesPage />
  }
];

