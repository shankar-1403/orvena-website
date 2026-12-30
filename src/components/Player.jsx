import { useEffect, useRef, useState } from 'react';

/* Video with a poster and one large play button. Starting one pauses the others, and a film
   pauses by itself once it is scrolled out of view.
   crop: { x, y, w, h, W, H, from, to } in video pixels and seconds. The player then shows only that
   box of the film and plays only from..to, with its own control bar (play, time, timeline, full screen).
   Full screen shows the whole film with the browser's controls.
   crop.zoomed: optional [start, end] second ranges. Inside them the box is shown; outside them
   (title cards) the player eases out to the whole frame. */
const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export default function Player({ src, poster, label, onStart, className = '', videoClass = '', crop }) {
  const box = useRef(null);
  const video = useRef(null);
  const [state, setState] = useState('idle'); // idle | playing | paused | missing
  const [zoom, setZoom] = useState(true);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);

  /* pause when the film leaves the screen (but not while it is in full screen) */
  useEffect(() => {
    const el = box.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && !document.fullscreenElement && !video.current.paused) video.current.pause();
    }, { threshold: 0.2 });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  /* the browser's own controls only while in full screen */
  useEffect(() => {
    if (!crop) return;
    const sync = () => { if (video.current) video.current.controls = document.fullscreenElement === video.current; };
    document.addEventListener('fullscreenchange', sync);
    return () => document.removeEventListener('fullscreenchange', sync);
  }, [crop]);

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
  const fullScreen = () => {
    const v = video.current;
    if (v.requestFullscreen) v.requestFullscreen().catch(() => {});
    else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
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

  /* the timeline covers only the part of the film that plays here */
  const lo = crop?.from || 0;
  const hi = crop?.to || length || 0;
  const begun = state === 'playing' || state === 'paused';

  return (
    <div ref={box} className={`relative overflow-hidden ${crop ? '' : 'bg-black'} ${className}`} style={crop ? { aspectRatio: `${crop.w} / ${crop.h}` } : undefined}>
      <video
        ref={video}
        src={src}
        poster={poster}
        playsInline
        preload="none"
        controls={!crop && state === 'playing'}
        controlsList={crop ? 'nodownload' : undefined}
        disablePictureInPicture={!!crop}
        onPlay={started}
        onPause={() => crop && setState(s => (s === 'missing' ? s : 'paused'))}
        onEnded={() => { if (crop) { setState('idle'); setZoom(true); } }}
        onLoadedMetadata={e => setLength(e.currentTarget.duration)}
        onTimeUpdate={e => {
          const t = e.currentTarget.currentTime;
          setTime(t);
          if (crop?.zoomed) setZoom(inZoom(t));
          if (crop?.to && t >= crop.to) {
            e.currentTarget.pause();
            e.currentTarget.currentTime = crop.from || 0;
            setState('idle');
            setZoom(true);
          }
        }}
        onError={() => setState('missing')}
        style={cropStyle || undefined}
        className={crop ? `absolute max-w-none object-cover transition-[width,height,left,top] duration-[600ms] ease-soft [&:fullscreen]:object-contain ${videoClass}` : `size-full ${state === 'playing' ? 'object-contain' : 'object-cover'} ${videoClass}`}
      />
      {(state === 'idle' || state === 'paused') && (
        <button onClick={start} aria-label={`${state === 'paused' ? 'Resume' : 'Play'}: ${label}`} className={`group absolute inset-x-0 top-0 grid w-full place-items-center -outline-offset-[6px] ${crop && begun ? 'bottom-12' : 'bottom-0'}`}>
          <span aria-hidden="true" className="grid size-[72px] place-items-center rounded-full bg-white/18 ring-1 ring-white/40 backdrop-blur-md transition-transform duration-700 ease-spring group-hover:scale-110 md:size-[88px]">
            <svg viewBox="0 0 24 24" className="size-[52px] rounded-full bg-orange fill-white py-3.5 pl-[15px] pr-3 shadow-[0_10px_24px_-8px_rgba(217,95,20,.8)] md:size-[64px] md:py-[18px] md:pl-[19px] md:pr-[15px]">
              <path d="M7 4.5v15l13-7.5z" />
            </svg>
          </span>
        </button>
      )}
      {crop && state === 'playing' && (
        <button onClick={() => video.current.pause()} aria-label={`Pause: ${label}`} className="absolute inset-x-0 bottom-12 top-0 w-full cursor-pointer -outline-offset-[6px]" />
      )}

      {/* control bar for the cropped films: play or pause, time, timeline, full screen */}
      {crop && begun && (
        <div className={`absolute inset-x-0 bottom-0 flex h-12 items-center gap-2.5 bg-[linear-gradient(to_top,rgba(6,30,40,.85),rgba(6,30,40,0))] pt-2 text-white ${crop.h > crop.w ? 'px-[7%] pb-[2%]' : 'px-3'}`}>
          <button
            onClick={() => (state === 'playing' ? video.current.pause() : start())}
            aria-label={state === 'playing' ? `Pause: ${label}` : `Resume: ${label}`}
            className="grid size-8 flex-none place-items-center rounded-full bg-white/15 ring-1 ring-inset ring-white/25"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-3.5 fill-current">
              {state === 'playing' ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5v14l11-7z" />}
            </svg>
          </button>
          <span className="flex-none text-[11.5px] font-semibold tabular-nums">{clock(Math.max(0, time - lo))} / {clock(Math.max(0, hi - lo))}</span>
          <input
            type="range"
            aria-label={`Seek: ${label}`}
            min={lo}
            max={hi || 1}
            step="0.1"
            value={Math.min(Math.max(time, lo), hi || 1)}
            onChange={e => { video.current.currentTime = +e.target.value; setTime(+e.target.value); }}
            className="h-1 min-w-0 flex-1 cursor-pointer appearance-none rounded-full bg-white/25 accent-orange [&::-webkit-slider-thumb]:size-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-orange"
            style={{ backgroundImage: `linear-gradient(to right, var(--color-orange) ${hi > lo ? ((time - lo) / (hi - lo)) * 100 : 0}%, transparent 0)` }}
          />
          <button onClick={fullScreen} aria-label={`Full screen: ${label}`} className="grid size-8 flex-none place-items-center rounded-full bg-white/15 ring-1 ring-inset ring-white/25">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-3.5 fill-none stroke-current stroke-[2.2] [stroke-linecap:round] [stroke-linejoin:round]"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>
          </button>
        </div>
      )}
      {state === 'missing' && (
        <p role="status" className="absolute inset-x-0 bottom-0 bg-deep/90 px-4 py-3 text-center text-[15px] font-semibold text-white">This film is not available right now.</p>
      )}
    </div>
  );
}
