// Everything here is made up. BrightPath Tuition Centre is not a real business.
// To reuse this site for a real client, change this file first.

export const DEMO = true

export const centre = {
  name: 'BrightPath Tuition Centre',
  area: 'Jayanagar',
  address: '2nd floor, 14 (demo address), 11th Main Road, Jayanagar 4th Block, Bengaluru 560011',
  mapQuery: 'Jayanagar 4th Block, Bengaluru',
  phoneDisplay: '+91 00000 00000',
  hours: 'Monday to Saturday, 4:00 pm to 8:30 pm',
  officeHours: 'Office open 11:00 am to 8:30 pm',
  batchSize: 12,
}

export const SLOTS = ['4:00 to 5:30 pm', '5:30 to 7:00 pm', '7:00 to 8:30 pm']

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

export const SUBJECTS_BY_CLASS = {
  8: ['Maths', 'Science', 'English'],
  9: ['Maths', 'Science', 'English'],
  10: ['Maths', 'Science', 'English'],
  11: ['Physics', 'Chemistry', 'Maths', 'Biology'],
  12: ['Physics', 'Chemistry', 'Maths', 'Biology'],
}

export const CLASSES = Object.keys(SUBJECTS_BY_CLASS)

// One row per day, one cell per slot (same order as SLOTS).
// A cell with `test: true` is the weekly test, which can't be booked as a demo class.
export const TIMETABLE = {
  Monday: [
    { classLevel: '10', subject: 'Maths' },
    { classLevel: '12', subject: 'Physics' },
    { classLevel: '11', subject: 'Maths' },
  ],
  Tuesday: [
    { classLevel: '9', subject: 'Science' },
    { classLevel: '11', subject: 'Chemistry' },
    { classLevel: '12', subject: 'Maths' },
  ],
  Wednesday: [
    { classLevel: '8', subject: 'Maths' },
    { classLevel: '10', subject: 'Science' },
    { classLevel: '12', subject: 'Chemistry' },
  ],
  Thursday: [
    { classLevel: '9', subject: 'Maths' },
    { classLevel: '11', subject: 'Physics' },
    { classLevel: '12', subject: 'Biology' },
  ],
  Friday: [
    { classLevel: '8', subject: 'Science' },
    { classLevel: '10', subject: 'English' },
    { classLevel: '11', subject: 'Biology' },
  ],
  Saturday: [
    { classLevel: '9', subject: 'English' },
    { test: true, label: 'Weekly test, Class 8 to 10' },
    { test: true, label: 'Weekly test, Class 11 and 12' },
  ],
}

export function batchesFor(classLevel, subject) {
  const out = []
  for (const day of DAYS) {
    TIMETABLE[day].forEach((cell, i) => {
      if (!cell.test && cell.classLevel === classLevel && cell.subject === subject) {
        out.push({ day, slot: SLOTS[i] })
      }
    })
  }
  return out
}

export const COURSES = [
  {
    title: 'Class 8 to 10',
    boards: 'CBSE and Karnataka State Board',
    classes: ['8', '9', '10'],
    points: [
      'Chapter-by-chapter teaching that follows your school’s order',
      'A short test every Saturday, with marks shared on WhatsApp',
      'Extra doubt-clearing hour before board exams for Class 10',
    ],
  },
  {
    title: 'Class 11 and 12',
    boards: 'PU (Karnataka) and CBSE',
    classes: ['11', '12'],
    points: [
      'Physics, Chemistry, Maths and Biology, taken separately',
      'Board-exam practice papers from October',
      'Practical record and viva help before the exams',
    ],
  },
]

export const TEACHERS = [
  { name: 'K. Lakshmi', initials: 'KL', subjects: 'Maths, Class 8 to 12', years: 14 },
  { name: 'Ravi Shankar', initials: 'RS', subjects: 'Physics and Chemistry', years: 9 },
  { name: 'Ayesha Fathima', initials: 'AF', subjects: 'Science and Biology', years: 7 },
  { name: 'Daniel Joseph', initials: 'DJ', subjects: 'English', years: 6 },
]
