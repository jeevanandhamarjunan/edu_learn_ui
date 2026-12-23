import type { FormHTMLAttributes, ReactNode } from 'react'
import styles from './Form.module.css'

export interface FormProps extends FormHTMLAttributes<HTMLFormElement> {
  children: ReactNode
}

export function Form({ children, ...props }: FormProps) {
  return (
    <form className={styles.form} noValidate {...props}>
      {children}
    </form>
  )
}
