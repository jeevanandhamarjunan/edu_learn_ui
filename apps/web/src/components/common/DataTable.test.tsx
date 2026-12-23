import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DataTable } from '@/components/common/DataTable'

describe('DataTable', () => {
  it('shows an empty state when there are no rows', () => {
    render(<DataTable columns={[{ key: 'name', label: 'Name' }]} rows={[]} />)
    expect(screen.getByText('No records found.')).toBeInTheDocument()
  })

  it('renders row values', () => {
    render(
      <DataTable
        columns={[{ key: 'name', label: 'Name' }]}
        rows={[{ id: '1', name: 'Demo Primary School' }]}
      />,
    )
    expect(screen.getByText('Demo Primary School')).toBeInTheDocument()
  })
})
