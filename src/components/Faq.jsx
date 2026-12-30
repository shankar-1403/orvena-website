import { useState } from 'react';
import Button from './Button.jsx';
import { contactLink } from '../lib/contact.js';

/* Faint health doodles behind the chat, like a messaging app's wallpaper (24-unit icons placed on a 200 tile) */
const DOODLES = [
  ['translate(14 18) rotate(-12 12 12)', 'M6 3v5a4 4 0 0 0 8 0V3M10 12v2.5a5.5 5.5 0 0 0 11 0V12M21 10a1.6 1.6 0 1 0 0 .01'],
  ['translate(112 10) rotate(18 12 12)', 'M4.5 14.5l6-6a3.5 3.5 0 0 1 5 5l-6 6a3.5 3.5 0 0 1-5-5ZM7.5 11.5l5 5'],
  ['translate(64 72) rotate(-6 12 12)', 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3M7.5 15h9'],
  ['translate(160 84) rotate(10 12 12)', 'M12 20s-7-4.4-7-9.5A4 4 0 0 1 12 8a4 4 0 0 1 7 2.5C19 15.6 12 20 12 20Z'],
  ['translate(20 130) rotate(8 12 12)', 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Zm0 0v5h5M9 13h6M9 17h4'],
  ['translate(118 146) rotate(0 12 12)', 'M12 7v10M7 12h10'],
  ['translate(170 168) rotate(-14 12 12)', 'M3 12h4l2-5 4 10 2-5h6']
];
const Wallpaper = () => (
  <svg aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 size-full text-[#14677D]/[.16] [mask-image:linear-gradient(to_right,#000_0%,#000_30%,transparent_68%)] max-md:[mask-image:linear-gradient(to_bottom,#000,transparent_85%)]">
    <defs>
      <pattern id="faq-doodles" width="200" height="200" patternUnits="userSpaceOnUse">
        {DOODLES.map(([at, d]) => <path key={at} transform={at} d={d} className="fill-none stroke-current stroke-[1.5] [stroke-linecap:round] [stroke-linejoin:round]" />)}
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#faq-doodles)" />
  </svg>
);

/* Frequently asked questions as one wide chat window: each question is a message you send,
   and the answer arrives from Orvena when you open it. On wide screens the questions sit on the right
   and the open answer fills the left as one large reply */
const WIDE = '(min-width: 1024px)';
const Avatar = ({ big }) => (
  <span aria-hidden="true" className={`grid flex-none place-items-center rounded-full bg-white shadow-[0_0_0_1px_rgba(20,103,125,.15)] ${big ? 'size-11' : 'size-8'}`}>
    <img src="/img/icon.png" alt="" width="62" height="64" className={big ? 'size-6 object-contain' : 'size-5 object-contain'} />
  </span>
);
const BUBBLE = 'rounded-[22px] rounded-bl-md bg-white text-[#0A2A35] shadow-[0_1px_2px_rgba(10,42,53,.05),0_10px_24px_-18px_rgba(20,103,125,.35)] ring-1 ring-[#14677D]/10';

export default function Faq({ items, cta, href = contactLink(cta) }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="section-y">
      <div className="shell">
        <div data-reveal className="overflow-hidden rounded-[32px] bg-[#EAF5F8] shadow-[var(--shadow-soft)] ring-1 ring-line/60">
          {/* the window bar */}
          <div aria-hidden="true" className="flex items-center gap-3 border-b border-[#14677D]/10 bg-white px-5 py-3.5 md:px-7">
            <img src="/img/logo.webp" alt="" width="1100" height="280" className="h-5 w-auto" />
            <span className="ml-auto flex items-center gap-1.5"><i className="size-2 rounded-full bg-[#2E9E72]" /><i className="h-1.5 w-8 rounded-full bg-[#14677D]/15" /></span>
          </div>

          {/* the heading, inside the conversation */}
          <div className="flex flex-col gap-5 border-b border-[#14677D]/10 px-5 py-7 sm:flex-row sm:items-center sm:justify-between md:px-8 md:py-9">
            <h2 className="max-w-[18ch]">Frequently asked questions</h2>
            {cta && <Button arrow href={href} className="w-full flex-none sm:w-auto">{cta}</Button>}
          </div>

          <div className="relative isolate grid gap-x-10 p-4 md:p-8 lg:grid-cols-2 lg:items-center lg:p-10">
            <Wallpaper />
            {/* wide screens: the open answer, large, on the left */}
            <div aria-live="polite" className="hidden items-end gap-3 lg:flex">
              <Avatar big />
              <p key={open} className={`${BUBBLE} animate-rise rounded-[28px] rounded-bl-md px-8 py-7 text-[clamp(18px,1.45vw,21px)] leading-[1.6]`}>{items[open]?.[1]}</p>
            </div>

            <div className="grid gap-4">
              {items.map(([question, answer], i) => (
                <details key={question} name="faq" open={i === 0} data-reveal style={{ '--d': `${i * 70}ms` }} className="faq-item group grid"
                  onToggle={e => e.currentTarget.open && setOpen(i)}>
                  {/* the question: your message, on the right */}
                  <summary
                    onClick={e => { if (e.currentTarget.parentElement.open && window.matchMedia(WIDE).matches) e.preventDefault(); }}
                    className="ml-auto flex max-w-[min(88%,640px)] cursor-pointer list-none items-center gap-3 rounded-[22px] rounded-br-md bg-(--c,var(--color-navy)) px-5 py-3.5 font-display text-[16px] font-bold leading-[1.35] tracking-[-0.01em] text-white shadow-[0_10px_24px_-14px_rgba(8,54,71,.7)] transition-[transform,background-color,color,box-shadow] duration-500 ease-soft active:scale-[.98] md:text-[17px] lg:max-w-full lg:bg-white lg:text-ink lg:shadow-[0_1px_2px_rgba(10,42,53,.05),0_10px_24px_-18px_rgba(20,103,125,.35)] lg:ring-1 lg:ring-[#14677D]/10 lg:group-open:bg-(--c,var(--color-navy)) lg:group-open:text-white lg:group-open:ring-0 lg:group-open:shadow-[0_10px_24px_-14px_rgba(8,54,71,.7)] [&::-webkit-details-marker]:hidden">
                    <span className="flex-1">{question}</span>
                    <span aria-hidden="true" className="relative grid size-7 flex-none place-items-center rounded-full bg-current/15">
                      <i className="absolute h-[2px] w-3 rounded-full bg-current" />
                      <i className="absolute h-3 w-[2px] rounded-full bg-current transition-transform duration-500 ease-spring group-open:rotate-90" />
                    </span>
                  </summary>
                  {/* the answer: from Orvena, on the left (inline on phones and tablets) */}
                  <div className="faq-answer flex max-w-[min(92%,680px)] items-end gap-2.5 pb-1.5 pt-2.5 lg:hidden">
                    <Avatar />
                    <p className={`${BUBBLE} px-5 py-3.5 text-[15.5px] leading-[1.6]`}>{answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
