# EduLearn Web Validation Report

Date: 2026-12-23

## Commands

| Check | Command | Result |
| --- | --- | --- |
| TypeScript | `npm run typecheck` | Passed |
| Lint | `npm run lint` | 0 errors, 16 react-refresh warnings in `AppRouter.tsx` |
| Tests | `npm run test` | 10 files, 16 tests passed |
| Production build | `npm run build` | Passed |
| Dev server | `npm run dev` | `http://localhost:5173/` |

## Runtime checks

| Check | Result |
| --- | --- |
| Sign in page | Reference auth layout, validation, password toggle, forgot-password link |
| Platform admin login | Redirected to `/platform-admin/dashboard` with live counts |
| Schools create | Created `Hope Valley Academy`; mock store persisted 11 schools |
| School admin login | Dashboard and pupils table loaded; header search returned pupils and classes |
| Principal | Dashboard KPIs and approvals page loaded |
| Teacher | Dashboard, assigned-class attendance (7 pupils), blocked from school admin |
| Content author | Studio loaded; review queue redirected to unauthorized |
| Content reviewer | Review queue loaded; studio redirected to unauthorized |
| Forgot password | Generic success message shown |
| Unknown route | Page not found |
| Mock API | MSW worker registered at `/mockServiceWorker.js` |

## Notes

- Mock authentication is development-only and stores only the user id in sessionStorage.
- Demo password `Demo@123` lives only in the mock handlers.
- Production builds set `VITE_ENABLE_MOCK_API=false`.
