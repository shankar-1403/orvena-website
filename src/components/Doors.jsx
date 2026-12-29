import { useState } from 'react';
import { Link } from 'react-router';
import Arrow from './Arrow.jsx';
import { PATHS } from '../data/content.js';

/* Which part of each photo to keep in view: strip on phones, card on tablets, door on desktop */
const FOCUS = {
  family: 'object-[50%_22%] lg:object-center',
  doctor: 'object-[50%_22%] lg:object-center',
  chemist: 'object-[70%_12%] md:object-[70%_20%] lg:object-[70%_50%]',
  lab: 'object-[42%_50%]',
  corporate: 'object-[50%_40%] lg:object-center'
};

export default function Doors() {
  const [open, setOpen] = useState(0);

  return (
    <section className="flex min-h-[calc(100svh-100px)] flex-col bg-deep text-white lg:min-h-[calc(100svh-64px)]">
      <div className="shell flex flex-wrap items-end justify-between gap-x-12 gap-y-2.5 pb-5 pt-6 md:py-[clamp(28px,4.5vh,56px)]">
        <h1 className="max-w-[25ch] text-[clamp(32px,9vw,46px)] lg:text-[clamp(34px,4.1vw,60px)]">Orvena connects everyone who looks after your health.</h1>
        <p className="font-display text-[clamp(20px,2vw,26px)] font-bold leading-tight text-pale">Find your space below and step in.</p>
      </div>

      <div className="flex flex-1 flex-col md:grid md:auto-rows-fr md:grid-cols-2 lg:flex lg:min-h-[400px] lg:flex-row">
        {PATHS.map((p, i) => {
          const on = i === open;
          return (
            <Link
              key={p.id}
              to={`/${p.id}`}
              style={{ '--c': p.color }}
              onPointerEnter={() => setOpen(i)}
              onFocus={() => setOpen(i)}
              className={`relative flex-[1_0_92px] overflow-hidden bg-(--c) transition-[flex-grow] duration-600 ease-soft -outline-offset-[6px] md:min-h-[230px] md:first:col-span-2 lg:min-h-0 ${on ? 'lg:flex-[2.5_1_0]' : 'lg:flex-[1_1_0]'}`}
            >
              <img src={`/img/${p.id}.webp`} alt="" className={`absolute inset-y-0 right-0 h-full w-[62%] max-w-none object-cover md:w-full ${FOCUS[p.id]}`} />
              {/* phone: colour fades into the photo; tablet and up: dark foot; desktop: closed doors are tinted */}
              <i className="absolute inset-0 bg-[linear-gradient(90deg,var(--c)_42%,transparent_82%)] md:hidden" />
              <i className={`absolute inset-0 hidden bg-(--c) transition-opacity duration-500 lg:block ${on ? 'opacity-0' : 'opacity-68'}`} />
              <i className={`absolute inset-0 hidden bg-[linear-gradient(to_top,rgba(6,41,58,.92),rgba(6,41,58,0)_55%)] transition-opacity duration-500 md:block ${on ? '' : 'lg:opacity-50'}`} />
              <span className="absolute left-[18px] right-[34%] top-1/2 -translate-y-1/2 md:bottom-6 md:left-[4vw] md:right-16 md:top-auto md:translate-y-0 lg:left-6 lg:right-5">
                <b className="block font-display text-[21px] font-extrabold leading-[1.1] tracking-[-0.02em] md:text-2xl lg:text-[clamp(19px,2vw,30px)]">{p.door}</b>
                <small className="mt-[3px] block text-[15px] leading-[1.35] md:mt-2 md:text-base md:text-[#E6F1F4] lg:min-h-[2.7em]">{p.line}</small>
              </span>
              <Arrow className={`absolute bottom-3 right-3.5 size-7 transition duration-500 ease-soft md:bottom-6 md:right-6 lg:bottom-auto lg:right-[22px] lg:top-[22px] lg:size-[46px] ${on ? '' : 'lg:-translate-x-3.5 lg:opacity-0'}`} />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
