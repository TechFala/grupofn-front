// Rotas do perfil Supervisor
import React from 'react';
import SupervisorDashboardPage from '../pages/Supervisor/SupervisorDashboardPage';
import OnboardingListPage from '../pages/Supervisor/OnboardingListPage';
import OnboardingDetalhesPage from '../pages/Supervisor/OnboardingDetalhesPage';
import OnboardingGestaoPage from '../pages/Supervisor/OnboardingGestaoPage';
import CriarFechamentoPage from '../pages/Supervisor/CriarFechamentoPage';
import LinksUploadPage from '../pages/Supervisor/LinksUploadPage';
import LinkFormPage from '../pages/Supervisor/LinkFormPage';
import AprovacaoDocumentosPage from '../pages/Supervisor/AprovacaoDocumentosPage';
import MarcosEntregaPage from '../pages/Supervisor/MarcosEntregaPage';
import AtribuirCSPage from '../pages/Supervisor/AtribuirCSPage';
import DepoimentosListPage from '../pages/Supervisor/DepoimentosListPage';
import DepoimentoFormPage from '../pages/Supervisor/DepoimentoFormPage';
import ServicosDestaquePage from '../pages/Supervisor/ServicosDestaquePage';

export const supervisorRoutes = [
  {
    path: '/supervisor/dashboard',
    element: <SupervisorDashboardPage />
  },
  {
    path: '/supervisor/onboarding',
    element: <OnboardingListPage />
  },
  {
    path: '/supervisor/onboarding/:id',
    element: <OnboardingDetalhesPage />
  },
  {
    path: '/supervisor/onboarding/:id/gestao',
    element: <OnboardingGestaoPage />
  },
  {
    path: '/supervisor/onboarding/:id/fechamento/novo',
    element: <CriarFechamentoPage />
  },
  {
    path: '/supervisor/links-upload',
    element: <LinksUploadPage />
  },
  {
    path: '/supervisor/links-upload/novo',
    element: <LinkFormPage />
  },
  {
    path: '/supervisor/links-upload/:id',
    element: <LinkFormPage />
  },
  {
    path: '/supervisor/aprovacao-documentos',
    element: <AprovacaoDocumentosPage />
  },
  {
    path: '/supervisor/marcos-entrega',
    element: <MarcosEntregaPage />
  },
  {
    path: '/supervisor/atribuir-cs',
    element: <AtribuirCSPage />
  },
  {
    path: '/supervisor/depoimentos',
    element: <DepoimentosListPage />
  },
  {
    path: '/supervisor/depoimentos/novo',
    element: <DepoimentoFormPage />
  },
  {
    path: '/supervisor/depoimentos/:id',
    element: <DepoimentoFormPage />
  },
  {
    path: '/supervisor/servicos-destaque',
    element: <ServicosDestaquePage />
  }
];

