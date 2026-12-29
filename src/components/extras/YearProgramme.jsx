import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import Button from '../Button.jsx';
import HealthDashboard from './HealthDashboard.jsx';
import { AUDIT, CHECKUP, COMPANIES, MONTHS, PERKS, WORK, buildReport, buildYear } from '../../data/year.js';

/* Open to every employee on any day. Keep the discounts the same as in content.js. */
const ALL_YEAR = [
  ['Pharmacy', 'Up to 20% off medicines'],
  ['Lab Tests', 'Up to 40% off at partner labs'],
  ['Doctor Consultation', 'Appointments in person or online'],
  ['Dietitian Consultation', 'One-to-one advice and a food plan'],
  ['Yoga and Gym', 'Yoga sessions and gym offers from day 1'],
  ['Stress Management', 'Private support from a counsellor']
];
/* What HR gets out of it */
const GAINS = [
  { title: 'Something for everyone', text: 'Medicines, tests, doctors, food and fitness, so every employee finds a benefit they need.' },
  { title: 'Savings they can feel', text: 'Lower prices on medicines and tests that employees already pay for.' },
  { title: 'Less work for HR', text: 'You choose the benefits. Orvena plans and runs them.' },
  { title: 'Proof that people use it', text: 'See how many employees use the benefits, as group totals with nobody named.' }
];
const columns = 'grid grid-cols-12 gap-[clamp(4px,1vw,14px)]';
const count = n => `${n} ${n === 1 ? 'perk' : 'perks'}`;
const colour = perk => (perk === CHECKUP ? 'bg-deep' : perk === AUDIT ? 'bg-btn' : 'bg-teal');
const LEGEND = [[CHECKUP, 'Health Check-up, every January'], [AUDIT, 'Cafeteria Audit, once a quarter'], ['', 'Other perks']];
const stepClass = 'min-h-11 rounded-lg border-2 border-ink px-4 font-bold disabled:cursor-default disabled:border-line disabled:text-mute';

const findings = ({ findings: [first, second] }) => `${first.name} and ${second.name.toLowerCase()} came up most, so they come first.`;
const selectClass = 'mt-1.5 block min-h-13 w-full rounded-lg border-2 border-mute bg-white px-4 py-2.5 text-lg font-bold text-ink';

/* Company details > HR dashboard > Check plans > 12-month programme.
   onSize also fills in the number of employees in the enquiry form. */
