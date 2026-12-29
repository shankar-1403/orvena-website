import { useRef, useState } from 'react';
import Arrow from '../Arrow.jsx';
import Button from '../Button.jsx';
import Device from './Device.jsx';
import FlyChip from './FlyChip.jsx';

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Guided demo: devices on a stage, one button moves the story forward */
export default function Flow({ flow }) {
  const [at, setAt] = useState(0);
  const [moved, setMoved] = useState(false);
  const [flight, setFlight] = useState(null);
  const stage = useRef(null);
  const devices = useRef([]);

  const step = flow.steps[at];
  const crowded = flow.screens.length > 2;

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

  return (
    <div>
      <div ref={stage} className={`relative flex min-h-[556px] items-center justify-center ${crowded ? 'lg:gap-6' : 'lg:gap-10'}`}>
        {flow.screens.map((screen, i) => (
          <Device
            key={i}
            ref={el => { devices.current[i] = el; }}
            screen={screen}
            blocks={step.s[i]}
            active={i === step.on}
            crowded={crowded}
            animate={moved}
            delay={step.fly ? 380 : 0}
          />
        ))}
        {flight && <FlyChip key={flight.id} text={flight.text} from={flight.from} getTarget={() => centre(flight.to)} onDone={() => setFlight(null)} />}
      </div>

      <div className="mx-auto mt-6 grid max-w-[1072px] items-center gap-x-12 gap-y-4 md:mt-9 md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="flex gap-1.5 md:col-span-2" role="img" aria-label={`Step ${at + 1} of ${flow.steps.length}`}>
          {flow.steps.map((_, i) => <i key={i} className={`h-[5px] flex-1 transition-colors duration-400 ${i <= at ? 'bg-white' : 'bg-white/30'}`} />)}
        </div>
        <p aria-live="polite" className="min-h-[5.4em] font-display text-[clamp(19px,2vw,25px)] font-bold leading-[1.35] tracking-[-0.01em] md:min-h-[4.05em] lg:min-h-[2.7em]">{step.say}</p>
        <Button look={step.go ? 'white' : 'outline'} onClick={next} className="w-full md:w-auto md:min-w-[238px]">
          {step.go ?? 'Start again'}
          {step.go && <Arrow className="size-[22px] transition-transform duration-250 ease-soft group-hover/btn:translate-x-1" />}
        </Button>
      </div>
    </div>
  );
}
