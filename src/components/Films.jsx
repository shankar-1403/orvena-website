import { useState } from 'react';
import Player from './Player.jsx';
import { FILMS } from '../data/content.js';

const TITLES = ['Without Orvena', 'With Orvena'];

export default function Films() {
  const [big, setBig] = useState(null);
  return (
    <section className="section-y bg-navy text-white">
      <div className="shell">
        <h2>The same hospital visit, twice</h2>
        <p className="mt-4 max-w-[36em] text-[17px] text-pale md:text-[19px]">One man, one ordinary checkup. Watch his day with papers, then with Orvena.</p>
        <div className="mt-7 flex flex-col gap-9 md:mt-10 md:flex-row md:gap-1.5">
          {FILMS.map((film, i) => (
            <figure key={film.src} className={`transition-[flex-grow] duration-600 ease-soft ${big === i ? 'md:flex-[4.2_1_0]' : 'md:flex-[1_1_0]'}`}>
              <Player
                {...film}
                label={TITLES[i]}
                onStart={() => setBig(i)}
                className="aspect-video md:aspect-auto md:h-[clamp(300px,42vw,560px)]"
                videoClass={i === 0 && big !== 0 ? 'saturate-[.45]' : ''}
              />
              <figcaption className="pt-4 md:pr-4">
                <b className="block font-display text-2xl font-extrabold leading-tight">{TITLES[i]}</b>
                <span className="mt-1.5 block max-w-[34em] text-pale">{film.text}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
