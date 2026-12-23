# EduLearn Web Application

Role-based React frontend for the EduLearn LMS and TMS platform. The UI follows the reference demonstration in `ui-demo` and is prepared for a future .NET REST API.

## Stack

React, TypeScript, Vite, React Router, Redux Toolkit, RTK Query, React Hook Form, Zod, Material UI, Lucide, Recharts, MSW, ESLint, Prettier, Vitest.

## Run

```bash
cd apps/web
npm install
copy .env.example .env.local
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Demo credentials

Development only. Password for every account: `Demo@123`

| Role | Email |
| --- | --- |
| Platform Admin | platform.admin@example.com |
| School Admin | school.admin@example.com |
| Principal | principal@example.com |
| Teacher | teacher@example.com |
| Content Author | author@example.com |
| Content Reviewer | reviewer@example.com |

Mock authentication is enabled only when `VITE_ENABLE_MOCK_API=true` and the app is running in development. Production builds do not start the mock worker.

## Environment

- `VITE_API_BASE_URL`
- `VITE_APP_NAME`
- `VITE_ENABLE_MOCK_API`

## Architecture

- JSON seed data lives in `src/mocks/data`
- The mock repository persists changes in `localStorage` under `edulearn.mock.db.v1`
- Session identity is kept in `sessionStorage` as a user id only
- RTK Query talks to `/api/*`
- Navigation is generated from `src/config/navigation.config.ts`

Use **Reset demo data** in the profile menu to restore the JSON seed.

## Role and permission matrix

| Permission | Platform Admin | School Admin | Principal | Teacher | Author | Reviewer |
| --- | --- | --- | --- | --- | --- | --- |
| Dashboard | Yes | Yes | Yes | Yes | Yes | Yes |
| Schools create/update | Yes | Update own school | No | No | No | No |
| Users, pupils, classes | Yes | Yes | View | Assigned classes | No | No |
| Content create/edit | Yes | Yes | No | No | Yes | No |
| Content review/approve/publish | Yes | No | No | No | No | Yes |
| Approvals | Yes | No | Yes | No | No | No |
| Reports | Yes | Yes | Yes | No | No | No |

Authors cannot approve their own content.

## Screen to route mapping

| Reference screen | Route |
| --- | --- |
| Sign in | `/auth/sign-in` |
| Forgot password | `/auth/forgot-password` |
| Platform dashboard | `/platform-admin/dashboard` |
| Schools & licences | `/platform-admin/schools` |
| AI governance | `/platform-admin/ai-governance` |
| School dashboard | `/school-admin/dashboard` |
| Schools, classes & enrolment | `/school-admin/classes` |
| Pupil profile | `/school-admin/students` |
| Users & roles | `/school-admin/users` |
| Curriculum, studio, media, catalogue | `/school-admin/curriculum`, `/content-studio`, `/media`, `/catalog` |
| Calendar, timetable, teachers, labs, fees, sponsors, surveys | `/school-admin/...` |
| Principal dashboard, class detail, approvals | `/principal/...` |
| Teacher dashboard, classroom, attendance, assessments | `/teacher/...` |
| Content dashboard, studio, review queue | `/content-management/...` |

## Assumptions

- The reference has no dedicated reset-password form after the email link, so a reset page was added for the mock workflow.
- Remember Me is not in the reference sign-in screen and was not added.
- Pupil picture/PIN login is out of scope because the Student role is excluded.
- Translator, technician, student, parent, and sponsor portals are out of scope.
- Shared pages that showed the School Admin sidebar in the HTML demo now use the signed-in user's navigation.
- 2FA and Google/Microsoft SSO are mentioned in the reference copy only; they are not implemented.
- Full screen translation is deferred; the language switch still updates document direction for Arabic.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run test` | Vitest |
| `npm run typecheck` | TypeScript |
