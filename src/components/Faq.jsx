import Button from './Button.jsx';
import { contactLink } from '../lib/contact.js';

/* Frequently asked questions as one wide chat window: each question is a message you send,
   and the answer arrives from Orvena when you open it */
export default function Faq({ items, cta, href = contactLink(cta) }) {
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

          <div className="grid gap-4 p-4 md:p-8">
            {items.map(([question, answer], i) => (
              <details key={question} name="faq" open={i === 0} data-reveal style={{ '--d': `${i * 70}ms` }} className="group grid gap-2.5">
                {/* the question: your message, on the right */}
                <summary className="ml-auto flex max-w-[min(88%,640px)] cursor-pointer list-none items-center gap-3 rounded-[22px] rounded-br-md bg-(--c,var(--color-navy)) px-5 py-3.5 font-display text-[16px] font-bold leading-[1.35] tracking-[-0.01em] text-white shadow-[0_10px_24px_-14px_rgba(8,54,71,.7)] transition-transform duration-300 active:scale-[.98] md:text-[17px] [&::-webkit-details-marker]:hidden">
                  <span className="flex-1">{question}</span>
                  <span aria-hidden="true" className="relative grid size-7 flex-none place-items-center rounded-full bg-white/15">
                    <i className="absolute h-[2px] w-3 rounded-full bg-white" />
                    <i className="absolute h-3 w-[2px] rounded-full bg-white transition-transform duration-500 ease-spring group-open:rotate-90" />
                  </span>
                </summary>
                {/* the answer: from Orvena, on the left */}
                <div className="mt-2.5 flex max-w-[min(92%,680px)] items-end gap-2.5">
                  <span aria-hidden="true" className="grid size-8 flex-none place-items-center rounded-full bg-white shadow-[0_0_0_1px_rgba(20,103,125,.15)]">
                    <img src="/img/icon.png" alt="" width="62" height="64" className="size-5 object-contain" />
                  </span>
                  <p className="rounded-[22px] rounded-bl-md bg-white px-5 py-3.5 text-[15.5px] leading-[1.6] text-[#0A2A35] shadow-[0_1px_2px_rgba(10,42,53,.05),0_10px_24px_-18px_rgba(20,103,125,.35)] ring-1 ring-[#14677D]/10">{answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
