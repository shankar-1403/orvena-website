import { useRef, useState } from 'react';
import Button from './Button.jsx';
import { CONTACT } from '../data/content.js';
import { contactLink } from '../lib/contact.js';
import { canSave, saveEnquiry } from '../lib/enquiries.js';

const SIZES = ['Up to 50', '51 to 200', '201 to 500', '501 to 1,000', 'More than 1,000'];

/* What each field accepts. check() returns an error message, or nothing when the value is fine. */
const LETTERS = /^[\p{L}][\p{L}\s.'’-]*$/u;
const digits = v => v.replace(/\D/g, '');
const FIELDS = [
  {
    name: 'name', label: 'Your name', placeholder: 'e.g. Priya Sharma', autoComplete: 'name', required: true, clean: v => v.replace(/[0-9]/g, ''),
    check: v => !v ? 'Enter your name.' : v.length < 2 ? 'Enter your full name.' : !LETTERS.test(v) ? 'Use letters only, no numbers or symbols.' : ''
  },
  {
    name: 'designation', label: 'Designation', placeholder: 'e.g. HR Manager', autoComplete: 'organization-title', required: true,
    check: v => !v ? 'Enter your designation.' : v.length < 2 ? 'Enter your full designation.' : !/^[\p{L}][\p{L}\s.,&/()'’-]*$/u.test(v) ? 'Use letters only, for example HR Manager.' : ''
  },
  {
    name: 'company', label: 'Company', placeholder: 'Your company name', autoComplete: 'organization', required: true,
    check: v => !v ? 'Enter your company name.' : v.length < 2 ? 'Enter the full company name.' : !/\p{L}/u.test(v) ? 'Enter a valid company name.' : ''
  },
  {
    name: 'email', label: 'Work email', placeholder: 'name@company.com', type: 'email', autoComplete: 'email', inputMode: 'email', required: true, clean: v => v.replace(/\s/g, ''),
    check: v => !v ? 'Enter your work email.' : !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v) ? 'Enter a valid email, for example name@company.com.' : ''
  },
  {
    name: 'phone', label: 'Phone number', placeholder: '98123 45678', type: 'tel', autoComplete: 'tel', inputMode: 'tel', required: true, clean: v => v.replace(/[^\d+\s-]/g, ''),
    check: v => {
      if (!v) return 'Enter your phone number.';
      const d = digits(v).replace(/^(91|0)(?=\d{10}$)/, '');
      return /^[6-9]\d{9}$/.test(d) ? '' : 'Enter a valid 10-digit mobile number, for example 98123 45678.';
    }
  },
  { name: 'size', label: 'Number of employees', options: SIZES, required: true, check: v => (v ? '' : 'Choose the number of employees.') },
  {
    name: 'city', label: 'City', placeholder: 'e.g. Pune', autoComplete: 'address-level2', required: true, clean: v => v.replace(/[0-9]/g, ''),
    check: v => !v ? 'Enter your city.' : v.length < 2 ? 'Enter the full city name.' : !LETTERS.test(v) ? 'Use letters only for the city.' : ''
  }
];
const MAX_MESSAGE = 800;



const labelClass = bad => `flex items-baseline gap-1.5 text-[12.5px] font-bold uppercase tracking-[0.14em] ${bad ? 'text-btn-dark' : 'text-ink/75'}`;
const boxClass = bad => `block min-h-[52px] w-full rounded-[14px] border px-4 text-[16px] text-ink outline-none transition-[border-color,box-shadow,background-color] duration-300 placeholder:text-mute/55 focus-visible:outline-none ${bad
  ? 'border-orange/60 bg-apricot/60 focus:shadow-[0_0_0_4px_rgba(217,95,20,.14)]'
  : 'border-line bg-[#F5F7F8] hover:border-mute/35 focus:border-teal focus:bg-white focus:shadow-[0_0_0_4px_rgba(19,96,116,.12)]'}`;
/* City sits alone on the last row, so it spans both columns */
const SPAN = { city: 'sm:col-span-2' };
const linkClass = 'inline-flex min-h-12 items-center font-bold underline decoration-orange decoration-2 underline-offset-[7px]';

const readForm = form => {
  const data = new FormData(form);
  return Object.fromEntries([...FIELDS, { name: 'message' }].map(({ name }) => [name, String(data.get(name) ?? '').trim()]));
};

/* The same details as text, for email or WhatsApp */
const writeMessage = enquiry => [...FIELDS, { name: 'message', label: 'Message' }]
  .filter(({ name }) => enquiry[name])
  .map(({ name, label }) => `${label}: ${enquiry[name]}`)
  .join('\n');

const Tick = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20" className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-teal">
    <circle cx="10" cy="10" r="9" className="fill-teal/12" />
    <path d="m6.2 10.3 2.5 2.4 5-5.2" className="fill-none stroke-current stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]" />
  </svg>
);
const Alert = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-[3px] size-4 flex-none">
    <circle cx="8" cy="8" r="7.2" className="fill-orange" />
    <path d="M8 4.4v4.4M8 11.3v.2" className="fill-none stroke-white stroke-[1.8] [stroke-linecap:round]" />
  </svg>
);

