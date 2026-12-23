# EduLearn Web Application

Frontend foundation for the EduLearn LMS and TMS platform.

This package contains the React web application scaffold created for milestone **M00.01 - Web Application Scaffolding**. It establishes the project structure, routing, API client, localization, UI primitives, and quality tooling that later modules will build on.

## Stack

- React 19 and TypeScript
- Vite
- React Router
- Axios and TanStack Query
- React Hook Form and Zod
- i18next
- ESLint, Prettier, and Vitest

## Getting started

```bash
cd apps/web
npm install
copy .env.example .env.local
npm run dev
```

The development server runs at [http://localhost:5173](http://localhost:5173).

## Scripts

| Command              | Purpose                                  |
| -------------------- | ---------------------------------------- |
| `npm run dev`        | Start the Vite development server        |
| `npm run build`      | Type-check and create a production build |
| `npm run preview`    | Preview the production build             |
| `npm run lint`       | Run ESLint                               |
| `npm run format`     | Format files with Prettier               |
| `npm run typecheck`  | Run the TypeScript project build         |
| `npm run test`       | Run Vitest once                          |
| `npm run test:watch` | Run Vitest in watch mode                 |

## Environment

Copy `.env.example` and set public frontend values only:

- `VITE_API_BASE_URL` - API base URL, for example `http://localhost:8080/api`
- `VITE_APP_NAME` - Application display name

Do not put backend secrets, API keys, or database credentials in any `VITE_` variable. Vite exposes these values to the browser.

Development and production defaults live in `.env.development` and `.env.production`.

## Architecture

The application uses a feature-based structure:

```text
src/
  assets/          Static assets imported by the app
  components/      Shared UI, form, and layout components
  features/        Feature modules, starting with health status
  pages/           Route-level screens
  layouts/         Public and protected layout shells
  routes/          Central route configuration
  hooks/           Reusable hooks
  services/api/    Axios client, interceptors, and health check
  providers/       Query, UI config, and error boundary
  localization/    i18next setup and locale files
  styles/          Tokens, reset, and global layout styles
```

Path alias `@/` maps to `src/`.

## Routing

- `/` public welcome page
- `/app` protected workspace placeholder
- `*` 404 page

`ProtectedRoute` currently renders its children. Authentication and authorization are intentionally deferred.

## API

`src/services/api/client.ts` creates a shared Axios instance with:

- environment-based base URL
- 15 second timeout
- request and response interceptors
- centralized, user-safe error handling

TanStack Query manages server state. The health-check service calls `GET {VITE_API_BASE_URL}/health`. If the backend is unavailable, the home page shows a safe error state.

## Localization

Supported languages:

- English (`en`) fallback
- Kiswahili (`sw`)
- Gujarati (`gu`)
- Arabic (`ar`) with RTL document direction

Full localization is planned for M01.

## Scope

This milestone does not include login, user management, dashboards, course management, or other business modules.
