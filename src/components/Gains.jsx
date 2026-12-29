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

/* Three people who gain, as frosted glass tiles in a staggered row. Fully static */
/* light: a pale tint, for pages where the section would otherwise touch another coloured one */
const LOOK = {
  light: {
    section: 'bg-[color-mix(in_oklab,var(--c)_9%,white)]',
    glow: 'bg-[radial-gradient(70%_80%_at_0%_0%,rgba(255,255,255,.7),transparent_60%),radial-gradient(60%_70%_at_100%_100%,color-mix(in_oklab,var(--c)_12%,transparent),transparent_70%)]',
    heading: 'text-ink',
    tile: 'bg-white/80 shadow-[inset_0_1.5px_0_rgba(255,255,255,1),inset_0_0_0_1px_rgba(255,255,255,.8),0_24px_50px_-30px_rgba(8,54,71,.35)] ring-1 ring-line/60 backdrop-blur-sm',
    mark: 'text-(--c)/[.08]',
    badge: 'bg-(--c) text-white shadow-[0_12px_24px_-12px_color-mix(in_oklab,var(--c)_80%,transparent)]',
    title: 'text-ink',
    text: 'text-mute'
  },
  deep: {
    section: 'bg-(--c) text-white',
    glow: 'bg-[radial-gradient(70%_80%_at_0%_0%,rgba(255,255,255,.14),transparent_60%),radial-gradient(60%_70%_at_100%_100%,rgba(0,0,0,.14),transparent_70%)]',
    heading: 'text-white',
    tile: 'shadow-[inset_0_1.5px_0_rgba(255,255,255,.35),inset_0_0_0_1px_rgba(255,255,255,.14),inset_0_-30px_50px_-34px_rgba(255,255,255,.22),0_24px_50px_-30px_rgba(0,0,0,.45)] [background:linear-gradient(160deg,rgba(255,255,255,.16),rgba(255,255,255,.04)_55%,rgba(255,255,255,.09))]',
    mark: 'text-white/[.09]',
    badge: 'bg-white text-(--c) shadow-[0_12px_24px_-12px_rgba(0,0,0,.5)]',
    title: 'text-white',
    text: 'text-white/80'
  }
};

export default function Gains({ items, light = false }) {
  const look = LOOK[light ? 'light' : 'deep'];
  return (
    <section className={`sheet relative isolate overflow-hidden py-[clamp(48px,5.5vw,80px)] ${look.section}`}>
      <div aria-hidden="true" className={`absolute inset-0 -z-10 ${look.glow}`} />
      <div className="shell">
        <h2 data-reveal className={`max-w-[16ch] ${look.heading}`}>What changes for you</h2>

        <ul className="mt-8 grid gap-3 md:mt-10 lg:grid-cols-3 lg:items-start lg:gap-4 lg:pb-8">
          {items.map(([title, text], i) => (
            <li
              key={title}
              data-reveal
              style={{ '--d': `${i * 100}ms` }}
              className={`relative isolate min-h-[190px] overflow-hidden rounded-[26px] p-6 ${look.tile} md:p-7 ${i === 1 ? 'lg:translate-y-8' : ''}`}
            >
              <Icon title={title} className={`pointer-events-none absolute -bottom-6 -right-5 -z-10 size-36 ${look.mark}`} />
              <span aria-hidden="true" className={`grid size-12 place-items-center rounded-2xl ${look.badge}`}>
                <Icon title={title} className="size-6" />
              </span>
              <h3 className={`mt-6 text-[clamp(19px,1.7vw,23px)] ${look.title}`}>{title}</h3>
              <p className={`mt-1.5 max-w-[22em] text-[15.5px] leading-[1.5] ${look.text}`}>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
