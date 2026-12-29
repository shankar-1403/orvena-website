import Player from './Player.jsx';

export default function VideoSection({ video }) {
  const layout = video.tall
    ? 'md:grid-cols-[minmax(0,360px)_minmax(0,30em)] md:justify-center'
    : 'lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]';
  return (
    <section className="section-y">
      <div className={`shell grid items-center gap-x-12 gap-y-10 lg:gap-x-20 ${layout}`}>
        <div data-reveal className={video.tall ? 'mx-auto w-full max-w-80 md:max-w-none' : ''}>
          <div className={`bezel ${video.tall ? 'rounded-[44px] p-2' : ''}`}>
            <Player
              src={video.src}
              poster={video.poster}
              label={video.h}
              className={video.tall ? 'aspect-9/16 w-full rounded-[36px]' : 'aspect-video rounded-[22px]'}
            />
          </div>
        </div>
        <div>
          <h2 data-reveal>{video.h}</h2>
          <p data-reveal style={{ '--d': '100ms' }} className="mt-5 max-w-[34em] text-[17px] leading-[1.65] text-mute md:text-[18px]">{video.p}</p>
        </div>
      </div>
    </section>
  );
}
