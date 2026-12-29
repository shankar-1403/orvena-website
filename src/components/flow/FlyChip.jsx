import { useLayoutEffect, useRef } from 'react';

/* The label that travels from one screen to the next. from / to are centre points on the stage. */
export default function FlyChip({ text, from, getTarget, onDone }) {
  const chip = useRef(null);

  useLayoutEffect(() => {
    const el = chip.current, half = el.offsetWidth / 2, to = getTarget();
    const x = from.x - half, y = from.y, X = to.x - half, Y = to.y;
    const lift = Math.abs(x - X) < 1 ? 60 : 90;
    const flight = el.animate([
      { transform: `translate(${x}px,${y}px) scale(.7)`, opacity: 0 },
      { transform: `translate(${x}px,${y - 20}px) scale(1)`, opacity: 1, offset: 0.2 },
      { transform: `translate(${(x + X) / 2}px,${Math.min(y, Y) - lift}px) scale(1.1)`, opacity: 1, offset: 0.6 },
      { transform: `translate(${X}px,${Y}px) scale(.8)`, opacity: 0 }
    ], { duration: 900, easing: 'ease-in-out', fill: 'forwards' });
    flight.onfinish = onDone;
    return () => flight.cancel();
    // Runs once per chip: Flow gives every flight its own key
  }, []);

  return (
    <div ref={chip} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-[5] whitespace-nowrap rounded-full border-l-0 bg-white px-5 py-3 ring-2 ring-orange font-display text-base font-extrabold text-ink shadow-[0_12px_30px_rgba(4,24,34,.4)]">
      {text}
    </div>
  );
}
