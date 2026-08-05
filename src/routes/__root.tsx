import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import Header from '../components/layout/header.tsx'
// import { TanStackRouterDevtools } from '@tanstack/router-devtools'

export const Route = createRootRoute({
  component: () => (
    <>
      <Header />

      <main>
        <Outlet />
      </main>
      {/* <TanStackRouterDevtools /> */}
    </>
  ),
})