/* Saves to Firebase when it is set up. Otherwise it writes a message for the visitor to send themselves. */
export default function EnquiryForm({ title, text, steps }) {
  const [state, setState] = useState('idle'); // idle | sending | saved | failed | drafted
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [values, setValues] = useState({});
  const busy = useRef(false); // stops a double click from sending twice
  const app = CONTACT.whatsapp ? 'WhatsApp' : 'email';
  const link = contactLink('Wellness programme enquiry', message);

  const checkOne = (field, value) => field.check?.(value.trim()) || '';
  const onChange = field => event => {
    const raw = event.target.value;
    const value = field.clean ? field.clean(raw) : raw;
    if (value !== raw) event.target.value = value;
    setValues(v => ({ ...v, [field.name]: value }));
    if (touched[field.name]) setErrors(e => ({ ...e, [field.name]: checkOne(field, value) }));
  };
  const onBlur = field => event => {
    setTouched(t => ({ ...t, [field.name]: true }));
    setErrors(e => ({ ...e, [field.name]: checkOne(field, event.target.value) }));
  };

  const submit = async event => {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const enquiry = readForm(form);

    const found = Object.fromEntries(FIELDS.map(f => [f.name, checkOne(f, enquiry[f.name])]));
    setErrors(found);
    setTouched(Object.fromEntries(FIELDS.map(f => [f.name, true])));
    const first = FIELDS.find(f => found[f.name]);
    if (first) {
      form.elements[first.name]?.focus();
      return;
    }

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
      setValues({});
      setTouched({});
      setErrors({});
      setState('saved');
    } catch (error) {
      console.error('Enquiry not saved:', error);
      setState('failed');
    } finally {
      busy.current = false;
    }
  };
  const copy = () => navigator.clipboard.writeText(message).then(() => setCopied(true), () => {});
  const messageLength = (values.message ?? '').length;

  const note = (
    <>
      <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-0.5 size-4 flex-none fill-none stroke-current stroke-[1.7] [stroke-linecap:round] [stroke-linejoin:round]"><rect x="4" y="9" width="12" height="8.5" rx="2" /><path d="M6.8 9V6.6a3.2 3.2 0 0 1 6.4 0V9" /></svg>
      <span>
        {!canSave && `This opens ${app} with your details filled in. Press send there to reach us. `}
        Please do not include anyone’s medical details.
      </span>
    </>
  );

  return (
    <section id="enquiry" className="sheet section-y relative bg-mist">
      <div className="shell">
        {/* A navy panel holds the heading; the form beside it is written on plain lines */}
        <div data-reveal className="grid overflow-hidden rounded-[32px] bg-white shadow-[var(--shadow-lift)] ring-1 ring-line/70 lg:grid-cols-[minmax(0,.78fr)_minmax(0,1.6fr)]">
          <div className="relative isolate flex flex-col justify-between gap-10 bg-deep p-7 text-white sm:p-10 lg:p-12">
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(90%_60%_at_0%_0%,rgba(19,96,116,.7),transparent_70%),radial-gradient(70%_45%_at_100%_100%,rgba(217,95,20,.2),transparent_70%)]" />
            <div>
              <h2 className="max-w-[12ch] text-white">{title}</h2>
              {steps ? (
                /* what happens next: a short path, the first step is where the visitor is now */
                <ol className="relative mt-9 grid gap-7">
                  <i aria-hidden="true" className="absolute bottom-4 left-[17px] top-4 w-px [background:repeating-linear-gradient(to_bottom,rgba(255,255,255,.35)_0_5px,transparent_5px_10px)]" />
                  {steps.map((step, i) => (
                    <li key={step} className="relative flex items-center gap-4">
                      <span className={`grid size-[35px] flex-none place-items-center rounded-full font-display text-[14px] font-extrabold ${i ? 'bg-deep text-pale ring-1 ring-inset ring-white/30' : 'bg-orange text-white shadow-[0_0_0_6px_rgba(217,95,20,.18),0_12px_24px_-10px_rgba(217,95,20,.9)]'}`}>{i + 1}</span>
                      <span className={`font-display text-[17px] font-bold leading-snug ${i ? 'text-white/75' : 'text-white'}`}>{step}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-5 max-w-[26em] text-[16.5px] leading-[1.65] text-pale">{text}</p>
              )}
            </div>
            <div className="hidden border-t border-white/15 pt-6 lg:block">
              <p className="text-[13px] text-pale">Prefer email?</p>
              <a href={`mailto:${CONTACT.email}`} className="mt-1 inline-block font-display text-[16px] font-bold text-white">{CONTACT.email}</a>
              <p className="mt-5 flex gap-2.5 text-sm leading-relaxed text-pale">{note}</p>
            </div>
          </div>

          <form onSubmit={submit} noValidate className="p-6 sm:p-10 lg:p-12">
            <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
              {FIELDS.map(field => {
                const { name, label, options, required, type = 'text', autoComplete, inputMode, placeholder } = field;
                const error = touched[name] && errors[name];
                const good = touched[name] && !errors[name] && (values[name] ?? '').trim();
                const id = `enquiry-${name}`;
                const aria = { 'aria-invalid': Boolean(error), 'aria-describedby': error ? `${id}-error` : undefined };
                return (
                  <div key={name} className={SPAN[name] ?? ''}>
                    <label htmlFor={id} className={labelClass(error)}>
                      {label}{required ? <span aria-hidden="true" className="text-orange">*</span> : <span className="font-normal normal-case tracking-normal text-mute">(optional)</span>}
                    </label>
                    <div className="relative mt-2">
                      {options ? (
                        <>
                          <select id={id} name={name} required={required} defaultValue="" onChange={onChange(field)} onBlur={onBlur(field)} {...aria}
                            className={`${boxClass(error)} cursor-pointer appearance-none pr-11 invalid:text-mute/60`}>
                            <option value="" disabled>Choose one</option>
                            {options.map(o => <option key={o} className="text-ink">{o}</option>)}
                          </select>
                          <svg aria-hidden="true" viewBox="0 0 20 20" className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 fill-none stroke-mute stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]"><path d="m5.5 8 4.5 4.5L14.5 8" /></svg>
                        </>
                      ) : (
                        <input id={id} name={name} type={type} autoComplete={autoComplete} inputMode={inputMode} placeholder={placeholder} required={required} maxLength={120}
                          onChange={onChange(field)} onBlur={onBlur(field)} {...aria} className={`${boxClass(error)} pr-11`} />
                      )}
                      {good && !options && <Tick />}
                    </div>
                    {error && <p id={`${id}-error`} className="mt-2 flex gap-2 text-sm font-medium leading-snug text-btn-dark"><Alert />{error}</p>}
                  </div>
                );
              })}

              <div className="sm:col-span-2">
                <label htmlFor="enquiry-message" className={`${labelClass(false)} justify-between`}>
                  <span>Anything else we should know? <span className="font-normal normal-case tracking-normal text-mute">(optional)</span></span>
                  <span aria-hidden="true" className="font-normal tabular-nums tracking-normal text-mute">{messageLength}/{MAX_MESSAGE}</span>
                </label>
                <textarea id="enquiry-message" name="message" rows={4} maxLength={MAX_MESSAGE} placeholder="Locations, timelines or the benefits you are most interested in"
                  onChange={e => setValues(v => ({ ...v, message: e.target.value }))}
                  className={`${boxClass(false)} mt-2 resize-none py-3.5 leading-relaxed`} />
              </div>
            </div>

            <div role="status" className="mt-8 empty:hidden">
              {state === 'saved' && (
                <div className="rounded-2xl bg-ok p-5 text-white md:p-6">
                  <b className="font-display text-xl font-bold">Thank you. We have your enquiry.</b>
                  <p className="mt-2">Our team will contact you using the details you gave.</p>
                </div>
              )}
              {(state === 'failed' || state === 'drafted') && (
                <div className="rounded-2xl bg-apricot p-5 ring-1 ring-orange/30 md:p-6">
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

            <div className="mt-7 flex flex-col gap-4 sm:flex-row-reverse sm:items-center sm:justify-between">
              <Button type="submit" arrow aria-disabled={state === 'sending'} className="w-full flex-none aria-disabled:opacity-70 sm:w-auto">
                {!canSave ? `Continue to ${app}` : state === 'sending' ? 'Sending…' : 'Send enquiry'}
              </Button>
              <p className="flex gap-2.5 text-sm leading-relaxed text-mute lg:hidden">{note}</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
