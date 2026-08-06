import { createRootRoute, Outlet } from '@tanstack/react-router';
import Header from '../components/layout/header.tsx';

export const Route = createRootRoute({
  component: () => (
    <>
      <Header />

      <main>
        <Outlet />
      </main>
    </>
  ),
});
