import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { PATHS } from '../data/content.js';

/* A full-width bar: clear at the top of the page, frosted white once you scroll.
   Wide screens get text links (the current page is underlined); phones get a full-screen menu. */
export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  /* Close the menu after moving to another page, and let Escape close it */
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = e => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-30">
      {/* the bar's surface sits on its own layer, so the blur does not trap the phone menu */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 transition-[background-color,box-shadow] duration-500 ease-soft ${solid && !open ? 'bg-white/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl' : 'bg-transparent'}`}
      />

      <div className={`shell relative z-10 flex h-[76px] items-center justify-between gap-8 transition-colors duration-500 ${open ? 'text-white' : 'text-ink'}`}>
        <Link to="/" className="flex min-h-11 items-center">
          <img src={open ? '/img/logo_white.webp' : '/img/logo.webp'} alt="Orvena home" width="1100" height="280" className="h-[27px] w-auto max-w-none" />
        </Link>

        <nav aria-label="Who are you" className="hidden items-center gap-8 lg:flex">
          {PATHS.map(p => (
            <NavLink key={p.id} to={`/${p.id}`} className="group relative flex min-h-11 items-center text-[15.5px] font-semibold">
              <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-soft group-hover:bg-[length:100%_1.5px] group-aria-[current]:bg-[length:100%_1.5px]">
                {p.door.split(' or ')[0]}
              </span>
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen(o => !o)}
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="grid size-12 place-items-center rounded-full ring-1 ring-inset ring-current/25 transition-colors duration-300 lg:hidden"
        >
          <span aria-hidden="true" className="relative block h-3 w-5">
            <i className={`absolute left-0 h-[1.5px] w-5 bg-current transition-transform duration-500 ease-spring ${open ? 'top-[5px] rotate-45' : 'top-0'}`} />
            <i className={`absolute left-0 h-[1.5px] w-5 bg-current transition-transform duration-500 ease-spring ${open ? 'top-[5px] -rotate-45' : 'top-[10px]'}`} />
          </span>
        </button>
      </div>

      {/* Phone menu: a dark panel that wipes down with the five pages */}
      <div
        id="menu"
        aria-hidden={!open}
        className={`fixed inset-0 overflow-y-auto overscroll-contain bg-deep px-[max(20px,4vw)] pb-10 pt-28 text-white transition-[clip-path] duration-700 ease-soft lg:hidden ${open ? '[clip-path:inset(0_0_0_0)]' : 'pointer-events-none [clip-path:inset(0_0_100%_0)]'}`}
      >
        <nav aria-label="Who are you">
          <ul>
            {PATHS.map((p, i) => (
              <li key={p.id} className="border-b border-white/12">
                <NavLink
                  to={`/${p.id}`}
                  tabIndex={open ? 0 : -1}
                  style={{ transitionDelay: open ? `${150 + i * 60}ms` : '0ms' }}
                  className={`flex flex-col py-5 transition-[opacity,transform] duration-700 ease-soft aria-[current]:text-orange ${open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
                >
                  <span className="font-display text-[clamp(32px,9vw,48px)] font-extrabold leading-[1.05] tracking-[-0.03em]">{p.door.split(' or ')[0]}</span>
                  <span className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-pale">{p.line}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
