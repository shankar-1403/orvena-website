export default function Gains({ items }) {
  return (
    <section className="section-y bg-(--c) text-white">
      <div className="shell">
        <h2>What changes for you</h2>
        <dl className="mt-8 grid gap-7 md:mt-12 md:grid-cols-3 lg:gap-x-14">
          {items.map(([title, text]) => (
            <div key={title}>
              <dt className="font-display text-[clamp(26px,3vw,40px)] font-extrabold leading-[1.08] tracking-[-0.025em]">{title}</dt>
              <dd className="mt-3 lg:text-lg">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
