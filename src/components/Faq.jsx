import Button from './Button.jsx';
import { contactLink } from '../lib/contact.js';

export default function Faq({ items, cta, href = contactLink(cta) }) {
  return (
    <section className="section-y">
      <div className="shell grid items-start gap-10 md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div className="md:sticky md:top-28">
          <h2 data-reveal>Common questions</h2>
          {cta && <div data-reveal style={{ '--d': '100ms' }}><Button arrow href={href} className="mt-8">{cta}</Button></div>}
        </div>
        <div className="grid gap-2.5">
          {items.map(([question, answer], i) => (
            <details key={question} open={i === 0} data-reveal style={{ '--d': `${i * 70}ms` }} className="group rounded-[22px] bg-white px-6 ring-1 ring-line/80 transition-shadow duration-500 open:shadow-[var(--shadow-soft)] md:px-7">
              <summary className="flex list-none items-center justify-between gap-5 py-5 font-display text-[17px] font-bold leading-[1.35] tracking-[-0.015em] md:text-[18px] [&::-webkit-details-marker]:hidden">
                {question}
                <span aria-hidden="true" className="relative grid size-9 flex-none place-items-center rounded-full bg-porcelain transition-colors duration-500 group-open:bg-orange">
                  <i className="absolute h-[2px] w-3.5 rounded-full bg-ink transition-colors group-open:bg-white" />
                  <i className="absolute h-3.5 w-[2px] rounded-full bg-ink transition-transform duration-500 ease-spring group-open:rotate-90 group-open:bg-white" />
                </span>
              </summary>
              <p className="max-w-[42em] pb-6 pr-10 leading-[1.65] text-mute">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
