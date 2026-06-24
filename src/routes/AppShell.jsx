import { Suspense } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import BlankLayout from '../layouts/BlankLayout';
import MainLayout from '../layouts/MainLayout';
import TopNavLayout from '../layouts/TopNavLayout';
import { pageComponents, routeRegistry } from '../pages/generated';
import PageLoader from './PageLoader';

const layoutMap = {
  main: MainLayout,
  topnav: TopNavLayout,
  blank: BlankLayout,
  landing: BlankLayout,
};

const defaultRoute =
  routeRegistry.find((route) => route.path === '/dashboards/dashboard_1') ?? routeRegistry[0];

function findRoute(pathname) {
  return routeRegistry.find((route) => route.path === pathname) ?? defaultRoute;
}

export default function AppShell() {
  const location = useLocation();
  const pathname = location.pathname;

  if (pathname === '/' || pathname === '') {
    return <Navigate to={defaultRoute.path} replace />;
  }

  const route = findRoute(pathname);
  const Layout = layoutMap[route.layout] ?? MainLayout;
  const Page = pageComponents[route.name];

  if (!Page) {
    return (
      <MainLayout route={route}>
        <div className="wrapper wrapper-content">
          <div className="alert alert-danger">View not found: {route.name}</div>
        </div>
      </MainLayout>
    );
  }

  return (
    <Layout route={route}>
      <Suspense fallback={<PageLoader />}>
        <Page key={route.path} />
      </Suspense>
    </Layout>
  );
}
