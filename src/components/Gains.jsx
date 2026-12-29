/* A soft light that follows the pointer across a card */
const follow = e => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
};

/* One icon per gain, matched by its title (24-unit grid). Tinted shapes use class T. */
const T = 'fill-current/15 stroke-none';
const ICONS = {
  'No repeated tests': <><path className={T} d="M10 10h4v5.5a2 2 0 0 1-4 0Z" /><path d="M9 3h6M10 3v12.5a2 2 0 0 0 4 0V3M15.5 19.5l1.8 1.8 3.7-4" /></>,
  'Earlier warning': <><path className={T} d="M3 18l5-5 4 3 7-8v13H3Z" /><path d="M3 18l5-5 4 3 7-8M15 8h4v4M3 21h18" /></>,
  'One story to tell': <><path className={T} d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5Z" /><path d="M4 20.5V5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5a2.5 2.5 0 0 0 0 5H20M8 8h8M8 12h5" /></>,
  'Less paperwork': <><path className={T} d="M14 3v5h5" /><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Zm0 0v5h5M9 14h6" /></>,
  'Patients who return': <><circle className={T} cx="12" cy="12" r="6" /><path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v4h-4" /><circle cx="12" cy="10.5" r="2" /><path d="M8.7 16a3.8 3.8 0 0 1 6.6 0" /></>,
  'Room to grow': <><path className={T} d="M13.5 9h3v11h-3zM18.5 5h3v15h-3z" /><path d="M3 20h19M4.5 20v-5h3v5M9 20v-8h3v8M13.5 20V9h3v11M18.5 20V5h3v15" /></>,
  'Fewer errors': <><path className={T} d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6Z" /><path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6ZM9 12l2 2 4-4" /></>,
  'Repeat customers': <><path d="M17 2l3 3-3 3M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3M20 13v2a4 4 0 0 1-4 4H4" /><circle className={T} cx="12" cy="12" r="3" /></>,
  'Less waste': <><path className={T} d="M3 8l9 4 9-4-9-4Z" /><path d="M3 8l9-4 9 4v9l-9 4-9-4ZM3 8l9 4 9-4M12 12v9" /></>,
  'Fuller days': <><path className={T} d="M7 13h3v3H7zM14 13h3v3h-3z" /><rect x="3" y="5" width="18" height="16" rx="2.5" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
  'Fewer calls': <><path className={T} d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L14 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L14 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2ZM3 3l18 18" /></>,
  'Seen by doctors': <><circle className={T} cx="19.5" cy="10" r="2.5" /><path d="M5 3v5a4 4 0 0 0 8 0V3M9 12v2.5a5.5 5.5 0 0 0 11 0v-2" /><circle cx="19.5" cy="10" r="2" /></>,
  'For HR': <><circle className={T} cx="9" cy="7" r="3.2" /><circle cx="9" cy="7" r="3.2" /><path d="M3 20v-1.5A4.5 4.5 0 0 1 7.5 14h3a4.5 4.5 0 0 1 4.5 4.5V20" /><circle cx="17" cy="9" r="2.4" /><path d="M17.5 14H18a3 3 0 0 1 3 3v1.5" /></>,
  'For management': <><path className={T} d="M14 3.5A9 9 0 0 1 20.5 10H14Z" /><path d="M11 4a9 9 0 1 0 9 9h-9ZM14 3.5A9 9 0 0 1 20.5 10H14Z" /></>,
  'For employees': <><path className={T} d="M17 21s-4-2.4-4-5.2a2.2 2.2 0 0 1 4-1.2 2.2 2.2 0 0 1 4 1.2C21 18.6 17 21 17 21Z" /><circle cx="9" cy="7" r="3.2" /><path d="M3 20v-1.5A4.5 4.5 0 0 1 7.5 14H10M17 21s-4-2.4-4-5.2a2.2 2.2 0 0 1 4-1.2 2.2 2.2 0 0 1 4 1.2C21 18.6 17 21 17 21Z" /></>
};
const CHECK = <path d="M5 12.5l4.5 4.5L19 7.5" />;
const Icon = ({ title, className }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={`fill-none stroke-current stroke-[1.6] [stroke-linecap:round] [stroke-linejoin:round] ${className}`}>{ICONS[title] ?? CHECK}</svg>
);

