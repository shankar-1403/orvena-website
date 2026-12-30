import { useRef, useState } from 'react';

/* Video with a poster and one large play button. Starting one pauses the others.
   crop: { x, y, w, h, W, H, from, to } in video pixels and seconds. The player then shows only that
   box of the film, plays only from..to (the part where the box has something in it), and has no
   browser controls (so no full screen); a tap plays and pauses.
   crop.zoomed: optional [start, end] second ranges. Inside them the box is shown; outside them
   (title cards) the player eases out to the whole frame. */
export default function Player({ src, poster, label, onStart, className = '', videoClass = '', crop }) {
  const video = useRef(null);
  const [state, setState] = useState('idle'); // idle | playing | paused | missing
  const [zoom, setZoom] = useState(true);

  const start = () => {
    if (crop?.from && video.current.currentTime < crop.from) video.current.currentTime = crop.from;
    video.current.play().catch(() => {});
    if (!crop) video.current.focus();
  };
  const started = () => {
    document.querySelectorAll('video').forEach(v => v !== video.current && v.pause());
    setState('playing');
    onStart?.();
  };

  /* zoomed: the box fills the player; whole frame: the film covers the player, centred */
  const wide = crop && (crop.W / crop.H) / (crop.w / crop.h);
  const cropStyle = crop && (zoom ? {
    width: `${(crop.W / crop.w) * 100}%`,
    height: `${(crop.H / crop.h) * 100}%`,
    left: `${(-crop.x / crop.w) * 100}%`,
    top: `${(-crop.y / crop.h) * 100}%`
  } : {
    width: `${Math.max(wide, 1) * 100}%`,
    height: `${Math.max(1 / wide, 1) * 100}%`,
    left: `${(1 - Math.max(wide, 1)) * 50}%`,
    top: `${(1 - Math.max(1 / wide, 1)) * 50}%`
  });
  const inZoom = t => !crop?.zoomed || crop.zoomed.some(([a, b]) => t >= a && t < b);

  return (
    <div className={`relative overflow-hidden ${crop ? '' : 'bg-black'} ${className}`} style={crop ? { aspectRatio: `${crop.w} / ${crop.h}` } : undefined}>
      <video
        ref={video}
        src={src}
        poster={poster}
        playsInline
        preload="none"
        controls={!crop && state === 'playing'}
        controlsList={crop ? 'nofullscreen nodownload' : undefined}
        disablePictureInPicture={!!crop}
        onPlay={started}
        onPause={() => crop && setState(s => (s === 'missing' ? s : 'paused'))}
        onEnded={() => { if (crop) { setState('idle'); setZoom(true); } }}
        onTimeUpdate={e => {
          if (crop?.zoomed) setZoom(inZoom(e.currentTarget.currentTime));
          if (crop?.to && e.currentTarget.currentTime >= crop.to) {
            e.currentTarget.pause();
            e.currentTarget.currentTime = crop.from || 0;
            setState('idle');
            setZoom(true);
          }
        }}
        onError={() => setState('missing')}
        style={cropStyle || undefined}
        className={crop ? `absolute max-w-none object-cover transition-[width,height,left,top] duration-[600ms] ease-soft ${videoClass}` : `size-full ${state === 'playing' ? 'object-contain' : 'object-cover'} ${videoClass}`}
      />
      {(state === 'idle' || state === 'paused') && (
        <button onClick={start} aria-label={`${state === 'paused' ? 'Resume' : 'Play'}: ${label}`} className="group absolute inset-0 grid w-full place-items-center -outline-offset-[6px]">
          <span aria-hidden="true" className="grid size-[72px] place-items-center rounded-full bg-white/18 ring-1 ring-white/40 backdrop-blur-md transition-transform duration-700 ease-spring group-hover:scale-110 md:size-[88px]">
            <svg viewBox="0 0 24 24" className="size-[52px] rounded-full bg-orange fill-white py-3.5 pl-[15px] pr-3 shadow-[0_10px_24px_-8px_rgba(217,95,20,.8)] md:size-[64px] md:py-[18px] md:pl-[19px] md:pr-[15px]">
              <path d="M7 4.5v15l13-7.5z" />
            </svg>
          </span>
        </button>
      )}
      {crop && state === 'playing' && (
        <button onClick={() => video.current.pause()} aria-label={`Pause: ${label}`} className="absolute inset-0 w-full cursor-pointer -outline-offset-[6px]" />
      )}
      {state === 'missing' && (
        <p role="status" className="absolute inset-x-0 bottom-0 bg-deep/90 px-4 py-3 text-center text-[15px] font-semibold text-white">This film is not available right now.</p>
      )}
    </div>
  );
}
