/* Raise this when a photo is replaced, so browsers do not show the old one */
const VERSION = 3;

/* Which part of a photo to keep when it is cropped */
const FOCUS = { 'home-care': 'object-right-top', yoga: 'object-top' };

/* Points to the note under the cards */
const Star = () => <span aria-hidden="true">*</span>;

/* The headline benefits, before the full list. Data: `highlights` on a page in content.js */
/* Two-tone icon for each add-on, matched by its name (32-unit grid; tinted shapes carry fill-teal/15) */
const T = 'fill-teal/15';
const ADDON_ICONS = {
  Physiotherapy: <>
    <rect className={T} x="11.5" y="3.5" width="9" height="4" rx="2" />
    <rect className={T} x="12.5" y="10" width="9" height="4" rx="2" />
    <rect className={T} x="12.5" y="16.5" width="9" height="4" rx="2" />
    <rect className={T} x="11.5" y="23" width="9" height="4" rx="2" />
    <path d="M14 8.5v.5M18 8.5v.5M15 15v.5M19 15v.5M15 21.5v.5M19 21.5v.5" />
    <path d="M7 6c-1.5 2-2 4.5-2 7.5s.6 6.6 2 9M25.5 9c1 1.5 1.5 3.4 1.5 5.5S26.5 18.5 25.5 20" />
  </>,
  'Optical Services': <>
    <rect className={T} x="3" y="12.5" width="11" height="9.5" rx="4.75" />
    <rect className={T} x="18" y="12.5" width="11" height="9.5" rx="4.75" />
    <path d="M14 16.2c1.3-1.5 2.7-1.5 4 0M3.2 15 1.8 9.5M28.8 15l1.4-5.5" />
    <path d="m6.5 17.2 2.2-2.2m12.8 2.2 2.2-2.2" />
  </>,
  'Dental Care': <>
    <path className={T} d="M16 8.6c-2-2-4.6-2.6-6.6-2-3.3 1-4 4.6-3.2 8 .6 2.6 1.6 4.5 2.1 7.4.5 3.2 1 5.6 2.6 5.6 2.1 0 1.9-6.5 5.1-6.5s3 6.5 5.1 6.5c1.6 0 2.1-2.4 2.6-5.6.5-2.9 1.5-4.8 2.1-7.4.8-3.4.1-7-3.2-8-2-.6-4.6 0-6.6 2Z" />
    <path d="M9.8 12c.3-1.5 1.3-2.5 2.8-2.8M16 8.6c1 .9 2.2 1.4 3.4 1.6" />
    <path d="M27 2.5v4.4M24.8 4.7h4.4" />
  </>,
  'Stress Management': <>
    <path d="M20 28.5V24h3.2a2 2 0 0 0 2-2v-3.2l2.6-1.1-2.6-4.6C25 7.6 20.6 3.5 15 3.5 9 3.5 4.5 8 4.5 14c0 3.6 1.7 6.5 4.3 8.3v6.2" />
    <path className={T} d="M15.2 18.6s-3.8-2.3-3.8-4.9a2 2 0 0 1 3.8-1 2 2 0 0 1 3.8 1c0 2.6-3.8 4.9-3.8 4.9Z" />
    <path d="M15.2 18.6s-3.8-2.3-3.8-4.9a2 2 0 0 1 3.8-1 2 2 0 0 1 3.8 1c0 2.6-3.8 4.9-3.8 4.9Z" />
  </>
};

/* Line icons for the offers and services, matched by name */
const SERVICE_ICONS = {
  Pharmacy: 'M10.5 20.5 3.5 13.5a5 5 0 0 1 7-7l7 7a5 5 0 0 1-7 7ZM7 10l7 7',
  Diagnostics: 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3M7.5 15h9',
  'Home Care Services': 'M3 11 12 4l9 7M5 9.5V20h14V9.5M12 17.5s-3-1.8-3-3.8a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 2-3 3.8-3 3.8Z',
  Teleconsultation: 'M3 7.5A1.5 1.5 0 0 1 4.5 6h10A1.5 1.5 0 0 1 16 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 3 16.5ZM16 10.5l5-3v9l-5-3',
  Nutrition: 'M5 19c0-8 5-13 14-14-1 9-6 14-14 14ZM5 19l7-7',
  'Doctor Consultation': 'M6 3v5a4 4 0 0 0 8 0V3M10 12v2.5a5.5 5.5 0 0 0 11 0V12M21 10a1.5 1.5 0 1 0 0 .1',
  'Yoga and Gym': 'M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11'
};
const LineIcon = ({ name, className = 'size-5' }) => SERVICE_ICONS[name] ? (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={`fill-none stroke-current stroke-[1.7] [stroke-linecap:round] [stroke-linejoin:round] ${className}`}><path d={SERVICE_ICONS[name]} /></svg>
) : null;

/* Corporate benefits: the three offers as a list beside one large photo,
   the services as an editorial list, the add-ons as a row of chips */
