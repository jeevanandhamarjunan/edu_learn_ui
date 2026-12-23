export const ROUTES = {
  home: '/',
  workspace: '/app',
} as const

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES]
