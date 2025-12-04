// Rotas de autenticação (não requerem autenticação, mas são específicas de auth)
import React from 'react';
import LoginPage from '../pages/Auth/LoginPage';
import RecuperarSenhaPage from '../pages/Auth/RecuperarSenhaPage';
import RedefinirSenhaPage from '../pages/Auth/RedefinirSenhaPage';
import PrimeiroAcessoPage from '../pages/Auth/PrimeiroAcessoPage';
import VerificacaoDuasEtapasPage from '../pages/Auth/VerificacaoDuasEtapasPage';

export const authRoutes = [
  {
    path: '/login',
    element: <LoginPage />
  },
  {
    path: '/recuperar-senha',
    element: <RecuperarSenhaPage />
  },
  {
    path: '/redefinir-senha/:token',
    element: <RedefinirSenhaPage />
  },
  {
    path: '/primeiro-acesso/:token',
    element: <PrimeiroAcessoPage />
  },
  {
    path: '/verificacao-duas-etapas',
    element: <VerificacaoDuasEtapasPage />
  }
];

