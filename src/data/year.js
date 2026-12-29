/* The year planner on the Corporate page. January is the check-up, its results fill the HR dashboard,
   and buildYear() turns those results into a 12-month plan: the most common finding comes first. */
export const CHECKUP = 'Health Check-up';
export const AUDIT = 'Cafeteria Audit';

/* Every perk: [what it is, where it happens].
   'visit' and 'checkup' change with the company size, see COMPANIES. */
export const PERKS = {
  [CHECKUP]: ['Basic tests that show each employee where their health stands today.', 'checkup'],
  'Reports Explained': ['A doctor goes through the results in simple words.', 'Online'],
  'Doctor Consultation': ['Time with a doctor for anyone who has a question or needs follow-up.', 'Online'],
  'Health Score': ['A private score that each employee can follow through the year.', 'In the app'],
  'Dietitian Consultation': ['One-to-one advice on what to eat and what to change.', 'Online'],
  'Personal Food Plan': ['A food plan that suits the employee’s routine and taste.', 'In the app'],
  [AUDIT]: ['We review the food at work. No cafeteria? We look at the snacks and lunches people order.', 'visit'],
  'Healthier Menu': ['Simple swaps that your kitchen or caterer can make.', 'visit'],
  'Dietitian at Office': ['Employees can walk up and ask about their food.', 'visit'],
  'Eye Check-up': ['A check for people who look at screens all day.', 'visit'],
  'Offers on Glasses': ['Money off for anyone who needs new glasses.', 'At partner stores'],
  'Dental Check-up': ['A quick look at teeth and gums, to catch problems early.', 'visit'],
  'Offers on Dental Care': ['Money off any treatment they need.', 'At partner clinics'],
  'Yoga Session': ['A guided session for all levels, beginners included.', 'visit'],
  'Gym Offers': ['Member rates for people who prefer to train on their own.', 'At partner gyms'],
  'Doctor Talk': ['A doctor speaks on a topic your team chooses, then takes questions.', 'Online'],
  'Doctor at Office': ['Quick questions answered at work, without taking leave.', 'visit'],
  'Blood Pressure Check': ['A simple check that takes only a few minutes.', 'visit'],
  'Heart Check': ['Cholesterol is tested again, and a doctor explains the result.', 'visit'],
  'Vaccination': ['Flu and other adult vaccines, for those who want them.', 'visit'],
  'Desk Posture Check': ['Small changes to the chair, screen and desk that ease pain.', 'visit'],
  'Physio Session': ['Help for back, neck and wrist pain.', 'visit'],
  'Counsellor Session': ['Private time to talk. Your company never sees who attended.', 'Online'],
  'Stress Workshop': ['Simple ways to handle pressure at work.', 'visit'],
  'Diabetes Check': ['A blood sugar test, with a doctor for anyone who needs one.', 'visit'],
  'Women’s Health Session': ['A private session with a doctor, with time for questions.', 'visit'],
  'First-Aid Training': ['Hands-on basics, so someone nearby knows what to do.', 'visit'],
  'Yearly Health Summary': ['Each employee sees privately what changed over the year.', 'In the app']
};

/* What the check-up can find, and the perks that help, most useful first.
   The first perk names the month. */
export const FINDINGS = {
  back: { name: 'Back or neck pain', from: 'questionnaire', text: 'Long hours in one position, or lifting, can cause pain. Early help stops it from getting worse.', perks: ['Physio Session', 'Desk Posture Check', 'Yoga Session', 'Doctor Consultation'] },
  eyes: { name: 'Eye strain', from: 'questionnaire', text: 'Tired or dry eyes and headaches. Many people put off getting their eyes checked.', perks: ['Eye Check-up', 'Offers on Glasses', 'Dental Check-up', 'Offers on Dental Care'] },
  weight: { name: 'Extra weight', from: 'tests', text: 'It raises the risk of diabetes and heart problems. Food advice works best when it fits the person.', perks: ['Dietitian Consultation', 'Personal Food Plan', 'Gym Offers', 'Yoga Session'] },
  stress: { name: 'High stress', from: 'questionnaire', text: 'Stress affects sleep, health and work. A private place to talk can help.', perks: ['Counsellor Session', 'Stress Workshop', 'Yoga Session', 'Doctor Talk'] },
  heart: { name: 'High cholesterol', from: 'tests', text: 'High cholesterol has no signs you can feel, but it raises the risk of heart disease.', perks: ['Heart Check', 'Doctor Consultation', 'Dietitian Consultation'] },
  sugar: { name: 'High blood sugar', from: 'tests', text: 'This can be an early sign of diabetes. A second test and a doctor’s advice come next.', perks: ['Diabetes Check', 'Doctor Consultation', 'Dietitian Consultation', 'Personal Food Plan'] },
  pressure: { name: 'High blood pressure', from: 'tests', text: 'Most people cannot feel it, so regular checks matter.', perks: ['Blood Pressure Check', 'Doctor Consultation', 'Doctor at Office', 'Vaccination'] }
};

