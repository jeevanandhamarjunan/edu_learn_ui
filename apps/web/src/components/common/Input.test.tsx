import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Input } from '@/components/common/Input'

describe('Input', () => {
  it('renders an accessible text field', () => {
    render(<Input aria-label="Email" defaultValue="learner@example.com" />)

    expect(screen.getByLabelText('Email')).toHaveValue('learner@example.com')
  })
})
