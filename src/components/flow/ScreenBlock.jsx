import Speedometer from './Speedometer.jsx';

/* The pieces drawn inside a demo screen. Data comes from data/flows.js. */
const VALUE_TONE = { ok: 'text-ok', bad: 'text-bad', warm: 'text-warm', hot: 'text-warm' };
const TELL_TONE = { ok: 'border-[#BFE6CF] bg-[#E9F7EF] text-[#1E6B45]', bad: 'border-[#F3C4C9] bg-[#FDEDEE] text-[#9B1C2C]', warm: 'border-[#F6D2B4] bg-[#FFF3E8] text-[#8A3803]' };

/* A reading drawn as a SmartView Trend Heatmap row: previous, latest and change, tinted by range */
const HEAT = {
  bad: { tile: 'bg-[#FDEEF0] text-[#A12230]', status: 'High' },
  ok: { tile: 'bg-[#E7F3F1] text-[#0E5A4E]', status: 'In range' }
};
const first = v => parseFloat(String(v));
const Label = ({ children }) => <span className="mb-1 block text-[8.5px] font-bold uppercase tracking-[0.1em] text-[#4E6A75]">{children}</span>;
function Stat({ name, now, was, tone }) {
  const t = HEAT[tone === 'bad' ? 'bad' : 'ok'];
  const change = ((first(now) - first(was)) / first(was)) * 100;
  const up = change >= 0;
  return (
    <div className="border-t border-[#14677D]/10 pt-2 first:border-0 first:pt-0">
      <b className="block text-[13px] font-extrabold tracking-[-0.02em] text-[#0A2A35]">{name}</b>
      <div className="mt-1.5 grid grid-cols-3 gap-1.5 text-center">
        <div>
          <Label>Previous</Label>
          <div className="flex h-[38px] items-center justify-center rounded-xl bg-[#F2F8FA] px-1 text-[#0A2A35]">
            <b className="text-[15px] font-extrabold leading-none tracking-[-0.02em]">{was}</b>
          </div>
        </div>
        <div>
          <Label>Latest</Label>
          <div className={`flex h-[38px] flex-col items-center justify-center rounded-xl px-1 ${t.tile}`}>
            <b className="text-[15px] font-extrabold leading-none tracking-[-0.02em]">{now}</b>
            <span className="mt-0.5 text-[8.5px] font-bold leading-none">{t.status}</span>
          </div>
        </div>
        <div>
          <Label>Change</Label>
          <div className={`flex h-[38px] items-center justify-center gap-1 rounded-xl px-1 ${t.tile}`}>
            <svg aria-hidden="true" viewBox="0 0 12 12" className="size-2.5 flex-none fill-current">{up ? <path d="M6 2 11 10H1Z" /> : <path d="M6 10 1 2h10Z" />}</svg>
            <b className="text-[11.5px] font-extrabold leading-none tabular-nums">{up ? '+' : '−'}{Math.abs(change).toFixed(1)}%</b>
          </div>
        </div>
      </div>
    </div>
  );
}

