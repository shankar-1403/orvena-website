import { Link } from 'react-router';

const LOOKS = {
  primary: 'bg-btn text-white hover:bg-btn-dark',
  white: 'bg-white text-ink hover:bg-[#FFE9D9]',
  outline: 'text-white ring-2 ring-inset ring-white hover:bg-white/10'
};

/* to: another page of this site. href: anywhere else. Neither: a plain button. */
export default function Button({ look = 'primary', className = '', ...props }) {
  const Tag = props.to ? Link : props.href ? 'a' : 'button';
  return (
    <Tag
      {...props}
      className={`group/btn inline-flex min-h-14 items-center justify-center gap-2.5 rounded-lg px-7 py-3 text-center font-bold leading-tight transition duration-150 active:scale-[.98] ${LOOKS[look]} ${className}`}
    />
  );
}
