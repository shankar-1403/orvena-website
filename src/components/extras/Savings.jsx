import { useState } from 'react';
import Status from '../Status.jsx';

const rupee = n => '₹' + Math.round(n).toLocaleString('en-IN');

const ICONS = {
  medicine: 'M10.5 20.5 3.5 13.5a5 5 0 0 1 7-7l7 7a5 5 0 0 1-7 7ZM7 10l7 7',
  tests: 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3M7.5 15h9'
};

/* One control: icon, label and amount, then the slider with its range marked */
function Slider({ label, icon, value, max, step, onChange }) {
  return (
    <label className="block rounded-[24px] bg-[#F4F7F8] p-5 ring-1 ring-inset ring-line/70 md:p-6">
      <span className="flex items-center gap-3">
        <span aria-hidden="true" className="grid size-10 flex-none place-items-center rounded-2xl bg-white text-btn shadow-[0_6px_14px_-8px_rgba(217,95,20,.6)] ring-1 ring-line/60">
          <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]"><path d={ICONS[icon]} /></svg>
        </span>
        <span className="flex-1 text-[16px] font-bold text-ink md:text-[17px]">{label}</span>
        <output className="font-display text-[clamp(22px,2.2vw,28px)] font-extrabold leading-none tracking-[-0.02em] tabular-nums text-ink">{rupee(value)}</output>
      </span>
      <input type="range" className="range mt-3" min="0" max={max} step={step} value={value} onChange={e => onChange(+e.target.value)} style={{ '--p': `${(value / max) * 100}%` }} />
      <span aria-hidden="true" className="flex justify-between text-[12px] font-semibold tabular-nums text-mute">
        <span>{rupee(0)}</span><span>{rupee(max)}</span>
      </span>
    </label>
  );
}

function Bar({ label, amount, width, color }) {
  return (
    <div className="grid grid-cols-[1fr_auto] gap-x-4 pt-4 font-semibold">
      <dt>{label}</dt>
      <dd className="font-extrabold tabular-nums">{rupee(amount)}</dd>
      <dd aria-hidden="true" className="col-span-2 mt-2 h-3 overflow-hidden rounded-full bg-white/18">
        <span className={`block h-full rounded-full transition-[width] duration-500 ease-soft ${color}`} style={{ width: `${width}%` }} />
      </dd>
    </div>
  );
}

export default function Savings() {
  const [medicine, setMedicine] = useState(3000);
  const [tests, setTests] = useState(8000);
  const yearly = medicine * 12, total = yearly + tests, saved = yearly * 0.25 + tests * 0.45;

  return (
    <section className="section-y">
      <div className="shell">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,.9fr)] lg:items-end">
          <h2 data-reveal className="max-w-[14ch]">What could your family save?</h2>
          <p data-reveal style={{ '--d': '100ms' }} className="max-w-[36em] text-[17px] leading-[1.65] text-mute lg:text-[18px]">Members will get up to 25% off medicines and up to 45% off lab tests at partner pharmacies and labs. Move the sliders to match what you spend today.</p>
        </div>

        {/* the calculator: controls on the left, the receipt on the right */}
        <div data-reveal className="mt-10 rounded-[40px] bg-white/55 p-2 shadow-[var(--shadow-lift)] ring-1 ring-line/60 md:mt-12 md:p-2.5">
          <div className="grid gap-2 rounded-[32px] bg-white p-2 ring-1 ring-line/50 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)]">
            <div className="grid content-center gap-3 p-3 md:p-5">
              <Slider label="Medicines each month" icon="medicine" value={medicine} max={15000} step={250} onChange={setMedicine} />
              <Slider label="Lab tests each year" icon="tests" value={tests} max={50000} step={500} onChange={setTests} />
            </div>

            <div className="ticket rounded-t-[26px] bg-btn px-6 pb-12 pt-7 text-white lg:px-9 lg:pb-[54px] lg:pt-9">
              <p className="mb-6"><Status value="soon" /></p>
              <span className="text-lg font-bold md:text-xl">You could save up to</span>
              <strong aria-live="polite" className="mb-2 mt-1 block font-display text-[clamp(44px,5vw,72px)] font-extrabold leading-none tracking-[-0.045em] tabular-nums">{rupee(saved)}</strong>
              <span className="text-lg font-bold md:text-xl">every year</span>
              <dl className="mt-7 border-t-2 border-dashed border-white/50 pt-1.5">
                <Bar label="You spend today" amount={total} width={total ? 100 : 0} color="bg-white" />
                <Bar label="With the highest discounts" amount={total - saved} width={total ? ((total - saved) / total) * 100 : 0} color="bg-[#FFD3B4]" />
              </dl>
              <small className="mt-5 block text-sm text-white/90">The real discount depends on the medicine, the test and the partner.</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
