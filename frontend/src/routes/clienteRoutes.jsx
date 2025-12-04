// Rotas do perfil Cliente
import React from 'react';
import DashboardClientePage from '../pages/Cliente/DashboardClientePage';
import OnboardingInicialPage from '../pages/Cliente/OnboardingInicialPage';
import FechamentoDetalhesPage from '../pages/Cliente/FechamentoDetalhesPage';
import UploadDocumentosPage from '../pages/Cliente/UploadDocumentosPage';
import UploadNaoRecorrentePage from '../pages/Cliente/UploadNaoRecorrentePage';
import EntregaNaoRecorrentePage from '../pages/Cliente/EntregaNaoRecorrentePage';
import TreinamentosClientePage from '../pages/Cliente/TreinamentosClientePage';
import VideoClientePage from '../pages/Cliente/VideoClientePage';
import ArtigoClientePage from '../pages/Cliente/ArtigoClientePage';
import HistoricoOnboardingPage from '../pages/Cliente/HistoricoOnboardingPage';
import SimulacaoClientePage from '../pages/Cliente/SimulacaoClientePage';
import ResultadoSimulacaoClientePage from '../pages/Cliente/ResultadoSimulacaoClientePage';
import TutorialPrimeiroAcessoPage from '../pages/Cliente/TutorialPrimeiroAcessoPage';
import NotificacoesClientePage from '../pages/Cliente/NotificacoesClientePage';
import ServicosClientePage from '../pages/Cliente/ServicosClientePage';
import ContatoCSPage from '../pages/Cliente/ContatoCSPage';
import AcessoSistemasPage from '../pages/Cliente/AcessoSistemasPage';

export const clienteRoutes = [
  {
    path: '/cliente/dashboard',
    element: <DashboardClientePage />
  },
  {
    path: '/cliente/onboarding',
    element: <OnboardingInicialPage />
  },
  {
    path: '/cliente/onboarding/fechamento/:id',
    element: <FechamentoDetalhesPage />
  },
  {
    path: '/cliente/upload-documentos',
    element: <UploadDocumentosPage />
  },
  {
    path: '/cliente/upload-nao-recorrente',
    element: <UploadNaoRecorrentePage />
  },
  {
    path: '/cliente/entrega-nao-recorrente',
    element: <EntregaNaoRecorrentePage />
  },
  {
    path: '/cliente/treinamentos',
    element: <TreinamentosClientePage />
  },
  {
    path: '/cliente/treinamentos/video/:id',
    element: <VideoClientePage />
  },
  {
    path: '/cliente/treinamentos/artigo/:id',
    element: <ArtigoClientePage />
  },
  {
    path: '/cliente/historico',
    element: <HistoricoOnboardingPage />
  },
  {
    path: '/cliente/simulacao',
    element: <SimulacaoClientePage />
  },
  {
    path: '/cliente/simulacao/resultado',
    element: <ResultadoSimulacaoClientePage />
  },
  {
    path: '/cliente/tutorial',
    element: <TutorialPrimeiroAcessoPage />
  },
  {
    path: '/cliente/notificacoes',
    element: <NotificacoesClientePage />
  },
  {
    path: '/cliente/servicos',
    element: <ServicosClientePage />
  },
  {
    path: '/cliente/contato-cs',
    element: <ContatoCSPage />
  },
  {
    path: '/cliente/acesso-sistemas',
    element: <AcessoSistemasPage />
  }
];

