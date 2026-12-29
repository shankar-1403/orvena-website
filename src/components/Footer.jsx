import { Link } from 'react-router';
import Button from './Button.jsx';
import { CONTACT, PATHS } from '../data/content.js';
import { contactLink } from '../lib/contact.js';

const PLAY_STORE = 'https://play.google.com/store/search?q=Orvena%20Health&c=apps';
const linkClass = 'flex min-h-11 items-center text-pale transition-colors duration-300 hover:text-white';

export default function Footer() {
  return (
    <footer className="sheet relative mb-3 mt-3 bg-deep pb-8 pt-[clamp(64px,8vw,112px)] text-white">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[70%] bg-[radial-gradient(60%_80%_at_85%_0%,rgba(19,96,116,.55),transparent_70%)]" />
      <div className="shell">
        {/* Contact */}
        <div className="grid gap-x-16 gap-y-9 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <h2 data-reveal className="text-[clamp(32px,4.2vw,56px)]">Still have a question?</h2>
            <p data-reveal style={{ '--d': '100ms' }} className="mt-5 max-w-[40em] text-balance text-[17px] leading-[1.65] text-pale md:text-[18px]">
              Whether it is for your family, clinic, pharmacy, lab or company, our team will help you find the right way to start with Orvena.
            </p>
          </div>
          <div data-reveal style={{ '--d': '160ms' }} className="flex flex-wrap items-center gap-x-7 gap-y-4 lg:flex-col lg:items-start">
            <b className="select-all font-display text-[clamp(18px,2vw,22px)] font-bold wrap-anywhere lg:order-first">{CONTACT.email}</b>
            <Button arrow href={contactLink('I have a question')} className="order-first w-full sm:w-auto lg:order-none lg:w-full">{CONTACT.whatsapp ? 'Chat on WhatsApp' : 'Write to us'}</Button>
          </div>
        </div>

        {/* Pages and app */}
        <div className="mt-14 flex flex-col gap-x-10 gap-y-5 border-t border-white/10 pt-8 text-[15px] font-semibold md:mt-20 lg:flex-row lg:items-center lg:justify-between">
          <Link to="/" className="flex min-h-11 items-center self-start lg:self-auto">
            <img src="/img/logo_white.webp" alt="Orvena home" width="1100" height="280" className="h-[30px] w-auto max-w-none" />
          </Link>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-7 md:grid-cols-3 lg:flex">
            {PATHS.map(p => <Link key={p.id} to={`/${p.id}`} className={linkClass}>{p.door}</Link>)}
            <a href={PLAY_STORE} target="_blank" rel="noopener" className={linkClass}>
              App on Google Play
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </nav>
        </div>

        {/* Small print */}
        <div className="mt-6 flex flex-col gap-x-16 gap-y-3 border-t border-white/10 pt-6 text-sm text-pale/80 lg:flex-row lg:justify-between">
          <p className="max-w-[58em]">
            Orvena shows information, not a diagnosis. Always consult your doctor. Orvena is not a cashless service or an insurance policy. All demos use sample data, not real people.
          </p>
          <p className="flex-none">A CredArc group venture.</p>
        </div>
      </div>
    </footer>
  );
}
