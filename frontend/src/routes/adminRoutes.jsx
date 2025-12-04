// Rotas do perfil Administrador
import React from 'react';
import DashboardPage from '../pages/Admin/DashboardPage';
import UsuariosListPage from '../pages/Admin/UsuariosListPage';
import UsuarioFormPage from '../pages/Admin/UsuarioFormPage';
import ClientesListPage from '../pages/Admin/ClientesListPage';
import ClienteFormPage from '../pages/Admin/ClienteFormPage';
import ClienteDetalhesPage from '../pages/Admin/ClienteDetalhesPage';
import ProspectsListPage from '../pages/Admin/ProspectsListPage';
import ProspectFormPage from '../pages/Admin/ProspectFormPage';
import EmpresasListPage from '../pages/Admin/EmpresasListPage';
import QuestionariosListPage from '../pages/Admin/QuestionariosListPage';
import QuestionarioFormPage from '../pages/Admin/QuestionarioFormPage';
import QuestionarioDetalhesPage from '../pages/Admin/QuestionarioDetalhesPage';
import PerguntaFormPage from '../pages/Admin/PerguntaFormPage';
import PlanosListPage from '../pages/Admin/PlanosListPage';
import PlanoFormPage from '../pages/Admin/PlanoFormPage';
import PlanoDetalhesPage from '../pages/Admin/PlanoDetalhesPage';
import AuditoriaPage from '../pages/Admin/AuditoriaPage';
import AuditoriaDetalhesPage from '../pages/Admin/AuditoriaDetalhesPage';

export const adminRoutes = [
  {
    path: '/admin/dashboard',
    element: <DashboardPage />
  },
  {
    path: '/admin/usuarios',
    element: <UsuariosListPage />
  },
  {
    path: '/admin/usuarios/novo',
    element: <UsuarioFormPage />
  },
  {
    path: '/admin/usuarios/:id',
    element: <UsuarioFormPage />
  },
  {
    path: '/admin/clientes',
    element: <ClientesListPage />
  },
  {
    path: '/admin/clientes/novo',
    element: <ClienteFormPage />
  },
  {
    path: '/admin/clientes/:id',
    element: <ClienteFormPage />
  },
  {
    path: '/admin/clientes/:id/detalhes',
    element: <ClienteDetalhesPage />
  },
  {
    path: '/admin/prospects',
    element: <ProspectsListPage />
  },
  {
    path: '/admin/prospects/novo',
    element: <ProspectFormPage />
  },
  {
    path: '/admin/prospects/:id',
    element: <ProspectFormPage />
  },
  {
    path: '/admin/empresas',
    element: <EmpresasListPage />
  },
  {
    path: '/admin/questionarios',
    element: <QuestionariosListPage />
  },
  {
    path: '/admin/questionarios/novo',
    element: <QuestionarioFormPage />
  },
  {
    path: '/admin/questionarios/:id',
    element: <QuestionarioFormPage />
  },
  {
    path: '/admin/questionarios/:id/detalhes',
    element: <QuestionarioDetalhesPage />
  },
  {
    path: '/admin/questionarios/:questionarioId/perguntas/novo',
    element: <PerguntaFormPage />
  },
  {
    path: '/admin/questionarios/:questionarioId/perguntas/:id',
    element: <PerguntaFormPage />
  },
  {
    path: '/admin/planos',
    element: <PlanosListPage />
  },
  {
    path: '/admin/planos/novo',
    element: <PlanoFormPage />
  },
  {
    path: '/admin/planos/:id',
    element: <PlanoFormPage />
  },
  {
    path: '/admin/planos/:id/detalhes',
    element: <PlanoDetalhesPage />
  },
  {
    path: '/admin/auditoria',
    element: <AuditoriaPage />
  },
  {
    path: '/admin/auditoria/:id',
    element: <AuditoriaDetalhesPage />
  },
];

