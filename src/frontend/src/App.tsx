import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import BirthdayGreetingPage from './pages/BirthdayGreetingPage';
import PollPage from './pages/PollPage';
import FloralLayout from './components/FloralLayout';

const rootRoute = createRootRoute({
  component: FloralLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: BirthdayGreetingPage,
});

const pollRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/poll',
  component: PollPage,
});

const routeTree = rootRoute.addChildren([indexRoute, pollRoute]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
