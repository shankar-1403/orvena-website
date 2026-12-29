import { Outlet, ScrollRestoration } from 'react-router';
import Header from './Header.jsx';
import Footer from './Footer.jsx';

/* A page opened directly has the key "default" whatever its address, so remember those by address */
const scrollKey = ({ key, pathname, hash }) => (key === 'default' ? pathname + hash : key);

/* Shared by every page */
export default function Layout() {
  return (
    <>
      <a href="#main" className="absolute -left-[999px] z-50 bg-white p-2.5 focus:left-4 focus:top-4">Skip to content</a>
      <Header />
      <Outlet />
      <Footer />
      <ScrollRestoration getKey={scrollKey} />
    </>
  );
}
