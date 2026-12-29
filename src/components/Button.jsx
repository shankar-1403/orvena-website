import { Link } from 'react-router';
import Arrow from './Arrow.jsx';

const LOOKS = {
  primary: 'bg-btn text-white shadow-[0_14px_30px_-14px_rgba(217,95,20,.85)] hover:bg-btn-dark',
  white: 'bg-white text-ink shadow-[0_14px_30px_-18px_rgba(0,0,0,.5)] hover:bg-apricot',
  outline: 'text-white ring-1 ring-inset ring-white/60 hover:bg-white/10 hover:ring-white',
  ghost: 'bg-white text-ink ring-1 ring-inset ring-line hover:ring-ink/30'
};
const DOT = {
  primary: 'bg-white/18',
  white: 'bg-ink/6',
  outline: 'bg-white/14',
  ghost: 'bg-ink/6'
};

/* to: another page of this site. href: anywhere else. Neither: a plain button.
   arrow: adds the round arrow that nudges forward on hover. */
export default function Button({ look = 'primary', arrow = false, className = '', children, ...props }) {
  const Tag = props.to ? Link : props.href ? 'a' : 'button';
  return (
    <Tag
      {...props}
      className={`group/btn inline-flex min-h-14 items-center justify-center gap-3 rounded-full text-center font-display text-[16px] font-bold leading-tight tracking-[-0.01em] transition-[background-color,box-shadow,transform] duration-500 ease-spring active:scale-[.97] ${arrow ? 'py-2 pl-7 pr-2' : 'px-7 py-3'} ${LOOKS[look]} ${className}`}
    >
      {children}
      {arrow && (
        <span aria-hidden="true" className={`relative grid size-10 flex-none place-items-center overflow-hidden rounded-full transition-transform duration-500 ease-spring group-hover/btn:scale-105 ${DOT[look]}`}>
          {/* the arrow slides out and a new one slides in */}
          <Arrow className="size-[18px] transition-transform duration-500 ease-spring group-hover/btn:translate-x-[200%]" />
          <Arrow className="absolute size-[18px] -translate-x-[200%] transition-transform duration-500 ease-spring group-hover/btn:translate-x-0" />
        </span>
      )}
    </Tag>
  );
}
