import Lead from '../components/Lead.jsx';
import DemoIntro from '../components/DemoIntro.jsx';
import Flow from '../components/flow/Flow.jsx';
import VideoSection from '../components/VideoSection.jsx';
import Highlights from '../components/Highlights.jsx';
import Gains from '../components/Gains.jsx';
import EnquiryForm from '../components/EnquiryForm.jsx';
import Faq from '../components/Faq.jsx';
import Savings from '../components/extras/Savings.jsx';
import SecondOpinion from '../components/extras/SecondOpinion.jsx';
import { FLOWS } from '../data/flows.js';
import { pageMeta } from '../data/meta.js';
import usePageMeta from '../lib/usePageMeta.js';

const EXTRAS = { savings: Savings, opinion: SecondOpinion };

export default function Audience({ path }) {
  const Extra = EXTRAS[path.extra];
  usePageMeta(pageMeta(path.id));
  return (
    <main id="main" style={{ '--c': path.color }}>
      <Lead path={path} />
      <section id="try" className="sheet relative bg-(--c) py-[clamp(32px,3.2vw,48px)] text-white">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(90%_70%_at_0%_0%,rgba(255,255,255,.10),transparent_60%),linear-gradient(to_bottom,transparent,rgba(8,54,71,.3))]" />
        <div className="shell">
          <DemoIntro title={path.demoTitle}>{path.demoText}</DemoIntro>
          <Flow flow={FLOWS[path.flow]} />
          <p className="mt-4 flex items-center gap-2 text-sm text-white/80"><span aria-hidden="true" className="size-1.5 rounded-full bg-white/70" />Sample data, not real people.</p>
        </div>
      </section>
      {path.video && <VideoSection video={path.video} />}
      {path.highlights && <Highlights {...path.highlights} />}
      {Extra && <Extra />}
      <Gains items={path.gains} light={['doctor', 'lab', 'chemist'].includes(path.id)} />
      {path.enquiry && <EnquiryForm {...path.enquiry} />}
      <Faq items={path.faq} cta={path.cta} href={path.enquiry && '#enquiry'} />
    </main>
  );
}
