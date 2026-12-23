import type { InputHTMLAttributes } from 'react'
import { cn } from '@/utils/cn'
import styles from './Input.module.css'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean
}

export function Input({ invalid = false, className, ...props }: InputProps) {
  return (
    <input
      className={cn(styles.input, invalid && styles.invalid, className)}
      aria-invalid={invalid || undefined}
      {...props}
    />
  )
}
