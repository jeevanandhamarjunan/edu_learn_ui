import { useState } from 'react'
import { Link } from 'react-router'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { ROUTES } from '@/constants/routes'
import { useForgotPasswordMutation } from '@/services/api/baseApi'

const schema = z.object({
  email: z.string().email('Enter a valid email address'),
})

export function ForgotPasswordPage() {
  const [message, setMessage] = useState('')
  const [forgotPassword, { isLoading }] = useForgotPasswordMutation()
  const form = useForm<{ email: string }>({
    resolver: zodResolver(schema),
    defaultValues: { email: '' },
  })

  return (
    <>
      <h2>Reset password</h2>
      <form
        onSubmit={form.handleSubmit(async (values) => {
          try {
            const result = await forgotPassword(values).unwrap()
            setMessage(result.message)
          } catch {
            setMessage('The reset request could not be sent. Try again.')
          }
        })}
      >
        <div className="field">
          <label htmlFor="reset-email">Email or phone</label>
          <input id="reset-email" className="in" placeholder="name@school.org" {...form.register('email')} />
          {form.formState.errors.email ? (
            <span className="small" style={{ color: 'var(--bad)' }}>
              {form.formState.errors.email.message}
            </span>
          ) : null}
        </div>
        <button className="btn pri" type="submit" disabled={isLoading}>
          {isLoading ? 'Sending…' : 'Send reset link'}
        </button>
      </form>
      {message ? <div className="note mt">{message}</div> : null}
      <div className="note mt small">
        For security, the link expires in 30 minutes. Staff accounts also need the 2FA code.
      </div>
      <p className="small mt">
        <Link to={ROUTES.signIn}>← Back to sign in</Link>
        {' · '}
        <Link to={ROUTES.resetPassword}>Enter a new password</Link>
      </p>
    </>
  )
}
