import { useEffect, useRef, useState } from 'react';
import Button from '../Button.jsx';
import Device from './Device.jsx';
import FlyChip from './FlyChip.jsx';

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/* How long each step stays on screen while the demo plays by itself */
const STEP_MS = 6000;

/* Guided demo: devices on a stage. It plays itself slowly while it is in view (the pause button
   stops it), and one button moves the story on by hand. */
export default function Flow({ flow }) {
  const [at, setAt] = useState(0);
  const [moved, setMoved] = useState(false);
  const [flight, setFlight] = useState(null);
  const [seen, setSeen] = useState(false);     // stage is on screen
  const [stopped, setStopped] = useState(false); // paused with the button
  const [still] = useState(calm);              // reduced motion: never play by itself
  const box = useRef(null);
  const stage = useRef(null);
  const devices = useRef([]);

  const step = flow.steps[at];
  const crowded = flow.screens.length > 2;
  const playing = !still && !stopped && seen;

  const centre = i => {
    const d = devices.current[i].getBoundingClientRect(), s = stage.current.getBoundingClientRect();
    return { x: d.left - s.left + d.width / 2, y: d.top - s.top + d.height * 0.45 };
  };

  const next = () => {
    const to = (at + 1) % flow.steps.length, target = flow.steps[to];
    const flies = target.fly && target.on !== step.on && !calm();
    setFlight(flies ? { id: Date.now(), text: target.fly, from: centre(step.on), to: target.on } : null);
    setAt(to);
    setMoved(true);
  };

  /* Only play while the demo is on screen */
  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.35 });
    watch.observe(box.current);
    return () => watch.disconnect();
  }, []);

  /* It moves on by itself when the current step's progress bar finishes filling (see onAnimationEnd) */

  return (
    <div ref={box}>
      <div ref={stage} className={`relative isolate flex min-h-[556px] items-center justify-center lg:min-h-[440px] lg:liquid-stage lg:rounded-[40px] lg:px-8 lg:py-2 ${crowded ? 'lg:gap-6' : 'lg:gap-10'}`}>
        {flow.screens.map((screen, i) => (
          <Device
            key={i}
            ref={el => { devices.current[i] = el; }}
            screen={screen}
            blocks={step.s[i]}
            active={i === step.on}
            crowded={crowded}
            animate={moved || seen}
            delay={step.fly ? 380 : 0}
          />
        ))}
        {flight && <FlyChip key={flight.id} text={flight.text} from={flight.from} getTarget={() => centre(flight.to)} onDone={() => setFlight(null)} />}
      </div>

      <div className="mx-auto mt-4 grid max-w-[1072px] items-center gap-x-12 gap-y-2 md:mt-5 md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="flex items-center gap-3 md:col-span-2">
          <div className="flex flex-1 gap-1.5" role="img" aria-label={`Step ${at + 1} of ${flow.steps.length}`}>
            {flow.steps.map((_, i) => (
              <i key={i} className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/25">
                {i < at && <b className="absolute inset-0 bg-white" />}
                {i === at && (
                  <b
                    key={at}
                    style={{ '--step': `${STEP_MS}ms`, animationPlayState: playing ? 'running' : 'paused' }}
                    onAnimationEnd={next}
                    className={`absolute inset-0 origin-left bg-white ${still ? '' : 'animate-fill'}`}
                  />
                )}
              </i>
            ))}
          </div>
          {!still && (
            <button
              type="button"
              onClick={() => setStopped(s => !s)}
              aria-label={stopped ? 'Play the demo' : 'Pause the demo'}
              className="grid size-9 flex-none place-items-center rounded-full bg-white/12 ring-1 ring-inset ring-white/25 transition-colors duration-300 hover:bg-white/20"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-white">
                {stopped ? <path d="M8 5.5v13l10.5-6.5z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
              </svg>
            </button>
          )}
        </div>
        <p aria-live={playing ? 'off' : 'polite'} className="min-h-[5.4em] font-display text-[clamp(17px,1.4vw,20px)] font-bold leading-[1.35] tracking-[-0.01em] md:min-h-[4.05em] lg:min-h-[2.7em]">{step.say}</p>
        <Button look={step.go ? 'white' : 'outline'} arrow={!!step.go} onClick={next} className="w-full md:w-auto md:min-w-[238px]">
          {step.go ?? 'Start again'}
        </Button>
      </div>
    </div>
  );
}
