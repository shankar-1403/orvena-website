import { useState } from 'react';
import ScreenBlock from './ScreenBlock.jsx';

/* Remounted (by key) whenever its content changes, so new content rises in line by line */
function Screen({ blocks, animate, delay }) {
  const [enter] = useState({ animate, delay });
  return blocks.map((block, i) => (
    <div key={i} className={enter.animate ? 'motion-safe:animate-rise' : ''} style={enter.animate ? { animationDelay: `${enter.delay + i * 55}ms` } : undefined}>
      <ScreenBlock block={block} />
    </div>
  ));
}

const SIZES = {
  phone: 'max-w-[292px] lg:max-w-none lg:flex-[0_0_272px]',
  desk: 'max-w-[680px] lg:max-w-none lg:flex-[0_1_760px]',
  paper: 'max-w-[340px] lg:max-w-none lg:flex-[0_0_340px]'
};
const CASES = {
  phone: 'flex h-[522px] flex-col rounded-[38px] border-[9px] border-[#0A1216] bg-white',
  desk: 'flex h-[484px] rounded-[14px] border-[9px] border-[#0A1216] bg-white',
  paper: 'h-[480px] -rotate-[1.6deg] rounded-[2px] bg-[#FBFAF5] px-6 py-[26px]'
};

/* Below desktop only the active device is shown. On desktop they stand side by side. */
export default function Device({ ref, screen: [type, label, menu], blocks, active, crowded, animate, delay }) {
  const deskHeight = type === 'desk' ? (crowded ? 'lg:h-[330px]' : 'lg:h-[420px]') : '';
  return (
    <div ref={ref} className={`mx-auto w-full transition-transform duration-500 ease-soft lg:mx-0 ${SIZES[type]} ${active ? '' : 'hidden scale-[.94] lg:block'}`}>
      <p className={`mb-2.5 text-center text-[15px] font-bold ${active ? '' : 'opacity-80'}`}>{label}</p>
      <div className={`overflow-hidden text-left text-ink shadow-[0_26px_50px_-12px_rgba(4,24,34,.55)] ${CASES[type]} ${deskHeight} ${active ? '' : 'brightness-[.74] saturate-[.7]'}`}>
        {type === 'phone' && (
          <div className="flex justify-center border-b border-line pb-2.5 pt-3.5"><img src="/img/logo.webp" alt="" className="h-5 w-auto" /></div>
        )}
        {type === 'desk' && !crowded && (
          <div className="hidden flex-[0_0_156px] bg-deep py-[18px] text-sm font-semibold text-pale md:block">
            <img src="/img/logo_white.webp" alt="" className="mb-5 ml-4 h-5 w-auto" />
            {menu.split(',').map((item, i) => (
              <span key={item} className={`block px-4 py-2.5 ${i ? '' : 'bg-[#134A61] text-white shadow-[inset_4px_0_0_var(--color-orange)]'}`}>{item}</span>
            ))}
          </div>
        )}
        <div className={`flex-1 overflow-hidden ${type === 'desk' ? 'px-1 py-2 sm:px-3' : ''}`}>
          <Screen key={JSON.stringify(blocks)} blocks={blocks} animate={animate} delay={delay} />
        </div>
        {type === 'phone' && (
          <div className="flex justify-around border-t border-line px-[18px] pb-3.5 pt-3">
            {[0, 1, 2, 3].map(i => <i key={i} className={`h-1.5 w-5 rounded-[3px] ${i ? 'bg-line' : 'bg-orange'}`} />)}
          </div>
        )}
      </div>
    </div>
  );
}
