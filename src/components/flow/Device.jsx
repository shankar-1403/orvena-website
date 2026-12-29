import { useLayoutEffect, useRef, useState } from 'react';
import ScreenBlock from './ScreenBlock.jsx';

/* Remounted (by key) whenever its content changes, so new content rises in line by line */
function Screen({ blocks, animate, delay, smart }) {
  const [enter] = useState({ animate, delay });
  return blocks.map((block, i) => (
    <div key={i} className={enter.animate ? 'motion-safe:animate-rise' : ''} style={enter.animate ? { animationDelay: `${enter.delay + i * 130}ms` } : undefined}>
      <ScreenBlock block={block} smart={smart} />
    </div>
  ));
}

/* The screen's content area. When a step has more than fits, it scrolls down and back like a real phone. */
function ScrollArea({ className, inner, stepKey, children }) {
  const area = useRef(null);
  const body = useRef(null);
  const [over, setOver] = useState(0);
  const moving = over > 8;
  useLayoutEffect(() => {
    const measure = () => {
      const a = area.current, b = body.current;
      if (!a || !b) return;
      const s = getComputedStyle(a);
      const room = a.clientHeight - parseFloat(s.paddingTop) - parseFloat(s.paddingBottom);
      setOver(Math.max(0, Math.ceil(b.offsetHeight - room)));
    };
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(area.current);
    watch.observe(body.current);
    return () => watch.disconnect();
  }, [stepKey, moving]); // the content box is replaced on every step, so watch the new one
  return (
    <div ref={area} className={className}>
      <div
        ref={body}
        key={`${stepKey}-${moving ? 1 : 0}`}
        className={`${inner} ${moving ? 'motion-safe:animate-[screen-scroll_6.4s_ease-in-out_1.4s_both]' : ''}`}
        style={{ '--over': `-${over + 8}px` }}
      >
        {children}
      </div>
    </div>
  );
}

const SIZES = {
  phone: 'max-w-[292px] lg:max-w-none lg:flex-[0_0_214px]',
  desk: 'max-w-[680px] lg:max-w-none lg:flex-[0_1_760px]',
  paper: 'max-w-[340px] lg:max-w-none lg:flex-[0_0_340px]'
};

/* Small parts of the device frames */
const StatusBar = () => (
  <div aria-hidden="true" className="relative flex h-11 flex-none items-center justify-between px-6 pt-1 text-[12.5px] font-semibold tracking-[-0.01em] text-ink">
    <span className="w-12 tabular-nums">9:41</span>
    {/* Dynamic Island */}
    <span className="absolute left-1/2 top-2.5 h-[25px] w-[88px] -translate-x-1/2 rounded-full bg-black">
      <i className="absolute right-3 top-1/2 size-2 -translate-y-1/2 rounded-full bg-[#1c2b33] ring-1 ring-[#2c3f48]" />
    </span>
    <span className="flex w-12 items-center justify-end gap-1">
      <svg viewBox="0 0 18 12" className="h-[9px] w-auto fill-current"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
      <svg viewBox="0 0 16 12" className="h-[9px] w-auto fill-current"><path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.3-1.4A10.6 10.6 0 0 0 8 .3 10.6 10.6 0 0 0 .7 3.2L2 4.6a8.7 8.7 0 0 1 6-2.4Zm0 3.8c1.3 0 2.4.5 3.3 1.3l1.3-1.4A6.6 6.6 0 0 0 8 4.1a6.6 6.6 0 0 0-4.6 1.8l1.3 1.4C5.6 6.5 6.7 6 8 6Zm0 3.7a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Z" /></svg>
      <span className="relative ml-0.5 h-[11px] w-[22px] rounded-[3.5px] border border-current/40 p-px after:absolute after:-right-[3px] after:top-1/2 after:h-1 after:w-[1.5px] after:-translate-y-1/2 after:rounded-r-sm after:bg-current/40">
        <i className="block h-full w-[78%] rounded-[1.5px] bg-current" />
      </span>
    </span>
  </div>
);
const SideButtons = () => (
  <>
    <i aria-hidden="true" className="absolute -left-[3px] top-[92px] h-7 w-[3px] rounded-l-sm bg-[#22333b]" />
    <i aria-hidden="true" className="absolute -left-[3px] top-[134px] h-12 w-[3px] rounded-l-sm bg-[#22333b]" />
    <i aria-hidden="true" className="absolute -left-[3px] top-[192px] h-12 w-[3px] rounded-l-sm bg-[#22333b]" />
    <i aria-hidden="true" className="absolute -right-[3px] top-[150px] h-[70px] w-[3px] rounded-r-sm bg-[#22333b]" />
  </>
);

