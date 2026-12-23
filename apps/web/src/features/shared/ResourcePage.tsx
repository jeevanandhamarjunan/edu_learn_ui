import { useMemo, useState } from 'react'
import { ConfirmDialog } from '@/components/common/ConfirmDialog'
import { DataTable, type Column } from '@/components/common/DataTable'
import { PageHeader } from '@/components/common/PageHeader'
import { useDebounce } from '@/hooks/useDebounce'
import { usePermission } from '@/hooks/usePermission'
import type { Permission } from '@/constants/permissions'
import {
  useCreateRecordMutation,
  useDeleteRecordMutation,
  useListQuery,
  useUpdateRecordMutation,
} from '@/services/api/baseApi'

export function ResourcePage({
  crumb,
  title,
  badge,
  collection,
  columns,
  createPermission,
  createFields,
  defaults,
}: {
  crumb: string
  title: string
  badge?: string
  collection: string
  columns: Column[]
  createPermission?: Permission
  createFields?: { name: string; label: string }[]
  defaults?: Record<string, string>
}) {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [editing, setEditing] = useState<Record<string, unknown> | null>(null)
  const [form, setForm] = useState<Record<string, string>>(defaults ?? {})
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [notice, setNotice] = useState('')
  const debounced = useDebounce(search)
  const { can } = usePermission()
  const query = useListQuery({ collection, search: debounced, page, pageSize: 8 })
  const [createRecord, createState] = useCreateRecordMutation()
  const [updateRecord] = useUpdateRecordMutation()
  const [deleteRecord] = useDeleteRecordMutation()
  const canCreate = createPermission ? can(createPermission) : false

  const actionColumns = useMemo<Column[]>(
    () => [
      ...columns,
      {
        key: 'actions',
        label: 'Action',
        render: (row) => (
          <div className="flex">
            <button className="btn sm" type="button" onClick={() => setEditing(row)}>
              Open
            </button>
            {canCreate ? (
              <button className="btn sm" type="button" onClick={() => setDeleteId(String(row.id))}>
                Delete
              </button>
            ) : null}
          </div>
        ),
      },
    ],
    [canCreate, columns],
  )

  return (
    <>
      <PageHeader crumb={crumb} title={title} badge={badge} />
      {notice ? <div className="note mb">{notice}</div> : null}
      <div className="flex mb">
        <input
          className="in"
          style={{ maxWidth: 280 }}
          placeholder="Search"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value)
            setPage(1)
          }}
        />
      </div>
      {query.isLoading ? <div className="note">Loading…</div> : null}
      {query.isError ? <div className="note warn">Unable to load records.</div> : null}
      {query.data ? <DataTable columns={actionColumns} rows={query.data.items} /> : null}
      <div className="flex mt">
        <button className="btn sm" type="button" disabled={page <= 1} onClick={() => setPage((value) => value - 1)}>
          Previous
        </button>
        <span className="small muted">
          Page {page} · {query.data?.total ?? 0} records
        </span>
        <button
          className="btn sm"
          type="button"
          disabled={!query.data || page * 8 >= query.data.total}
          onClick={() => setPage((value) => value + 1)}
        >
          Next
        </button>
      </div>
      {canCreate && createFields ? (
        <div className="card mt">
          <h3>Create {title.toLowerCase()}</h3>
          {createFields.map((field) => (
            <div className="field" key={field.name}>
              <label htmlFor={field.name}>{field.label}</label>
              <input
                id={field.name}
                className="in"
                value={form[field.name] ?? ''}
                onChange={(event) => setForm((current) => ({ ...current, [field.name]: event.target.value }))}
              />
            </div>
          ))}
          <button
            className="btn pri"
            type="button"
            disabled={createState.isLoading}
            onClick={async () => {
              const missing = (createFields ?? []).filter((field) => !String(form[field.name] ?? '').trim())
              if (missing.length) {
                setNotice(`Enter ${missing.map((field) => field.label.toLowerCase()).join(', ')}.`)
                return
              }
              try {
                await createRecord({ collection, body: form }).unwrap()
                setNotice('Record created.')
                setForm(defaults ?? {})
              } catch {
                setNotice('The record could not be saved. Check for duplicates or missing permissions.')
              }
            }}
          >
            Save
          </button>
        </div>
      ) : null}
      {editing ? (
        <div className="card mt">
          <h3>Details</h3>
          {(createFields ?? columns.filter((column) => column.key !== 'actions')).map((field) => {
            const key = 'name' in field ? field.name : field.key
            return (
              <div className="field" key={key}>
                <label htmlFor={`edit-${key}`}>{field.label}</label>
                <input
                  id={`edit-${key}`}
                  className="in"
                  value={String(editing[key] ?? '')}
                  disabled={!canCreate}
                  onChange={(event) =>
                    setEditing((current) => (current ? { ...current, [key]: event.target.value } : current))
                  }
                />
              </div>
            )
          })}
          {canCreate ? (
            <button
              className="btn pri"
              type="button"
              onClick={async () => {
                await updateRecord({
                  collection,
                  id: String(editing.id),
                  body: editing,
                }).unwrap()
                setNotice('Record updated.')
                setEditing(null)
              }}
            >
              Save changes
            </button>
          ) : null}
        </div>
      ) : null}
      <ConfirmDialog
        open={Boolean(deleteId)}
        title="Delete record"
        message="This removes the record from the demonstration data store."
        onCancel={() => setDeleteId(null)}
        onConfirm={async () => {
          if (!deleteId) return
          await deleteRecord({ collection, id: deleteId }).unwrap()
          setDeleteId(null)
          setNotice('Record deleted.')
        }}
      />
    </>
  )
}
