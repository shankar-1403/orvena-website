import Player from './Player.jsx';

export default function VideoSection({ video }) {
  const layout = video.tall
    ? 'md:grid-cols-[minmax(0,350px)_minmax(0,30em)] md:justify-center'
    : 'lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]';
  return (
    <section className="section-y">
      <div className={`shell grid items-center gap-x-10 gap-y-8 lg:gap-x-16 ${layout}`}>
        <Player
          src={video.src}
          poster={video.poster}
          label={video.h}
          className={video.tall ? 'mx-auto aspect-9/16 w-full max-w-80 rounded-[14px] md:max-w-none' : 'aspect-video'}
        />
        <div>
          <h2>{video.h}</h2>
          <p className="mt-4 max-w-[36em] text-[17px] text-mute md:text-[19px]">{video.p}</p>
        </div>
      </div>
    </section>
  );
}
