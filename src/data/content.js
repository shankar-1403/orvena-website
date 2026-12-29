/* All the wording lives here. */
export const CONTACT = {
  email: 'info@orvenahealth.com',
  database: 'https://orvena-website-app-default-rtdb.asia-southeast1.firebasedatabase.app', // Enquiry form saves here. If empty, it opens an email.
  whatsapp: '' // e.g. '919812345678'. When filled in, every button opens WhatsApp instead of email.
};
export const STATUS = { live: 'Live now', soon: 'Coming soon', planned: 'Planned' };

export const FILMS = [
  { src: '/video/without.mp4', poster: '/img/p_without.jpg', text: 'Papers in a drawer, a long queue, a missing history and repeated tests. Two minutes, in Hinglish.' },
  { src: '/video/with.mp4', poster: '/img/p_with.jpg', text: 'Booked ahead, history already with the doctor, medicines packed. Two and a half minutes, in Hinglish.' }
];

export const PATHS = [
{
  id: 'family', door: 'Patient or family', line: 'Reports, doctors and savings',
  h1: 'Your family’s health, finally in one place.',
  lede: 'Upload a report from any lab. Orvena reads it, tells you what changed and keeps it ready for your doctor.',
  cta: 'Ask about the app', demoTitle: 'Two labs, two spellings, one clear answer', color: '#B94A05', flow: 'reports',
  demoText: 'Labs print the same test under different names. See what happens when you upload both.',
  video: { src: '/video/app.mp4', poster: '/img/p_app.jpg', tall: true, h: 'The app in two minutes', p: 'Sign in, upload a report, see what changed, share one summary with your doctor and book a visit. Shown with sample data.' },
  gains: [['No repeated tests', 'The old report is there when the doctor asks for it.'], ['Earlier warning', 'A slow rise shows up over years, not in one report.'], ['One story to tell', 'Every new doctor starts from the same history.']],
  extra: 'savings',
  faq: [
    ['Does it work with my lab?', 'Yes. You upload the PDF from any lab. How well it reads depends on the quality of the file.'],
    ['Who can see my reports?', 'You decide. Nothing goes to a doctor or caregiver until you share it.'],
    ['Is it on iPhone?', 'It is on Google Play today. The App Store version is coming soon.'],
    ['Is it cashless?', 'No. Orvena is not a cashless service or an insurance policy.']
  ]
},
{
  id: 'doctor', door: 'Doctor or clinic', line: 'ClinicOS and second opinions',
  h1: 'Know the patient before they sit down.',
  lede: 'ClinicOS brings history, prescriptions, queue and billing onto one screen, so more of your day goes to patients.',
  cta: 'Book a ClinicOS demo', demoTitle: 'Take one patient through your morning',
  demoText: 'Follow a follow-up visit from the queue to the patient’s phone.', color: '#0B435C', flow: 'visit',
  video: { src: '/video/clinicos.mp4', poster: '/img/p_clinicos.jpg', h: 'ClinicOS in three minutes', p: 'The dashboard, patient view, prescription writer, token queue and payments, shown with sample data.' },
  gains: [['Less paperwork', 'No files to store, search or misplace.'], ['Patients who return', 'Reviews and repeat tests are followed up for you.'], ['Room to grow', 'Works for a solo clinic or a multi-speciality hospital.']],
  extra: 'opinion',
  faq: [
    ['Do my patients need the app?', 'They get the most from it, because prescriptions arrive there and reports come back to you. Ask us how to bring your existing patients in.'],
    ['Can my front desk use it?', 'Yes. Appointments, tokens and payments are built for the front desk.'],
    ['Does Orvena pay for referrals?', 'No. Doctors are paid for the consultation or opinion they give, never for sending a patient somewhere.'],
    ['What does it cost?', 'It depends on the size of your practice. Book a demo and we will share pricing.']
  ]
},
{
  id: 'chemist', door: 'Chemist', line: 'Chemist OS, coming soon',
  h1: 'The prescription reaches your counter before the customer does.',
  lede: 'Chemist OS will bring clear digital prescriptions, stock alerts and refill customers to your shop. Early chemists can register their interest now.',
  cta: 'Join as an early chemist', demoTitle: 'Serve one order, then see them come back',
  demoText: 'This is how we plan Chemist OS to work.', color: '#176A7E', flow: 'chemist',
  gains: [['Fewer errors', 'No guessing at handwriting.'], ['Repeat customers', 'Monthly medicines bring people back to you.'], ['Less waste', 'Sell stock before it expires.']],
  faq: [
    ['When does it start?', 'It is being built. Register your interest and you will hear from us first.'],
    ['Who chooses the chemist?', 'Always the patient. Doctors do not direct them to a shop.'],
    ['Do I still need to check the prescription?', 'Yes. Your pharmacist checks and dispenses exactly as the law requires. Chemist OS only makes the prescription easier to read.'],
    ['Do I have to give 25%?', 'No. “Up to 25%” is the most a member may get. You agree your own rate with us.']
  ]
},
{
  id: 'lab', door: 'Diagnostic lab', line: 'Bookings and digital reports',
  h1: 'Send the report once. It reaches everyone who needs it.',
  lede: 'Partner labs will receive bookings from Orvena members and deliver results straight into the patient’s record.',
  cta: 'Become a partner lab', demoTitle: 'Follow one sample from booking to doctor',
  demoText: 'This is how we plan lab partnerships to work.', color: '#1F7489', flow: 'lab',
  gains: [['Fuller days', 'Member bookings can fill your quiet hours.'], ['Fewer calls', 'Nobody rings to ask if the report is ready.'], ['Seen by doctors', 'Your results appear clearly in ClinicOS.']],
  faq: [
    ['Do we have to change our report format?', 'No. Keep your own names and layout. Orvena matches them to one standard name.'],
    ['Do all tests need a 45% discount?', 'No. “Up to 45%” is the highest saving on selected tests. You agree your own prices.'],
    ['Do we need new software?', 'You can start by uploading PDFs. Talk to us if you want to connect your lab system.']
  ]
},
{
  id: 'corporate', door: 'Corporate', line: 'Corporate wellness, all year',
  h1: 'A health programme your people use all year.',
  lede: 'Orvena plans and runs a 12-month wellness programme, gives every employee one health record and shows you the results without exposing anyone.',
  cta: 'Plan a 90-day pilot', demoTitle: 'Same employee data, two very different views',
  demoText: 'Employees get the detail. HR gets the direction. Nobody gets exposed.', color: '#0F5468', flow: 'company',
  /* Also the choices in the enquiry form */
  highlights: {
    title: 'Benefits your people will feel every month',
    text: 'Savings on everyday care, with doctors, dietitians and fitness in one programme.',
    items: [
      { name: 'Pharmacy', photo: 'pharmacy', big: 'Up to 20% off', points: ['Medicines at partner pharmacies', 'Starting in Mumbai'] },
      { name: 'Diagnostics', photo: 'diagnostics', big: 'Up to 40% off', points: ['Lab tests at partner labs', 'Across India'] },
      { name: 'Home Care Services', photo: 'home-care', big: 'Up to 30% off', points: ['Care at the employee’s home', 'Services and cities to be announced'] },
      { name: 'Teleconsultation', photo: 'teleconsultation', points: ['Speak to a doctor without travelling', 'The doctor sees the history the employee chooses to share'] },
      { name: 'Nutrition', photo: 'nutrition', points: ['One-to-one dietitian consultations', 'Food plans for diabetes, weight, heart and thyroid'] },
      { name: 'Doctor Consultation', photo: 'doctor', points: ['General physician and specialist appointments', 'Follow-ups and prescriptions kept in the app'] },
      { name: 'Yoga and Gym', photo: 'yoga', points: ['Yoga and fitness sessions', 'Offers from gym partners'] }
    ],
    next: {
      title: 'Add-ons for your programme',
      big: '10% off',
      items: ['Physiotherapy', 'Optical Services', 'Dental Care', 'Stress Management']
    },
    note: 'Discounts and services depend on the medicine, the partner, your city and the programme you choose. Families can join as Orvena members at an additional cost.'
  },
  gains: [['For HR', 'One partner to manage instead of several.'], ['For the CFO', 'A clear view of what health ROI achieves.'], ['For employees', 'Everyday care, and a record that stays theirs.']],
  enquiry: {
    title: 'Plan your wellness programme',
    text: 'Tell us about your company, and our team will contact you to plan your programme.'
  },
  faq: [
    ['Can HR see an employee’s reports?', 'No. The company sees group totals only, with names removed.'],
    ['What does the pilot include?', 'One location or team for 90 days: enrolment, report digitisation, app access and a first Health Score. You then decide whether to expand.'],
    ['Can families use the benefits too?', 'Yes, families can avail themselves of the benefits by becoming Orvena members at an additional cost.'],
    ['Can we choose only some of the benefits?', 'Yes. Start with what your teams need most and add more as the programme grows.'],
  ]
}];
