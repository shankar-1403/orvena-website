import { useState } from 'react';
import Player from './Player.jsx';
import Arrow from './Arrow.jsx';
import { FILMS } from '../data/content.js';

const TITLES = ['Without Orvena', 'With Orvena'];

/* Two films side by side: the day with papers (muted) against the day with Orvena (in colour) */
export default function Films() {
  const [big, setBig] = useState(null);
  return (
    <section className="sheet section-y relative mt-3 bg-midnight text-white">
      <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 w-1/2 bg-[linear-gradient(to_left,rgba(19,96,116,.45),transparent)]" />
      <div className="shell">
        <div className="grid items-end gap-x-16 gap-y-4 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <h2 data-reveal className="max-w-[18ch]">One checkup, two very different days</h2>
          <p data-reveal style={{ '--d': '100ms' }} className="max-w-[34em] text-[17px] leading-[1.65] text-pale md:text-[18px]">Two short videos of the same hospital visit, in Hinglish.</p>
        </div>

        <div className="relative mt-12 flex flex-col gap-10 md:mt-16 md:flex-row md:gap-4">
          {FILMS.map((film, i) => {
            const grow = big === null ? (i ? 'md:flex-[1.25_1_0]' : 'md:flex-[1_1_0]') : big === i ? 'md:flex-[4.2_1_0]' : 'md:flex-[1_1_0]';
            return (
              <figure key={film.src} data-reveal style={{ '--d': `${i * 140}ms` }} className={`transition-[flex-grow] duration-700 ease-spring ${grow}`}>
                <div className={`relative ${i ? 'bezel-dark ring-1 ring-orange/40' : 'bezel-dark'}`}>
                  <Player
                    {...film}
                    label={TITLES[i]}
                    onStart={() => setBig(i)}
                    className="aspect-video rounded-[22px] md:aspect-auto md:h-[clamp(300px,38vw,520px)]"
                    videoClass={i === 0 && big !== 0 ? 'saturate-[.35] brightness-[.92]' : ''}
                  />
                  <span aria-hidden="true" className={`pointer-events-none absolute left-5 top-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-display text-[13px] font-bold tracking-[0.02em] backdrop-blur-md ${i ? 'bg-orange text-white' : 'bg-white/80 text-ink'}`}>
                    <i className={`size-1.5 rounded-full ${i ? 'bg-white' : 'bg-ink/50'}`} />
                    {TITLES[i]}
                  </span>
                </div>
                <figcaption className="px-2 pt-5 md:pr-4">
                  <b className="block font-display text-xl font-extrabold leading-tight tracking-[-0.025em]">{TITLES[i]}</b>
                  <span className="mt-2 block max-w-[34em] text-pale">{film.text}</span>
                </figcaption>
              </figure>
            );
          })}
          {/* the turn from one day to the other */}
          <span aria-hidden="true" className="absolute left-1/2 top-[clamp(150px,19vw,260px)] z-10 hidden size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white font-display text-sm font-extrabold text-ink shadow-[0_14px_30px_-10px_rgba(0,0,0,.6)] ring-[6px] ring-midnight transition-[left] duration-700 ease-spring md:grid" style={{ left: big === null ? '44.4%' : big === 0 ? '80.8%' : '19.2%' }}>
            <Arrow className="size-5" />
          </span>
        </div>
      </div>
    </section>
  );
}
