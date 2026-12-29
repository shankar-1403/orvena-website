import Button from './Button.jsx';
import { contactLink } from '../lib/contact.js';

export default function Faq({ items, cta, href = contactLink(cta) }) {
  return (
    <section className="section-y">
      <div className="shell grid items-start gap-10 md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div>
          <h2>Common questions</h2>
          <Button href={href} className="mt-7">{cta}</Button>
        </div>
        <div className="border-b-2 border-ink">
          {items.map(([question, answer], i) => (
            <details key={question} open={i === 0} className="group border-t-2 border-ink">
              <summary className="flex list-none justify-between gap-5 py-5 font-display text-xl font-bold leading-[1.3] [&::-webkit-details-marker]:hidden">
                {question}
                <span aria-hidden="true" className="flex-none font-sans text-[28px] leading-none text-orange before:content-['+'] group-open:before:content-['−']" />
              </summary>
              <p className="max-w-[42em] pb-6 pr-10 text-mute">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