/* The page's photo on an offset plate beside three benefit cards, each with its own icon */
export default function Gains({ items, photo }) {
  return (
    <section className="sheet section-y relative bg-[color-mix(in_oklab,var(--c)_7%,white)]">
      <div aria-hidden="true" className="absolute -left-40 top-1/3 -z-10 size-[520px] rounded-full bg-(--c)/8 blur-3xl" />
      <div className="shell">
        <h2 data-reveal className="max-w-[16ch]">What changes for you</h2>
        <div className="mt-8 grid gap-x-[clamp(24px,3.5vw,56px)] gap-y-8 md:mt-10 lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)]">
        <div className="relative">

          {photo && (
            <figure data-reveal style={{ '--d': '120ms' }} className="relative mb-4 mr-4 md:mb-5 md:mr-5 lg:h-[calc(100%-20px)]">
              <div aria-hidden="true" className="absolute -bottom-4 -right-4 left-4 top-4 rounded-[26px] bg-(--c) md:-bottom-5 md:-right-5 md:left-5 md:top-5" />
              <div className="relative aspect-[16/10] overflow-hidden rounded-[26px] shadow-[var(--shadow-lift)] lg:aspect-auto lg:h-full">
                <img src={`/img/${photo}.webp`} alt="" width="2400" height="1600" loading="lazy" className="absolute inset-0 size-full object-cover" />
                <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,color-mix(in_oklab,var(--c)_70%,transparent),transparent_55%)]" />
                {/* the three icons, as a quiet legend on the photo */}
                <div aria-hidden="true" className="absolute bottom-4 left-4 flex gap-2 md:bottom-5 md:left-5">
                  {items.map(([title]) => (
                    <span key={title} className="grid size-11 place-items-center rounded-2xl bg-white/18 text-white ring-1 ring-inset ring-white/30 backdrop-blur-md">
                      <Icon title={title} className="size-[22px]" />
                    </span>
                  ))}
                </div>
              </div>
            </figure>
          )}
        </div>

        <dl className="grid content-start gap-3">
          {items.map(([title, text], i) => {
            const lead = i === 0;
            return (
              <div
                key={title}
                data-reveal
                onPointerMove={follow}
                style={{ '--d': `${i * 90}ms` }}
                className={`group relative isolate flex items-center gap-4 overflow-hidden rounded-[22px] p-5 transition-[transform,box-shadow] duration-700 ease-spring hover:-translate-y-1 sm:gap-5 md:px-6 md:py-5 before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:opacity-0 before:transition-opacity before:duration-500 hover:before:opacity-100 ${lead
                  ? 'bg-(--c) text-white shadow-[var(--shadow-lift)] before:bg-[radial-gradient(380px_circle_at_var(--mx)_var(--my),rgba(255,255,255,.16),transparent_60%)]'
                  : 'bg-white shadow-[var(--shadow-soft)] ring-1 ring-black/[0.04] hover:shadow-[var(--shadow-lift)] before:bg-[radial-gradient(360px_circle_at_var(--mx)_var(--my),color-mix(in_oklab,var(--c)_10%,transparent),transparent_65%)]'}`}
              >
                {/* large faded copy of the icon, tucked into the corner */}
                <Icon title={title} className={`pointer-events-none absolute -bottom-6 -right-4 -z-10 size-24 transition-transform duration-[1.2s] ease-soft group-hover:-translate-y-2 group-hover:-rotate-6 ${lead ? 'text-white/10' : 'text-(--c)/[.07]'}`} />

                <span className={`grid size-11 flex-none place-items-center rounded-xl transition-colors duration-500 md:size-12 ${lead ? 'bg-white/15 text-white ring-1 ring-inset ring-white/25' : 'bg-(--c)/10 text-(--c) group-hover:bg-(--c) group-hover:text-white'}`}>
                  <Icon title={title} className="size-[22px] md:size-6" />
                </span>
                <div className="min-w-0 self-center">
                  <dt className={`font-display text-[clamp(18px,1.5vw,21px)] font-extrabold leading-[1.08] tracking-[-0.03em] ${lead ? '' : 'text-ink'}`}>{title}</dt>
                  <dd className={`mt-2 max-w-[30em] text-[15px] md:text-base ${lead ? 'text-white/85' : 'text-mute'}`}>{text}</dd>
                  <span aria-hidden="true" className={`mt-3 block h-1 w-8 rounded-full transition-[width,background-color] duration-700 ease-spring group-hover:w-16 ${lead ? 'bg-orange' : 'bg-(--c)/30 group-hover:bg-orange'}`} />
                </div>
              </div>
            );
          })}
        </dl>
        </div>
      </div>
    </section>
  );
}
