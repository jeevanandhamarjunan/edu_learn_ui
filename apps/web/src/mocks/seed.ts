import academicYears from '@/mocks/data/academics/academic-years.json'
import classes from '@/mocks/data/academics/classes.json'
import principals from '@/mocks/data/academics/principals.json'
import students from '@/mocks/data/academics/students.json'
import subjects from '@/mocks/data/academics/subjects.json'
import teachers from '@/mocks/data/academics/teachers.json'
import assignments from '@/mocks/data/assessments/assignments.json'
import assessments from '@/mocks/data/assessments/assessments.json'
import questions from '@/mocks/data/assessments/questions.json'
import results from '@/mocks/data/assessments/results.json'
import attendance from '@/mocks/data/attendance/attendance.json'
import users from '@/mocks/data/auth/users.json'
import aiGovernance from '@/mocks/data/common/ai-governance.json'
import notifications from '@/mocks/data/common/notifications.json'
import settings from '@/mocks/data/common/settings.json'
import content from '@/mocks/data/content/content-library.json'
import versions from '@/mocks/data/content/content-versions.json'
import courses from '@/mocks/data/curriculum/courses.json'
import resources from '@/mocks/data/curriculum/learning-resources.json'
import lessons from '@/mocks/data/curriculum/lessons.json'
import labActivities from '@/mocks/data/labs/lab-activities.json'
import labs from '@/mocks/data/labs/labs.json'
import approvals from '@/mocks/data/operations/approvals.json'
import fees from '@/mocks/data/operations/fees.json'
import messages from '@/mocks/data/operations/messages.json'
import sponsors from '@/mocks/data/operations/sponsors.json'
import surveys from '@/mocks/data/operations/surveys.json'
import tickets from '@/mocks/data/operations/tickets.json'
import timetable from '@/mocks/data/operations/timetable.json'
import reports from '@/mocks/data/reports/report-fixtures.json'
import schools from '@/mocks/data/schools/schools.json'
import type { MockDatabase } from '@/mocks/types'

export function createSeedDatabase(): MockDatabase {
  return structuredClone({
    users,
    schools,
    principals,
    teachers,
    students,
    classes,
    subjects,
    academicYears,
    courses,
    lessons,
    resources,
    content,
    versions,
    assessments,
    questions,
    results,
    assignments,
    attendance,
    labs,
    labActivities,
    tickets,
    approvals,
    messages,
    fees,
    sponsors,
    surveys,
    timetable,
    notifications,
    reports,
    settings,
    aiGovernance,
  }) as MockDatabase
}
