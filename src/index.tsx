import React from 'react';
import ReactDOM from 'react-dom/client';
// import App from './App.tsx';
import { createRouter, RouterProvider } from '@tanstack/react-router';

import { routeTree } from './routeTree.gen.ts';

// Create a new router instance
const router = createRouter({ routeTree })

// Register the router instance for complete type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
