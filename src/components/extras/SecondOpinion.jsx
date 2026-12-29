import Button from '../Button.jsx';
import DemoIntro from '../DemoIntro.jsx';
import Status from '../Status.jsx';
import Flow from '../flow/Flow.jsx';
import { FLOWS } from '../../data/flows.js';
import { contactLink } from '../../lib/contact.js';

const PERKS = [
  ['A new source of income', 'You are paid a fee for each opinion.'],
  ['Your hours', 'Accept a case only when you have time.'],
  ['Wider reach', 'Help patients in cities where you have no clinic.'],
  ['Complete cases', 'Reports, trends and allergies arrive organised.'],
  ['No referral payments', 'You earn for your medical opinion and nothing else.']
];

export default function SecondOpinion() {
  return (
    <section id="second-opinion" className="section-y bg-teal text-white">
      <div className="shell">
        <DemoIntro title="Give second opinions, from wherever you are">
          <Status value="soon" /> Patients share their full record, so you start with the facts instead of a phone photo.
        </DemoIntro>
        <Flow flow={FLOWS.opinion} />
        <ul className="mt-12 grid gap-x-12 gap-y-[18px] md:mt-16 md:grid-cols-2 md:gap-y-7 lg:grid-cols-3">
          {PERKS.map(([title, text]) => (
            <li key={title} className="border-t-2 border-white pt-3.5">
              <b className="mb-1 block font-display text-[21px] font-extrabold leading-tight">{title}</b>
              {text}
            </li>
          ))}
          <li className="self-center">
            <Button look="white" href={contactLink('I would like to join the second opinion panel')} className="w-full sm:w-auto">Register my interest</Button>
          </li>
        </ul>
      </div>
    </section>
  );
}
