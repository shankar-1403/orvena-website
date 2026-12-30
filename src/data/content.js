/* All the wording lives here. */
export const CONTACT = {
  email: 'info@orvenahealth.com',
  database: 'https://orvena-website-app-default-rtdb.asia-southeast1.firebasedatabase.app', // Enquiry form saves here. If empty, it opens an email.
  whatsapp: '' // e.g. '919812345678'. When filled in, every button opens WhatsApp instead of email.
};
export const STATUS = { live: 'Live now', soon: 'Coming soon', planned: 'Planned' };

export const FILMS = [
  { src: '/video/without.mp4', poster: '/img/p_without.jpg', text: 'Papers in a drawer, a long queue, a missing history and repeated tests.' },
  { src: '/video/with.mp4', poster: '/img/p_with.jpg', text: 'Booked ahead, history already with the doctor, medicines packed.' }
];

export const PATHS = [
{
  id: 'family', door: 'Patient or family', line: 'Reports, doctors and savings',
  h1: 'Your family’s health, finally in one place.',
  lede: 'Upload a report from any lab. Orvena reads it, tells you what changed and keeps it ready for your doctor.',
  cta: 'Ask about the app', demoTitle: 'Two labs, two spellings, one clear answer', color: '#D95F14', flow: 'reports',
  demoText: 'Labs print the same test under different names. See what happens when you upload both.',
  video: { src: '/video/app.mp4', poster: '/img/p_app.jpg', tall: true, h: 'The app in two minutes', p: 'Sign in, upload a report, see what changed, share one summary with your doctor and book a visit. Shown with sample data.' },
  gains: [['No repeated tests', 'The old report is there when the doctor asks for it.'], ['Earlier warning', 'A slow rise shows up over years, not in one report.'], ['One story to tell', 'Every new doctor starts from the same history.']],
  extra: 'savings',
  faq: [
    ['Which labs does it work with?', 'It works with reports from any lab. You can upload the PDF or scan a printed report with your camera. Clear, well-lit files give the best results.'],
    ['Who can see my reports?', 'Your reports stay private to you. A doctor or caregiver can see them only when you choose to share them.'],
    ['Can I share one summary with my doctor?', 'Yes, you can. SmartView brings your readings and what has changed onto one page, which you can save as a PDF or share with your doctor.'],
    ['Is it on iPhone?', 'The app is available on Google Play today, and we are working on the App Store version. It will be ready soon.'],
    ['Is it cashless?', 'Orvena is not a cashless service or an insurance policy. It is here to keep your health records together and help you save on care.']
  ]
},
{
  id: 'doctor', door: 'Doctor or clinic', line: 'ClinicOS and second opinions',
  h1: 'Know the patient before they sit down.',
  lede: 'ClinicOS brings history, prescriptions, queue and billing onto one screen, so more of your day goes to patients.',
  cta: 'Book a ClinicOS demo', demoTitle: 'Take one patient through your morning',
  demoText: 'Follow a follow-up visit from the queue to the patient’s phone.', color: '#0B4156', flow: 'visit',
  video: { src: '/video/clinicos.mp4', poster: '/img/p_clinicos.jpg', h: 'ClinicOS in three minutes', p: 'The dashboard, patient view, prescription writer, token queue and payments, shown with sample data.' },
  gains: [['Less paperwork', 'No files to store, search or misplace.'], ['Patients who return', 'Reviews and repeat tests are followed up for you.'], ['Room to grow', 'Works for a solo clinic or a multi-speciality hospital.']],
  extra: 'opinion',
  faq: [
    ['What does ClinicOS cover?', 'ClinicOS brings patient history, prescriptions, appointments, the token queue and payments together on one screen.'],
    ['Do my patients need the app?', 'Patients get the most value with the app, because their prescriptions arrive there and their reports come back to you. We would be glad to help you bring your existing patients on board.'],
    ['Does it work for a hospital?', 'Yes, it does. ClinicOS suits a solo clinic just as well as a multi-specialty hospital, and it grows with you.'],
    ['Does Orvena pay for referrals?', 'Orvena does not pay for referrals. Doctors are paid only for the consultations and opinions they give, so every recommendation stays in the patient’s interest.'],
    ['What does it cost?', 'Pricing depends on the size of your practice. Book a demo, and we will share a plan that fits your needs.']
  ]
},
{
  id: 'chemist', door: 'Chemist', line: 'Chemist OS, coming soon',
  h1: 'The prescription reaches your counter before the customer does.',
  lede: 'Chemist OS will bring clear digital prescriptions, stock alerts and refill customers to your shop. Early chemists can register their interest now.',
  cta: 'Join as an early chemist', demoTitle: 'Serve one order, then see them come back',
  demoText: 'This is how we plan Chemist OS to work.', color: '#136074', flow: 'chemist',
  gains: [['Fewer errors', 'No guessing at handwriting.'], ['Repeat customers', 'Monthly medicines bring people back to you.'], ['Less waste', 'Sell stock before it expires.']],
  faq: [
    ['When does it start?', 'Chemist OS is being built right now. Register your interest, and we will make sure you are among the first to hear when it is ready.'],
    ['What will Chemist OS do for my shop?', 'Chemist OS will bring clear digital prescriptions, timely stock alerts and refill customers to your counter.'],
    ['Who chooses the chemist?', 'The patient always chooses their chemist. Doctors do not direct patients to any particular shop.'],
    ['Do I still need to check the prescription?', 'Yes, your pharmacist still checks and dispenses as the law requires. Chemist OS simply makes each prescription clearer and easier to read.'],
    ['Do I have to give 25%?', 'Not at all. “Up to 25%” is the highest discount a member may receive. You agree on your own rate with us.']
  ]
},
{
  id: 'lab', door: 'Diagnostic lab', line: 'Bookings and digital reports',
  h1: 'Send the report once. It reaches everyone who needs it.',
  lede: 'Partner labs will receive bookings from Orvena members and deliver results straight into the patient’s record.',
  cta: 'Become a partner lab', demoTitle: 'Follow one sample from booking to doctor',
  demoText: 'This is how we plan lab partnerships to work.', color: '#B84E10', flow: 'lab',
  gains: [['Fuller days', 'Member bookings can fill your quiet hours.'], ['Fewer calls', 'Nobody rings to ask if the report is ready.'], ['Seen by doctors', 'Your results appear clearly in ClinicOS.']],
  faq: [
    ['Is this live yet?', 'We are setting up lab partnerships now. Register your interest, and our team will be in touch with you soon.'],
    ['Do we have to change our report format?', 'Not at all. You can keep your own test names and layout, and Orvena matches each one to a standard name.'],
    ['Do all tests need a 45% discount?', 'Not necessarily. “Up to 45%” is the highest saving on selected tests. You agree on your own prices with us.'],
    ['Do we need new software?', 'There is no need to start with new software. You can begin by uploading PDFs, and if you would like to connect your lab system later, we are happy to help.']
  ]
},
{
  id: 'corporate', door: 'Corporate', line: 'Corporate wellness, all year',
  h1: 'A health and wellness programme your people actually use.',
  lede: '12 months of wellness with one record for each employee. Results you can see, privacy they can trust.',
  demoTitle: 'Private for each employee, useful for the whole company',
  demoText: 'Health visibility for employees and workforce insights for management.', color: '#0E4F5F', flow: 'company',
  /* Also the choices in the enquiry form */
  highlights: {
    title: 'Healthcare benefits that make a difference',
    text: 'Savings on everyday care, with doctors, dietitians and fitness in one programme.',
    items: [
      { name: 'Pharmacy', photo: 'pharmacy', big: 'Up to 20% off', points: ['Medicines at partner pharmacies', 'Starting in Mumbai'] },
      { name: 'Diagnostics', photo: 'diagnostics', big: 'Up to 40% off', points: ['Lab tests at partner labs', 'Across India'] },
      { name: 'Home Care Services', photo: 'home-care', big: 'Up to 30% off', points: ['Care at the employee’s home', 'Services and cities to be announced'] },
      { name: 'Teleconsultation', photo: 'teleconsultation', points: ['Speak to a doctor without travelling', 'The doctor sees the history the employee chooses to share'] },
      { name: 'Nutrition', photo: 'nutrition', points: ['One-to-one dietitian consultations', 'Customized diet plans'] },
      { name: 'Doctor Consultation', photo: 'doctor', points: ['General physician and specialist appointments', 'Follow-ups and prescriptions kept in the app'] },
      { name: 'Yoga and Gym', photo: 'yoga', points: ['Yoga and fitness sessions', 'Offers from gym partners'] }
    ],
    next: {
      title: 'Flexi wellness programme',
      text: 'Choose from 15+ services.',
      big: '10% off',
      items: ['Physiotherapy', 'Optical Services', 'Dental Care', 'Stress Management']
    },
    note: 'Product discounts and services depend on the programme you choose.'
  },
  gains: [['For HR', 'One partner to manage instead of several.'], ['For management', 'A clear view of what health ROI achieves.'], ['For employees', 'Everyday care, and a record that stays theirs.']],
  enquiry: {
    title: 'Plan your wellness programme',
    text: 'Tell us about your company, and our team will contact you to plan your programme.',
    steps: ['You send your details', 'Our team contacts you', 'We plan your programme together']
  },
  faq: [
    ['Can HR see an employee’s reports?', 'Employee reports stay private. The company sees only group totals, with all names removed.'],
    ['What does the programme include?', 'The programme includes a 12-month plan, one health record for every employee, and savings on medicines, lab tests and home care. It also offers teleconsultation, nutrition, doctor consultations and yoga.'],
    ['Can we choose only some of the benefits?', 'Yes, of course. You can start with what your teams need most and add more as the programme grows.'],
    ['Can families use the benefits too?', 'Yes, they can. Family members are welcome to join as Orvena members at an additional cost.'],
    ['How do we get started?', 'Simply fill in the form on this page with your company details, and our team will get in touch to plan your programme with you.']
  ]
}];

/* About Orvena on the home page */
export const ABOUT = {
  h: 'Health care is scattered. Orvena joins it up.',
  p: 'Today your health sits in paper files, separate labs and one-off visits. Orvena brings it into one record that you own, so your doctors, labs, chemists and workplace all work from the same story.',
  focus: [
    ['Everything in one place', 'Reports, prescriptions, diet plans and visits, from every lab and doctor.'],
    ['Easy to understand', 'Tests get their everyday names, and anything that changes is flagged early.'],
    ['Yours to share', 'Private to you. Share a summary with any doctor when you choose.']
  ],
  company: 'Orvena Lifescience Private Limited',
  vision: ['One health ecosystem. One connected health journey.', 'A world where your medical story moves with you, from family to doctor to lab, so care starts early and lasts a lifetime.'],
  mission: [
    ['family', 'Patients and families', 'No one should face a diagnosis alone, or carry a bag of papers to every visit.'],
    ['doctor', 'Doctors and clinics', 'Simple tools that cut paperwork and keep patients coming back.'],
    ['corporate', 'Companies', 'Wellness all year round, not a one-day checkup camp.'],
    ['trust', 'Your trust', 'You own your records. We never sell your data.']
  ]
};
