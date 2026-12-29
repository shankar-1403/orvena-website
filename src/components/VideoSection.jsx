import Player from './Player.jsx';

/* The film's description lists what it shows; that list is drawn as the film's running order.
   "Sign in, upload a report, ... and book a visit. Shown with sample data." becomes
   steps (in the same order and words) plus the closing note. */
function split(text) {
  const note = (text.match(/(?:^|[.,]\s*)(shown with sample data\.?)$/i) || [])[1] || '';
  const body = text.slice(0, text.length - note.length).replace(/[,.\s]+$/, '');
  const steps = body.split(/,\s*|\s+and\s+/).map(step => step.replace(/^the\s+/i, '')).filter(Boolean);
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  return { steps: steps.map(cap), note: note && cap(note.replace(/\.?$/, '.')) };
}

export default function VideoSection({ video }) {
  const { steps, note } = split(video.p);
  const tall = video.tall;
  return (
    <section className="section-y">
      <div className="shell">
        <div data-reveal>
          <div className={`grid items-center gap-x-14 gap-y-10 ${tall ? 'md:grid-cols-[minmax(0,340px)_minmax(0,30em)] md:justify-center lg:gap-x-24' : 'lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] lg:gap-x-16'}`}>
            {/* the film, playing on the device it was made for */}
            {tall ? (
              <div className="grid place-items-center">
                {/* phone: dark frame, side buttons, dynamic island over the film */}
                <div className="relative w-full max-w-[330px]">
                  <i aria-hidden="true" className="absolute -left-[3px] top-[18%] h-10 w-[3px] rounded-l-sm bg-[#1c2b31]" />
                  <i aria-hidden="true" className="absolute -left-[3px] top-[28%] h-14 w-[3px] rounded-l-sm bg-[#1c2b31]" />
                  <i aria-hidden="true" className="absolute -right-[3px] top-[24%] h-16 w-[3px] rounded-r-sm bg-[#1c2b31]" />
                  <div className="relative rounded-[46px] bg-[#0b1a21] p-[9px] shadow-[0_40px_70px_-30px_rgba(8,54,71,.7),inset_0_0_0_1.5px_rgba(255,255,255,.12)]">
                    <Player src={video.src} poster={video.poster} label={video.h} className="aspect-9/16 w-full rounded-[38px]" />
                    <i aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[18px] h-[22px] w-[30%] -translate-x-1/2 rounded-full bg-black" />
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid place-items-center">
                {/* laptop: screen with camera, then the base */}
                <div className="w-full max-w-[760px]">
                  <div className="relative mx-[5%] rounded-t-[18px] bg-[#0b1a21] px-[1.6%] pb-[2.4%] pt-[2.4%] shadow-[0_30px_60px_-30px_rgba(8,54,71,.6),inset_0_0_0_1.5px_rgba(255,255,255,.1)]">
                    <i aria-hidden="true" className="absolute left-1/2 top-[0.9%] size-1.5 -translate-x-1/2 rounded-full bg-[#2b3c43]" />
                    <Player src={video.src} poster={video.poster} label={video.h} className="aspect-video rounded-[4px]" />
                  </div>
                  <div aria-hidden="true" className="relative h-3.5 rounded-b-[16px] rounded-t-[3px] bg-[linear-gradient(to_bottom,#e6ecee,#b9c4c8)] shadow-[0_14px_24px_-12px_rgba(8,54,71,.55)] md:h-4">
                    <i className="absolute left-1/2 top-0 h-1.5 w-[16%] -translate-x-1/2 rounded-b-lg bg-[#a7b3b8]" />
                  </div>
                </div>
              </div>
            )}

            {/* what it shows, in order */}
            <div className="flex flex-col">
              <h2 className="max-w-[14ch] text-[clamp(28px,3vw,44px)]">{video.h}</h2>
              <i aria-hidden="true" className="my-6 block h-px bg-line" />
              <ol className="relative grid gap-3.5">
                <i aria-hidden="true" className="absolute bottom-3 left-[11px] top-3 w-px bg-teal/20" />
                {steps.map(step => (
                  <li key={step} className="relative flex items-center gap-3.5 text-[16px] font-semibold text-ink md:text-[17px]">
                    <span aria-hidden="true" className="grid size-[23px] flex-none place-items-center rounded-full bg-white shadow-[0_0_0_1px_rgba(19,96,116,.25)]"><i className="size-2 rounded-full bg-teal" /></span>
                    {step}
                  </li>
                ))}
              </ol>
              {note && (
                <p className="mt-7 flex items-center gap-2 text-[14px] text-mute">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 flex-none fill-none stroke-current stroke-2 [stroke-linecap:round]"><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></svg>
                  {note}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
