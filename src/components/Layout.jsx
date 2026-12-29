import { useEffect } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router';
import Header from './Header.jsx';
import Footer from './Footer.jsx';

/* A page opened directly has the key "default" whatever its address, so remember those by address */
const scrollKey = ({ key, pathname, hash }) => (key === 'default' ? pathname + hash : key);

/* Content marked data-reveal rises into place the first time it scrolls into view */
function useReveal(pathname) {
  useEffect(() => {
    const seen = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.setAttribute('data-in', ''); // an attribute React does not manage, so re-renders keep it
        seen.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    const watch = () => document.querySelectorAll('[data-reveal]:not([data-in])').forEach(el => seen.observe(el));
    watch();
    /* Pick up anything drawn after the first paint */
    const later = new MutationObserver(watch);
    later.observe(document.getElementById('root'), { childList: true, subtree: true });
    return () => { seen.disconnect(); later.disconnect(); };
  }, [pathname]);
}

/* Shared by every page */
export default function Layout() {
  const { pathname } = useLocation();
  useReveal(pathname);
  return (
    <>
      <a href="#main" className="absolute -left-[999px] z-50 rounded-lg bg-white p-2.5 focus:left-4 focus:top-4">Skip to content</a>
      <Header />
      <Outlet />
      <Footer />
      <ScrollRestoration getKey={scrollKey} />
    </>
  );
}
