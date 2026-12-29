import Button from './Button.jsx';
import { contactLink } from '../lib/contact.js';

const scrollToDemo = () => {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById('try').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
};

/* Every audience page: a large headline, then a row of tiles with the lede and actions,
   a wide photo, and an illustration of one private record for each person. */
/* The illustration in the hero's dark tile: shapes only, one story per page */
const Glyph = ({ d, className = 'size-4' }) => (
  <svg viewBox="0 0 24 24" className={`fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round] ${className}`}><path d={d} /></svg>
);
const ICON = {
  person: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0',
  pill: 'M10.5 20.5 3.5 13.5a5 5 0 0 1 7-7l7 7a5 5 0 0 1-7 7ZM7 10l7 7',
  pin: 'M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  tube: 'M9 3h6M10 3v12.5a2 2 0 0 0 4 0V3M10 10h4',
  doc: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Zm0 0v5h5M9 13h6M9 17h4',
  scope: 'M6 3v5a4 4 0 0 0 8 0V3M10 12v2.5a5.5 5.5 0 0 0 11 0V12M21 10a1.5 1.5 0 1 0 0 .1',
  check: 'm5 12.5 4.5 4.5L19 7.5',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  bell: 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 4 4',
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2'
};
/* the art sits centred in the space above the caption; a fixed height only for absolute layouts */
const Frame = ({ h = 'pb-[36px]', children }) => (
  <div aria-hidden="true" className="relative mx-auto flex min-h-[205px] w-full max-w-[300px] flex-1 items-center">
    <div className={`relative w-full ${h}`}>{children}</div>
  </div>
);

/* small drawing parts */
const Win = ({ className = '', children }) => (
  <span className={`relative block overflow-hidden rounded-2xl bg-white text-[#0A2A35] shadow-[0_24px_44px_-18px_rgba(0,0,0,.75)] ${className}`}>{children}</span>
);
const Head = ({ children }) => <span className="flex items-center gap-2 border-b border-[#14677D]/10 px-3 py-2">{children}</span>;
const Chip = ({ side = 'right-2', children }) => (
  <span className={`absolute bottom-0 ${side} z-10 flex items-center gap-2 rounded-2xl bg-white px-2.5 py-2 text-[#0A2A35] shadow-[0_16px_30px_-12px_rgba(0,0,0,.7)]`}>{children}</span>
);
const T = ({ c = 'text-[#0A2A35]', className = '', children }) => <span className={`block truncate leading-[1.25] ${c} ${className}`}>{children}</span>;
const Two = ({ a, b, light }) => (
  <span className="grid min-w-0 gap-0.5">
    <T className="text-[9.5px] font-bold" c={light ? 'text-white' : 'text-[#0A2A35]'}>{a}</T>
    <T className="text-[8px] font-medium" c={light ? 'text-white/70' : 'text-[#4E6A75]'}>{b}</T>
  </span>
);
const Pill = ({ c, children }) => <span className={`flex-none rounded-md px-1.5 py-[3px] text-[7.5px] font-bold leading-none ${c}`}>{children}</span>;
const Dot = ({ c }) => <i className={`size-1.5 flex-none rounded-full ${c}`} />;


