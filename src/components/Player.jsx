import { useRef, useState } from 'react';

/* Video with a poster and one large play button. Starting one pauses the others. */
export default function Player({ src, poster, label, onStart, className = '', videoClass = '' }) {
  const video = useRef(null);
  const [state, setState] = useState('idle'); // idle | playing | missing

  const start = () => {
    video.current.play().catch(() => {});
    video.current.focus();
  };
  const started = () => {
    document.querySelectorAll('video').forEach(v => v !== video.current && v.pause());
    setState('playing');
    onStart?.();
  };

  return (
    <div className={`relative overflow-hidden bg-black ${className}`}>
      <video
        ref={video}
        src={src}
        poster={poster}
        playsInline
        preload="none"
        controls={state === 'playing'}
        onPlay={started}
        onError={() => setState('missing')}
        className={`size-full ${state === 'playing' ? 'object-contain' : 'object-cover'} ${videoClass}`}
      />
      {state === 'idle' && (
        <button onClick={start} aria-label={`Play: ${label}`} className="group absolute inset-0 grid w-full place-items-center -outline-offset-[6px]">
          <span aria-hidden="true" className="grid size-[72px] place-items-center rounded-full bg-white/18 ring-1 ring-white/40 backdrop-blur-md transition-transform duration-700 ease-spring group-hover:scale-110 md:size-[88px]">
            <svg viewBox="0 0 24 24" className="size-[52px] rounded-full bg-orange fill-white py-3.5 pl-[15px] pr-3 shadow-[0_10px_24px_-8px_rgba(217,95,20,.8)] md:size-[64px] md:py-[18px] md:pl-[19px] md:pr-[15px]">
              <path d="M7 4.5v15l13-7.5z" />
            </svg>
          </span>
        </button>
      )}
      {state === 'missing' && (
        <p role="status" className="absolute inset-x-0 bottom-0 bg-deep/90 px-4 py-3 text-center text-[15px] font-semibold text-white">This film is not available right now.</p>
      )}
    </div>
  );
}
