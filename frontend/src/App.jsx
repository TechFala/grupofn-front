import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ToastProvider } from './contexts/ToastContext';
import Layout from './components/Layout/Layout';
import ProtectedRoute from './components/Layout/ProtectedRoute';
import ToastContainer from './components/Toast/ToastContainer';
import { getMenuByProfile } from './config/menus';
import {
  publicRoutes,
  authRoutes,
  adminRoutes,
  gestaoRoutes,
  comercialRoutes,
  supervisorRoutes,
  csRoutes,
  clienteRoutes,
  sharedRoutes
} from './routes';
import './styles/global.css';

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <Router>
        <Routes>
          {/* Rotas Públicas */}
          {publicRoutes.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}

          {/* Rotas de Autenticação */}
          {authRoutes.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}

          {/* Rotas Administrador */}
          {adminRoutes.map((route) => (
            <Route
              key={route.path}
              path={route.path}
              element={
                <ProtectedRoute requiredProfile="Admin">
                  <Layout menuItems={getMenuByProfile('Admin')}>
                    {route.element}
                  </Layout>
                </ProtectedRoute>
              }
            />
          ))}

          {/* Rotas Gestão */}
          {gestaoRoutes.map((route) => (
            <Route
              key={route.path}
              path={route.path}
              element={
                <ProtectedRoute requiredProfile="Gestão">
                  <Layout menuItems={getMenuByProfile('Gestão')}>
                    {route.element}
                  </Layout>
                </ProtectedRoute>
              }
            />
          ))}

          {/* Rotas Comercial */}
          {comercialRoutes.map((route) => (
            <Route
              key={route.path}
              path={route.path}
              element={
                <ProtectedRoute requiredProfile="Comercial">
                  <Layout menuItems={getMenuByProfile('Comercial')}>
                    {route.element}
                  </Layout>
                </ProtectedRoute>
              }
            />
          ))}

          {/* Rotas Supervisor */}
          {supervisorRoutes.map((route) => (
            <Route
              key={route.path}
              path={route.path}
              element={
                <ProtectedRoute requiredProfile="Supervisor">
                  <Layout menuItems={getMenuByProfile('Supervisor')}>
                    {route.element}
                  </Layout>
                </ProtectedRoute>
              }
            />
          ))}

          {/* Rotas CS */}
          {csRoutes.map((route) => (
            <Route
              key={route.path}
              path={route.path}
              element={
                <ProtectedRoute requiredProfile="CS">
                  <Layout menuItems={getMenuByProfile('CS')}>
                    {route.element}
                  </Layout>
                </ProtectedRoute>
              }
            />
          ))}

          {/* Rotas Cliente */}
          {clienteRoutes.map((route) => (
            <Route
              key={route.path}
              path={route.path}
              element={
                <ProtectedRoute requiredProfile="Cliente">
                  <Layout menuItems={getMenuByProfile('Cliente')}>
                    {route.element}
                  </Layout>
                </ProtectedRoute>
              }
            />
          ))}

          {/* Rotas Compartilhadas (todos os perfis autenticados) */}
          {sharedRoutes.map((route) => (
            <Route
              key={route.path}
              path={route.path}
              element={
                <ProtectedRoute>
                  <Layout menuItems={getMenuByProfile('Admin')}>
                    {route.element}
                  </Layout>
                </ProtectedRoute>
              }
            />
          ))}

          {/* Rota padrão - redireciona para home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer />
      </Router>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
