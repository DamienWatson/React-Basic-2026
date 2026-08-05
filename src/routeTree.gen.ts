import { lazyFn, lazyRouteComponent } from '@tanstack/react-router';

import { Route as rootRoute } from './routes/__root.tsx';
import { Route as IndexImport } from './routes/index.tsx';

const IndexRoute = IndexImport.update({
  path: '/',
  getParentRoute: () => rootRoute,
} as any);

declare module "@tanstack/react-router" {
  interface FileRoutesByPath {
    "/": {
      preLoaderRoute: typeof IndexImport
      parentRoute: typeof rootRoute
    }
  }
}

export const routeTree = rootRoute.addChildren([IndexRoute]);
