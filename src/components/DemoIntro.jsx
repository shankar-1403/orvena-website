export default function DemoIntro({ title, children }) {
  return (
    <div className="mb-9 grid items-end gap-x-12 gap-y-4 md:mb-14 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-x-20">
      <h2 data-reveal>{title}</h2>
      <p data-reveal style={{ '--d': '100ms' }} className="max-w-[32em] text-[17px] leading-[1.65] text-white/88 lg:text-[18px]">{children}</p>
    </div>
  );
}
