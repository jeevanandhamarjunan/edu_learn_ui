import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Button } from '@/components/common/Button'

describe('Button', () => {
  it('renders its label and handles clicks', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()

    render(<Button onClick={onClick}>Save</Button>)

    const button = screen.getByRole('button', { name: 'Save' })
    await user.click(button)

    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('disables interaction while loading', () => {
    render(
      <Button isLoading onClick={() => undefined}>
        Save
      </Button>,
    )

    expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled()
  })
})