export default function Highlights({ title, text, items, next, note }) {
  const offers = items.filter(item => item.big);
  const services = items.filter(item => !item.big);
  const split = big => {
    const [, upTo = '', deal = big] = big.match(/^(Up to)\s+(.*)$/) ?? [];
    return [upTo, deal];
  };
  return (
    <section className="section-y">
      <div className="shell">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,.8fr)] lg:items-end">
          <h2 data-reveal className="max-w-[16ch]">{title}</h2>
          <p data-reveal style={{ '--d': '100ms' }} className="max-w-[34em] text-[17px] leading-[1.65] text-mute md:text-[18px]">{text}</p>
        </div>

        {/* Headline offers: one panel, three columns, each led by its photo */}
        <ul className="mt-10 grid overflow-hidden rounded-[32px] bg-white shadow-[var(--shadow-soft)] ring-1 ring-line/60 md:mt-12 md:grid-cols-3 md:divide-x md:divide-line/80">
          {offers.map((item, i) => {
            const [upTo, deal] = split(item.big);
            return (
              <li key={item.name} data-reveal style={{ '--d': `${i * 90}ms` }} className="group border-b border-line/80 p-3 last:border-b-0 md:border-b-0 md:p-4">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] bg-mist">
                  <img src={`/img/benefits/${item.photo}.webp?v=${VERSION}`} alt="" loading="lazy" className={`size-full object-cover transition-transform duration-[1.2s] ease-soft group-hover:scale-105 ${FOCUS[item.photo] ?? 'object-[50%_25%]'}`} />
                  <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,rgba(8,54,71,.35),transparent_55%)]" />
                  <span aria-hidden="true" className="absolute bottom-3 left-3 grid size-10 place-items-center rounded-full bg-white/90 text-btn backdrop-blur-md"><LineIcon name={item.name} /></span>
                </div>
                <div className="px-2 pb-3 pt-5 md:px-3">
                  <h3 className="text-[clamp(18px,1.6vw,21px)] text-ink">{item.name}<Star /></h3>
                  <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    {upTo && <span className="text-[11.5px] font-bold uppercase tracking-[0.18em] text-mute">{upTo}</span>}
                    <span className="bg-[linear-gradient(120deg,#F08A3C,#D95F14_55%,#B84E10)] bg-clip-text font-display text-[clamp(38px,3.8vw,54px)] font-extrabold leading-none tracking-[-0.05em] text-transparent">{deal}</span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Services: four equal side-by-side cards, photo on the left and the details beside it */}
        <ul className="mt-3 grid gap-3 lg:grid-cols-2">
          {services.map((item, i) => (
            <li key={item.name} data-reveal style={{ '--d': `${i * 80}ms` }} className="grid gap-2 rounded-[30px] bg-white p-2 shadow-[var(--shadow-soft)] ring-1 ring-line/60 sm:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)]">
              <div className="relative isolate min-h-[200px] overflow-hidden rounded-[24px] bg-deep sm:min-h-[220px]">
                <img src={`/img/benefits/${item.photo}.webp?v=${VERSION}`} alt="" loading="lazy" className={`absolute inset-0 -z-10 size-full object-cover ${FOCUS[item.photo] ?? 'object-[50%_25%]'}`} />
                <span aria-hidden="true" className="absolute bottom-3 left-3 grid size-11 place-items-center rounded-2xl bg-white text-teal shadow-[0_10px_22px_-10px_rgba(8,54,71,.6)]"><LineIcon name={item.name} /></span>
              </div>
              <div className="flex flex-col justify-center rounded-[24px] bg-[#F4F7F8] p-5 md:p-6">
                <h3 className="text-[clamp(19px,1.6vw,23px)] text-ink">{item.name}<Star /></h3>
                <i aria-hidden="true" className="my-3.5 block h-px bg-line" />
                <ul className="grid gap-2 text-[14.5px] leading-[1.45] text-mute">
                  {item.points.map(point => (
                    <li key={point} className="flex gap-2.5">
                      <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-[2px] size-4 flex-none"><circle cx="8" cy="8" r="7.5" className="fill-teal/12" /><path d="m4.8 8.2 2 2 4.4-4.6" className="fill-none stroke-teal stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]" /></svg>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>

        {/* Add-ons: one band with a row of chips */}
        {next && (
          <div data-reveal className="relative isolate mt-3 overflow-hidden rounded-[32px] bg-deep p-6 text-white md:p-8 lg:flex lg:items-center lg:gap-10 lg:p-10">
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_90%_at_0%_0%,rgba(19,96,116,.55),transparent_70%),radial-gradient(45%_80%_at_100%_100%,rgba(217,95,20,.25),transparent_70%)]" />
            <div className="lg:w-[30%] lg:flex-none">
              <h3 className="text-[clamp(22px,2.2vw,30px)] text-white">{next.title}</h3>
              {next.text && <p className="mt-1.5 text-[16px] text-white/75">{next.text}</p>}
            </div>
            <ul className="mt-6 flex flex-wrap gap-2.5 lg:mt-0">
              {next.items.map(name => (
                <li key={name} className="flex items-center gap-2.5 rounded-full bg-white/[0.08] py-1.5 pl-1.5 pr-4 ring-1 ring-inset ring-white/15 transition-colors duration-500 hover:bg-white/[0.14]">
                  {ADDON_ICONS[name] && (
                    <span aria-hidden="true" className="grid size-9 flex-none place-items-center rounded-full bg-white text-teal">
                      <svg viewBox="0 0 32 32" className="size-5 fill-none stroke-current stroke-[1.7] [stroke-linecap:round] [stroke-linejoin:round]">{ADDON_ICONS[name]}</svg>
                    </span>
                  )}
                  <span className="text-[15px] font-semibold">{name}<Star /></span>
                  <span className="rounded-full bg-btn px-2 py-0.5 text-[11.5px] font-bold">{next.big}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <p className="mt-6 text-sm text-mute"><Star /> {note}</p>
      </div>
    </section>
  );
}
