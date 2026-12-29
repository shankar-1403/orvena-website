import { useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { PATHS } from '../data/content.js';

export default function Header() {
  const { pathname } = useLocation();
  const nav = useRef(null);

  /* On small screens the menu scrolls sideways: keep the current page in view */
  useEffect(() => {
    const link = nav.current.querySelector('[aria-current]');
    if (link) nav.current.scrollLeft = link.offsetLeft - nav.current.offsetLeft - 16;
  }, [pathname]);

  return (
    <header className="sticky top-0 z-20 bg-deep text-white">
      <div className="mx-auto flex max-w-[1280px] flex-col pt-2 lg:min-h-16 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:px-[4vw] lg:pt-0">
        <Link to="/" className="flex min-h-11 items-center self-start px-[max(18px,4vw)] lg:self-auto lg:px-0">
          <img src="/img/logo_white.webp" alt="Orvena home" className="h-[26px] w-auto max-w-none lg:h-[30px]" />
        </Link>
        <nav ref={nav} aria-label="Who are you" className="no-scrollbar flex gap-x-6 overflow-x-auto px-[max(18px,4vw)] md:gap-x-7 lg:px-0">
          {PATHS.map(p => (
            <NavLink
              key={p.id}
              to={`/${p.id}`}
              className="flex min-h-12 flex-none items-center border-y-4 border-transparent text-[15px] font-semibold text-pale transition-colors duration-200 -outline-offset-4 hover:text-white aria-[current]:border-b-orange aria-[current]:text-white lg:min-h-16"
            >
              {p.door}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
