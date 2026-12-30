import { useState } from 'react';
import { Link } from 'react-router';
import Arrow from './Arrow.jsx';
import Words from './Words.jsx';
import { PATHS } from '../data/content.js';

/* Which part of each photo to keep in view: strip on phones, card on tablets, door on desktop */
const FOCUS = {
  family: 'object-[50%_22%] lg:object-center',
  doctor: 'object-[50%_22%] lg:object-center',
  chemist: 'object-[70%_12%] md:object-[70%_20%] lg:object-[70%_50%]',
  lab: 'object-[42%_50%]',
  corporate: 'object-[50%_40%] lg:object-center'
};
/* Small line icon for each audience */
const ICONS = {
  family: <><circle cx="9" cy="7" r="3.2" /><path d="M3 20v-1.5A4.5 4.5 0 0 1 7.5 14h3a4.5 4.5 0 0 1 4.5 4.5V20" /><circle cx="17" cy="9" r="2.4" /><path d="M17.5 14H18a3 3 0 0 1 3 3v1.5" /></>,
  doctor: <><path d="M6 3v5a4 4 0 0 0 8 0V3" /><path d="M10 12v2.5a5.5 5.5 0 0 0 11 0V12" /><circle cx="21" cy="10" r="1.6" /></>,
  chemist: <><rect x="3" y="9" width="18" height="7" rx="3.5" transform="rotate(-35 12 12.5)" /><path d="M9.6 8.6l4.9 6.9" /></>,
  lab: <><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3" /><path d="M7.5 15h9" /></>,
  corporate: <><rect x="4" y="3" width="11" height="18" rx="1.5" /><path d="M15 9h4a1 1 0 0 1 1 1v11M8 7h3M8 11h3M8 15h3M3 21h18" /></>
};
export const Icon = ({ id, className = '' }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={`fill-none stroke-current stroke-[1.7] [stroke-linecap:round] [stroke-linejoin:round] ${className}`}>{ICONS[id]}</svg>
);

/* Five doors side by side. The one you point at opens and tells its story;
   the others stay as photo slivers with their icon and name, so every choice stays readable. */
