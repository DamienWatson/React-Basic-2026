import { createRootRoute, Outlet } from '@tanstack/react-router';
import Header from '../components/layout/header.tsx';
import Layout from '../components/layout/layout.tsx';

export const Route = createRootRoute({
  component: () => (
    <>
      <Header />

      <Layout>
        <Outlet />
      </Layout>
    </>
  ),
});
