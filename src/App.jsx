import { createBrowserRouter, Navigate, RouterProvider } from 'react-router';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Audience from './pages/Audience.jsx';
import NotFound from './pages/NotFound.jsx';
import { PATHS } from './data/content.js';
import { MOVED } from './data/meta.js';

/* One page per audience: /family, /doctor, /chemist, /lab, /corporate */
const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      ...PATHS.map(path => ({ path: path.id, element: <Audience key={path.id} path={path} /> })),
      ...Object.entries(MOVED).map(([from, to]) => ({ path: from, element: <Navigate to={`/${to}`} replace /> })),
      { path: '*', element: <NotFound /> }
    ]
  }
]);

export default function App() {
  return <RouterProvider router={router} />;
}
