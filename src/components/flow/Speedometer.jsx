const ZONES = [
  { from: 0, to: 40, color: '#EC4A5C' },
  { from: 40, to: 70, color: '#F2B65C' },
  { from: 70, to: 100, color: '#35A9A4' }
];
const CX = 100, CY = 100, R = 80;

/* A point on the dial: 0 is far left, 100 is far right */
const at = (score, radius = R) => {
  const angle = Math.PI * (1 - score / 100);
  return [CX + radius * Math.cos(angle), CY - radius * Math.sin(angle)].map(n => n.toFixed(2)).join(' ');
};

export default function Speedometer({ label, score, note, change }) {
  return (
    <div className="mx-3.5 flex flex-col items-center gap-1.5 pt-1">
      <svg viewBox="0 0 200 124" role="img" aria-label={`${label}: ${score} out of 100`} className="w-full max-w-[250px] flex-none sm:max-w-[360px] lg:max-w-[290px]">
        {ZONES.map(zone => (
          <path key={zone.from} d={`M${at(zone.from + (zone.from ? 0.8 : 0))}A${R} ${R} 0 0 1 ${at(zone.to - (zone.to < 100 ? 0.8 : 0))}`} fill="none" stroke={zone.color} strokeWidth="20" />
        ))}
        {[0, 20, 40, 60, 80, 100].map(tick => (
          <path key={tick} d={`M${at(tick, 64)}L${at(tick, 58)}`} className="stroke-mute stroke-[1.6]" />
        ))}
        <g className="motion-safe:animate-sweep [transform-origin:100px_100px]" style={{ transform: `rotate(${(score - 50) * 1.8}deg)` }}>
          <path d="M95.5 100L100 34L104.5 100z" className="fill-deep" />
        </g>
        <circle cx={CX} cy={CY} r="9" className="fill-deep" />
        <circle cx={CX} cy={CY} r="3.5" className="fill-orange" />
        <text x="20" y="121" textAnchor="middle" className="fill-mute text-[11px] font-semibold">0</text>
        <text x="180" y="121" textAnchor="middle" className="fill-mute text-[11px] font-semibold">100</text>
      </svg>
      <div className="text-center">
        <b className="block font-display text-base font-extrabold leading-tight text-navy sm:text-lg">{label}</b>
        <p className="font-display text-[40px] font-extrabold leading-none tracking-[-0.04em] text-ink sm:text-[52px]">
          {score}<span className="ml-1.5 text-base font-bold tracking-normal text-mute">out of 100</span>
        </p>
        <span className="block text-[13px] leading-[1.35] text-mute sm:text-sm">{note}</span>
        <b className="block text-[13px] text-ok sm:text-sm">{change}</b>
      </div>
    </div>
  );
}
