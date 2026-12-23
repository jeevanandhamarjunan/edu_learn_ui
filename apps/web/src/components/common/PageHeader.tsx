import type { ReactNode } from 'react'

export function PageHeader({
  crumb,
  title,
  badge,
  actions,
}: {
  crumb: string
  title: string
  badge?: string
  actions?: ReactNode
}) {
  return (
    <div className="page-head">
      <div>
        <div className="crumb">{crumb}</div>
        <h1>{title}</h1>
      </div>
      {badge ? <span className="badge b-grey">{badge}</span> : null}
      {actions ? <div className="actions">{actions}</div> : null}
    </div>
  )
}
