import Button from './Button.jsx';
import { contactLink } from '../lib/contact.js';

export default function Lead({ path }) {
  const seeDemo = () => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('try').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  };
  return (
    <section className="grid bg-deep text-white md:min-h-[min(60svh,560px)] md:grid-cols-2 lg:min-h-[min(76svh,680px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <div className="self-center px-[18px] pb-11 pt-[30px] md:py-12 md:pl-[max(4vw,calc((100vw-1280px)/2+4vw))] md:pr-9 lg:py-14 lg:pr-14">
        <h1>{path.h1}</h1>
        <p className="mb-6 mt-4 max-w-[32em] text-[17px] text-pale md:mb-8 md:mt-5 lg:text-xl">{path.lede}</p>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
          <Button href={path.enquiry ? '#enquiry' : contactLink(path.cta)}>{path.cta}</Button>
          <button onClick={seeDemo} className="min-h-12 font-bold underline decoration-orange decoration-2 underline-offset-[7px]">See how it works</button>
        </div>
      </div>
      <figure className="relative order-first h-[min(42svh,340px)] overflow-hidden rounded-bl-[46%_60%] bg-(--c) md:order-none md:h-auto md:rounded-bl-[46%_74%] md:rounded-tl-[26px]">
        <img src={`/img/${path.id}.webp`} alt="" className="absolute inset-0 size-full object-cover object-[50%_25%] md:object-center" />
      </figure>
    </section>
  );
}
