import type { ReactNode } from 'react'
import { StatusBadge } from '@/components/common/StatusBadge'

export interface Column {
  key: string
  label: string
  render?: (row: Record<string, unknown>) => ReactNode
}

export function DataTable({
  columns,
  rows,
  empty = 'No records found.',
}: {
  columns: Column[]
  rows: Record<string, unknown>[]
  empty?: string
}) {
  if (rows.length === 0) {
    return <div className="note">{empty}</div>
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key}>{column.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={String(row.id)}>
              {columns.map((column) => (
                <td key={column.key}>
                  {column.render
                    ? column.render(row)
                    : column.key === 'status'
                      ? <StatusBadge value={String(row.status ?? '')} />
                      : String(row[column.key] ?? '—')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
