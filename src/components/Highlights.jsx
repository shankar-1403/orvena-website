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

const Check = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-[3px] size-4 flex-none"><circle cx="8" cy="8" r="7.5" className="fill-teal/10" /><path d="m4.8 8.2 2 2 4.4-4.6" className="fill-none stroke-teal stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]" /></svg>
);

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

        {/* Headline offers: three quiet columns, like a printed rate card */}
        <ul className="mt-10 grid border-y border-line md:mt-14 md:grid-cols-3 md:divide-x md:divide-line">
          {offers.map((item, i) => {
            const [upTo, deal] = split(item.big);
            return (
              <li key={item.name} data-reveal style={{ '--d': `${i * 90}ms` }} className="group border-b border-line py-8 last:border-b-0 md:border-b-0 md:px-8 md:py-10 md:first:pl-0 md:last:pr-0 lg:px-10">
                <div className="flex items-center gap-3">
                  <img src={`/img/benefits/${item.photo}.webp?v=${VERSION}`} alt="" loading="lazy" className={`size-11 flex-none rounded-full object-cover ring-2 ring-white ${FOCUS[item.photo] ?? 'object-[50%_25%]'}`} />
                  <h3 className="text-[clamp(17px,1.5vw,20px)] text-ink">{item.name}<Star /></h3>
                </div>
                <div className="mt-7 md:mt-9">
                  {upTo && <span className="block text-[11.5px] font-bold uppercase tracking-[0.18em] text-mute">{upTo}</span>}
                  <span className="mt-1 block font-display text-[clamp(44px,4.6vw,68px)] font-extrabold leading-[0.95] tracking-[-0.05em] text-ink">{deal}</span>
                  <i aria-hidden="true" className="mt-5 block h-[3px] w-8 rounded-full bg-btn transition-[width] duration-700 ease-spring group-hover:w-16" />
                </div>
              </li>
            );
          })}
        </ul>

        {/* Services: an editorial list */}
        <ul className="mt-14 grid gap-x-12 md:mt-20 md:grid-cols-2">
          {services.map((item, i) => (
            <li key={item.name} data-reveal style={{ '--d': `${(i % 2) * 80}ms` }} className="group flex gap-5 border-t border-line py-6 md:py-7">
              <div className="relative size-24 flex-none overflow-hidden rounded-[22px] bg-mist md:size-28">
                <img src={`/img/benefits/${item.photo}.webp?v=${VERSION}`} alt="" loading="lazy" className={`size-full object-cover transition-transform duration-[1.2s] ease-soft group-hover:scale-110 ${FOCUS[item.photo] ?? 'object-[50%_25%]'}`} />
              </div>
              <div className="min-w-0">
                <h3 className="flex items-center gap-2 text-[clamp(18px,1.6vw,21px)] text-ink">
                  <span aria-hidden="true" className="text-teal"><LineIcon name={item.name} className="size-[18px]" /></span>
                  <span>{item.name}<Star /></span>
                </h3>
                <ul className="mt-2.5 grid gap-1.5 text-[15px] leading-[1.45] text-mute">
                  {item.points.map(point => <li key={point} className="flex gap-2.5"><Check />{point}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ul>

        {/* Add-ons: one band with a row of chips */}
        {next && (
          <div data-reveal className="relative isolate mt-10 overflow-hidden rounded-[28px] bg-deep p-6 text-white md:mt-14 md:p-8 lg:flex lg:items-center lg:gap-10 lg:p-10">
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
