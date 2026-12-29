export default function DemoIntro({ title, children }) {
  return (
    <div className="mb-7 grid items-end gap-x-10 gap-y-3 md:mb-11 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-x-16">
      <h2>{title}</h2>
      <p className="max-w-[32em] text-[17px] lg:text-[19px]">{children}</p>
    </div>
  );
}
