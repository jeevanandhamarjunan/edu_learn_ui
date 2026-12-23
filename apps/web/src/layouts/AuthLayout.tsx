import { Outlet } from 'react-router'
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher'

export function AuthLayout() {
  return (
    <div className="auth">
      <div className="hero">
        <div className="brand" style={{ padding: 0 }}>
          <div className="logo">E</div>
          EduLearn
        </div>
        <div>
          <h1 style={{ color: '#fff', fontSize: 30 }}>
            Learn in your language.
            <br />
            Anytime, even offline.
          </h1>
          <p style={{ opacity: 0.85, maxWidth: 420 }}>
            Computer skills, coding, science and maths for every child – with audio, video and
            step-by-step help.
          </p>
        </div>
        <div className="flex small" style={{ opacity: 0.85 }}>
          English · Kiswahili · ગુજરાતી · العربية
        </div>
      </div>
      <div className="form">
        <div className="box">
          <div className="flex between mb">
            <span />
            <LanguageSwitcher />
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
