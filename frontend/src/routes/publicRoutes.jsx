// Rotas públicas (não requerem autenticação)
import React from 'react';
import HomePage from '../pages/Public/HomePage';
import SimulacaoPage from '../pages/Public/SimulacaoPage';
import ResultadoSimulacaoPage from '../pages/Public/ResultadoSimulacaoPage';
import ContatoPage from '../pages/Public/ContatoPage';
import TreinamentosPublicPage from '../pages/Public/TreinamentosPublicPage';
import VideoPublicPage from '../pages/Public/VideoPublicPage';
import ArtigoPublicPage from '../pages/Public/ArtigoPublicPage';
import ServicosPage from '../pages/Public/ServicosPage';
import ConsultoriaPage from '../pages/Public/ConsultoriaPage';
import BPOsPage from '../pages/Public/BPOsPage';
import RHPage from '../pages/Public/RHPage';
import BPOEstrategicoPage from '../pages/Public/BPOEstrategicoPage';
import BPOFinanceiroPage from '../pages/Public/BPOFinanceiroPage';
import ClickOnPage from '../pages/Public/ClickOnPage';
import ContabilidadePage from '../pages/Public/ContabilidadePage';
import ComunidadeFNPage from '../pages/Public/ComunidadeFNPage';
import ChecklistOnboardingPage from '../pages/Public/ChecklistOnboardingPage';

export const publicRoutes = [
  {
    path: '/',
    element: <HomePage />
  },
  {
    path: '/simulacao',
    element: <SimulacaoPage />
  },
  {
    path: '/simulacao/resultado',
    element: <ResultadoSimulacaoPage />
  },
  {
    path: '/contato',
    element: <ContatoPage />
  },
  {
    path: '/treinamentos',
    element: <TreinamentosPublicPage />
  },
  {
    path: '/treinamentos/video/:id',
    element: <VideoPublicPage />
  },
  {
    path: '/treinamentos/artigo/:id',
    element: <ArtigoPublicPage />
  },
  {
    path: '/servicos',
    element: <ServicosPage />
  },
  {
    path: '/servicos/consultoria',
    element: <ConsultoriaPage />
  },
  {
    path: '/servicos/bpos',
    element: <BPOsPage />
  },
  {
    path: '/servicos/rh',
    element: <RHPage />
  },
  {
    path: '/servicos/bpo-estrategico',
    element: <BPOEstrategicoPage />
  },
  {
    path: '/servicos/bpo-financeiro',
    element: <BPOFinanceiroPage />
  },
  {
    path: '/servicos/clickon',
    element: <ClickOnPage />
  },
  {
    path: '/servicos/contabilidade',
    element: <ContabilidadePage />
  },
  {
    path: '/servicos/comunidade-fn',
    element: <ComunidadeFNPage />
  },
  {
    path: '/checklist-onboarding',
    element: <ChecklistOnboardingPage />
  }
];

