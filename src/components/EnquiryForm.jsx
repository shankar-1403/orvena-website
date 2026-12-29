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
    name: 'name', label: 'Your name', autoComplete: 'name', required: true, clean: v => v.replace(/[0-9]/g, ''),
    check: v => !v ? 'Enter your name.' : v.length < 2 ? 'Enter your full name.' : !LETTERS.test(v) ? 'Use letters only, no numbers or symbols.' : ''
  },
  {
    name: 'designation', label: 'Designation', autoComplete: 'organization-title', required: true,
    check: v => !v ? 'Enter your designation.' : v.length < 2 ? 'Enter your full designation.' : !/^[\p{L}][\p{L}\s.,&/()'’-]*$/u.test(v) ? 'Use letters only, for example HR Manager.' : ''
  },
  {
    name: 'company', label: 'Company', autoComplete: 'organization', required: true,
    check: v => !v ? 'Enter your company name.' : v.length < 2 ? 'Enter the full company name.' : !/\p{L}/u.test(v) ? 'Enter a valid company name.' : ''
  },
  {
    name: 'email', label: 'Work email', type: 'email', autoComplete: 'email', inputMode: 'email', required: true, clean: v => v.replace(/\s/g, ''),
    check: v => !v ? 'Enter your work email.' : !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v) ? 'Enter a valid email, for example name@company.com.' : ''
  },
  {
    name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel', inputMode: 'tel', required: true, clean: v => v.replace(/[^\d+\s-]/g, ''),
    check: v => {
      if (!v) return 'Enter your phone number.';
      const d = digits(v).replace(/^(91|0)(?=\d{10}$)/, '');
      return /^[6-9]\d{9}$/.test(d) ? '' : 'Enter a valid 10-digit mobile number, for example 98123 45678.';
    }
  },
  { name: 'size', label: 'Number of employees', options: SIZES, required: true, check: v => (v ? '' : 'Choose the number of employees.') },
  {
    name: 'city', label: 'City', autoComplete: 'address-level2', clean: v => v.replace(/[0-9]/g, ''),
    check: v => (v && !LETTERS.test(v) ? 'Use letters only for the city.' : '')
  }
];
const MAX_MESSAGE = 800;