/* SAMPLE numbers for the dashboard, not real results: the share (%) of checked employees with each finding.
   followUp is the share who should see a doctor. */
export const WORK = [
  { name: 'Mostly at a desk', followUp: 28, share: { back: 42, eyes: 38, weight: 34, stress: 30, heart: 24, sugar: 18, pressure: 16 } },
  { name: 'On their feet or in the field', followUp: 31, share: { back: 37, pressure: 30, weight: 27, sugar: 23, heart: 20, stress: 17, eyes: 14 } },
  { name: 'Shifts or night work', followUp: 34, share: { stress: 41, weight: 36, pressure: 29, sugar: 26, back: 24, heart: 22, eyes: 19 } }
];

/* people: the sample headcount. basic: perks in a normal month. extra: more perks for the three most common findings.
   checkup and audits: what is added in January, and in March, June, September and December. */
export const COMPANIES = [
  {
    size: 'Up to 50', people: 40, basic: 1, extra: 1,
    text: 'We keep it light for a small team: a few useful things, mostly online, with little for you to arrange.',
    places: { checkup: 'At a partner lab', visit: 'Online or a short visit' },
    checkup: ['Reports Explained', 'Doctor Consultation'],
    audits: [['Healthier Menu'], ['Healthier Menu', 'Yoga Session'], ['Healthier Menu'], ['Yearly Health Summary']]
  },
  {
    size: '51 to 200', people: 120, basic: 2, extra: 1,
    text: 'Your team is big enough for doctors and dietitians to visit, with online consultations in between.',
    places: { checkup: 'At your office, in one day', visit: 'At your office' },
    checkup: ['Reports Explained', 'Doctor Consultation', 'Health Score'],
    audits: [['Healthier Menu'], ['Healthier Menu', 'Yoga Session'], ['Healthier Menu'], ['Yearly Health Summary', 'First-Aid Training']]
  },
  {
    size: '201 to 500', people: 350, basic: 2, extra: 2,
    text: 'Most months bring a health day at the office, with online follow-up for those who need it.',
    places: { checkup: 'At your office, over a few days', visit: 'At your office' },
    checkup: ['Reports Explained', 'Doctor Consultation', 'Health Score'],
    audits: [['Healthier Menu', 'Dietitian at Office'], ['Healthier Menu', 'Yoga Session', 'Gym Offers'], ['Healthier Menu'], ['Yearly Health Summary', 'First-Aid Training']]
  },
  {
    size: '501 to 1,000', people: 800, basic: 3, extra: 1,
    text: 'We plan visits team by team, so work carries on, and offer more choice each month.',
    places: { checkup: 'At your office, team by team', visit: 'At your office, team by team' },
    checkup: ['Reports Explained', 'Doctor Consultation', 'Dietitian Consultation', 'Health Score'],
    audits: [['Healthier Menu', 'Dietitian at Office'], ['Healthier Menu', 'Yoga Session', 'Gym Offers'], ['Healthier Menu', 'Dietitian at Office'], ['Healthier Menu', 'Yearly Health Summary', 'First-Aid Training']]
  },
  {
    size: 'More than 1,000', people: 1500, basic: 3, extra: 1,
    text: 'We run the plan at each of your offices, so everyone gets the same benefits.',
    places: { checkup: 'At each office, over several weeks', visit: 'At each of your offices' },
    checkup: ['Reports Explained', 'Doctor Consultation', 'Dietitian Consultation', 'Health Score'],
    audits: [['Healthier Menu', 'Dietitian at Office', 'Women’s Health Session'], ['Healthier Menu', 'Yoga Session', 'Gym Offers'], ['Healthier Menu', 'Dietitian at Office'], ['Healthier Menu', 'Yearly Health Summary', 'First-Aid Training']]
  }
];
export const SIZES = COMPANIES.map(c => c.size);
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/* What HR sees after the January check-up, most common finding first */
export const buildReport = (company, work) => {
  const checked = Math.round(company.people * 0.9);
  const count = share => Math.round((checked * share) / 100);
  return {
    checked,
    followUp: count(work.followUp),
    findings: Object.entries(work.share)
      .sort((a, b) => b[1] - a[1])
      .map(([id, share]) => ({ id, share, people: count(share), ...FINDINGS[id] }))
  };
};

/* 12 months of { perks, text, finding }. The seven months between the audits each take one finding. */
export const buildYear = (company, { findings }) => {
  let next = 0;
  return MONTHS.map((_, i) => {
    if (i === 0) return { perks: [CHECKUP, ...company.checkup], text: 'Every year starts here. The results fill your dashboard and decide what comes in the months that follow.' };
    if (i % 3 === 2) return { perks: [AUDIT, ...company.audits[(i - 2) / 3]], text: 'Once a quarter we check the food at work, so good changes stay in place.' };
    const finding = findings[next++];
    const size = company.basic + (next <= 3 ? company.extra : 0);
    return { perks: finding.perks.slice(0, size), text: finding.text, finding };
  });
};
