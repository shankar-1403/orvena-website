import { Link } from 'react-router';
import Button from './Button.jsx';
import { CONTACT, PATHS } from '../data/content.js';
import { contactLink } from '../lib/contact.js';

const PLAY_STORE = 'https://play.google.com/store/search?q=Orvena%20Health&c=apps';
const linkClass = 'flex min-h-11 items-center text-pale hover:text-white hover:underline';

export default function Footer() {
  return (
    <footer className="bg-deep pb-8 pt-[clamp(56px,7vw,96px)] text-white">
      <div className="shell">
        {/* Contact */}
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <h2 className="text-[clamp(36px,5vw,68px)]">Still have a question?</h2>
            <p className="mt-4 max-w-[40em] text-balance text-[17px] text-pale md:text-[19px]">
              Whether it is for your family, clinic, pharmacy, lab or company, our team will help you find the right way to start with Orvena.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3.5 lg:flex-col lg:items-start">
            <b className="select-all font-display text-[clamp(18px,2.2vw,24px)] font-bold wrap-anywhere lg:order-first">{CONTACT.email}</b>
            <Button href={contactLink('I have a question')} className="order-first w-full sm:w-auto lg:order-none lg:w-full">{CONTACT.whatsapp ? 'Chat on WhatsApp' : 'Write to us'}</Button>
          </div>
        </div>

        {/* Pages and app */}
        <div className="mt-12 flex flex-col gap-x-10 gap-y-5 border-t border-[#2B5265] pt-8 text-[15px] font-semibold md:mt-16 lg:flex-row lg:items-center lg:justify-between">
          <Link to="/" className="self-start lg:self-auto">
            <img src="/img/logo_white.webp" alt="Orvena home" className="h-[30px] w-auto max-w-none" />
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
        <div className="mt-6 flex flex-col gap-x-16 gap-y-3 border-t border-[#2B5265] pt-6 text-sm text-pale lg:flex-row lg:justify-between">
          <p className="max-w-[58em]">
            Orvena shows information, not a diagnosis. Always consult your doctor. Orvena is not a cashless service or an insurance policy. All demos use sample data, not real people.
          </p>
          <p className="flex-none">A CredArc group venture.</p>
        </div>
      </div>
    </footer>
  );
}