/* Patient: a HealthOS-style summary of what changed, from two labs' reports (sample data, as in the demo) */
const Reports = () => (
  <Frame>
    <Win>
      <Head>
        <span className="grid size-6 flex-none place-items-center rounded-full bg-[#14677D] text-white"><Glyph d={ICON.person} className="size-3" /></span>
        <Two a="My reports" b="Updated today" />
        <span className="ml-auto grid size-6 flex-none place-items-center rounded-lg bg-[#EAF5F8] text-[#14677D]"><Glyph d={ICON.bell} className="size-3" /></span>
      </Head>
      <span className="grid gap-2 p-2.5">
        <span className="flex items-center gap-2.5 rounded-xl bg-[linear-gradient(135deg,#14677D,#0E4F5F)] p-2">
          <svg viewBox="0 0 36 36" className="size-8 flex-none -rotate-90"><circle cx="18" cy="18" r="14" fill="none" stroke="rgba(255,255,255,.2)" strokeWidth="4" /><circle cx="18" cy="18" r="14" fill="none" stroke="#F08A3C" strokeWidth="4" strokeLinecap="round" strokeDasharray="88" strokeDashoffset="26" /></svg>
          <span className="min-w-0 flex-1"><Two a="What changed" b="Since Sep" light /></span>
          <Pill c="bg-white/20 text-white">2 high</Pill>
        </span>
        <span className="grid grid-cols-3 gap-1.5">
          {[['HbA1c', '8.0', 'bg-[#FDEEF0]', 'text-[#C53D3D]'], ['LDL', '118', 'bg-[#E7F3F1]', 'text-[#2E8A64]'], ['Vitamin D', '34', 'bg-[#E7F3F1]', 'text-[#2E8A64]']].map(([k, v, t, c]) => (
            <span key={k} className={`grid min-w-0 gap-0.5 rounded-lg px-1.5 py-1 ${t}`}>
              <T className="text-[7.5px] font-semibold" c="text-[#4E6A75]">{k}</T>
              <T className="text-[12px] font-extrabold" c={c}>{v}</T>
            </span>
          ))}
        </span>
        <span className="grid grid-cols-[1fr_64px] items-center gap-2">
          <span className="grid min-w-0 gap-1.5">
            {[['Sugar is up', 'bg-[#D64545]', 'High', 'bg-[#FDEEF0] text-[#C53D3D]'], ['Vitamin D is better', 'bg-[#2E9E72]', 'Better', 'bg-[#E7F3F1] text-[#2E8A64]']].map(([k, d, tag, tc]) => (
              <span key={k} className="flex min-w-0 items-center gap-1.5"><Dot c={d} /><T className="flex-1 text-[8.5px] font-semibold">{k}</T><Pill c={tc}>{tag}</Pill></span>
            ))}
          </span>
          <svg viewBox="0 0 64 26" className="h-7 w-full"><path d="M0 22 L13 18 L26 20 L38 10 L51 12 L64 4 V26 H0Z" fill="rgba(217,95,20,.14)" /><polyline points="0,22 13,18 26,20 38,10 51,12 64,4" fill="none" stroke="#D95F14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><circle cx="64" cy="4" r="2.5" fill="#D95F14" /></svg>
        </span>
      </span>
    </Win>
    <Chip side="left-2">
      <span className="flex -space-x-2">
        {['bg-[#FBFAF5]', 'bg-white'].map(t => <span key={t} className={`grid size-7 place-items-center rounded-lg text-[#14677D] shadow-[0_0_0_1px_rgba(20,103,125,.18)] ring-2 ring-white ${t}`}><Glyph d={ICON.doc} className="size-3.5" /></span>)}
      </span>
      <Two a="2 labs" b="One record" />
      <span className="grid size-5 flex-none place-items-center rounded-full bg-[#2E9E72] text-white"><Glyph d={ICON.check} className="size-3" /></span>
    </Chip>
  </Frame>
);

