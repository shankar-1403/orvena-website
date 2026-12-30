import { Navigate, useLocation } from 'react-router';
import About, { Purpose } from '../components/About.jsx';
import Doors from '../components/Doors.jsx';
import Films from '../components/Films.jsx';
import { PATHS } from '../data/content.js';
import { MOVED, SITE } from '../data/meta.js';
import usePageMeta from '../lib/usePageMeta.js';

export default function Home() {
  const hash = useLocation().hash.slice(1);
  const id = MOVED[hash] ?? hash;
  usePageMeta(SITE);

  /* Links from the first version of the site (/#family) still work */
  if (id === 'second-opinion') return <Navigate to="/doctor#second-opinion" replace />;
  if (PATHS.some(p => p.id === id)) return <Navigate to={`/${id}`} replace />;

  return (
    <main id="main">
      <Doors />
      <About />
      <Purpose />
      <Films />
    </main>
  );
}
