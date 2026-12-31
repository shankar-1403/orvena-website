/* Guided demos, as plain data. Each flow has screens [type, label, menu] and steps.
   Each step: the active screen (on), the button text (go), the caption (say),
   what travels between screens (fly) and what every screen shows (s).
   The blocks below are drawn by components/flow/ScreenBlock.jsx. */
const row = (label, value = '', tone = '') => ({ type: 'row', label, value, tone });
const head = (title, note = '') => ({ type: 'head', title, note });
const tell = (text, tone = '') => ({ type: 'tell', text, tone });
const fake = text => ({ type: 'button', text });
const stat = (name, now, was, points, tone = '') => ({ name, now, was, points, tone });
const stats = (...items) => ({ type: 'stats', items });
const progress = percent => ({ type: 'progress', percent });
/* moods: [face, name, percent, text]. face is 'happy', 'neutral' or 'sad' */
const moods = items => ({ type: 'moods', items });
const metrics = items => ({ type: 'metrics', items });
const speedometer = (label, score, note, change) => ({ type: 'speedometer', label, score, note, change });
const paper = (lab, date, rows) => ({ type: 'paper', lab, date, rows });
/* list: rows of [title, detail, time, status, tone]; board: a group dashboard (sample data) */
const list = items => ({ type: 'list', items });
const board = (tiles, chart, split) => ({ type: 'board', tiles, chart, split });

const LAB_A = [paper('Hospital lab', '12 Sep', [['Glycated Hb', '7.4'], ['FBS', '131'], ['Low Density Lipo.', '141'], ['Vitamin D Total', '21']])];
const LAB_B = [paper('City lab', '14 Dec', [['HbA1c (HPLC)', '8.0'], ['Glucose - F', '148'], ['LDL Chol. Direct', '118'], ['25-OH Vit D', '34']])];

