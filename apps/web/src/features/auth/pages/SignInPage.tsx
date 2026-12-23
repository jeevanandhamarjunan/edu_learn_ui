import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { ROLE_HOME, ROUTES } from '@/constants/routes'
import { useAppDispatch } from '@/app/hooks'
import { setUser } from '@/features/auth/auth.slice'
import { useLoginMutation } from '@/services/api/baseApi'
import { writeSessionId } from '@/services/session.service'

const schema = z.object({
  email: z.string().min(1, 'Email or username is required'),
  password: z.string().min(1, 'Password is required'),
})

type FormValues = z.infer<typeof schema>

export function SignInPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const [login, { isLoading }] = useLoginMutation()
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  })

  return (
    <>
      <h2>Sign in</h2>
      <p className="small muted">Staff accounts use two-factor authentication.</p>
      <form
        onSubmit={form.handleSubmit(async (values) => {
          setError('')
          try {
            const result = await login(values).unwrap()
            writeSessionId(result.user.id)
            dispatch(setUser(result.user))
            navigate(ROLE_HOME[result.user.role] ?? '/')
          } catch {
            setError('Invalid email or password.')
          }
        })}
      >
        <div className="field">
          <label htmlFor="email">Email or username</label>
          <input id="email" className="in" autoComplete="username" {...form.register('email')} />
          {form.formState.errors.email ? (
            <span className="small" style={{ color: 'var(--bad)' }}>
              {form.formState.errors.email.message}
            </span>
          ) : null}
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <div className="flex">
            <input
              id="password"
              className="in"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              {...form.register('password')}
            />
            <button className="btn sm" type="button" onClick={() => setShowPassword((value) => !value)}>
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          {form.formState.errors.password ? (
            <span className="small" style={{ color: 'var(--bad)' }}>
              {form.formState.errors.password.message}
            </span>
          ) : null}
        </div>
        {error ? <div className="note warn mb">{error}</div> : null}
        <div className="flex">
          <button className="btn pri" type="submit" disabled={isLoading}>
            {isLoading ? 'Signing in…' : 'Sign in'}
          </button>
          <Link to={ROUTES.forgotPassword}>Forgot password</Link>
        </div>
      </form>
      {import.meta.env.DEV ? (
        <p className="small muted mt">
          Demo accounts use password <b>Demo@123</b>. Example: platform.admin@example.com
        </p>
      ) : null}
    </>
  )
}
