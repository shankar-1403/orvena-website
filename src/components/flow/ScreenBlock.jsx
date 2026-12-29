import Speedometer from './Speedometer.jsx';

/* The pieces drawn inside a demo screen. Data comes from data/flows.js. */
const VALUE_TONE = { ok: 'text-ok', bad: 'text-bad', warm: 'text-warm', hot: 'text-warm' };
const TELL_TONE = { ok: 'bg-[#DDF1E8] text-[#145A42]', bad: 'bg-[#FBE3E1] text-[#8E1B1B]', warm: 'bg-[#FFEFE2] text-[#8A3803]' };

function Stat({ name, now, was, points, tone }) {
  const lo = Math.min(...points), hi = Math.max(...points);
  const xy = points.map((p, i) => [4 + (i * 92) / (points.length - 1), 27 - ((p - lo) / (hi - lo || 1)) * 22]);
  const [x, y] = xy.at(-1);
  return (
    <div className={`rounded-lg border border-line pb-1.5 pl-[9px] pr-[7px] pt-2 ${tone === 'bad' ? '[--s:var(--color-bad)]' : '[--s:var(--color-ok)]'}`}>
      <span className="block whitespace-nowrap text-[13px] text-mute">{name}</span>
      <b className="mr-0.5 whitespace-nowrap font-display text-[21px] font-extrabold leading-tight text-(--s)">{now}</b>{" "}
      <small className="whitespace-nowrap text-[13px] text-mute">was {was}</small>
      <svg viewBox="0 0 100 32" aria-hidden="true" className="mt-0.5 block h-[26px] w-full">
        <polyline points={xy.map(p => p.join()).join(' ')} vectorEffect="non-scaling-stroke" className="fill-none stroke-(--s) stroke-[2.4] [stroke-linejoin:round]" />
        <circle cx={x} cy={y} r="3.4" className="fill-(--s)" />
      </svg>
    </div>
  );
}

/* Glossy ball with a simple expression */
const FACES = {
  happy: { ball: 'bg-[radial-gradient(circle_at_35%_25%,#C9F5F0,#6FD3CC_45%,#35A9A4)]', mouth: 'M20 37q12 16 24 0', eyes: 'M18 24q4 4 8 0M38 24q4 4 8 0' },
  neutral: { ball: 'bg-[radial-gradient(circle_at_35%_25%,#FFF0D2,#F2CB8C_45%,#D99A48)]', mouth: 'M21 42h22', eyes: 'M22 25v2M42 25v2' },
  sad: { ball: 'bg-[radial-gradient(circle_at_35%_25%,#FFA3A8,#EC4A5C_45%,#BC1F38)]', mouth: 'M20 46q12-13 24 0', eyes: 'M22 28v2M42 28v2M17 23l8-4M47 23l-8-4' }
};

function Face({ mood }) {
  const { ball, mouth, eyes } = FACES[mood];
  return (
    <span className={`block size-14 flex-none min-[360px]:size-[72px] rounded-full shadow-[inset_-4px_-6px_12px_rgba(6,41,58,.18)] sm:size-20 ${ball}`}>
      <svg viewBox="0 0 64 64" aria-hidden="true" className="size-full fill-none stroke-[#0B1E27] stroke-[3.6] [stroke-linecap:round] [stroke-linejoin:round]">
        <path d={mouth} />
        <path d={eyes} />
      </svg>
    </span>
  );
}

const BLOCKS = {
  speedometer: Speedometer,
  head: ({ title, note }) => (
    <div className="flex items-baseline justify-between gap-2.5 px-4 pb-3 pt-4">
      <strong className="font-display text-xl font-extrabold leading-tight tracking-[-0.02em]">{title}</strong>
      <span className="whitespace-nowrap text-[13px] text-mute">{note}</span>
    </div>
  ),
  row: ({ label, value, tone }) => (
    <div className={`flex min-h-12 items-center justify-between gap-3 border-t border-line px-4 py-[11px] text-[15px] leading-[1.3] ${tone === 'hot' ? 'bg-[#FFEFE2] shadow-[inset_4px_0_0_var(--color-orange)]' : ''}`}>
      <span>{label}</span>
      <b className={`min-w-min text-right ${VALUE_TONE[tone] ?? ''}`}>{value}</b>
    </div>
  ),
  tell: ({ text, tone }) => (
    <div className={`mx-3.5 mb-3 mt-1 rounded-lg px-3.5 py-3 text-[15px] font-semibold leading-[1.35] ${TELL_TONE[tone] ?? 'bg-mist'}`}>{text}</div>
  ),
  button: ({ text }) => (
    <div className="m-3.5 rounded-lg bg-navy p-[13px] text-center text-[15px] font-bold text-white">{text}</div>
  ),
  stats: ({ items }) => (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(104px,1fr))] gap-2 px-3.5 pb-3">
      {items.map(item => <Stat key={item.name} {...item} />)}
    </div>
  ),
  progress: ({ percent }) => (
    <div className="mx-4 mb-3.5 h-2 rounded bg-line">
      <div className="h-full rounded bg-orange" style={{ width: `${percent}%` }} />
    </div>
  ),
  moods: ({ items }) => (
    <ul className="px-3 sm:px-4">
      {items.map(([face, name, percent, text]) => (
        <li key={name} className="flex items-center gap-3 sm:gap-5">
          <Face mood={face} />
          <div className="flex-1">
            <b className="block font-display text-lg font-extrabold leading-tight tracking-[-0.02em] text-navy sm:text-[22px]">{name}</b>
            <span className="mt-0.5 block text-[13px] leading-[1.3] text-teal sm:text-sm">{text}</span>
          </div>
          <b className="font-display text-2xl font-extrabold tabular-nums tracking-[-0.03em] text-navy sm:text-[32px]">{percent}%</b>
        </li>
      ))}
    </ul>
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

export default function ScreenBlock({ block }) {
  const Block = BLOCKS[block.type];
  return <Block {...block} />;
}
