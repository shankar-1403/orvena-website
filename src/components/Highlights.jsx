/* Three cards, then rows of two */
const TALL = { card: 'lg:col-span-2', photo: 'inset-x-0', fade: 'to-46%' };
const WIDE = {
  card: 'lg:col-span-3 lg:pr-[42%] lg:pt-9',
  photo: 'inset-x-0 lg:left-[46%] lg:h-full',
  fade: 'to-46% lg:bg-linear-to-r lg:from-20% lg:to-52%'
};
/* Full width on tablets, so there it takes the wide look */
const THIRD = {
  card: 'md:col-span-2 md:max-lg:pr-[46%] md:max-lg:pt-9',
  photo: 'inset-x-0 md:max-lg:left-[54%] md:max-lg:h-full',
  fade: 'to-29% md:max-lg:bg-linear-to-r md:max-lg:from-4% md:max-lg:to-46%'
};
const LOOKS = [
  { ...TALL, color: '[--c:var(--color-btn)]' }, { ...TALL, color: '[--c:var(--color-btn)]' },
  { ...THIRD, color: '[--c:var(--color-btn)]' },
  { ...WIDE, color: '[--c:var(--color-navy)]' }, { ...WIDE, color: '[--c:var(--color-navy)]' },
  { ...WIDE, color: '[--c:var(--color-teal)]' }, { ...WIDE, color: '[--c:var(--color-teal)]' }
];
/* Raise this when a photo is replaced, so browsers do not show the old one */
const VERSION = 3;

/* Which part of a photo to keep when it is cropped */
const FOCUS = { 'home-care': 'object-right-top', yoga: 'object-top' };

/* A photo that fades into the card's colour: downwards, or towards the text on wide cards */
const Photo = ({ name, look }) => (
  <div aria-hidden="true" className={`absolute top-0 h-52 ${look.photo}`}>
    <img src={`/img/benefits/${name}.webp?v=${VERSION}`} alt="" loading="lazy" className={`size-full object-cover ${FOCUS[name] ?? 'object-[50%_25%]'}`} />
    <div className={`absolute -inset-px bg-linear-to-t from-(--c) from-14% to-transparent ${look.fade}`} />
  </div>
);

/* Points to the note under the cards */
const Star = () => <span aria-hidden="true">*</span>;

/* The headline benefits, before the full list. Data: `highlights` on a page in content.js */
export default function Highlights({ title, text, items, next, note }) {
  return (
    <section className="section-y">
      <div className="shell">
        <h2 className="max-w-[20ch]">{title}</h2>
        <p className="mt-4 max-w-[36em] text-[17px] text-mute md:text-[19px]">{text}</p>
        <ul className="mt-8 grid gap-1.5 text-white md:mt-12 md:grid-cols-2 lg:grid-cols-6">
          {items.map((item, i) => {
            const look = LOOKS[i % LOOKS.length];
            return (
            <li key={item.name} className={`row-span-2 grid grid-rows-subgrid gap-y-0 relative isolate overflow-hidden bg-(--c) px-6 pb-7 lg:px-9 lg:pb-9 ${item.photo ? 'pt-44' : 'pt-7 lg:pt-9'} ${look.color} ${look.card}`}>
              {item.photo && <Photo name={item.photo} look={look} />}
              <h3 className={`relative mb-5 ${item.big ? 'text-[clamp(20px,1.8vw,24px)]' : 'text-[clamp(24px,2.4vw,32px)]'}`}>
                {item.big && <span className="mb-2 block text-[clamp(32px,3.2vw,42px)] leading-none tracking-[-0.04em]">{item.big}</span>}
                {item.name}<Star />
              </h3>
              <ul className="relative grid content-start gap-2.5 border-t border-white/50 pt-4">
                {item.points.map(point => (
                  <li key={point} className="flex gap-3 leading-[1.45] before:mt-[.55em] before:size-[7px] before:flex-none before:rounded-full before:bg-white">{point}</li>
                ))}
              </ul>
            </li>
            );
          })}
        </ul>
        {next && (
          <div className="mt-10 grid gap-5 md:mt-14">
            <h3 className="text-[clamp(24px,2.4vw,32px)]">{next.title}</h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-4 lg:gap-x-9">
              {next.items.map(name => (
                <li key={name} className="border-t-2 border-dotted border-mute pt-3">
                  <b className="block font-display text-[clamp(26px,2.8vw,36px)] font-extrabold leading-tight tracking-[-0.03em]">{next.big}</b>
                  {name}<Star />
                </li>
              ))}
            </ul>
          </div>
        )}
        <p className="mt-8 text-sm text-mute"><Star /> {note}</p>
      </div>
    </section>
  );
}