export const FLOWS = {
  reports: {
    screens: [['paper', 'The lab report'], ['phone', 'Your phone']],
    steps: [
      { on: 0, go: 'Upload this report', say: 'September. A PDF full of short forms that only the lab understands.',
        s: [
          LAB_A,
          [head('My reports', '0 saved'), tell('No reports yet. Add your first one.'), fake('Upload report')]
        ] },
      { on: 1, fly: 'Report.pdf', go: 'Three months later', say: 'Orvena reads it and gives every test its everyday name.',
        s: [
          LAB_A,
          [head('12 Sep report', '4 tests'), row('HbA1c', '7.4 High', 'bad'), row('Fasting sugar', '131 High', 'bad'), row('LDL cholesterol', '141 High', 'bad'), row('Vitamin D', '21 Low', 'warm')]
        ] },
      { on: 0, go: 'Upload this one too', say: 'December. A different lab, and every test has a different name.',
        s: [
          LAB_B,
          [head('My reports', '1 saved'), row('Blood report', '12 Sep'), fake('Upload report')]
        ] },
      { on: 1, fly: 'Report.pdf', say: 'Same tests, matched and compared. Sugar is rising while cholesterol and vitamin D improve. Time to talk to your doctor.',
        s: [
          LAB_B,
          [head('What changed', 'Since Sep'), tell('Sugar is up since last time', 'bad'), stats(stat('HbA1c', '8.0', '7.4', [6.4, 6.9, 7.4, 8], 'bad'), stat('Fasting sugar', '148', '131', [112, 124, 131, 148], 'bad'), stat('LDL', '118', '141', [150, 146, 141, 118], 'ok'), stat('Vitamin D', '34', '21', [18, 19, 21, 34], 'ok')), fake('Share with doctor')]
        ] }
    ]
  },
  visit: {
    screens: [['desk', 'Your ClinicOS', 'Today,Patients,Prescriptions,Payments'], ['phone', 'Patient’s phone']],
    steps: [
      { on: 0, go: 'Open the next patient', say: 'Eight patients today, three seen. The next one is a follow-up.',
        s: [
          [head('Today', '3 of 8 seen'), progress(37.5), row('11:00  Follow-up, age 52', 'Next', 'hot'), row('11:20  Fever, age 34', 'Clinic'), row('11:40  Thyroid review, age 41', 'Video'), row('12:00  Knee pain, age 60', 'Clinic')],
          [head('Your visit', 'Today'), tell('Token 4. You are next.', 'ok'), row('Time', '11:00'), row('Record shared', 'Yes', 'ok')]
        ] },
      { on: 0, go: 'Write the prescription', say: 'Two years of reports from different labs, already read. Sugar is rising, and there is an allergy to note.',
        s: [
          [head('Follow-up, age 52', '6 reports'), tell('Allergy: sulfa drugs', 'bad'), stats(stat('HbA1c', '8.0', '7.4', [6.4, 6.9, 7.4, 8], 'bad'), stat('LDL', '118', '141', [150, 146, 141, 118], 'ok'), stat('Blood pressure', '132/84', '138/88', [142, 140, 138, 132], 'ok')), row('Family history', 'Diabetes')],
          [head('Your visit', 'Now'), tell('With the doctor', 'ok'), row('Time', '11:00')]
        ] },
      { on: 0, go: 'Save and send', say: 'Start from the last visit, change what you need and add a repeat test.',
        s: [
          [head('Prescription', 'Renewed from 12 Sep'), row('Diabetes medicine', 'Dose reviewed'), row('Vitamin D3', 'Once a week'), row('Repeat HbA1c', 'In 3 months'), row('Follow-up', 'In 3 months'), fake('Save and send')],
          [head('Your visit', 'Now'), tell('With the doctor', 'ok'), row('Time', '11:00')]
        ] },
      { on: 1, fly: 'Prescription', say: 'It is on the patient’s phone before they leave the room, and the review date is set for both of you.',
        s: [
          [head('Today', '4 of 8 seen'), progress(50), row('11:00  Follow-up, age 52', 'Done', 'ok'), row('11:20  Fever, age 34', 'Next', 'hot'), row('11:40  Thyroid review, age 41', 'Video'), row('12:00  Knee pain, age 60', 'Clinic')],
          [head('New prescription', 'Just now'), tell('From your doctor', 'ok'), row('Diabetes medicine', 'After food'), row('Vitamin D3', 'Once a week'), row('Repeat HbA1c', '3 months'), row('Reminder', 'On', 'ok')]
        ] }
    ]
  },
  opinion: {
    screens: [['phone', 'Patient’s phone'], ['desk', 'Your screen', 'Cases,My opinions,Fees']],
    steps: [
      { on: 0, go: 'Send the case', say: 'A patient in another city wants a specialist to look at their case. They choose what to share.',
        s: [
          [head('Second opinion', 'New'), row('Speciality', 'Cardiology'), row('Share', '6 reports', 'ok'), tell('“Do I need surgery now?”'), fake('Send request')],
          [head('Cases', '0 new'), tell('No new cases right now.'), list([
            ['Neurology, age 61', 'MRI and 4 reports', 'Yesterday', 'Opinion sent', 'ok'],
            ['Cardiology, age 55', 'Asked for one more test', 'Mon', 'Waiting', 'warm'],
            ['Cardiology, age 47', 'ECG and echo', 'Sun', 'Opinion sent', 'ok'],
            ['Orthopedics, age 38', 'Knee X-ray and MRI', 'Sat', 'Opinion sent', 'ok'],
            ['Endocrinology, age 44', 'Thyroid reports', 'Fri', 'Closed']
          ])]
        ] },
      { on: 1, fly: 'Full case', go: 'Accept the case', say: 'You see the question, the full history and your fee before you accept. No chasing for files.',
        s: [
          [head('Second opinion', 'Sent'), tell('Waiting for a specialist'), row('Shared', '6 reports')],
          [head('New case', 'Cardiology'), tell('“Do I need surgery now?”'), stats(stat('LDL', '118', '141', [150, 146, 141, 118], 'ok'), stat('Blood pressure', '132/84', '138/88', [142, 140, 138, 132], 'ok')), row('History', '6 reports, read'), row('Your fee', 'You set it', 'hot')]
        ] },
      { on: 1, go: 'Send my opinion', say: 'Review it in the evening, from home, whenever suits you. Ask for one more test if you need it.',
        s: [
          [head('Second opinion', 'In review'), tell('A specialist has accepted', 'ok'), row('Shared', '6 reports')],
          [head('Your opinion', 'Draft'), row('Findings', 'Written', 'ok'), row('Suggested next step', 'Written', 'ok'), row('Video call', 'Optional'), fake('Send opinion')]
        ] },
      { on: 0, fly: 'Opinion', say: 'The patient has a clear written opinion to take to their own doctor. You are paid for the opinion.',
        s: [
          [head('Second opinion', 'Ready'), tell('Your written opinion is here', 'ok'), row('Findings', 'Read'), row('Next step', 'Read'), fake('Share with my doctor')],
          [head('Case closed', 'Today'), tell('Opinion sent', 'ok'), row('Your fee', 'Credited', 'ok')]
        ] }
    ]
  },
  chemist: {
    screens: [['phone', 'Patient’s phone'], ['desk', 'Your counter', 'Orders,Stock,Refills,Offers']],
    steps: [
      { on: 0, go: 'Choose this chemist', say: 'The doctor has saved a prescription. The patient picks where to buy it.',
        s: [
          [head('New prescription', '3 medicines'), tell('Where do you want to collect?'), row('Your chemist', '400 m', 'hot'), row('Another chemist', '1.2 km'), fake('Send order')],
          [head('Orders', '0 new'), tell('No new orders right now.'), list([
            ['Order 1042', '2 medicines', '9:10', 'Collected', 'ok'],
            ['Refill, BP medicine', '30 tablets', '9:02', 'Packed', 'warm'],
            ['Order 1041', '4 medicines', '8:45', 'Collected', 'ok'],
            ['Order 1040', '1 medicine', '8:30', 'Collected', 'ok'],
            ['Order 1039', '3 medicines', '8:12', 'Collected', 'ok']
          ])]
        ] },
      { on: 1, fly: 'Prescription', go: 'Check and pack', say: 'Typed, complete and checked against your shelf. One item is running low, so you know to reorder.',
        s: [
          [head('Order sent', 'Now'), tell('Your chemist has it', 'ok'), row('Medicines', '3')],
          [head('New order', '3 medicines'), row('Metformin 500, 30 tablets', 'In stock', 'ok'), row('Vitamin D3, 8 capsules', 'Low, 2 strips left', 'bad'), row('Antacid, 10 tablets', 'Use first, expires Feb', 'warm'), fake('Pharmacist check and pack')]
        ] },
      { on: 0, fly: 'Packed', go: 'Jump ahead 25 days', say: 'The patient walks in, pays and leaves. No queue and no handwriting to decode.',
        s: [
          [head('Ready', 'Now'), tell('Your medicines are packed', 'ok'), row('Collect from', 'Your chemist'), row('Member offer', 'Applied', 'ok')],
          [head('Packed', 'Today'), row('Pharmacist check', 'Done', 'ok'), row('Patient told', 'Yes', 'ok'), row('Vitamin D3', 'Reorder', 'hot')]
        ] },
      { on: 1, fly: 'Refill', say: 'Five days before the strip runs out, the patient is reminded and the next order comes to you.',
        s: [
          [head('Refill due', 'Day 25'), tell('Metformin: 5 days left', 'warm'), row('Order again', 'Sent', 'ok')],
          [head('Refills', 'This week'), tell('Same customer, second month', 'ok'), row('Metformin 500, 30 tablets', 'In stock', 'ok'), row('Next refill', 'In 30 days'), fake('Pharmacist check and pack')]
        ] }
    ]
  },
  lab: {
    screens: [['phone', 'Patient’s phone'], ['desk', 'Your lab', 'Bookings,Reports'], ['desk', 'Doctor’s ClinicOS', 'Today,Patients']],
    steps: [
      { on: 0, go: 'Book the test', say: 'A member looks at partner labs and picks yours.',
        s: [
          [head('Book a test', 'Tomorrow'), row('Diabetes panel', 'Member price'), row('Your lab', '7 AM', 'hot'), row('Another lab', '9 AM'), fake('Confirm booking')],
          [head('Tuesday', '4 booked'), row('7:20  Thyroid profile', 'Booked'), row('7:40  Blood count', 'Booked'), row('8:00  Lipid profile', 'Booked'), row('8:20  Vitamin D', 'Booked')],
          [head('Patient', 'Age 52'), row('Diabetes panel', 'Ordered'), row('Last HbA1c', '7.4 in Sep'), row('Medicines', 'Metformin 500'), row('Next visit', 'After the report')]
        ] },
      { on: 1, fly: 'Booking', go: 'Collect the sample', say: 'The booking lands on your list with the tests already spelled out.',
        s: [
          [head('Booked', 'Tuesday'), tell('7 AM is confirmed', 'ok'), row('Diabetes panel', 'Your lab')],
          [head('Tuesday', '5 booked'), row('7:00  Diabetes panel', 'New', 'hot'), row('7:20  Thyroid profile', 'Booked'), row('7:40  Blood count', 'Booked'), row('8:00  Lipid profile', 'Booked'), row('8:20  Vitamin D', 'Booked')],
          [head('Patient', 'Age 52'), row('Diabetes panel', 'Booked, Tue 7 AM'), row('Last HbA1c', '7.4 in Sep'), row('Medicines', 'Metformin 500'), row('Next visit', 'After the report')]
        ] },
      { on: 1, go: 'Upload the report', say: 'Run the test as you always do and report it in your own format.',
        s: [
          [head('Sample taken', 'Today'), tell('Report expected by 4 PM')],
          [head('Diabetes panel', 'Report'), row('Glycated Hb', '8.0'), row('FBS', '148'), fake('Upload report')],
          [head('Patient', 'Age 52'), row('Diabetes panel', 'In the lab'), row('Last HbA1c', '7.4 in Sep'), row('Medicines', 'Metformin 500'), row('Next visit', 'After the report')]
        ] },
      { on: 2, fly: 'Report', say: 'One upload. The patient sees it explained, and the doctor sees it beside the last result.',
        s: [
          [head('Report ready', 'Now'), stats(stat('HbA1c', '8.0', '7.4', [6.4, 6.9, 7.4, 8], 'bad'), stat('Fasting sugar', '148', '131', [112, 124, 131, 148], 'bad')), fake('Share with doctor')],
          [head('Delivered', 'Today'), tell('Sent to patient and doctor', 'ok'), row('Next test due', 'In 3 months')],
          [head('New report', 'Age 52'), stats(stat('HbA1c', '8.0', '7.4', [6.4, 6.9, 7.4, 8], 'bad'), stat('Fasting sugar', '148', '131', [112, 124, 131, 148], 'bad')), row('Review', 'Due', 'hot')]
        ] }
    ]
  },
  company: {
    screens: [['phone', 'Employee’s phone', '', 'plain'], ['desk', 'Workforce Insights', 'Overview,Programme']],
    steps: [
      { on: 0, go: 'See what HR sees', say: 'The employee sees everything about their own health, and what to do next.',
        s: [
          [head('My health', 'Score 68'), stats(stat('HbA1c', '6.1', '5.8', [5.5, 5.6, 5.8, 6.1], 'bad'), stat('Weight, kg', '76', '78', [80, 79, 78, 76], 'ok')), row('Next step', 'Dietitian call', 'hot'), row('My reports', '7')],
          [head('Overview', 'November'), tell('Group totals only. No names, no reports.'), board(
            [['Enrolled', '402', '+18 this month'], ['Active', '281', '70% of enrolled'], ['Checkups done', '188'], ['Dietitian calls', '64']],
            { title: 'Active employees', a: 'Active', b: 'New', values: [42, 55, 48, 62, 58, 70, 66, 74, 69, 80, 76, 84], labels: ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'] },
            [['Healthy', 55, 'happy'], ['At risk', 29, 'neutral'], ['High risk', 16, 'sad']]
          )]
        ] },
      { on: 1, fly: 'Totals only', go: 'See the Health Score', say: 'HR sees where the group is heading, so the programme can focus on what matters.',
        s: [
          [head('My health', 'Private'), tell('Only you can see your reports', 'ok'), row('Next step', 'Dietitian call')],
          [head('Total Employees - 500', 'December'),
            moods([
              ['happy', 'Healthy', 58, '290 employees doing well. Keep them active.'],
              ['neutral', 'At risk', 27, '135 employees with early signs. Help them now.'],
              ['sad', 'High risk', 15, '75 employees who need support soon.']
            ]),
            metrics([['Enrolled', '410'], ['Active this month', '296'], ['Last month’s theme', 'Diabetes']])]
        ] },
      { on: 1, say: 'One score for the whole group. No names, no reports and no single person’s result ever reaches the company.',
        s: [
          [head('My health', 'Private'), tell('Only you can see your reports', 'ok'), row('Next step', 'Dietitian call')],
          [head('Corporate Health Score', 'December'), speedometer('Group average', 72, 'Across all enrolled employees', 'Up 4 points since last quarter')]
        ] }
    ]
  }
};
