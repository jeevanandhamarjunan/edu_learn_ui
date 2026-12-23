import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'mocks', 'data')

function write(rel, data) {
  const file = join(root, rel)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`)
}

const firstNames = [
  'Amina', 'Joseph', 'Grace', 'Fatma', 'Peter', 'Neema', 'Baraka', 'Zawadi',
  'Juma', 'Imani', 'Halima', 'Salma', 'Rehema', 'Hassan', 'Mary', 'Daniel',
  'Asha', 'Omari', 'Lucy', 'Emmanuel', 'Farida', 'John', 'Joyce', 'Kelvin',
]
const lastNames = [
  'Mollel', 'Kimaro', 'Nnko', 'Ali', 'Mushi', 'Augustino', 'Hamisi', 'Mrema',
  'Said', 'Kweka', 'Rashid', 'Lyimo', 'Mwanga', 'Juma', 'Massawe', 'Shayo',
]
const cities = [
  ['Dar es Salaam', 'Tanzania'],
  ['Arusha', 'Tanzania'],
  ['Mwanza', 'Tanzania'],
  ['Nairobi', 'Kenya'],
  ['Mombasa', 'Kenya'],
  ['Kampala', 'Uganda'],
  ['Dodoma', 'Tanzania'],
  ['Moshi', 'Tanzania'],
  ['Tanga', 'Tanzania'],
  ['Mbeya', 'Tanzania'],
]
const schoolNames = [
  'Demo Primary School',
  'Demo Secondary School',
  'Community Lab A',
  'Partner School B',
  'Hope Primary School',
  'Kilimanjaro Academy',
  'Lakeview Secondary',
  'Uhuru Community School',
  'Mlimani Junior School',
  'Coastal STEM Lab',
]
const editions = ['Enterprise', 'Enterprise', 'Starter', 'Professional', 'Professional', 'Enterprise', 'Starter', 'Professional', 'Starter', 'Enterprise']
const grades = ['Grade 1A', 'Grade 2A', 'Grade 3B', 'Grade 4B', 'Grade 5A', 'Grade 6A', 'Form I', 'Form II']
const subjects = [
  ['SUB-001', 'Basic Computer Skills', 'ICT'],
  ['SUB-002', 'Advanced Computer', 'ICT'],
  ['SUB-003', 'Coding', 'Coding'],
  ['SUB-004', 'Science', 'Science'],
  ['SUB-005', 'Mathematics', 'Maths'],
  ['SUB-006', 'English', 'Language'],
  ['SUB-007', 'Kiswahili', 'Language'],
  ['SUB-008', 'AI Literacy', 'AI'],
  ['SUB-009', 'Digital Citizenship', 'ICT'],
  ['SUB-010', 'Lab Practicals', 'Lab'],
]

function pick(list, index) {
  return list[index % list.length]
}

function pad(num, size = 3) {
  return String(num).padStart(size, '0')
}

const schools = schoolNames.map((name, i) => {
  const [city, country] = cities[i]
  return {
    id: `SCH-${pad(i + 1)}`,
    name,
    code: `SCH${pad(i + 1)}`,
    domain: `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.edulearn.org`,
    type: i % 3 === 0 ? 'Government' : i % 3 === 1 ? 'Government Aided' : 'Community',
    city,
    country,
    edition: editions[i],
    seats: [1500, 1000, 400, 600, 800, 1200, 500, 700, 450, 900][i],
    languages: i % 2 === 0 ? ['EN', 'SW', 'GU', 'AR'] : ['EN', 'SW'],
    branding: i % 2 === 0 ? 'Blue / orange' : 'Blue',
    modules: ['LMS', 'TMS', 'AI module', 'Offline lab server'],
    defaultLanguage: i % 2 === 0 ? 'sw' : 'en',
    principalId: `USR-P${pad(i + 1)}`,
    adminId: `USR-A${pad(i + 1)}`,
    learners: 0,
    labSync: i === 2 ? '2 days ago' : 'Today',
    status: i === 2 ? 'SYNC_LATE' : 'ACTIVE',
    createdAt: `2026-0${(i % 8) + 1}-10T09:00:00Z`,
  }
})

const users = []

users.push({
  id: 'USR-001',
  name: 'Neema Shirima',
  email: 'platform.admin@example.com',
  role: 'PLATFORM_ADMIN',
  schoolId: null,
  status: 'ACTIVE',
  login: 'Email',
  twoFactor: true,
})
users.push({
  id: 'USR-001B',
  name: 'David Okello',
  email: 'platform.admin2@example.com',
  role: 'PLATFORM_ADMIN',
  schoolId: null,
  status: 'ACTIVE',
  login: 'Email',
  twoFactor: true,
})

for (let i = 0; i < 10; i += 1) {
  users.push({
    id: `USR-A${pad(i + 1)}`,
    name: i === 0 ? 'Amina Mollel' : `${pick(firstNames, i + 2)} ${pick(lastNames, i + 3)}`,
    email: i === 0 ? 'school.admin@example.com' : `school.admin${i + 1}@example.com`,
    role: 'SCHOOL_ADMIN',
    schoolId: schools[i].id,
    status: 'ACTIVE',
    login: 'Email',
    twoFactor: true,
  })
  users.push({
    id: `USR-P${pad(i + 1)}`,
    name: i === 0 ? 'Halima Petro' : `${pick(firstNames, i + 5)} ${pick(lastNames, i + 1)}`,
    email: i === 0 ? 'principal@example.com' : `principal${i + 1}@example.com`,
    role: 'PRINCIPAL',
    schoolId: schools[i].id,
    status: 'ACTIVE',
    login: 'Email',
    twoFactor: true,
  })
}

const teachers = []
for (let i = 0; i < 50; i += 1) {
  const school = schools[i % 10]
  const id = i === 0 ? 'USR-004' : `USR-T${pad(i + 1)}`
  const teacher = {
    id,
    name: i === 0 ? 'Joseph Kimaro' : `${pick(firstNames, i)} ${pick(lastNames, i + 4)}`,
    email: i === 0 ? 'teacher@example.com' : `teacher${i + 1}@example.com`,
    role: 'TEACHER',
    schoolId: school.id,
    assignedClassIds: [],
    subjects: [subjects[i % subjects.length][1]],
    periods: 14 + (i % 12),
    maxPeriods: 25,
    onTime: 70 + (i % 28),
    rating: Number((4 + (i % 8) / 10).toFixed(1)),
    status: 'ACTIVE',
    login: i % 4 === 0 ? 'Google SSO' : 'Email',
    twoFactor: true,
  }
  teachers.push(teacher)
  users.push(teacher)
}

for (let i = 0; i < 5; i += 1) {
  users.push({
    id: i === 0 ? 'USR-005' : `USR-CA${pad(i + 1)}`,
    name: i === 0 ? 'Salma Rashid' : `${pick(firstNames, i + 8)} ${pick(lastNames, i + 2)}`,
    email: i === 0 ? 'author@example.com' : `author${i + 1}@example.com`,
    role: 'CONTENT_AUTHOR',
    schoolId: null,
    status: 'ACTIVE',
    login: 'Email',
    twoFactor: true,
  })
}
for (let i = 0; i < 5; i += 1) {
  users.push({
    id: i === 0 ? 'USR-006' : `USR-CR${pad(i + 1)}`,
    name: i === 0 ? 'Meena Shah' : `${pick(firstNames, i + 11)} ${pick(lastNames, i + 6)}`,
    email: i === 0 ? 'reviewer@example.com' : `reviewer${i + 1}@example.com`,
    role: 'CONTENT_REVIEWER',
    schoolId: null,
    status: 'ACTIVE',
    login: 'Email',
    twoFactor: true,
  })
}

const classes = []
for (let i = 0; i < 30; i += 1) {
  const school = schools[i % 10]
  const teacher = teachers[i % teachers.length]
  const gradeName = grades[i % grades.length]
  const cls = {
    id: `CLS-${pad(i + 1)}`,
    name: `${gradeName}${i >= 8 ? `-${Math.floor(i / 8) + 1}` : ''}`,
    grade: gradeName,
    schoolId: school.id,
    teacherId: teacher.id,
    teacherName: teacher.name,
    language: i % 2 === 0 ? 'Kiswahili' : 'English',
    labPeriods: 4 + (i % 3),
    pupilCount: 0,
    status: 'ACTIVE',
    behindLessons: i % 5 === 0 ? 2 : i % 4 === 0 ? 1 : 0,
    track: subjects[i % subjects.length][2],
  }
  classes.push(cls)
  teacher.assignedClassIds.push(cls.id)
}

const students = []
for (let i = 0; i < 200; i += 1) {
  const cls = classes[i % classes.length]
  students.push({
    id: `STU-${pad(i + 1)}`,
    admissionNumber: `ADM2026${pad(i + 1, 3)}`,
    firstName: pick(firstNames, i),
    lastName: pick(lastNames, i + 2),
    schoolId: cls.schoolId,
    classId: cls.id,
    academicYearId: 'AY-2026',
    guardian: `${pick(lastNames, i)} ${pick(firstNames, i + 3).slice(0, 1)}.`,
    consent: i % 7 === 0 ? 'PENDING' : 'GIVEN',
    login: i % 3 === 0 ? 'Picture + PIN' : 'Password',
    attendanceRate: 82 + (i % 18),
    quizAverage: 40 + (i % 50),
    atRisk: i % 17 === 0,
    status: 'ACTIVE',
    enrollmentDate: '2026-06-01',
  })
}

for (const cls of classes) {
  cls.pupilCount = students.filter((s) => s.classId === cls.id).length
}
for (const school of schools) {
  school.learners = students.filter((s) => s.schoolId === school.id).length
}

const courses = Array.from({ length: 20 }, (_, i) => ({
  id: `CRS-${pad(i + 1)}`,
  title: `${subjects[i % subjects.length][1]} · Level ${(i % 3) + 1}`,
  subjectId: subjects[i % subjects.length][0],
  track: subjects[i % subjects.length][2],
  grade: grades[i % grades.length],
  lessons: 5,
  status: 'PUBLISHED',
}))

const lessonTitles = [
  'Forever loop', 'Excel SUM', 'Heat transfer', 'Sensors around us', 'LAN vs WAN',
  'Fractions quiz', 'States of matter', 'Typing in WordPad', 'Paint shapes', 'If statements',
]
const lessons = Array.from({ length: 100 }, (_, i) => {
  const course = courses[i % courses.length]
  const statuses = ['PUBLISHED', 'PENDING_REVIEW', 'DRAFT', 'REJECTED', 'APPROVED']
  const status = statuses[i % statuses.length]
  return {
    id: `LSN-${pad(i + 1)}`,
    title: `${pick(lessonTitles, i)} ${Math.floor(i / lessonTitles.length) + 1}`,
    courseId: course.id,
    subjectId: course.subjectId,
    grade: course.grade,
    track: course.track,
    authorId: i % 2 === 0 ? 'USR-005' : `USR-CA${pad((i % 5) + 1)}`,
    reviewerId: 'USR-006',
    status,
    languages: status === 'PUBLISHED' ? ['EN', 'SW', 'GU', 'AR'] : ['EN'],
    version: 1 + (i % 3),
    createdAt: `2026-11-${pad((i % 27) + 1, 2)}T09:00:00Z`,
    updatedAt: `2026-12-${pad((i % 20) + 1, 2)}T11:00:00Z`,
  }
})

const content = lessons.map((lesson, i) => ({
  id: `CNT-${pad(i + 1)}`,
  title: lesson.title,
  description: `${lesson.track} lesson for ${lesson.grade}`,
  subjectId: lesson.subjectId,
  courseId: lesson.courseId,
  lessonId: lesson.id,
  authorId: lesson.authorId,
  reviewerId: lesson.reviewerId,
  status: lesson.status,
  type: i % 3 === 0 ? 'Lesson text' : i % 3 === 1 ? 'Avatar video' : 'Quiz',
  language: lesson.languages[0],
  version: lesson.version,
  comments: lesson.status === 'REJECTED' ? 'Please correct the factual error before resubmitting.' : '',
  createdAt: lesson.createdAt,
  updatedAt: lesson.updatedAt,
}))

const resources = Array.from({ length: 50 }, (_, i) => ({
  id: `RES-${pad(i + 1)}`,
  title: `${pick(['Video', 'Audio', 'Worksheet', 'Slides', 'Subtitle'], i)} ${i + 1}`,
  type: pick(['Video', 'Audio', 'Worksheet', 'Slides', 'Subtitle'], i),
  lessonId: lessons[i % lessons.length].id,
  language: pick(['EN', 'SW', 'GU', 'AR'], i),
  status: 'READY',
}))

const assessments = Array.from({ length: 30 }, (_, i) => ({
  id: `ASM-${pad(i + 1)}`,
  title: `${pick(lessonTitles, i)} check`,
  classId: classes[i % classes.length].id,
  subjectId: subjects[i % subjects.length][0],
  questionCount: 8 + (i % 5),
  status: i % 4 === 0 ? 'DRAFT' : 'PUBLISHED',
  averageScore: 55 + (i % 30),
}))

const questions = assessments.flatMap((assessment, i) =>
  Array.from({ length: 3 }, (_, q) => ({
    id: `Q-${pad(i + 1)}-${q + 1}`,
    assessmentId: assessment.id,
    prompt: `Question ${q + 1} for ${assessment.title}`,
    options: ['Option A', 'Option B', 'Option C', 'Option D'],
    answer: 'Option A',
  })),
)

const results = students.slice(0, 80).map((student, i) => ({
  id: `RESU-${pad(i + 1)}`,
  studentId: student.id,
  assessmentId: assessments[i % assessments.length].id,
  score: student.quizAverage,
  status: 'GRADED',
}))

const attendance = students.slice(0, 120).map((student, i) => ({
  id: `ATT-${pad(i + 1)}`,
  studentId: student.id,
  classId: student.classId,
  date: '2026-12-22',
  status: pick(['PRESENT', 'PRESENT', 'PRESENT', 'LATE', 'ABSENT', 'EXCUSED'], i),
}))

const labs = schools.map((school, i) => ({
  id: `LAB-${pad(i + 1)}`,
  schoolId: school.id,
  name: `${school.name} Lab 1`,
  devices: 24 + (i % 8),
  offline: i === 2 ? 1 : 0,
  lastSync: school.labSync,
  status: school.status === 'SYNC_LATE' ? 'DEGRADED' : 'ONLINE',
}))

const labActivities = classes.slice(0, 20).map((cls, i) => ({
  id: `LACT-${pad(i + 1)}`,
  classId: cls.id,
  labId: labs.find((lab) => lab.schoolId === cls.schoolId)?.id,
  title: `${cls.name} practical`,
  status: i % 3 === 0 ? 'SCHEDULED' : 'COMPLETED',
}))

const assignments = classes.slice(0, 15).map((cls, i) => ({
  id: `ASN-${pad(i + 1)}`,
  title: `${cls.name} homework ${i + 1}`,
  classId: cls.id,
  dueDate: '2026-12-28',
  submissions: 10 + (i % 12),
  status: 'OPEN',
}))

const tickets = Array.from({ length: 12 }, (_, i) => ({
  id: `TKT-${pad(i + 1)}`,
  title: pick(['Cannot sync lab server', 'Projector not working', 'Password reset', 'Missing lesson audio'], i),
  schoolId: schools[i % schools.length].id,
  requester: pick(users, i + 4).name,
  priority: pick(['LOW', 'MEDIUM', 'HIGH'], i),
  status: pick(['OPEN', 'IN_PROGRESS', 'RESOLVED'], i),
  createdAt: `2026-12-${pad((i % 20) + 1, 2)}T08:00:00Z`,
}))

const approvals = [
  { id: 'APR-001', request: 'Timetable change', from: 'Amina Mollel', details: 'Move Grade 4 Maths to Friday 09:20', schoolId: 'SCH-001', status: 'PENDING', submitted: 'Today' },
  { id: 'APR-002', request: 'Substitute teacher', from: 'System', details: 'F. Ali covers P. Mushi (Fri 08:40)', schoolId: 'SCH-001', status: 'PENDING', submitted: 'Today' },
  { id: 'APR-003', request: 'Year-end promotion', from: 'Amina Mollel', details: 'Promote pupils to next grade', schoolId: 'SCH-001', status: 'PENDING', submitted: 'Yesterday' },
  { id: 'APR-004', request: 'Lesson publish', from: 'Salma Rashid', details: '12 AI lessons reviewed – Grade 6 Excel', schoolId: 'SCH-001', status: 'PENDING', submitted: 'Yesterday' },
]

const notifications = Array.from({ length: 50 }, (_, i) => ({
  id: `NTF-${pad(i + 1)}`,
  userId: users[i % users.length].id,
  title: pick(['New approval waiting', 'Lesson submitted for review', 'Lab sync delayed', 'Attendance saved'], i),
  body: 'Open the related screen to take action.',
  read: i % 3 === 0,
  createdAt: `2026-12-${pad((i % 20) + 1, 2)}T10:00:00Z`,
}))

const messages = Array.from({ length: 16 }, (_, i) => ({
  id: `MSG-${pad(i + 1)}`,
  from: pick(users, i + 3).name,
  to: pick(users, i + 8).name,
  subject: pick(['Class update', 'Lab booking', 'Review comment', 'Parent note'], i),
  body: 'Please review this message and respond if needed.',
  status: i % 4 === 0 ? 'PENDING_MODERATION' : 'DELIVERED',
  schoolId: schools[i % 10].id,
}))

const fees = students.slice(0, 40).map((student, i) => ({
  id: `FEE-${pad(i + 1)}`,
  studentId: student.id,
  schoolId: student.schoolId,
  amount: 25000 + (i % 5) * 5000,
  status: i % 4 === 0 ? 'DUE' : 'PAID',
  dueDate: '2026-12-31',
}))

const sponsors = Array.from({ length: 8 }, (_, i) => ({
  id: `SPN-${pad(i + 1)}`,
  name: `${pick(['Hope', 'Umoja', 'Kilimo', 'Elimu'], i)} Foundation`,
  schoolId: schools[i % 10].id,
  amount: 500000 + i * 75000,
  status: i % 3 === 0 ? 'PENDING' : 'ACTIVE',
}))

const surveys = [
  { id: 'SRV-001', title: 'Lesson feedback Term 1', responses: 186, rating: 4.2, status: 'OPEN' },
  { id: 'SRV-002', title: 'Lab experience survey', responses: 94, rating: 3.8, status: 'OPEN' },
  { id: 'SRV-003', title: 'Teacher training pulse', responses: 42, rating: 4.5, status: 'CLOSED' },
]

const timetable = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].flatMap((day, d) =>
  ['08:00', '09:20', '10:30', '14:00'].map((time, t) => ({
    id: `TT-${d}-${t}`,
    day,
    time,
    classId: classes[(d + t) % classes.length].id,
    className: classes[(d + t) % classes.length].name,
    subject: subjects[(d + t) % subjects.length][1],
    room: t % 2 === 0 ? 'Lab 1' : 'Room 4',
  })),
)

write('auth/users.json', users)
write('auth/roles.json', [
  { id: 'PLATFORM_ADMIN', name: 'Platform Admin' },
  { id: 'SCHOOL_ADMIN', name: 'School Admin' },
  { id: 'PRINCIPAL', name: 'Principal / Head Teacher' },
  { id: 'TEACHER', name: 'Teacher / Lab Instructor' },
  { id: 'CONTENT_AUTHOR', name: 'Content Author' },
  { id: 'CONTENT_REVIEWER', name: 'Content Reviewer' },
])
write('auth/permissions.json', [
  'dashboard:view', 'schools:view', 'schools:create', 'schools:update', 'users:view', 'users:manage',
  'students:view', 'students:manage', 'teachers:view', 'teachers:manage', 'classes:view', 'classes:manage',
  'curriculum:view', 'content:create', 'content:edit', 'content:review', 'content:approve', 'content:publish',
  'reports:view', 'settings:manage', 'attendance:manage', 'assessments:manage', 'labs:manage',
  'helpdesk:manage', 'notifications:manage', 'approvals:manage', 'profile:manage',
])
write('schools/schools.json', schools)
write('schools/school-admins.json', users.filter((u) => u.role === 'SCHOOL_ADMIN'))
write('academics/principals.json', users.filter((u) => u.role === 'PRINCIPAL'))
write('academics/teachers.json', teachers)
write('academics/students.json', students)
write('academics/classes.json', classes)
write('academics/subjects.json', subjects.map(([id, name, track]) => ({ id, name, track })))
write('academics/academic-years.json', [{ id: 'AY-2026', name: '2026', startDate: '2026-01-12', endDate: '2026-12-04', status: 'ACTIVE' }])
write('curriculum/courses.json', courses)
write('curriculum/lessons.json', lessons)
write('curriculum/learning-resources.json', resources)
write('content/content-library.json', content)
write('content/content-drafts.json', content.filter((item) => item.status === 'DRAFT'))
write('content/content-reviews.json', content.filter((item) => item.status === 'PENDING_REVIEW'))
write('content/content-versions.json', content.map((item) => ({ id: `${item.id}-v${item.version}`, contentId: item.id, version: item.version, status: item.status, updatedAt: item.updatedAt })))
write('assessments/assessments.json', assessments)
write('assessments/questions.json', questions)
write('assessments/results.json', results)
write('assessments/assignments.json', assignments)
write('attendance/attendance.json', attendance)
write('labs/labs.json', labs)
write('labs/lab-activities.json', labActivities)
write('operations/tickets.json', tickets)
write('operations/approvals.json', approvals)
write('operations/messages.json', messages)
write('operations/fees.json', fees)
write('operations/sponsors.json', sponsors)
write('operations/surveys.json', surveys)
write('operations/timetable.json', timetable)
write('reports/report-fixtures.json', [
  { id: 'RPT-001', name: 'Daily lab report', category: 'Operations' },
  { id: 'RPT-002', name: 'Class progress', category: 'Learning' },
  { id: 'RPT-003', name: 'Pupil report card', category: 'Learning' },
  { id: 'RPT-004', name: 'School overview', category: 'School' },
  { id: 'RPT-005', name: 'Term impact report', category: 'Sponsors' },
  { id: 'RPT-006', name: 'Content status', category: 'Content' },
  { id: 'RPT-007', name: 'Lab health', category: 'Operations' },
  { id: 'RPT-008', name: 'Attendance', category: 'School' },
  { id: 'RPT-009', name: 'AI usage & quality', category: 'AI' },
])
write('common/notifications.json', notifications)
write('common/settings.json', {
  termStructure: '3 terms',
  periodLength: 40,
  defaultPassMark: 50,
  defaultLanguage: 'en',
  aiSafety: true,
  branding: 'EduLearn',
})
write('common/lookup-values.json', {
  editions: ['Starter', 'Professional', 'Enterprise'],
  languages: ['English', 'Kiswahili', 'Gujarati', 'Arabic'],
  attendance: ['PRESENT', 'LATE', 'ABSENT', 'EXCUSED'],
  contentStatuses: ['DRAFT', 'PENDING_REVIEW', 'REJECTED', 'APPROVED', 'PUBLISHED'],
})
write('common/ai-governance.json', {
  providers: [
    { id: 'AI-1', name: 'EduLearn Voice', model: 'voice-v2', status: 'ACTIVE' },
    { id: 'AI-2', name: 'EduLearn Video', model: 'avatar-v1', status: 'ACTIVE' },
    { id: 'AI-3', name: 'Quiz Assist', model: 'quiz-v3', status: 'REVIEW' },
  ],
  events: [
    { id: 'EVT-1', type: 'Blocked prompt', detail: 'Personal data detected', severity: 'HIGH' },
    { id: 'EVT-2', type: 'Low confidence', detail: 'Science fact check', severity: 'MEDIUM' },
  ],
  policy: { requireHumanReview: true, showAiLabel: true, blockPersonalData: true },
})

console.log('Seed data generated')
