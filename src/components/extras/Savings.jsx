import { useState } from 'react';
import Status from '../Status.jsx';

const rupee = n => '₹' + Math.round(n).toLocaleString('en-IN');

function Slider({ label, value, max, step, onChange }) {
  return (
    <label className="mt-8 block">
      <span className="flex justify-between gap-4 text-lg font-bold">
        {label}
        <output className="font-display text-2xl font-extrabold leading-none tabular-nums">{rupee(value)}</output>
      </span>
      <input type="range" className="range" min="0" max={max} step={step} value={value} onChange={e => onChange(+e.target.value)} style={{ '--p': `${(value / max) * 100}%` }} />
    </label>
  );
}

function Bar({ label, amount, width, color }) {
  return (
    <div className="grid grid-cols-[1fr_auto] gap-x-4 pt-3.5 font-semibold">
      <dt>{label}</dt>
      <dd className="font-extrabold tabular-nums">{rupee(amount)}</dd>
      <dd aria-hidden="true" className={`col-span-2 mt-[7px] h-3 rounded-full transition-[width] duration-500 ease-soft ${color}`} style={{ width: `${width}%` }} />
    </div>
  );
}

export default function Savings() {
  const [medicine, setMedicine] = useState(3000);
  const [tests, setTests] = useState(8000);
  const yearly = medicine * 12, total = yearly + tests, saved = yearly * 0.25 + tests * 0.45;

  return (
    <section className="section-y">
      <div className="shell grid items-center gap-10 md:grid-cols-2 lg:gap-20">
        <div>
          <h2 data-reveal>What could your family save?</h2>
          <p data-reveal style={{ '--d': '100ms' }} className="mt-5 max-w-[36em] text-[17px] leading-[1.65] text-mute lg:text-[18px]">Members will get up to 25% off medicines and up to 45% off lab tests at partner pharmacies and labs. Move the sliders to match what you spend today.</p>
          <Slider label="Medicines each month" value={medicine} max={15000} step={250} onChange={setMedicine} />
          <Slider label="Lab tests each year" value={tests} max={50000} step={500} onChange={setTests} />
        </div>
        <div data-reveal className="ticket rounded-t-[28px] bg-btn px-6 pb-12 pt-7 text-white shadow-[var(--shadow-lift)] lg:px-10 lg:pb-[54px] lg:pt-10">
          <p className="mb-6"><Status value="soon" /></p>
          <span className="text-xl font-bold">You could save up to</span>
          <strong aria-live="polite" className="mb-2 mt-1 block font-display text-[clamp(44px,5.5vw,80px)] font-extrabold leading-none tracking-[-0.045em] tabular-nums">{rupee(saved)}</strong>
          <span className="text-xl font-bold">every year</span>
          <dl className="mt-7 border-t-2 border-dashed border-white/60 pt-1.5">
            <Bar label="You spend today" amount={total} width={total ? 100 : 0} color="bg-white" />
            <Bar label="With the highest discounts" amount={total - saved} width={total ? ((total - saved) / total) * 100 : 0} color="bg-[#FFD3B4]" />
          </dl>
          <small className="mt-5 block text-sm">The real discount depends on the medicine, the test and the partner.</small>
        </div>
      </div>
    </section>
  );
}
