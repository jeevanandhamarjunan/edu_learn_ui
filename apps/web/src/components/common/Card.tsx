import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/utils/cn'
import styles from './Card.module.css'

export interface CardProps extends HTMLAttributes<HTMLElement> {
  title?: string
  children: ReactNode
}

export function Card({ title, children, className, ...props }: CardProps) {
  return (
    <section className={cn(styles.card, className)} {...props}>
      {title ? <h3 className={styles.title}>{title}</h3> : null}
      <div className={styles.body}>{children}</div>
    </section>
  )
}
