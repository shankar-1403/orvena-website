import { useRef, useState } from 'react';
import Button from './Button.jsx';
import { CONTACT } from '../data/content.js';
import { contactLink } from '../lib/contact.js';
import { canSave, saveEnquiry } from '../lib/enquiries.js';

const SIZES = ['Up to 50', '51 to 200', '201 to 500', '501 to 1,000', 'More than 1,000'];
const FILLED = { pattern: '.*\\S.*', title: 'Please fill in this field', required: true }; // spaces alone do not count
const FIELDS = [
  { name: 'name', label: 'Your name', autoComplete: 'name', ...FILLED },
  { name: 'designation', label: 'Designation', autoComplete: 'organization-title', ...FILLED },
  { name: 'company', label: 'Company', autoComplete: 'organization', ...FILLED },
  { name: 'email', label: 'Work email', type: 'email', autoComplete: 'email', required: true },
  { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel', pattern: '[0-9+\\-\\s\\(\\)]{8,20}', title: 'Use digits only, for example 98123 45678', required: true },
  { name: 'size', label: 'Number of employees', options: SIZES, required: true },
  { name: 'city', label: 'City', autoComplete: 'address-level2' }
];
const inputClass = 'mt-1.5 block min-h-13 w-full rounded-lg border-2 border-mute bg-white px-4 py-2.5 text-[17px] text-ink';

const linkClass = 'inline-flex min-h-12 items-center font-bold underline decoration-orange decoration-2 underline-offset-[7px]';

const readForm = form => {
  const data = new FormData(form);
  return Object.fromEntries([...FIELDS, { name: 'message' }].map(({ name }) => [name, data.get(name).trim()]));
};

/* The same details as text, for email or WhatsApp */
const writeMessage = enquiry => [...FIELDS, { name: 'message', label: 'Message' }]
  .filter(({ name }) => enquiry[name])
  .map(({ name, label }) => `${label}: ${enquiry[name]}`)
  .join('\n');

/* Saves to Firebase when it is set up. Otherwise it writes a message for the visitor to send themselves. */
export default function EnquiryForm({ title, text }) {
  const [state, setState] = useState('idle'); // idle | sending | saved | failed | drafted
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const busy = useRef(false); // stops a double click from sending twice
  const app = CONTACT.whatsapp ? 'WhatsApp' : 'email';
  const link = contactLink('Wellness programme enquiry', message);

  const submit = async event => {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const enquiry = readForm(form);
    const written = writeMessage(enquiry);
    setMessage(written);
    setCopied(false);
    if (!canSave) {
      setState('drafted');
      window.open(contactLink('Wellness programme enquiry', written), CONTACT.whatsapp ? '_blank' : '_self');
      return;
    }
    busy.current = true;
    setState('sending');
    try {
      await saveEnquiry(enquiry);
      form.reset();
      setState('saved');
    } catch (error) {
      console.error('Enquiry not saved:', error);
      setState('failed');
    } finally {
      busy.current = false;
    }
  };
  const copy = () => navigator.clipboard.writeText(message).then(() => setCopied(true), () => {});

  return (
    <section id="enquiry" className="section-y bg-mist">
      <div className="shell grid items-start gap-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-12 xl:gap-16">
        <div>
          <h2>{title}</h2>
          <p className="mt-4 max-w-[32em] text-[17px] text-mute md:text-[19px]">{text}</p>
        </div>
        <form onSubmit={submit} className="grid gap-8">
          <div className="grid gap-5 sm:grid-cols-2">
            {FIELDS.map(({ label, options, ...field }) => (
              <label key={field.name} className="font-bold sm:last:odd:col-span-2">
                {label}{!field.required && <span className="font-normal text-mute"> (optional)</span>}
                {options ? (
                  <select {...field} defaultValue="" className={`${inputClass} font-normal`}>
                    <option value="" disabled>Choose one</option>
                    {options.map(o => <option key={o}>{o}</option>)}
                  </select>
                ) : <input {...field} maxLength={120} className={`${inputClass} font-normal`} />}
              </label>
            ))}
          </div>
          <label className="font-bold">
            Anything else we should know? <span className="font-normal text-mute">(optional)</span>
            <textarea name="message" rows={4} maxLength={800} className={`${inputClass} font-normal`} />
          </label>
          <div>
            <Button type="submit" aria-disabled={state === 'sending'} className="w-full aria-disabled:opacity-70 sm:w-auto">
              {!canSave ? `Continue to ${app}` : state === 'sending' ? 'Sending…' : 'Send enquiry'}
            </Button>
            <p className="mt-3 text-sm text-mute">
              {!canSave && `This opens ${app} with your details filled in. Press send there to reach us. `}
              Please do not include anyone’s medical details.
            </p>
          </div>
          <div role="status">
            {state === 'saved' && (
              <div className="rounded-lg bg-ok p-5 text-white md:p-6">
                <b className="font-display text-xl font-bold">Thank you. We have your enquiry.</b>
                <p className="mt-2">Our team will contact you using the details you gave.</p>
              </div>
            )}
            {(state === 'failed' || state === 'drafted') && (
              <div className="rounded-lg border-2 border-ink bg-white p-5 md:p-6">
                <b className="font-display text-xl font-bold">{state === 'failed' ? 'Your enquiry was not sent' : `One more step: press send in ${app}`}</b>
                <p className="mt-2">
                  {state === 'failed' ? 'Check your internet connection and try again, or send your details to ' : `If ${app} did not open, copy your details and send them to `}
                  <b className="wrap-anywhere">{CONTACT.email}</b>.
                </p>
                <div className="mt-2 flex flex-wrap gap-x-7">
                  {state === 'failed' && <a href={link} className={linkClass}>Send by {app}</a>}
                  <button type="button" onClick={copy} className={linkClass}>{copied ? 'Copied' : 'Copy my details'}</button>
                </div>
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
