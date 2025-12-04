// Rotas do perfil Sucesso do Cliente (CS)
import React from 'react';
import DashboardCSPage from '../pages/SucessoCliente/DashboardCSPage';
import EmpresasCSPage from '../pages/SucessoCliente/EmpresasCSPage';
import ClienteDetalhesCSPage from '../pages/SucessoCliente/ClienteDetalhesCSPage';
import DashboardClienteCSPage from '../pages/SucessoCliente/DashboardClienteCSPage';
import PesquisasListPage from '../pages/SucessoCliente/PesquisasListPage';
import PesquisaSatisfacaoFormPage from '../pages/SucessoCliente/PesquisaSatisfacaoFormPage';
import RespostasPesquisaPage from '../pages/SucessoCliente/RespostasPesquisaPage';
import RelacionamentoFormPage from '../pages/SucessoCliente/RelacionamentoFormPage';
import ExportarRelatorioPage from '../pages/SucessoCliente/ExportarRelatorioPage';

export const csRoutes = [
  {
    path: '/cs/dashboard',
    element: <DashboardCSPage />
  },
  {
    path: '/cs/empresas',
    element: <EmpresasCSPage />
  },
  {
    path: '/cs/clientes/:id',
    element: <ClienteDetalhesCSPage />
  },
  {
    path: '/cs/clientes/:id/dashboard',
    element: <DashboardClienteCSPage />
  },
  {
    path: '/cs/pesquisas',
    element: <PesquisasListPage />
  },
  {
    path: '/cs/pesquisas/novo',
    element: <PesquisaSatisfacaoFormPage />
  },
  {
    path: '/cs/pesquisas/:id',
    element: <PesquisaSatisfacaoFormPage />
  },
  {
    path: '/cs/pesquisas/:id/respostas',
    element: <RespostasPesquisaPage />
  },
  {
    path: '/cs/clientes/:id/relacionamento',
    element: <RelacionamentoFormPage />
  },
  {
    path: '/cs/relatorios/exportar',
    element: <ExportarRelatorioPage />
  }
];