/* HealthOS SmartView pieces, used when a phone screen shows readings */
const CARD = 'rounded-2xl border border-[#14677D]/10 bg-white shadow-[0_1px_2px_rgba(10,42,53,.05),0_10px_24px_-18px_rgba(20,103,125,.35)]';
const Glyph = ({ d, className = 'size-3' }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={`flex-none fill-none stroke-current stroke-[2.2] [stroke-linecap:round] [stroke-linejoin:round] ${className}`}><path d={d} /></svg>
);
const METRIC = {
  bad: { chip: 'border-[#F4C9CE] bg-[#FDEEF0] text-[#C42B3B]', pill: 'bg-[#FDEEF0] text-[#A12230]', ring: 'border-[#C42B3B]', delta: 'text-[#A12230]', status: 'High', at: '86%' },
  ok: { chip: 'border-[#BFE3D6] bg-[#E7F3F1] text-[#0E5A4E]', pill: 'bg-[#E7F3F1] text-[#0E5A4E]', ring: 'border-[#14677D]', delta: 'text-[#0E5A4E]', status: 'Normal', at: '48%' }
};
function Metric({ name, now, was, tone }) {
  const m = METRIC[tone === 'bad' ? 'bad' : 'ok'];
  const diff = first(now) - first(was);
  const up = diff >= 0;
  const step = Math.abs(diff);
  return (
    <div className={`${CARD} p-2.5`}>
      <div className="flex items-center justify-between gap-1">
        <span className="flex min-w-0 items-center gap-1.5">
          <span aria-hidden="true" className={`grid size-[22px] flex-none place-items-center rounded-[8px] border ${m.chip}`}><Glyph d="M3 17l6-6 4 4 8-8M15 7h6v6" /></span>
          <span className="text-[11px] font-bold leading-tight text-[#4E6A75]">{name}</span>
        </span>
        <span aria-hidden="true" className="grid size-5 flex-none place-items-center rounded-full text-[#14677D] ring-1 ring-[#14677D]/25"><Glyph d="M4 20h4L19 9l-4-4L4 16Z" className="size-2.5" /></span>
      </div>
      <b className="mt-1.5 block text-[20px] font-extrabold leading-none tracking-[-0.03em] text-[#0A2A35]">{now}</b>
      <span className={`mt-1.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-extrabold ${m.pill}`}>{m.status}</span>
      <div aria-hidden="true" className="relative mt-2 h-1.5 rounded-full bg-[#E3ECEF]">
        <i className="absolute inset-y-0 left-[22%] w-[34%] bg-[#8FD3A8]" />
        <i className={`absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-[2.5px] bg-white ${m.ring}`} style={{ left: m.at }} />
      </div>
      <div className="mt-1.5 flex items-center justify-between gap-1 text-[9.5px]">
        <span className="font-medium text-[#4E6A75]">was {was}</span>
        <b className={`flex items-center gap-0.5 font-extrabold ${m.delta}`}>
          <svg aria-hidden="true" viewBox="0 0 12 12" className="size-2 fill-current">{up ? <path d="M6 2 11 10H1Z" /> : <path d="M6 10 1 2h10Z" />}</svg>
          {Number.isInteger(step) ? step : step.toFixed(1)}
        </b>
      </div>
    </div>
  );
}
function Profile({ title, note, bad }) {
  return (
    <div className="mx-0.5 rounded-[20px] bg-[linear-gradient(to_bottom_right,#1B7A93,#14677D,#0F4A5C)] p-3 text-white shadow-[0_18px_40px_-18px_rgba(20,103,125,.45)]">
      <div className="flex items-center gap-2.5">
        <span aria-hidden="true" className="relative grid size-10 flex-none place-items-center rounded-full bg-[#0F4A5C] ring-2 ring-white/25">
          <Glyph d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0" className="size-[18px]" />
          <i className="absolute bottom-0 right-0 size-2.5 rounded-full bg-[#5BD08A] ring-2 ring-[#14677D]" />
        </span>
        <div className="min-w-0">
          <b className="block text-[16px] font-extrabold leading-tight tracking-[-0.02em]">{title}</b>
          {note && <span className="mt-1 inline-block rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-bold text-white/90 ring-1 ring-white/20">{note}</span>}
        </div>
      </div>
      <p className="mt-2.5 text-[10.5px] font-medium text-white/85">Health action center <span aria-hidden="true">•</span> {bad} {bad === 1 ? 'metric requires' : 'metrics require'} attention</p>
      <div aria-hidden="true" className="mt-1.5 grid grid-cols-3 gap-1.5"><i className="h-1 rounded-full bg-[#E8707D]" /><i className="h-1 rounded-full bg-[#F2C46B]" /><i className="h-1 rounded-full bg-[#0F4A5C]" /></div>
      <div aria-hidden="true" className="mt-2.5 grid grid-cols-[1.3fr_1fr] gap-2 text-[11px] font-bold">
        <span className="flex items-center justify-center gap-1 rounded-xl bg-[linear-gradient(to_right,#E0610A,#F08A3C)] py-1.5"><Glyph d="M4 7h16M4 12h16M4 17h16" />Insights</span>
        <span className="flex items-center justify-center gap-1 rounded-xl bg-white py-1.5 text-[#0A2A35]"><Glyph d="M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm12 7a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />Share</span>
      </div>
    </div>
  );
}

/* Colours for the risk groups on the HR dashboard */
const MOOD = {
  happy: { bar: 'bg-[#2E9E72]', dot: 'bg-[#2E9E72]', text: 'text-[#1B7355]' },
  neutral: { bar: 'bg-[#E3A33B]', dot: 'bg-[#E3A33B]', text: 'text-[#9A6410]' },
  sad: { bar: 'bg-[#D6455A]', dot: 'bg-[#D6455A]', text: 'text-[#B42335]' }
};

/* Colours for list statuses */
const LIST_TONE = {
  ok: { dot: 'bg-[#E7F3F1] text-[#0E5A4E]', pill: 'bg-[#E7F3F1] text-[#0E5A4E]' },
  warm: { dot: 'bg-[#FFF4E5] text-[#9A5A0E]', pill: 'bg-[#FFF4E5] text-[#9A5A0E]' },
  hot: { dot: 'bg-[#FFF2E8] text-[#C2540F]', pill: 'bg-[#FFF2E8] text-[#C2540F]' }
};

