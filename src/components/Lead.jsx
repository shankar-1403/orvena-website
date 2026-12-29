import Button from './Button.jsx';
import Words from './Words.jsx';
import { contactLink } from '../lib/contact.js';

export default function Lead({ path }) {
  const seeDemo = () => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('try').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  };
  return (
    <section className="shell grid items-center gap-x-[clamp(32px,5vw,88px)] gap-y-10 pb-[clamp(56px,7vw,104px)] pt-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:pt-[clamp(40px,6vw,88px)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
      <div className="order-2 md:order-1">
        <p data-reveal className="eyebrow text-(--c)">
          <span aria-hidden="true" className="draw-line h-0.5 w-8 rounded-full bg-orange" />
          {path.door}
        </p>
        <Words text={path.h1} className="mt-5 text-ink" />
        <p data-reveal style={{ '--d': '120ms' }} className="mt-5 max-w-[32em] text-[17px] leading-[1.65] text-mute md:mt-6 lg:text-[18px]">{path.lede}</p>
        <div data-reveal style={{ '--d': '180ms' }} className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3 md:mt-10">
          {path.cta && <Button arrow href={path.enquiry ? '#enquiry' : contactLink(path.cta)} className="w-full sm:w-auto">{path.cta}</Button>}
          <Button look="ghost" onClick={seeDemo} className="w-full sm:w-auto">See how it works</Button>
        </div>
      </div>

      {/* Signature: the photo rests on an offset plate in the page's colour */}
      <figure data-reveal className="relative order-1 mr-3.5 mb-3.5 md:order-2 md:mr-[18px] md:mb-[18px]">
        <div aria-hidden="true" className="parallax-plate absolute -bottom-3.5 -right-3.5 left-3.5 top-3.5 rounded-[28px] bg-(--c) md:-bottom-[18px] md:-right-[18px] md:left-[18px] md:top-[18px] md:rounded-[36px]" />
        <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-(--c) shadow-[var(--shadow-lift)] md:aspect-[5/6] md:rounded-[36px] lg:aspect-[1/1]">
          <img src={`/img/${path.id}.webp`} alt="" width="2400" height="1600" fetchPriority="high" className="parallax-img settle-in absolute inset-0 size-full object-cover object-[50%_25%] md:object-center" />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,rgba(8,54,71,.55),transparent_45%)]" />
          <figcaption className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl bg-white/88 px-4 py-3 text-ink shadow-[0_18px_40px_-20px_rgba(8,54,71,.6)] backdrop-blur-md md:bottom-6 md:left-6 md:right-auto md:max-w-[80%]">
            <span aria-hidden="true" className="size-2.5 flex-none rounded-full bg-(--c) ring-4 ring-(--c)/20" />
            <span className="font-display text-[15px] font-bold leading-snug tracking-[-0.01em]">{path.line}</span>
          </figcaption>
        </div>
      </figure>
    </section>
  );
}
