export default function DemoIntro({ title, children }) {
  return (
    <div className="mb-6 grid items-end gap-x-12 gap-y-3 md:mb-6 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-x-20">
      <h2 data-reveal className="text-[clamp(26px,2.6vw,38px)]">{title}</h2>
      <p data-reveal style={{ '--d': '100ms' }} className="max-w-[32em] text-[16px] leading-[1.6] text-white/88 lg:text-[17px]">{children}</p>
    </div>
  );
}
