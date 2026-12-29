import { useState } from 'react';
import { MONTHS } from '../../data/year.js';

/* What HR sees after the January check-up. Choose a finding to see what it means and when the plan covers it. */
export default function HealthDashboard({ company, report, year }) {
  const [chosen, setChosen] = useState(null);
  const { checked, followUp, findings } = report;
  const finding = findings.find(f => f.id === chosen) ?? findings[0];
  const month = year.findIndex(m => m.finding?.id === finding.id);
  const widest = findings[0].share;
  const totals = [
    [company.people.toLocaleString('en-IN'), 'employees'],
    [checked.toLocaleString('en-IN'), 'had their check-up'],
    [followUp.toLocaleString('en-IN'), 'should see a doctor']
  ];
  return (
    <div className="overflow-hidden rounded-xl border-2 border-navy">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 bg-navy px-5 py-4 text-white md:px-7">
        <h3>HR dashboard, January</h3>
        <span className="font-semibold">Sample numbers, not real people</span>
      </div>
      <dl className="grid grid-cols-3 border-b border-line">
        {totals.map(([n, label]) => (
          <div key={label} className="flex flex-col-reverse justify-end border-line px-3 py-4 not-first:border-l sm:px-5 md:px-7 md:py-5">
            <dt className="text-sm leading-snug text-mute md:text-base">{label}</dt>
            <dd className="font-display text-[clamp(26px,3.6vw,46px)] font-extrabold leading-tight tabular-nums">{n}</dd>
          </div>
        ))}
      </dl>
      <div className="grid lg:grid-cols-[1.35fr_1fr]">
        <div className="p-3 sm:p-5 md:px-5 md:py-6">
          <p className="px-2 font-display text-lg font-bold">How many people have what</p>
          <p className="px-2 text-sm text-mute">Choose a row to see what it means.</p>
          <div className="mt-3 grid gap-0.5">
            {findings.map(f => (
              <button
                key={f.id}
                type="button"
                aria-pressed={f === finding}
                onClick={() => setChosen(f.id)}
                className={`grid grid-cols-[1fr_auto] gap-x-4 gap-y-1.5 rounded-lg px-2 py-2 text-left transition-colors ${f === finding ? 'bg-mist' : 'hover:bg-mist/60'}`}
              >
                <span className={f === finding ? 'font-bold' : 'font-semibold'}>{f.name}</span>
                <span className="tabular-nums"><b>{f.people.toLocaleString('en-IN')}</b> <span className="text-mute">({f.share}%)</span></span>
                <span aria-hidden="true" className="col-span-2 h-3">
                  <span className={`block h-full rounded-r-[4px] transition-[width] duration-500 ease-soft ${f === finding ? 'bg-btn' : 'bg-teal'}`} style={{ width: `${(f.share / widest) * 100}%` }} />
                </span>
              </button>
            ))}
          </div>
        </div>
        <div aria-live="polite" className="bg-mist p-5 md:p-7">
          <h4 className="font-display text-[clamp(22px,2.2vw,28px)] font-extrabold leading-tight tracking-[-0.015em]">{finding.name}</h4>
          <p className="mt-2 font-semibold">{finding.people.toLocaleString('en-IN')} of the {checked.toLocaleString('en-IN')} people checked</p>
          <p className="mt-3">{finding.text}</p>
          <p className="mt-5 font-bold">What the plan does in {MONTHS[month]}</p>
          <ul className="mt-2 grid gap-1.5">
            {year[month].perks.map(p => <li key={p} className="flex items-center gap-2.5"><i className="size-3 flex-none rounded-sm bg-teal" />{p}</li>)}
          </ul>
          <p className="mt-5 text-sm text-mute">
            {finding.from === 'tests' ? 'Found in the health tests.' : 'From a short private questionnaire.'} One person can be in more than one row. HR sees totals only, never names or reports.
          </p>
        </div>
      </div>
    </div>
  );
}