export default function Doors() {
  const [open, setOpen] = useState(0);

  return (
    <section className="sheet relative mt-3 flex min-h-[calc(100svh-90px)] flex-col bg-deep text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_100%_0%,rgba(19,96,116,.45),transparent_70%),radial-gradient(50%_50%_at_0%_100%,rgba(217,95,20,.18),transparent_70%)]" />

      <div className="shell flex flex-wrap items-end justify-between gap-x-10 gap-y-5 pb-6 lg:flex-nowrap pt-10 md:pb-9 md:pt-[clamp(40px,7vh,88px)]">
        <Words text="Orvena connects everyone who looks after your health." className="max-w-[18ch] text-[clamp(32px,8.5vw,44px)] lg:text-[clamp(40px,4.2vw,62px)]" />
        <p data-reveal style={{ '--d': '500ms' }} className="font-display text-[clamp(17px,1.5vw,21px)] font-bold leading-tight text-pale text-balance lg:shrink-0">Find your space below and step in.</p>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-2 md:grid md:auto-rows-fr md:grid-cols-2 lg:flex lg:min-h-[460px] lg:flex-row lg:p-2.5">
        {PATHS.map((p, i) => {
          const on = i === open;
          return (
            <Link
              key={p.id}
              to={`/${p.id}`}
              data-reveal
              style={{ '--c': p.color, '--d': `${i * 70}ms` }}
              onPointerEnter={() => setOpen(i)}
              onFocus={() => setOpen(i)}
              className={`group relative isolate flex-[1_0_112px] overflow-hidden rounded-[22px] bg-(--c) transition-[flex-grow] duration-700 ease-spring -outline-offset-[6px] md:min-h-[240px] md:first:col-span-2 lg:min-h-0 lg:rounded-[26px] ${on ? 'lg:flex-[3_1_0]' : 'lg:flex-[1_1_0]'}`}
            >
              <img
                src={`/img/${p.id}.webp`}
                alt=""
                width="2400"
                height="1600"
                fetchPriority={i === 0 ? 'high' : 'auto'}
                className={`absolute inset-y-0 right-0 -z-10 h-full w-[62%] max-w-none object-cover transition-[transform,filter] duration-[1.4s] ease-soft md:w-full ${on ? 'lg:scale-[1.04]' : 'lg:scale-100 lg:saturate-[.8]'} ${FOCUS[p.id]}`}
              />
              {/* phone: colour fades into the photo; tablet and up: dark foot; desktop: closed doors keep a lighter tint so the people show */}
              <i aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,var(--c)_42%,transparent_82%)] md:hidden" />
              <i aria-hidden="true" className={`absolute inset-0 -z-10 hidden bg-[linear-gradient(to_top,var(--c)_8%,color-mix(in_oklab,var(--c)_55%,transparent)_60%,color-mix(in_oklab,var(--c)_25%,transparent))] transition-opacity duration-700 ease-soft lg:block ${on ? 'opacity-0' : 'opacity-100'}`} />
              <i aria-hidden="true" className={`absolute inset-0 -z-10 hidden bg-[linear-gradient(to_top,rgba(8,54,71,.94),rgba(8,54,71,.45)_42%,rgba(8,54,71,0)_68%)] transition-opacity duration-700 md:block ${on ? '' : 'lg:opacity-0'}`} />

              {/* icon badge, on every door */}
              <span aria-hidden="true" className={`absolute left-4 top-4 hidden size-12 place-items-center rounded-2xl bg-white/14 ring-1 ring-inset ring-white/25 backdrop-blur-md transition-[background-color,color] duration-500 md:grid lg:left-1/2 lg:-translate-x-1/2 ${on ? 'lg:left-6 lg:translate-x-0 lg:bg-white lg:text-(--c)' : ''}`}>
                <Icon id={p.id} className="size-6" />
              </span>

              {/* desktop, closed: the name written upwards */}
              <span aria-hidden="true" className={`absolute bottom-8 left-1/2 hidden -translate-x-1/2 rotate-180 whitespace-nowrap font-display [writing-mode:vertical-rl] text-[clamp(17px,1.4vw,21px)] font-extrabold tracking-[-0.02em] transition-opacity duration-500 ease-soft lg:block ${on ? 'pointer-events-none opacity-0' : 'opacity-100'}`}>
                {p.door}
              </span>

              {/* open (and always on phones and tablets): the door's story */}
              <span className={`absolute left-5 right-[30%] top-1/2 -translate-y-1/2 transition-[opacity,transform] duration-700 ease-spring md:bottom-6 md:left-7 md:right-20 md:top-auto md:translate-y-0 lg:bottom-8 lg:left-8 lg:right-auto lg:w-[clamp(260px,28vw,460px)] ${on ? 'lg:delay-300' : 'lg:pointer-events-none lg:translate-y-6 lg:opacity-0 lg:duration-200'}`}>
                <small className="mb-2 hidden items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-white/80 lg:flex">
                  <i aria-hidden="true" className="h-px w-6 bg-orange" />{p.line}
                </small>
                <b className="block font-display text-[22px] font-extrabold leading-[1.04] tracking-[-0.03em] md:text-[24px] lg:text-[clamp(28px,2.6vw,40px)]">{p.door}</b>
                <small className="mt-1.5 block text-[15px] leading-[1.4] text-white/85 md:mt-2 md:text-base lg:hidden">{p.line}</small>
                <q className="mt-4 hidden max-w-[24em] border-l-2 border-white/35 pl-4 font-display text-[clamp(15px,1.2vw,17px)] font-medium leading-snug text-white/90 before:content-none after:content-none lg:block">{p.h1}</q>
              </span>
              <span aria-hidden="true" className={`absolute bottom-3.5 right-3.5 grid size-11 place-items-center rounded-full bg-white text-ink shadow-[0_12px_26px_-10px_rgba(0,0,0,.55)] transition duration-700 ease-spring md:bottom-6 md:right-6 lg:bottom-8 lg:right-8 lg:size-14 ${on ? '' : 'lg:translate-y-3 lg:scale-75 lg:opacity-0'}`}>
                <Arrow className="size-[18px] -rotate-45 transition-transform duration-500 ease-spring group-hover:rotate-0 lg:size-5" />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
