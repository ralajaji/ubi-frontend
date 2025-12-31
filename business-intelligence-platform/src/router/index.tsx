import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';
import LandingPage from '@/pages/LandingPage';
import TrademarksAppealsPage from '@/pages/TrademarksAppealsPage';
import OngoingAppealsPage from '@/pages/OngoingAppealsPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <LandingPage />,
      },
      {
        path: 'trademarks-appeals',
        element: <TrademarksAppealsPage />,
      },
      {
        path: 'trademarks-appeals/ongoing',
        element: <OngoingAppealsPage />,
      },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}

export default router;