/* HealthOS bottom tabs and ClinicOS top bar, drawn after the real apps */
/* The HealthOS tab bar, with the app's own icons */
const TABS = [
  ['Home', <><path key="a" d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /><path key="b" d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></>],
  ['Reports', <><path key="a" d="M20 7h-3a2 2 0 0 1-2-2V2" /><path key="b" d="M9 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h7l4 4v10a2 2 0 0 1-2 2Z" /><path key="c" d="M3 7.6v12.8A1.6 1.6 0 0 0 4.6 22h9.8" /></>],
  ['SmartView', <><path key="a" d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /><path key="b" d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" /></>],
  ['Doctors', <><path key="a" d="M11 2v2M5 2v2" /><path key="b" d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" /><path key="c" d="M8 15a6 6 0 0 0 12 0v-3" /><circle key="d" cx="20" cy="10" r="2" /></>],
  ['Menu', <><rect key="a" width="7" height="7" x="3" y="3" rx="1" /><rect key="b" width="7" height="7" x="14" y="3" rx="1" /><rect key="c" width="7" height="7" x="14" y="14" rx="1" /><rect key="d" width="7" height="7" x="3" y="14" rx="1" /></>]
];
const CHAT = 'M7.9 20A9 9 0 1 0 4 16.1L2 22Z';
/* Which tab a phone screen belongs to */
const tabFor = blocks => {
  const title = (blocks.find(b => b.type === 'head')?.title ?? '').toLowerCase();
  if (/report/.test(title)) return 1;
  if (blocks.some(b => b.type === 'stats') || /health|changed/.test(title)) return 2;
  if (/visit|opinion|doctor/.test(title)) return 3;
  return 0;
};
const TabBar = ({ active = 0 }) => (
  <div aria-hidden="true" className="flex-none px-2.5 pb-1.5 pt-1">
    <div className="flex justify-between rounded-full bg-white p-1 shadow-[0_0_0_1px_rgba(20,103,125,.1),0_14px_30px_-16px_rgba(20,103,125,.45)]">
    {TABS.map(([name, icon], i) => (
      <span key={name} className={`flex flex-1 flex-col items-center gap-0.5 rounded-full py-1 text-[8.5px] font-bold ${i !== active ? 'text-[#2E86A8]' : 'bg-[#14677D]/10 text-[#14677D] shadow-[0_0_0_1px_rgba(20,103,125,.15)]'}`}>
        <svg viewBox="0 0 24 24" className="size-4 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]">{icon}</svg>
        {name}
      </span>
    ))}
    </div>
  </div>
);
const ChatBubble = () => (
  <span aria-hidden="true" className="absolute bottom-[72px] right-3 grid size-10 place-items-center rounded-full bg-[linear-gradient(to_bottom_right,#1B7A93,#0F4A5C)] text-white shadow-[0_14px_28px_-12px_rgba(20,103,125,.6)]">
    <svg viewBox="0 0 24 24" className="size-[18px] fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"><path d={CHAT} /></svg>
  </span>
);
const IconDot = ({ children }) => (
  <span className="grid size-7 place-items-center rounded-full ring-1 ring-[#E1E8EB] text-[#5A6E76]">
    <svg viewBox="0 0 24 24" className="size-[14px] fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]">{children}</svg>
  </span>
);
const TopBar = ({ menu, crowded }) => (
  <div aria-hidden="true" className="flex h-12 flex-none items-center gap-3 bg-white px-3.5 shadow-[0_1px_0_rgba(20,103,125,.1)]">
    <svg viewBox="0 0 24 24" className="size-[18px] flex-none fill-none stroke-ink stroke-2 [stroke-linecap:round]"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
    <img src="/img/logo.webp" alt="" width="1100" height="280" className="h-[18px] w-auto flex-none" />
    {!crowded && (
      <span className="ml-2 hidden min-w-0 gap-1 overflow-hidden sm:flex">
        {menu.split(',').map((item, i) => (
          <span key={item} className={`whitespace-nowrap rounded-full px-3 py-1 text-[12px] font-bold ${i ? 'text-[#4E6A75]' : 'bg-[#14677D]/10 text-[#14677D] shadow-[0_0_0_1px_rgba(20,103,125,.15)]'}`}>{item}</span>
        ))}
      </span>
    )}
    <span className="ml-auto flex flex-none items-center gap-1.5">
      <IconDot><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15ZM10 20a2 2 0 0 0 4 0" /></IconDot>
      <IconDot><path d={CHAT} /></IconDot>
      <span className="ml-1 grid size-7 place-items-center rounded-full bg-navy text-white">
        <svg viewBox="0 0 24 24" className="size-[14px] fill-none stroke-current stroke-2 [stroke-linecap:round]"><circle cx="12" cy="9" r="3.5" /><path d="M5.5 19a6.5 6.5 0 0 1 13 0" /></svg>
      </span>
    </span>
  </div>
);

/* Below desktop only the active device is shown. On desktop they stand side by side. */
export default function Device({ ref, screen: [type, label, menu, look], blocks, active, crowded, animate, delay }) {
  const dim = active ? 'drop-shadow-[0_0_44px_rgba(126,196,210,.28)]' : '';
  /* A phone screen with readings is drawn as the HealthOS SmartView page */
  const readings = blocks.find(b => b.type === 'stats');
  const smart = type === 'phone' && readings && look !== 'plain' ? { bad: readings.items.filter(i => i.tone === 'bad').length } : null;
  const stepKey = JSON.stringify(blocks);
  const content = (
    <Screen key={JSON.stringify(blocks) + (animate ? 1 : 0)} blocks={blocks} animate={animate} delay={delay} smart={smart} />
  );

  return (
    <div ref={ref} className={`mx-auto w-full transition-transform duration-500 ease-soft lg:mx-0 ${SIZES[type]} ${active ? '' : 'hidden scale-[.96] lg:block'}`}>
      <p className={`mb-2 flex items-center justify-center gap-2 text-center font-display text-[14px] font-bold tracking-[0.02em] transition-colors duration-500 ${type === 'desk' ? 'sr-only' : ''} ${active ? 'text-white' : 'text-white/60'}`}>
        <i aria-hidden="true" className={`size-1.5 rounded-full bg-orange transition-opacity duration-500 ${active ? 'opacity-100' : 'opacity-0'}`} />{label}
      </p>

      {type === 'phone' && (
        <div className={`relative transition-[filter] duration-700 ${dim}`}>
          <SideButtons />
          {/* titanium frame, black bezel, then the screen */}
          <div className="rounded-[50px] lg:rounded-[40px] bg-[linear-gradient(150deg,#4a5b63,#16262e_30%,#0b1a21_70%,#3a4b53)] p-[3px] shadow-[0_40px_70px_-24px_rgba(4,24,34,.6)]">
            <div className="rounded-[47px] bg-black p-[8px] lg:rounded-[37px] lg:p-[6px]">
              <div className="app-ui phone-ui relative flex h-[540px] flex-col lg:h-[524px] lg:[zoom:.78] overflow-hidden rounded-[39px] bg-[#EAF5F8] text-left text-[#0A2A35]">
                <div className="flex-none bg-white">
                  <StatusBar />
                  <div className="flex items-center px-3.5 pb-2.5 pt-0.5 shadow-[0_1px_0_rgba(20,103,125,.1)]"><img src="/img/logo.webp" alt="" width="1100" height="280" className="h-[19px] w-auto" /></div>
                </div>
                <ScrollArea
                  stepKey={stepKey}
                  className="min-h-0 flex-1 overflow-hidden p-2.5"
                  inner={smart ? 'grid gap-2 pb-2' : 'overflow-hidden rounded-2xl bg-white pb-1 shadow-[0_1px_2px_rgba(10,42,53,.05),0_10px_24px_-18px_rgba(20,103,125,.35)] ring-[0.5px] ring-[#14677D]/15'}
                >{content}</ScrollArea>
                <ChatBubble />
                <TabBar active={tabFor(blocks)} />
                <div className="flex-none bg-white pb-2 pt-1"><i aria-hidden="true" className="mx-auto block h-[5px] w-28 rounded-full bg-ink" /></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {type === 'desk' && (
        /* A soft glass window: translucent frame, title bar with three dots, the app inside */
        <div className={`rounded-[30px] bg-[linear-gradient(160deg,rgba(255,255,255,.28),rgba(255,255,255,.08))] p-2 shadow-[0_40px_70px_-24px_rgba(4,24,34,.6),inset_0_1px_0_rgba(255,255,255,.35)] ring-1 ring-inset ring-white/25 backdrop-blur-md transition-[filter] duration-700 sm:p-2.5 ${dim}`}>
          <div aria-hidden="true" className="flex h-11 items-center gap-4 px-3.5 sm:px-4">
            <span className="flex flex-none gap-2">
              <i className="size-3 rounded-full bg-white/35" />
              <i className="size-3 rounded-full bg-white/35" />
              <i className="size-3 rounded-full bg-orange shadow-[0_0_0_3px_rgba(217,95,20,.25)]" />
            </span>
            <span className={`flex items-center gap-2 truncate font-display text-[15px] font-semibold transition-colors duration-500 ${active ? 'text-white' : 'text-white/60'}`}>{label}</span>
          </div>
          <div className={`app-ui desk-ui flex flex-col overflow-hidden rounded-[22px] bg-[#EAF5F8] text-left text-[#0A2A35] shadow-[0_1px_0_rgba(255,255,255,.6)] ${crowded ? 'h-[500px] lg:h-[414px] lg:[zoom:.88]' : 'h-[440px] lg:h-[398px] lg:[zoom:.88]'}`}>
            <TopBar menu={menu} crowded={crowded} />
            <ScrollArea
              stepKey={stepKey}
              className="min-h-0 flex-1 overflow-hidden p-3 sm:p-3.5"
              inner="overflow-hidden rounded-2xl bg-white px-1 pb-1.5 shadow-[0_1px_2px_rgba(10,42,53,.05),0_10px_24px_-18px_rgba(20,103,125,.35)] ring-[0.5px] ring-[#14677D]/15 sm:px-2"
            >{content}</ScrollArea>
          </div>
        </div>
      )}

      {type === 'paper' && (
        <div className={`h-[480px] lg:h-[420px] -rotate-[1.6deg] overflow-hidden rounded-[2px] bg-[#FBFAF5] px-6 py-[26px] text-left text-ink shadow-[0_40px_70px_-24px_rgba(4,24,34,.6)] transition-[filter] duration-700 ${dim}`}>
          {content}
        </div>
      )}
    </div>
  );
}
