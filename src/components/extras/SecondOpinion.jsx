import Button from '../Button.jsx';
import DemoIntro from '../DemoIntro.jsx';
import Status from '../Status.jsx';
import Flow from '../flow/Flow.jsx';
import { FLOWS } from '../../data/flows.js';
import { contactLink } from '../../lib/contact.js';

const PERKS = [
  ['A new source of income', 'You are paid a fee for each opinion.', 'income'],
  ['Your hours', 'Accept a case only when you have time.', 'hours'],
  ['Wider reach', 'Help patients in cities where you have no clinic.', 'reach'],
  ['Complete cases', 'Reports, trends and allergies arrive organised.', 'cases'],
  ['No referral payments', 'You earn for your medical opinion and nothing else.', 'fair']
];
/* Line icons, one per perk */
const ICONS = {
  income: <path d="M7 5h10M7 9h10M9.5 5c3.5 0 5 1.6 5 4s-1.5 4-5 4H7l7.5 6" />,
  hours: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  reach: <><path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.4-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.4" /></>,
  cases: <><path d="M3.5 7.5A1.5 1.5 0 0 1 5 6h4l2 2h8a1.5 1.5 0 0 1 1.5 1.5V18a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 18z" /><path d="M8 13.5h8" /></>,
  fair: <><path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.1-7.5 9.5-4.3-1.4-7.5-4.9-7.5-9.5V6z" /><path d="M8.8 12.2l2.2 2.2 4.2-4.4" /></>
};
/* A soft light that follows the pointer across a card */
const follow = e => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
};

export default function SecondOpinion() {
  return (
    <section id="second-opinion" className="sheet section-y relative bg-teal text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(90%_70%_at_100%_0%,rgba(255,255,255,.10),transparent_60%)]" />
      <div className="shell">
        <DemoIntro title="Give second opinions, from wherever you are">
          <Status value="soon" /> Patients share their full record, so you start with the facts instead of a phone photo.
        </DemoIntro>
        <Flow flow={FLOWS.opinion} />
        <ul className="mt-14 grid gap-3 md:mt-20 md:grid-cols-2 lg:grid-cols-3">
          {PERKS.map(([title, text, icon], i) => (
            <li
              key={title}
              data-reveal
              onPointerMove={follow}
              style={{ '--d': `${(i % 3) * 80}ms` }}
              className="group relative isolate flex items-start gap-4 overflow-hidden rounded-[20px] bg-white/[0.06] p-5 ring-1 ring-inset ring-white/12 transition-[translate,background-color,box-shadow] duration-700 ease-spring before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:bg-[radial-gradient(340px_circle_at_var(--mx)_var(--my),rgba(255,255,255,.14),transparent_65%)] before:opacity-0 before:transition-opacity before:duration-500 hover:-translate-y-1 hover:bg-white/[0.09] hover:shadow-[0_30px_50px_-30px_rgba(0,0,0,.55)] hover:ring-white/25 hover:before:opacity-100"
            >
              <span aria-hidden="true" className="flex-none">
                <span className="grid size-10 place-items-center rounded-xl bg-white/10 text-white ring-1 ring-inset ring-white/15 transition-colors duration-500 group-hover:bg-orange group-hover:ring-orange">
                  <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-[1.7] [stroke-linecap:round] [stroke-linejoin:round]">{ICONS[icon]}</svg>
                </span>
              </span>
              <div>
                <b className="mb-1 block font-display text-[17px] md:text-[18px] font-extrabold leading-tight tracking-[-0.02em]">{title}</b>
                <span className="text-[15px] leading-relaxed text-white/78">{text}</span>
              </div>
            </li>
          ))}
          {/* The call to action closes the grid */}
          <li data-reveal style={{ '--d': '160ms' }} className="relative isolate grid min-h-[110px] place-items-center overflow-hidden rounded-[20px] bg-[linear-gradient(140deg,#e8783a,#d95f14_55%,#b84e10)] p-6 shadow-[0_30px_60px_-30px_rgba(217,95,20,.8)]">
            <span aria-hidden="true" className="absolute -right-14 -top-14 -z-10 size-48 rounded-full border border-white/25" />
            <span aria-hidden="true" className="absolute -right-4 -top-4 -z-10 size-28 rounded-full border border-white/25" />
            <span aria-hidden="true" className="absolute -bottom-16 -left-10 -z-10 size-44 rounded-full bg-white/10" />
            <Button look="white" arrow href={contactLink('I would like to join the second opinion panel')} className="w-full sm:w-auto">Register my interest</Button>
          </li>
        </ul>
      </div>
    </section>
  );
}
