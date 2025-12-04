// Rotas do perfil Gestão
import React from 'react';
import DashboardGestaoPage from '../pages/Gestao/DashboardGestaoPage';
import ProspectsListPage from '../pages/Gestao/ProspectsListPage';
import ClientesListPage from '../pages/Gestao/ClientesListPage';
import EmpresasListPage from '../pages/Gestao/EmpresasListPage';
import PlanosListPage from '../pages/Gestao/PlanosListPage';
import PlanosEdicaoPage from '../pages/Gestao/PlanosEdicaoPage';
import NotificacoesListPage from '../pages/Gestao/NotificacoesListPage';
import NotificacaoFormPage from '../pages/Gestao/NotificacaoFormPage';
import RelatorioNotificacoesPage from '../pages/Gestao/RelatorioNotificacoesPage';
import VideosListPage from '../pages/Gestao/VideosListPage';
import VideoFormPage from '../pages/Gestao/VideoFormPage';
import ArtigosListPage from '../pages/Gestao/ArtigosListPage';
import ArtigoFormPage from '../pages/Gestao/ArtigoFormPage';
import FAQsListPage from '../pages/Gestao/FAQsListPage';
import FAQFormPage from '../pages/Gestao/FAQFormPage';
import SlidesListPage from '../pages/Gestao/SlidesListPage';
import SlideFormPage from '../pages/Gestao/SlideFormPage';
import ComentariosGestaoPage from '../pages/Gestao/ComentariosGestaoPage';
import TreinamentosGestaoPage from '../pages/Gestao/TreinamentosGestaoPage';
import ServicosListPage from '../pages/Gestao/ServicosListPage';
import ServicoFormPage from '../pages/Gestao/ServicoFormPage';
import SobreNosPage from '../pages/Gestao/SobreNosPage';
import ConfiguracaoSimulacaoPage from '../pages/Gestao/ConfiguracaoSimulacaoPage';

export const gestaoRoutes = [
  {
    path: '/gestao/dashboard',
    element: <DashboardGestaoPage />
  },
  {
    path: '/gestao/prospects',
    element: <ProspectsListPage />
  },
  {
    path: '/gestao/clientes',
    element: <ClientesListPage />
  },
  {
    path: '/gestao/empresas',
    element: <EmpresasListPage />
  },
  {
    path: '/gestao/planos',
    element: <PlanosListPage />
  },
  {
    path: '/gestao/planos/:id/editar',
    element: <PlanosEdicaoPage />
  },
  {
    path: '/gestao/notificacoes',
    element: <NotificacoesListPage />
  },
  {
    path: '/gestao/notificacoes/novo',
    element: <NotificacaoFormPage />
  },
  {
    path: '/gestao/notificacoes/:id',
    element: <NotificacaoFormPage />
  },
  {
    path: '/gestao/notificacoes/relatorio',
    element: <RelatorioNotificacoesPage />
  },
  {
    path: '/gestao/videos',
    element: <VideosListPage />
  },
  {
    path: '/gestao/videos/novo',
    element: <VideoFormPage />
  },
  {
    path: '/gestao/videos/:id',
    element: <VideoFormPage />
  },
  {
    path: '/gestao/artigos',
    element: <ArtigosListPage />
  },
  {
    path: '/gestao/artigos/novo',
    element: <ArtigoFormPage />
  },
  {
    path: '/gestao/artigos/:id',
    element: <ArtigoFormPage />
  },
  {
    path: '/gestao/faqs',
    element: <FAQsListPage />
  },
  {
    path: '/gestao/faqs/novo',
    element: <FAQFormPage />
  },
  {
    path: '/gestao/faqs/:id',
    element: <FAQFormPage />
  },
  {
    path: '/gestao/slides',
    element: <SlidesListPage />
  },
  {
    path: '/gestao/slides/novo',
    element: <SlideFormPage />
  },
  {
    path: '/gestao/slides/:id',
    element: <SlideFormPage />
  },
  {
    path: '/gestao/comentarios',
    element: <ComentariosGestaoPage />
  },
  {
    path: '/gestao/treinamentos',
    element: <TreinamentosGestaoPage />
  },
  {
    path: '/gestao/servicos',
    element: <ServicosListPage />
  },
  {
    path: '/gestao/servicos/novo',
    element: <ServicoFormPage />
  },
  {
    path: '/gestao/servicos/:id',
    element: <ServicoFormPage />
  },
  {
    path: '/gestao/sobre-nos',
    element: <SobreNosPage />
  },
  {
    path: '/gestao/configuracao-simulacao',
    element: <ConfiguracaoSimulacaoPage />
  }
];

