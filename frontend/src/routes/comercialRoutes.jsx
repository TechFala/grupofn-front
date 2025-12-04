// Rotas do perfil Comercial
import React from 'react';
import DashboardComercialPage from '../pages/Comercial/DashboardComercialPage';
import ProspectsComercialPage from '../pages/Comercial/ProspectsComercialPage';
import ProspectDetalhesPage from '../pages/Comercial/ProspectDetalhesPage';
import ClientesComercialPage from '../pages/Comercial/ClientesComercialPage';
import ClienteDashboardComercialPage from '../pages/Comercial/ClienteDashboardComercialPage';
import ClienteDetalhesComercialPage from '../pages/Comercial/ClienteDetalhesComercialPage';
import SimulacaoComercialPage from '../pages/Comercial/SimulacaoComercialPage';
import SimulacoesListPage from '../pages/Comercial/SimulacoesListPage';
import SimulacaoDetalhesPage from '../pages/Comercial/SimulacaoDetalhesPage';
import PreencherSimulacaoPage from '../pages/Comercial/PreencherSimulacaoPage';
import AtribuicaoLeadsPage from '../pages/Comercial/AtribuicaoLeadsPage';

export const comercialRoutes = [
  {
    path: '/comercial/dashboard',
    element: <DashboardComercialPage />
  },
  {
    path: '/comercial/prospects',
    element: <ProspectsComercialPage />
  },
  {
    path: '/comercial/prospects/:id',
    element: <ProspectDetalhesPage />
  },
  {
    path: '/comercial/clientes',
    element: <ClientesComercialPage />
  },
  {
    path: '/comercial/clientes/:id/dashboard',
    element: <ClienteDashboardComercialPage />
  },
  {
    path: '/comercial/clientes/:id',
    element: <ClienteDetalhesComercialPage />
  },
  {
    path: '/comercial/simulacao',
    element: <SimulacaoComercialPage />
  },
  {
    path: '/comercial/simulacoes',
    element: <SimulacoesListPage />
  },
  {
    path: '/comercial/simulacoes/:id',
    element: <SimulacaoDetalhesPage />
  },
  {
    path: '/comercial/prospects/:id/simulacao',
    element: <PreencherSimulacaoPage />
  },
  {
    path: '/comercial/atribuicao-leads',
    element: <AtribuicaoLeadsPage />
  }
];