export default function YearProgramme({ onSize }) {
  const [size, setSize] = useState('201 to 500');
  const [workName, setWorkName] = useState(WORK[0].name);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const plan = useRef(null);
  const company = COMPANIES.find(c => c.size === size);
  const work = WORK.find(w => w.name === workName);
  const report = buildReport(company, work);
  const year = buildYear(company, report);
  const { perks, text, finding } = year[active];
  const total = year.flatMap(m => m.perks).length;
  const place = perk => company.places[PERKS[perk][1]] ?? PERKS[perk][1];
  const showPlan = () => {
    flushSync(() => setOpen(true));
    plan.current.focus({ preventScroll: true });
    plan.current.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  return (
    <section className="section-y">
      <div className="shell">
        <h2 className="max-w-[22ch]">A new perk every month. Help on any day of the year.</h2>
        <p className="mt-4 max-w-[38em] text-[17px] text-mute md:text-[18px]">The year starts with a health check-up in January. Its results show what your people need, and the rest of the year is planned around them. Try it with a company like yours.</p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:max-w-[760px]">
          <label className="font-bold">
            Number of employees
            <select value={size} onChange={e => { setSize(e.target.value); setActive(0); onSize?.(e.target.value); }} className={selectClass}>
              {COMPANIES.map(c => <option key={c.size}>{c.size}</option>)}
            </select>
          </label>
          <label className="font-bold">
            How your people work
            <select value={workName} onChange={e => { setWorkName(e.target.value); setActive(0); }} className={selectClass}>
              {WORK.map(w => <option key={w.name}>{w.name}</option>)}
            </select>
          </label>
        </div>

        <div className="mt-6"><HealthDashboard company={company} report={report} year={year} /></div>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button type="button" onClick={showPlan} className="w-full sm:w-auto">Check plans</Button>
          <p className="max-w-[34em] text-mute">See the 12-month programme built from this dashboard.</p>
        </div>

        {open && <div className="mt-14">
        <h3 ref={plan} tabIndex={-1} className="scroll-mt-32 text-[clamp(22px,2.4vw,32px)] outline-none lg:scroll-mt-24">Your year, planned from the check-up</h3>
        <p className="mt-3 max-w-[44em] text-[17px] text-mute md:text-[18px]">{findings(report)} {company.text}</p>

        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2 font-semibold">
          {LEGEND.map(([perk, label]) => <span key={label} className="flex items-center gap-2.5"><i className={`size-4 rounded-sm ${colour(perk)}`} />{label}</span>)}
        </div>
        <p className="mt-2 text-sm text-mute">Each block is one perk, {total} over the year. A taller month has more to offer. Choose a month to see what happens in it.</p>

        <div key={size + workName} className={`${columns} mt-4 h-[clamp(340px,34vw,420px)] border-b-4 border-ink`}>
          {year.map(({ perks: list }, i) => (
            <button
              key={MONTHS[i]}
              type="button"
              aria-pressed={active === i}
              aria-label={`${MONTHS[i]}, ${count(list.length)}: ${list.join(', ')}`}
              onClick={() => setActive(i)}
              className={`flex h-full flex-col justify-end rounded-t-lg transition-colors ${active === i ? 'bg-mist' : 'hover:bg-mist/60'}`}
            >
              <b className="mb-2 rotate-180 self-center whitespace-nowrap text-center font-display text-[12px] font-bold leading-tight [text-orientation:sideways] [writing-mode:vertical-rl] md:text-[15px] lg:-mx-1.5 lg:rotate-0 lg:whitespace-normal lg:text-[12px] lg:[writing-mode:horizontal-tb] xl:text-[14px]">{list[0].split(' ').map(word => <span key={word}><span className="whitespace-nowrap">{word}</span> </span>)}</b>
              <span className="flex h-[calc(var(--n)*11.5%)] w-full origin-bottom flex-col gap-0.5 lg:h-[calc(var(--n)*16%)] motion-safe:animate-grow" style={{ '--n': list.length, animationDelay: `${i * 45}ms` }}>
                {list.map((perk, block) => (
                  <span key={perk} className={`flex-1 ${block === 0 ? 'rounded-t-[4px]' : ''} ${colour(perk)}`} />
                ))}
              </span>
            </button>
          ))}
        </div>
        <div aria-hidden="true" className={`${columns} mt-2 text-center text-[13px] md:text-sm`}>
          {MONTHS.map((m, i) => <span key={m} className={active === i ? 'font-extrabold' : 'font-semibold text-mute'}>{m[0]}<span className="hidden md:inline">{m.slice(1, 3)}</span></span>)}
        </div>

        <div className="mt-6 rounded-xl bg-mist p-5 md:p-7">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <h3 className="text-[clamp(20px,1.9vw,24px)]">{MONTHS[active]}: {perks[0]}</h3>
            <div className="flex gap-2.5">
              <button type="button" disabled={active === 0} onClick={() => setActive(active - 1)} className={stepClass}>Previous</button>
              <button type="button" disabled={active === 11} onClick={() => setActive(active + 1)} className={stepClass}>Next month</button>
            </div>
          </div>
          {finding && <p className="mt-3 font-bold">Why: {finding.people.toLocaleString('en-IN')} people have {finding.name.toLowerCase()}</p>}
          <p className={`max-w-[44em] ${finding ? 'mt-1' : 'mt-3'}`}>{text}</p>
          <ul aria-label="What employees get" className="mt-5 grid gap-x-8 gap-y-5 md:grid-cols-2">
            {perks.map(perk => (
              <li key={perk} className="grid grid-cols-[auto_1fr] gap-x-3">
                <i className={`mt-1.5 size-4 rounded-sm ${colour(perk)}`} />
                <div>
                  <b className="font-display text-lg font-bold">{perk}</b>
                  <p className="text-base text-mute">{PERKS[perk][0]}</p>
                  <p className="text-base font-semibold">{place(perk)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        </div>}

        <h3 className="mt-14 text-[clamp(20px,1.9vw,24px)]">Open all year, whenever someone needs it</h3>
        <ul className="mt-4 grid gap-1.5">
          {ALL_YEAR.map(([name, text]) => (
            <li key={name} className="flex flex-wrap items-center gap-x-5 rounded-lg bg-navy px-5 py-3 text-white">
              <b className="w-full font-display text-lg font-bold sm:w-60">{name}</b>
              <span className="flex-1">{text}</span>
              <span aria-hidden="true" className="hidden items-center gap-3 text-sm font-semibold md:flex">Jan<i className="h-0.5 w-[clamp(60px,16vw,220px)] bg-white/50" />Dec</span>
            </li>
          ))}
        </ul>

        <ol className="mt-10 grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {GAINS.map(({ title, text }) => (
            <li key={title} className="border-t-2 border-ink pt-4">
              <h3>{title}</h3>
              <p className="mt-2 text-base text-mute">{text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button href="#enquiry" className="w-full sm:w-auto">Plan this with our team</Button>
          <p className="text-sm text-mute">These are ideas, not a fixed plan. You decide what to offer and when. Discounts depend on the partner and your city.</p>
        </div>
      </div>
    </section>
  );
}
