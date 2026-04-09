import { ConfigProvider, App as AntdApp, Spin, theme as antdTheme } from 'antd';
import { Suspense, lazy, useMemo } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider, useThemeContext } from './contexts/ThemeContext';
import AuthGuard from './router/AuthGuard';
import { buildRouteAliases, flattenRouteTree, renderRouteElement, routeTree } from './router/routes';

const AdminLayout = lazy(() => import('./layouts/AdminLayout'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function RouteFallback() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Spin size="large" />
    </div>
  );
}

function AppShell() {
  const { mode, primaryColor } = useThemeContext();
  const pages = useMemo(() => flattenRouteTree(routeTree), []);
  const routeAliases = useMemo(() => buildRouteAliases(routeTree), []);

  return (
    <ConfigProvider
      theme={{
        algorithm: mode === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
        token: {
          colorPrimary: primaryColor,
          borderRadius: 12,
        },
      }}
    >
      <AntdApp>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/"
              element={
                <AuthGuard>
                  <AdminLayout />
                </AuthGuard>
              }
            >
              <Route index element={<Navigate to="/dashboard/workplace" replace />} />
              {routeAliases.map((alias) => (
                <Route key={alias.path} path={alias.path} element={<Navigate to={alias.to} replace />} />
              ))}
              {pages.map((route) => (
                <Route key={route.fullPath} path={route.path} element={renderRouteElement(route)} />
              ))}
            </Route>
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </AntdApp>
    </ConfigProvider>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </ThemeProvider>
  );
}