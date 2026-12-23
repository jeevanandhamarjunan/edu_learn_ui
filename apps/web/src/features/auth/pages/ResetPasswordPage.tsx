import { useState } from 'react'
import { Link } from 'react-router'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { ROUTES } from '@/constants/routes'
import { useResetPasswordMutation } from '@/services/api/baseApi'

const schema = z
  .object({
    email: z.string().email('Enter a valid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirm: z.string().min(8, 'Confirm the password'),
  })
  .refine((values) => values.password === values.confirm, {
    message: 'Passwords must match',
    path: ['confirm'],
  })

export function ResetPasswordPage() {
  const [message, setMessage] = useState('')
  const [resetPassword, { isLoading }] = useResetPasswordMutation()
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '', confirm: '' },
  })

  return (
    <>
      <h2>Set a new password</h2>
      <form
        onSubmit={form.handleSubmit(async (values) => {
          const result = await resetPassword({ email: values.email, password: values.password }).unwrap()
          setMessage(result.message)
        })}
      >
        <div className="field">
          <label htmlFor="new-email">Email</label>
          <input id="new-email" className="in" {...form.register('email')} />
        </div>
        <div className="field">
          <label htmlFor="new-password">New password</label>
          <input id="new-password" className="in" type="password" {...form.register('password')} />
        </div>
        <div className="field">
          <label htmlFor="confirm-password">Confirm password</label>
          <input id="confirm-password" className="in" type="password" {...form.register('confirm')} />
        </div>
        <button className="btn pri" type="submit" disabled={isLoading}>
          {isLoading ? 'Saving…' : 'Update password'}
        </button>
      </form>
      {message ? <div className="note mt">{message}</div> : null}
      <p className="small mt">
        <Link to={ROUTES.signIn}>← Back to sign in</Link>
      </p>
    </>
  )
}
