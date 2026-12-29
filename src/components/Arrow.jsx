export default function Arrow({ className = 'size-[22px]' }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`flex-none fill-none stroke-current stroke-[1.9] [stroke-linecap:round] [stroke-linejoin:round] ${className}`}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}
