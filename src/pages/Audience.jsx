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
      <section id="try" className="section-y bg-(--c) text-white">
        <div className="shell">
          <DemoIntro title={path.demoTitle}>{path.demoText}</DemoIntro>
          <Flow flow={FLOWS[path.flow]} />
          <p className="mt-5 text-sm opacity-90">Sample data, not real people.</p>
        </div>
      </section>
      {path.video && <VideoSection video={path.video} />}
      {path.highlights && <Highlights {...path.highlights} />}
      {Extra && <Extra />}
      <Gains items={path.gains} />
      {path.enquiry && <EnquiryForm {...path.enquiry} />}
      <Faq items={path.faq} cta={path.cta} href={path.enquiry && '#enquiry'} />
    </main>
  );
}