const BLOCKS = {
  speedometer: Speedometer,
  head: ({ title, note, smart }) => smart ? <Profile title={title} note={note} bad={smart.bad} /> : (
    <div className="flex items-center justify-between gap-2.5 px-3.5 pb-2.5 pt-3.5 in-[.phone-ui]:mb-2 in-[.phone-ui]:bg-[linear-gradient(to_bottom_right,#1B7A93,#14677D,#0F4A5C)] in-[.phone-ui]:pb-3.5 in-[.phone-ui]:pt-4">
      <strong className="flex items-center gap-2.5 text-[16px] font-extrabold leading-tight tracking-[-0.01em] text-[#0A2A35] in-[.phone-ui]:text-[18px] in-[.phone-ui]:text-white">
        <span aria-hidden="true" className="hidden size-7 flex-none place-items-center rounded-full bg-[#0F4A5C] text-white in-[.desk-ui]:grid">
          <svg viewBox="0 0 24 24" className="size-3.5 fill-none stroke-current stroke-[2.2] [stroke-linecap:round] [stroke-linejoin:round]"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2" /></svg>
        </span>
        {title}
      </strong>
      {note && <span className="whitespace-nowrap rounded-full bg-[#14677D]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#14677D] in-[.phone-ui]:bg-white/15 in-[.phone-ui]:text-white/90 in-[.phone-ui]:ring-1 in-[.phone-ui]:ring-white/20">{note}</span>}
    </div>
  ),
  row: ({ label, value, tone, smart }) => (
    <div className={`${smart ? `${CARD} mx-0.5 overflow-hidden !border-[#14677D]/10` : 'border-t'} flex min-h-11 items-center justify-between gap-3 border-[#14677D]/10 px-3.5 py-2.5 text-[13.5px] font-medium leading-[1.3] text-[#0A2A35] ${tone === 'hot' ? 'bg-[#FFF2E8] shadow-[inset_3px_0_0_var(--color-orange)] motion-safe:animate-glow' : ''}`}>
      <span>{label}</span>
      <b className={`min-w-min text-right ${VALUE_TONE[tone] ?? ''}`}>{value}</b>
    </div>
  ),
  tell: ({ text, tone, smart }) => smart ? (
    <div className={`${CARD} mx-0.5 border-l-[3px] px-3 py-2 ${tone === 'bad' ? '!border-l-[#C42B3B]' : '!border-l-[#14677D]'}`}>
      <span className={`flex items-center gap-1.5 text-[12.5px] font-extrabold leading-snug ${tone === 'bad' ? 'text-[#A12230]' : 'text-[#0A2A35]'}`}>
        <Glyph d={tone === 'bad' ? 'M12 3 2.5 20h19ZM12 10v4M12 17v.5' : 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 11v5M12 8v.5'} className="size-3.5" />{text}
      </span>
    </div>
  ) : (
    <div className={`mx-3 mb-2.5 mt-1 flex items-start gap-2 rounded-2xl border px-3 py-2.5 text-[13px] font-semibold leading-[1.35] ${TELL_TONE[tone] ?? 'border-[#14677D]/20 bg-[#14677D]/[0.07] text-[#0F4A5C]'}`}>
      <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-px size-4 flex-none fill-none stroke-current stroke-[2.2] [stroke-linecap:round] [stroke-linejoin:round]">
        {tone === 'ok' ? <><circle cx="12" cy="12" r="9" /><path d="m8 12.5 2.8 2.8L16 10" /></> : tone === 'bad' || tone === 'warm' ? <><path d="M12 3 2.5 20h19Z" /><path d="M12 10v4M12 17v.5" /></> : <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8v.5" /></>}
      </svg>
      <span>{text}</span>
    </div>
  ),
  button: ({ text, smart }) => (
    <div className={`relative ${smart ? 'mx-0.5 my-0' : 'mx-3 my-3'} rounded-2xl bg-[linear-gradient(to_right,#E0610A,#F08A3C)] px-5 py-3 text-center text-[14px] font-bold text-white shadow-[0_18px_40px_-18px_rgba(20,103,125,.45)] motion-safe:animate-[btn-glow_2.4s_ease-in-out_1s_infinite]`}>
      {text}
    </div>
  ),
  stats: ({ items, smart }) => smart ? (
    <div className="mx-0.5 grid grid-cols-2 gap-2">
      {items.map(item => <Metric key={item.name} {...item} />)}
    </div>
  ) : (
    <div className="grid gap-2 px-3 pb-3 in-[.desk-ui]:grid-cols-2 in-[.desk-ui]:gap-x-4 in-[.desk-ui]:[&>*]:border-0 in-[.desk-ui]:[&>*]:pt-0">
      {items.map(item => <Stat key={item.name} {...item} />)}
    </div>
  ),
  /* A list that is already in use: each row has a title, a detail, a time and a status */
  list: ({ items }) => (
    <div className="grid gap-1.5 px-3 pb-3">
      {items.map(([title, sub, when, tag, tone]) => (
        <div key={title + when} className="flex items-center gap-2.5 rounded-xl bg-[#F2F8FA] px-2.5 py-2 ring-1 ring-inset ring-[#14677D]/10">
          <span aria-hidden="true" className={`grid size-7 flex-none place-items-center rounded-full ${LIST_TONE[tone]?.dot ?? 'bg-[#14677D]/12 text-[#14677D]'}`}>
            <svg viewBox="0 0 24 24" className="size-3.5 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Zm0 0v5h5M9 13h6M9 17h4" /></svg>
          </span>
          <span className="grid min-w-0 flex-1 gap-0.5">
            <b className="truncate text-[12.5px] font-bold leading-tight text-[#0A2A35]">{title}</b>
            <span className="truncate text-[11px] font-medium leading-tight text-[#4E6A75]">{sub}</span>
          </span>
          <span className="flex-none text-[11px] font-semibold text-[#4E6A75]">{when}</span>
          <span className={`flex-none rounded-full px-2 py-0.5 text-[10.5px] font-bold ${LIST_TONE[tone]?.pill ?? 'bg-[#14677D]/10 text-[#14677D]'}`}>{tag}</span>
        </div>
      ))}
    </div>
  ),
  /* A group dashboard: four totals, a month-by-month chart and the split by risk */
  board: ({ tiles, chart, split }) => (
    <div className="grid gap-2 px-3 pb-3">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {tiles.map(([label, value, change], i) => (
          <div key={label} className="rounded-xl bg-[#F2F8FA] p-2.5 ring-1 ring-inset ring-[#14677D]/10">
            <span className="block truncate text-[11px] font-semibold text-[#4E6A75]">{label}</span>
            <span className="mt-1 flex items-end justify-between gap-2">
              <b className="text-[18px] font-extrabold leading-none text-[#0A2A35]">{value}</b>
              <svg aria-hidden="true" viewBox="0 0 40 14" className="h-3.5 w-10 flex-none"><polyline points="0,11 8,8 16,9 24,5 32,6 40,2" fill="none" stroke={['#14677D', '#2E9E72', '#E3A33B', '#D6455A'][i]} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
            {change && <span className="mt-1 block text-[10.5px] font-bold text-[#1B7355]">{change}</span>}
          </div>
        ))}
      </div>
      <div className="grid gap-2 sm:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="rounded-xl bg-[#F2F8FA] p-3 ring-1 ring-inset ring-[#14677D]/10">
          <span className="flex items-center justify-between gap-2 text-[11.5px] font-bold text-[#0A2A35]">
            {chart.title}
            <span className="flex items-center gap-2 text-[10px] font-semibold text-[#4E6A75]">
              <span className="flex items-center gap-1"><i className="size-2 rounded-sm bg-[#14677D]/55" />{chart.a}</span>
              <span className="flex items-center gap-1"><i className="size-2 rounded-sm bg-[#F08A3C]/70" />{chart.b}</span>
            </span>
          </span>
          <div className="mt-2.5 flex h-24 items-end gap-1.5">
            {chart.values.map((h, i) => (
              <span key={i} className="flex flex-1 flex-col justify-end gap-0.5" style={{ height: `${h}%` }}>
                <i className="flex-1 rounded-t-[4px] bg-[#14677D]/55" />
                <i className="h-[30%] rounded-b-[2px] bg-[#F08A3C]/70" />
              </span>
            ))}
          </div>
          <div className="mt-1 flex gap-1.5 text-center text-[9.5px] font-semibold text-[#4E6A75]">
            {chart.labels.map((m, i) => <span key={i} className="flex-1">{m}</span>)}
          </div>
        </div>
        <div className="hidden items-center gap-3 rounded-xl bg-[#F2F8FA] p-3 ring-1 ring-inset ring-[#14677D]/10 sm:flex">
          <svg aria-hidden="true" viewBox="0 0 36 36" className="size-20 flex-none -rotate-90">
            <circle cx="18" cy="18" r="14" fill="none" stroke="#14677D" strokeOpacity=".12" strokeWidth="6" />
            {split.reduce((acc, [, pct, mood]) => {
              const len = (pct / 100) * 88;
              acc.items.push(<circle key={mood} cx="18" cy="18" r="14" fill="none" stroke={{ happy: '#2E9E72', neutral: '#E3A33B', sad: '#D6455A' }[mood]} strokeWidth="6" strokeDasharray={`${len} 88`} strokeDashoffset={-acc.at} />);
              acc.at += len;
              return acc;
            }, { items: [], at: 0 }).items}
          </svg>
          <span className="grid min-w-0 flex-1 gap-1.5">
            {split.map(([label, pct, mood]) => (
              <span key={label} className="flex items-center gap-1.5 text-[11px] font-semibold text-[#0A2A35]">
                <i className={`size-2 flex-none rounded-full ${MOOD[mood].dot}`} />
                <span className="flex-1 truncate">{label}</span>
                <b className={MOOD[mood].text}>{pct}%</b>
              </span>
            ))}
          </span>
        </div>
      </div>
    </div>
  ),
  progress: ({ percent }) => (
    <div className="mx-4 mb-3.5 h-2 rounded bg-line">
      <div className="h-full origin-left rounded bg-orange motion-safe:animate-growx" style={{ width: `${percent}%` }} />
    </div>
  ),
  moods: ({ items }) => (
    <div className="px-3.5">
      {/* the whole team in one stacked bar */}
      <div aria-hidden="true" className="flex h-3 gap-0.5 overflow-hidden rounded-full">
        {items.map(([mood, name, percent]) => (
          <span key={name} className={`h-full origin-left motion-safe:animate-growx ${MOOD[mood].bar}`} style={{ width: `${percent}%` }} />
        ))}
      </div>
      <ul className="mt-3 grid gap-2">
        {items.map(([mood, name, percent, text]) => (
          <li key={name} className="rounded-xl bg-[#F6F9FA] px-3 py-2.5 ring-1 ring-inset ring-[#E8EEF0]">
            <div className="flex items-baseline justify-between gap-3">
              <b className="flex items-center gap-2 font-display text-[15px] font-extrabold leading-tight text-navy sm:text-base">
                <i aria-hidden="true" className={`size-2.5 flex-none rounded-full ${MOOD[mood].dot}`} />{name}
              </b>
              <b className={`font-display text-lg font-extrabold tabular-nums leading-none tracking-[-0.02em] sm:text-xl ${MOOD[mood].text}`}>{percent}%</b>
            </div>
            <div aria-hidden="true" className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#E4EBEE]">
              <div className={`h-full origin-left rounded-full motion-safe:animate-growx ${MOOD[mood].bar}`} style={{ width: `${percent}%` }} />
            </div>
            <span className="mt-1.5 block text-[12px] leading-[1.3] text-mute sm:text-[13px]">{text}</span>
          </li>
        ))}
      </ul>
    </div>
  ),
  metrics: ({ items }) => (
    <dl className="mx-3 mt-4 grid grid-cols-3 gap-3 border-t border-line pt-3 sm:mx-4">
      {items.map(([label, value]) => (
        <div key={label} className="flex flex-col justify-between">
          <dt className="text-xs leading-tight text-mute sm:text-[13px]">{label}</dt>
          <dd className="mt-0.5 font-display text-[17px] font-extrabold leading-tight sm:text-xl">{value}</dd>
        </div>
      ))}
    </dl>
  ),
  paper: ({ lab, date, rows }) => (
    <>
      <div className="flex items-baseline justify-between border-b-[3px] border-double border-[#333] pb-3 font-[Georgia,serif]">
        <b className="text-[22px]">{lab}</b>
        <span className="text-[15px]">{date}</span>
      </div>
      <table className="mb-5 mt-3.5 w-full font-mono text-[15px]">
        <thead>
          <tr className="text-[13px]"><th className="py-1 text-left">Test</th><th className="py-1 text-right">Result</th></tr>
        </thead>
        <tbody>
          {rows.map(([test, result]) => (
            <tr key={test} className="border-t border-dashed border-[#A8A698]">
              <td className="py-3">{test}</td>
              <td className="py-3 text-right font-bold">{result}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {['w-full', 'w-full', 'w-3/5'].map((w, i) => <div key={i} className={`mt-3 h-1.5 bg-[#DDDACD] ${w}`} />)}
    </>
  )
};

export default function ScreenBlock({ block, smart }) {
  const Block = BLOCKS[block.type];
  return <Block {...block} smart={smart} />;
}
