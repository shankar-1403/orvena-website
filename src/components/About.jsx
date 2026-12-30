import { Icon } from './Doors.jsx';
import Device from './flow/Device.jsx';
import { ABOUT, PATHS } from '../data/content.js';

const LOCK = (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-none stroke-current stroke-[1.7] [stroke-linecap:round] [stroke-linejoin:round]">
    <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 14.5v2.5" />
  </svg>
);

/* One person's record in the app: items from the lab, the doctor and the dietitian side by side (sample data) */
const SCREEN = [
  { type: 'head', title: 'My health record', note: 'Private' },
  { type: 'row', label: 'Lab report', value: 'City Lab' },
  { type: 'row', label: 'Prescription', value: 'Dr. Mehta' },
  { type: 'row', label: 'Diet plan', value: 'Dietitian' },
  { type: 'row', label: 'Follow-up visit', value: 'Booked', tone: 'ok' },
  { type: 'row', label: 'Chest X-ray', value: '2024' },
  { type: 'row', label: 'Vaccines', value: 'Up to date', tone: 'ok' },
  { type: 'button', text: 'Share with doctor' }
];
const CHECK = <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"><path d="m3.5 8.5 3 3 6-6.5" /></svg>;

/* Who Orvena is: the statement on the left; on the right the real app showing what that means */
export default function About() {
  return (
    <section id="about" className="sheet section-y relative mt-3 bg-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_100%_40%,rgba(19,96,116,.08),transparent_70%)]" />
      <div className="shell grid items-center gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,.75fr)_minmax(0,1.25fr)] lg:gap-x-10 xl:gap-x-14">
        <div data-reveal>
          <p className="eyebrow text-teal">About Orvena</p>
          <h2 className="mt-4 max-w-[14ch]">{ABOUT.h}</h2>
          <p className="mt-6 max-w-[32em] text-[17px] leading-[1.65] text-mute">{ABOUT.p}</p>
          <p className="mt-8 inline-flex items-center gap-2.5 border-t border-line pt-5 font-display text-[13px] font-bold tracking-[0.02em] text-ink/70">
            <img src="/img/icon.png" alt="" width="62" height="64" className="size-4 object-contain" />{ABOUT.company}
          </p>
        </div>

        {/* the app itself, with what it does written beside it */}
        <div data-reveal style={{ '--d': '120ms' }} className="relative isolate grid items-center gap-8 overflow-hidden rounded-[32px] bg-deep p-6 text-white sm:grid-cols-[234px_minmax(0,1fr)] sm:p-9 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-7 lg:p-8 xl:grid-cols-[230px_minmax(0,1fr)] xl:gap-10 xl:p-10">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_0%_0%,rgba(19,96,116,.75),transparent_70%),radial-gradient(50%_45%_at_100%_100%,rgba(217,95,20,.2),transparent_70%)]" />
          {/* the phone keeps its designed proportions: drawn at 292px and scaled as a whole below desktop */}
          <div className="mx-auto w-[292px] [zoom:.8] lg:w-[230px] lg:[zoom:1] [&_.phone-ui]:!h-[575px] lg:[&_.phone-ui]:!h-[590px]">
            <Device screen={['phone', 'HealthOS']} blocks={SCREEN} active />
          </div>
          <ul className="grid gap-6">
            {ABOUT.focus.map(([title, text]) => (
              <li key={title} className="flex gap-3.5">
                <span aria-hidden="true" className="mt-0.5 grid size-7 flex-none place-items-center rounded-full bg-orange text-white shadow-[0_8px_18px_-8px_rgba(217,95,20,.9)]">{CHECK}</span>
                <span>
                  <b className="block font-display text-[18px] font-bold leading-snug">{title}</b>
                  <span className="mt-1 block text-[15px] leading-[1.55] text-pale">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* A folder tab on top of each card; the small piece beside it curves the tab into the card */
const Tab = ({ dark, icon, children }) => (
  <div className={`relative inline-flex items-center gap-2.5 rounded-t-[20px] px-5 pb-1 pt-3.5 sm:px-6 ${dark ? 'bg-deep text-pale' : 'bg-white text-teal'}`}>
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px] fill-none stroke-current stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]">{icon}</svg>
    <span className="eyebrow">{children}</span>
    <i aria-hidden="true" className={`absolute -right-5 bottom-0 size-5 ${dark ? '[background:radial-gradient(circle_at_100%_0,transparent_19.5px,var(--color-deep)_20px)]' : '[background:radial-gradient(circle_at_100%_0,transparent_19.5px,#fff_20px)]'}`} />
  </div>
);
/* Icon colour for each mission point */
const TONE = { family: '#D95F14', doctor: '#0B4156', corporate: '#0E4F5F', trust: '#136074' };
const EYE = <><path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="3" /></>;
const TARGET = <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><path d="M12 12l7-7M16 5h3v3" /></>;

/* Vision and mission as two folder cards side by side: the vision dark, the mission light */
export function Purpose() {
  return (
    <section id="mission" className="sheet section-y relative mt-3 bg-[color-mix(in_oklab,var(--color-teal)_7%,white)]">
      <div className="shell grid items-stretch gap-x-6 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
        <div data-reveal className="flex flex-col [filter:drop-shadow(0_30px_40px_rgba(8,54,71,.28))]">
          <div><Tab dark icon={EYE}>Our vision</Tab></div>
          <div className="relative isolate flex flex-1 flex-col justify-between gap-10 overflow-hidden rounded-[28px] rounded-tl-none bg-deep p-7 text-white sm:p-9 lg:p-10">
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(80%_70%_at_100%_100%,rgba(19,96,116,.75),transparent_70%),radial-gradient(45%_40%_at_100%_0%,rgba(217,95,20,.16),transparent_70%)]" />
            <div aria-hidden="true" className="absolute right-0 top-0 -z-10 h-2/3 w-2/3 bg-[radial-gradient(rgba(255,255,255,.16)_1px,transparent_1.4px)] bg-[length:16px_16px] [mask-image:radial-gradient(80%_80%_at_100%_0%,#000,transparent_75%)]" />
            <p className="max-w-[15ch] font-display text-[clamp(28px,2.9vw,40px)] font-extrabold leading-[1.06] tracking-[-0.035em] text-balance">{ABOUT.vision[0]}</p>
            <div>
              {/* the journey: everyone who looks after you, joined on one line */}
              <ol aria-hidden="true" className="relative mb-6 flex max-w-[340px] items-center justify-between">
                <i className="absolute inset-x-4 top-1/2 h-px -translate-y-1/2 [background:repeating-linear-gradient(90deg,rgba(255,255,255,.4)_0_5px,transparent_5px_10px)]" />
                {PATHS.map(p => (
                  <li key={p.id} style={{ '--c': p.color }} className="relative grid size-10 place-items-center rounded-full bg-(--c) text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,.3),0_10px_20px_-10px_rgba(0,0,0,.6)] ring-4 ring-deep">
                    <Icon id={p.id} className="size-[18px]" />
                  </li>
                ))}
              </ol>
              <p className="max-w-[30em] border-t border-white/15 pt-5 text-[16px] leading-[1.6] text-white/80">{ABOUT.vision[1]}</p>
            </div>
          </div>
        </div>

        <div data-reveal style={{ '--d': '120ms' }} className="flex flex-col [filter:drop-shadow(0_24px_34px_rgba(8,54,71,.14))]">
          <div><Tab icon={TARGET}>Our mission</Tab></div>
          <div className="relative isolate flex-1 overflow-hidden rounded-[28px] rounded-tl-none bg-white">
            <div aria-hidden="true" className="absolute right-0 top-0 -z-10 h-1/2 w-1/2 bg-[radial-gradient(rgba(19,96,116,.18)_1px,transparent_1.4px)] bg-[length:16px_16px] [mask-image:radial-gradient(80%_80%_at_100%_0%,#000,transparent_75%)]" />
          <ul className="grid h-full gap-x-8 p-4 sm:grid-cols-2 sm:p-6 lg:p-8">
            {ABOUT.mission.map(([id, title, text]) => (
              <li key={id} className="flex flex-col gap-3 border-line p-3 py-5 max-sm:[&+&]:border-t sm:p-4 sm:[&:nth-child(n+3)]:border-t">
                <span aria-hidden="true" style={{ '--c': TONE[id] }} className="grid size-11 place-items-center rounded-2xl bg-(--c) text-white shadow-[inset_0_1px_0_rgba(255,255,255,.25),0_12px_22px_-12px_var(--c)]">
                  {id === 'trust' ? LOCK : <Icon id={id} className="size-5" />}
                </span>
                <div>
                  <h3 className="text-[18px]">{title}</h3>
                  <p className="mt-1.5 text-[15.5px] leading-[1.55] text-mute">{text}</p>
                </div>
              </li>
            ))}
          </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