/* Doctor: the morning in ClinicOS, the queue with the next patient picked out */
const Queue = () => (
  <Frame>
    <Win className="flex">
      <span className="grid w-[19%] flex-none content-start justify-items-center gap-2.5 bg-deep px-1.5 py-2.5">
        <i className="size-4 rounded-md bg-orange" />
        {[ICON.person, ICON.doc, ICON.pill, ICON.chart].map((d, n) => (
          <span key={d} className={`grid size-6 place-items-center rounded-md ${n ? 'text-white/45' : 'bg-white/15 text-white'}`}><Glyph d={d} className="size-3" /></span>
        ))}
      </span>
      <span className="grid min-w-0 flex-1 gap-2 p-2.5">
        <span className="flex items-center gap-2">
          <T className="text-[10px] font-extrabold">Today's queue</T>
          <span className="ml-auto flex h-4 items-center gap-1 rounded-full bg-[#F2F6F7] px-1.5 text-[7.5px] font-semibold text-[#4E6A75]"><Glyph d={ICON.search} className="size-2.5" />Search</span>
        </span>
        <span className="grid grid-cols-3 gap-1.5">
          {[['12', 'Patients', 'bg-[#EAF5F8]', [5, 8, 6, 10]], ['4', 'Waiting', 'bg-[#FFF2E8]', [7, 5, 9, 6]], ['8', 'Done', 'bg-[#E7F3F1]', [4, 7, 8, 11]]].map(([n, k, t, bars]) => (
            <span key={k} className={`flex min-w-0 items-end justify-between gap-1 rounded-lg p-1.5 ${t}`}>
              <span className="grid min-w-0"><T className="text-[12px] font-extrabold">{n}</T><T className="text-[7px] font-semibold" c="text-[#4E6A75]">{k}</T></span>
              <span className="flex flex-none items-end gap-[2px]">{bars.map((h, i) => <i key={i} className="w-[3px] rounded-sm bg-[#14677D]/45" style={{ height: h }} />)}</span>
            </span>
          ))}
        </span>
        <span className="grid gap-1">
          {[['Follow-up, age 52', 'Diabetes', '10:30', 'Now', 'bg-[#D95F14]'], ['New patient, age 34', 'Fever', '10:45', 'Next', 'bg-[#14677D]'], ['Review, age 61', 'Blood pressure', '11:00', 'Later', 'bg-[#7A8C93]']].map(([a, b, time, tag, c], n) => (
            <span key={a} className={`flex min-w-0 items-center gap-1.5 rounded-md px-1.5 py-1 ${n ? '' : 'bg-[#FFF2E8] shadow-[inset_2px_0_0_#D95F14]'}`}>
              <i className={`size-4 flex-none rounded-full opacity-80 ${c}`} />
              <span className="min-w-0 flex-1"><Two a={a} b={b} /></span>
              <T className="flex-none text-[7.5px] font-semibold" c="text-[#4E6A75]">{time}</T>
              <Pill c={n ? 'bg-[#14677D]/12 text-[#14677D]' : 'bg-orange text-white'}>{tag}</Pill>
            </span>
          ))}
        </span>
      </span>
    </Win>
    <Chip>
      <span className="grid size-7 flex-none place-items-center rounded-full bg-[#14677D] text-white"><Glyph d={ICON.person} className="size-3.5" /></span>
      <Two a="6 reports" b="History ready" />
      <svg viewBox="0 0 36 16" className="h-4 w-8 flex-none"><polyline points="0,9 8,9 11,3 15,14 19,6 22,9 36,9" fill="none" stroke="#D95F14" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </Chip>
  </Frame>
);

/* Chemist: the doctor's prescription arrives as a clear digital order */
const Prescription = () => (
  <Frame>
    <Win>
      <Head>
        <span className="grid size-6 flex-none place-items-center rounded-lg bg-orange/15 text-orange"><Glyph d={ICON.pill} className="size-3.5" /></span>
        <Two a="New prescription" b="From the clinic" />
        <span className="ml-auto"><Pill c="bg-[#2E9E72]/15 text-[#2E8A64]">New</Pill></span>
      </Head>
      <span className="grid gap-1.5 p-2.5">
        <span className="flex min-w-0 items-center gap-2 rounded-lg bg-[#EAF5F8] px-2 py-1.5">
          <i className="size-5 flex-none rounded-full bg-[#14677D]/35" />
          <span className="min-w-0 flex-1"><Two a="Follow-up, age 52" b="Repeat order" /></span>
          <span className="grid size-5 flex-none place-items-center rounded-md bg-white text-[#14677D]"><Glyph d={ICON.scope} className="size-3" /></span>
        </span>
        {[['Metformin 500', '30 tablets'], ['Vitamin D3', 'Once a week'], ['BP medicine', '30 tablets']].map(([a, b]) => (
          <span key={a} className="flex min-w-0 items-center gap-2 px-1 py-0.5">
            <span className="grid size-5 flex-none place-items-center rounded-md bg-[#14677D]/10 text-[#14677D]"><Glyph d={ICON.pill} className="size-3" /></span>
            <span className="min-w-0 flex-1"><Two a={a} b={b} /></span>
            <span className="flex h-4 flex-none items-center gap-1.5 rounded-full px-1.5 text-[8px] font-bold text-[#14677D] shadow-[inset_0_0_0_1px_rgba(20,103,125,.2)]"><span>−</span><span className="text-[#0A2A35]">1</span><span>+</span></span>
          </span>
        ))}
        <span className="mt-0.5 flex items-center justify-between border-t border-dashed border-[#14677D]/20 px-1 pt-1.5 text-[8px] font-semibold text-[#4E6A75]"><span>3 items</span><span className="font-bold text-[#0A2A35]">Ready to pack</span></span>
        <span className="flex h-6 items-center justify-center gap-1.5 rounded-lg bg-[linear-gradient(to_right,#E0610A,#F08A3C)] text-[9px] font-bold text-white">Send order<Glyph d={ICON.arrow} className="size-3" /></span>
      </span>
    </Win>
    <Chip>
      <span className="grid size-7 flex-none place-items-center rounded-full bg-orange/15 text-orange"><Glyph d={ICON.pin} className="size-4" /></span>
      <Two a="Your shop" b="1.2 km away" />
      <Dot c="bg-[#2E9E72]" />
    </Chip>
  </Frame>
);