/* A small line icon inside each field */
const FIELD_ICONS = {
  name: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0',
  designation: 'M4 8h16v11H4zM9 8V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M4 13h16',
  company: 'M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 10h4a1 1 0 0 1 1 1v10M8 8h3M8 12h3M8 16h3M3 21h18',
  email: 'M4 6h16v12H4zM4 7l8 6 8-6',
  phone: 'M6 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 6a2 2 0 0 1 2-2Z',
  size: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6 9v-1a6 6 0 0 1 12 0v1M16 4.5a3.5 3.5 0 0 1 0 6.5M21 20v-1a5 5 0 0 0-3.5-4.8',
  city: 'M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z'
};
const FieldIcon = ({ name }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute left-4 top-[31px] size-[18px] -translate-y-1/2 fill-none stroke-[#4E6A75] stroke-[1.7] [stroke-linecap:round] [stroke-linejoin:round] transition-colors peer-focus:stroke-teal"><path d={FIELD_ICONS[name]} /></svg>
);

const fieldClass = (bad, good) => `peer block min-h-[62px] w-full rounded-[18px] border bg-[#F4F7F8] px-4 pb-2.5 pt-[27px] text-[16px] shadow-[inset_0_1px_2px_rgba(8,54,71,.04)] text-ink outline-none transition-[border-color,box-shadow,background-color] duration-300 placeholder:text-mute/55 focus:bg-white ${bad
  ? 'border-orange/70 bg-apricot/60 focus:shadow-[0_0_0_4px_rgba(217,95,20,.14)]'
  : `${good ? 'border-teal/40' : 'border-line'} hover:border-mute/40 focus:border-teal focus:shadow-[0_0_0_4px_rgba(19,96,116,.14)]`}`;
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
export default function EnquiryForm({ title, text }) {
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

  return (
    <section id="enquiry" className="sheet section-y relative bg-mist">
      <div className="shell">
        {/* Heading above the form */}
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,.8fr)] lg:items-end">
          <h2 data-reveal className="max-w-[16ch]">{title}</h2>
          <p data-reveal style={{ '--d': '100ms' }} className="max-w-[32em] text-[17px] leading-[1.65] text-mute md:text-[18px]">{text}</p>
        </div>

        <div data-reveal className="mt-10 rounded-[40px] bg-white/55 p-2 shadow-[var(--shadow-lift)] ring-1 ring-line/60 md:mt-12 md:p-2.5">
        <div className="grid overflow-hidden rounded-[32px] bg-white shadow-[inset_0_1px_0_rgba(255,255,255,.9),0_1px_2px_rgba(8,54,71,.06)] ring-1 ring-line/50 xl:grid-cols-[minmax(0,1fr)_260px]">
          {/* Right: the form */}
          <form onSubmit={submit} noValidate className="grid gap-7 p-6 sm:p-10 lg:p-12">
            <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2 xl:grid-cols-3">
              {FIELDS.map(field => {
                const { name, label, options, required, type = 'text', autoComplete, inputMode } = field;
                const error = touched[name] && errors[name];
                const good = touched[name] && !errors[name] && (values[name] ?? '').trim();
                const id = `enquiry-${name}`;
                return (
                  <div key={name} className="sm:last:odd:col-span-2 xl:last:col-span-3">
                    <div className="relative">
                      {options ? (
                        <>
                          <select
                            id={id} name={name} required={required} defaultValue=""
                            onChange={onChange(field)} onBlur={onBlur(field)}
                            aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined}
                            className={`${fieldClass(error, good)} cursor-pointer appearance-none pl-11 pr-12 invalid:text-mute/70`}
                          >
                            <option value="" disabled>Choose one</option>
                            {options.map(o => <option key={o} className="text-ink">{o}</option>)}
                          </select>
                          <FieldIcon name={name} />
                          <label htmlFor={id} className="pointer-events-none absolute left-11 top-2.5 text-[12px] font-semibold text-mute peer-focus:text-teal">{label}{!required && <span className="font-normal"> (optional)</span>}</label>
                          <svg aria-hidden="true" viewBox="0 0 20 20" className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 fill-none stroke-ink stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]"><path d="m5.5 8 4.5 4.5L14.5 8" /></svg>
                        </>
                      ) : (
                        <>
                          <input
                            id={id} name={name} type={type} autoComplete={autoComplete} inputMode={inputMode} required={required} maxLength={120}
                            onChange={onChange(field)} onBlur={onBlur(field)}
                            aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined}
                            className={`${fieldClass(error, good)} pl-11 pr-12`}
                          />
                          <FieldIcon name={name} />
                          <label htmlFor={id} className="pointer-events-none absolute left-11 top-2.5 text-[12px] font-semibold text-mute peer-focus:text-teal">{label}{!required && <span className="font-normal"> (optional)</span>}</label>
                          {good && <Tick />}
                        </>
                      )}
                    </div>
                    {error && (
                      <p id={`${id}-error`} className="mt-2 flex gap-2 text-sm font-medium leading-snug text-btn-dark">
                        <Alert />{error}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div>
              <label htmlFor="enquiry-message" className="mb-2 flex items-baseline justify-between gap-4 text-[14px] font-semibold text-ink">
                <span className="flex items-center gap-2"><svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 flex-none self-center fill-none stroke-[#4E6A75] stroke-[1.7] [stroke-linecap:round] [stroke-linejoin:round]"><path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l.9-4.4A8 8 0 1 1 20 12Z" /></svg><span>Anything else we should know? <span className="font-normal text-mute">(optional)</span></span></span>
                <span aria-hidden="true" className="text-xs font-normal tabular-nums text-mute">{messageLength}/{MAX_MESSAGE}</span>
              </label>
              <textarea
                id="enquiry-message" name="message" rows={4} maxLength={MAX_MESSAGE}
                onChange={e => setValues(v => ({ ...v, message: e.target.value }))}
                className={`${fieldClass(false, false)} resize-none !pt-3.5`}
              />
            </div>

            <div role="status" className="empty:hidden">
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
            <div className="-mx-6 -mb-6 flex flex-col gap-4 border-t border-line/70 bg-[#F4F7F8] px-6 py-5 sm:-mx-10 sm:-mb-10 sm:flex-row-reverse sm:items-center sm:justify-between sm:gap-8 sm:px-10 lg:-mx-12 lg:-mb-12 lg:px-12">
              <Button type="submit" arrow aria-disabled={state === 'sending'} className="w-full flex-none aria-disabled:opacity-70 sm:w-auto">
                {!canSave ? `Continue to ${app}` : state === 'sending' ? 'Sending…' : 'Send enquiry'}
              </Button>
              <p className="flex gap-2.5 text-sm leading-relaxed text-mute sm:max-w-[26em]">
                <svg aria-hidden="true" viewBox="0 0 20 20" className="mt-0.5 size-4 flex-none fill-none stroke-teal stroke-[1.7] [stroke-linecap:round] [stroke-linejoin:round]"><rect x="4" y="9" width="12" height="8.5" rx="2" /><path d="M6.8 9V6.6a3.2 3.2 0 0 1 6.4 0V9" /></svg>
                <span>
                  {!canSave && `This opens ${app} with your details filled in. Press send there to reach us. `}
                  Please do not include anyone’s medical details.
                </span>
              </p>
            </div>

          </form>
          {/* a slim photo strip down the side, wide screens only */}
          <div aria-hidden="true" className="relative hidden xl:block">
            <img src="/img/corporate.webp" alt="" width="2400" height="1600" loading="lazy" className="absolute inset-0 size-full object-cover object-[60%_50%]" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,.35),transparent_30%),linear-gradient(to_top,rgba(8,54,71,.45),transparent_50%)]" />
            <span className="absolute bottom-5 left-5 grid size-12 place-items-center rounded-2xl bg-white/20 text-white ring-1 ring-inset ring-white/35 backdrop-blur-md">
              <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
            </span>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