/* Lab: one booking moves from sample to report to the doctor */
const SampleFlow = () => (
  <Frame>
    <Win>
      <Head>
        <span className="grid size-6 flex-none place-items-center rounded-lg bg-[#14677D]/10 text-[#14677D]"><Glyph d={ICON.tube} className="size-3.5" /></span>
        <Two a="Diabetes panel" b="Booked for 7:20" />
        <span className="ml-auto"><Pill c="bg-[#14677D]/12 text-[#14677D]">Tuesday</Pill></span>
      </Head>
      <span className="grid gap-2.5 p-2.5">
        <span className="grid grid-cols-[auto_1fr_auto_1fr_auto] items-start gap-x-1">
          {[[ICON.tube, 'Sample'], [ICON.doc, 'Report'], [ICON.scope, 'Doctor']].map(([d, k], n) => (
            <span key={k} className="contents">
              {n > 0 && <i className={`mt-3.5 h-0.5 ${n === 1 ? 'bg-[#2E9E72]' : 'bg-[repeating-linear-gradient(90deg,#14677D55_0_4px,transparent_4px_8px)]'}`} />}
              <span className="grid justify-items-center gap-1">
                <span className={`grid size-7 place-items-center rounded-full text-white ${n < 2 ? 'bg-[#2E9E72]' : 'bg-orange shadow-[0_0_0_4px_rgba(217,95,20,.18)]'}`}><Glyph d={n < 2 ? ICON.check : d} className="size-3.5" /></span>
                <T className="text-[7.5px] font-bold" c={n < 2 ? 'text-[#2E8A64]' : 'text-orange'}>{k}</T>
              </span>
            </span>
          ))}
        </span>
        <span className="grid gap-1.5 rounded-xl bg-[#F4F8F9] p-2">
          {[['HbA1c', '8.0', 72, 'bg-orange', 'High', 'bg-[#FFF4E5] text-[#C2540F]'], ['LDL', '118', 34, 'bg-[#2E9E72]', 'Normal', 'bg-[#E7F3F1] text-[#2E8A64]'], ['Vitamin D', '34', 42, 'bg-[#2E9E72]', 'Normal', 'bg-[#E7F3F1] text-[#2E8A64]']].map(([k, v, at, c, tag, tc]) => (
            <span key={k} className="flex min-w-0 items-center gap-2">
              <T className="w-[52px] flex-none text-[8.5px] font-bold">{k}</T>
              <T className="w-5 flex-none text-[8.5px] font-extrabold" c="text-[#0A2A35]">{v}</T>
              <span className="relative h-1.5 min-w-0 flex-1 rounded-full bg-[linear-gradient(to_right,#2E9E7233,#F08A3C33,#D6454533)]"><i className={`absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white ${c}`} style={{ left: `${at}%` }} /></span>
              <Pill c={tc}>{tag}</Pill>
            </span>
          ))}
        </span>
      </span>
    </Win>
    <Chip>
      <span className="relative grid size-7 flex-none place-items-center rounded-full bg-[#14677D] text-white"><Glyph d={ICON.scope} className="size-3.5" /><i className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full bg-[#2E9E72] ring-2 ring-white" /></span>
      <Two a="Sent to doctor" b="In ClinicOS" />
    </Chip>
  </Frame>
);

/* Corporate: one private record for each employee */
const Records = () => (
  <Frame h="h-[205px]">
    {/* records behind */}
    {[
      'left-0 top-8 -rotate-[14deg] opacity-30',
      'left-[7%] top-5 -rotate-[8deg] opacity-45',
      'left-[15%] top-3 -rotate-[3deg] opacity-65',
      'left-[22%] top-1 rotate-[3deg] opacity-80'
    ].map(pos => (
      <span key={pos} className={`absolute h-[150px] w-[56%] rounded-2xl bg-white p-3 shadow-[0_16px_30px_-16px_rgba(0,0,0,.6)] ${pos}`}>
        <span className="flex items-center gap-2"><i className="size-6 rounded-full bg-[#14677D]/25" /><i className="h-1.5 w-12 rounded-full bg-[#14677D]/25" /></span>
        <i className="mt-3 block h-1.5 w-4/5 rounded-full bg-[#14677D]/15" />
        <i className="mt-1.5 block h-1.5 w-3/5 rounded-full bg-[#14677D]/15" />
      </span>
    ))}
    {/* the front record */}
    <span className="absolute right-0 top-0 w-[66%] rounded-2xl bg-white p-2.5 text-[#0A2A35] shadow-[0_24px_44px_-18px_rgba(0,0,0,.75)]">
      <span className="flex min-w-0 items-center gap-2 pr-5">
        <i className="grid size-6 flex-none place-items-center rounded-full bg-[#14677D] text-white"><Glyph d={ICON.person} className="size-3" /></i>
        <Two a="My record" b="Private to me" />
      </span>
      <span className="mt-2 flex items-center gap-2 rounded-xl bg-[#F2F8FA] p-1.5">
        <span className="relative grid size-9 flex-none place-items-center">
          <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90"><circle cx="18" cy="18" r="14" fill="none" stroke="#14677D22" strokeWidth="4" /><circle cx="18" cy="18" r="14" fill="none" stroke="#2E9E72" strokeWidth="4" strokeLinecap="round" strokeDasharray="88" strokeDashoffset="22" /></svg>
          <span className="text-[9px] font-extrabold">75%</span>
        </span>
        <span className="min-w-0 flex-1">
          <T className="text-[7.5px] font-semibold" c="text-[#4E6A75]">Wellness plan</T>
          <svg viewBox="0 0 100 26" className="mt-0.5 h-6 w-full"><path d="M0 22 18 18 34 20 52 12 70 14 86 6 100 8V26H0Z" fill="#2E9E72" fillOpacity=".12" /><polyline points="0,22 18,18 34,20 52,12 70,14 86,6 100,8" fill="none" stroke="#2E9E72" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /><circle cx="86" cy="6" r="3" fill="#2E9E72" /></svg>
        </span>
      </span>
      {[['Diagnostics', 'Done', 'bg-[#E7F3F1] text-[#2E8A64]'], ['Nutrition', 'This week', 'bg-[#FFF4E5] text-[#C2540F]'], ['Teleconsultation', 'Booked', 'bg-[#EAF5F8] text-[#14677D]']].map(([k, tag, tc]) => (
        <span key={k} className="mt-1.5 flex min-w-0 items-center gap-1.5"><T className="flex-1 text-[8.5px] font-semibold">{k}</T><Pill c={tc}>{tag}</Pill></span>
      ))}
      <i className="absolute -right-2.5 -top-2.5 grid size-9 place-items-center rounded-full bg-orange text-white shadow-[0_8px_18px_-8px_rgba(217,95,20,.9)] ring-4 ring-deep">
        <svg viewBox="0 0 24 24" className="size-4 fill-none stroke-current stroke-[2.2] [stroke-linecap:round] [stroke-linejoin:round]"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
      </i>
    </span>
    <span className="absolute bottom-0 left-[4%] z-10 flex items-center gap-2 rounded-2xl bg-white px-2.5 py-2 shadow-[0_16px_30px_-12px_rgba(0,0,0,.7)]">
      <span className="flex -space-x-1.5">{['bg-[#14677D]', 'bg-orange', 'bg-[#2E9E72]', 'bg-[#0A2A35]'].map(c => <i key={c} className={`size-5 rounded-full ring-2 ring-white ${c}`} />)}</span>
      <Two a="Workforce Insights" b="Team totals" />
    </span>
  </Frame>
);

const ILLUSTRATIONS = { family: Reports, doctor: Queue, chemist: Prescription, lab: SampleFlow, corporate: Records };
const Illustration = ({ id }) => {
  const Art = ILLUSTRATIONS[id] ?? Records;
  return <Art />;
};

function PageLead({ path }) {
  const lede = path.lede.split(/(?<=\.)\s+/);
  return (
    <section className="shell pb-[clamp(40px,5vw,72px)] pt-6 md:pt-[clamp(28px,3.5vw,52px)]">
      <p data-reveal className="inline-flex items-center gap-2.5 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-(--c) shadow-[var(--shadow-soft)] ring-1 ring-line/70">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-orange" />
        {path.door}
      </p>

      <h1 data-reveal style={{ '--d': '80ms' }} className="mt-5 max-w-[18ch] text-[clamp(34px,5vw,72px)] leading-[1] tracking-[-0.045em] text-ink">
        {path.h1}
      </h1>

      <div className="mt-8 grid gap-3 md:mt-10 md:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)_minmax(0,.95fr)]">
        {/* lede and action: the year as a numeral, the promise in two weights */}
        <div data-reveal style={{ '--d': '140ms' }} className="relative isolate flex flex-col gap-5 overflow-hidden rounded-[26px] bg-white p-6 shadow-[var(--shadow-soft)] ring-1 ring-line/60 md:p-7">
          <div aria-hidden="true" className="absolute -right-16 -top-16 -z-10 size-56 rounded-full bg-[radial-gradient(circle,rgba(240,138,60,.16),transparent_70%)]" />
          <span aria-hidden="true" className="block h-1 w-10 rounded-full bg-orange" />
          <p className="max-w-[30em] text-[16px] leading-[1.6] text-mute lg:text-[17px]">
            {lede[0]}{lede[1] && <> <b className="mt-2 block font-display text-[19px] font-bold leading-snug tracking-[-0.015em] text-ink lg:text-[21px]">{lede[1]}</b></>}
          </p>
          <div className="mt-auto flex flex-wrap gap-x-3 gap-y-2.5 border-t border-line pt-5">
            {path.cta && <Button arrow href={path.enquiry ? '#enquiry' : contactLink(path.cta)} className="w-full whitespace-nowrap sm:w-auto">{path.cta}</Button>}
            <Button look={path.cta ? 'ghost' : 'primary'} arrow={!path.cta} onClick={scrollToDemo} className="w-full whitespace-nowrap sm:w-auto">See how it works</Button>
          </div>
        </div>

        {/* wide photo */}
        <div data-reveal style={{ '--d': '200ms' }} className="relative min-h-[200px] overflow-hidden rounded-[26px] bg-(--c) shadow-[var(--shadow-lift)] md:min-h-[230px]">
          <img src={`/img/${path.id}.webp`} alt="" width="2400" height="1600" className="absolute inset-0 size-full object-cover object-[50%_40%]" />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,rgba(8,54,71,.35),transparent_50%)]" />
        </div>

        {/* the dark tile: an illustration of this page's story */}
        <div data-reveal style={{ '--d': '260ms' }} className="relative isolate flex min-h-[260px] flex-col gap-4 overflow-hidden rounded-[26px] bg-deep p-5 text-white md:col-span-2 xl:col-span-1 md:p-6">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(80%_70%_at_100%_0%,rgba(19,96,116,.65),transparent_70%),radial-gradient(60%_50%_at_0%_100%,rgba(217,95,20,.25),transparent_70%)]" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(255,255,255,.12)_1px,transparent_1.2px)] bg-[length:16px_16px] [mask-image:radial-gradient(70%_70%_at_50%_45%,#000,transparent)]" />

          <Illustration id={path.id} />

          <span className="flex items-center gap-2.5 font-display text-[17px] font-bold tracking-[-0.01em]">
            <span aria-hidden="true" className="size-2 flex-none rounded-full bg-orange ring-4 ring-orange/20" />
            {path.line}
          </span>
        </div>
      </div>
    </section>
  );
}

export default function Lead({ path }) {
  return <PageLead path={path} />;
}
