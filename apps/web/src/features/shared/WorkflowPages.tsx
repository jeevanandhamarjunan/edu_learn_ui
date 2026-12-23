import { useState } from 'react'
import { DataTable } from '@/components/common/DataTable'
import { PageHeader } from '@/components/common/PageHeader'
import { StatusBadge } from '@/components/common/StatusBadge'
import { useAuth } from '@/hooks/useAuth'
import { usePermission } from '@/hooks/usePermission'
import { Permission } from '@/constants/permissions'
import {
  useContentActionMutation,
  useCreateRecordMutation,
  useDecideApprovalMutation,
  useListQuery,
  useMarkNotificationReadMutation,
  useSaveAttendanceMutation,
  useSaveSettingsMutation,
  useSettingsQuery,
  useAiGovernanceQuery,
  useUpdateProfileMutation,
} from '@/services/api/baseApi'
import { useAppDispatch } from '@/app/hooks'
import { setUser } from '@/features/auth/auth.slice'

export function ContentWorkflowPage({ mode }: { mode: 'library' | 'reviews' | 'studio' }) {
  const query = useListQuery({ collection: 'content', pageSize: 12 })
  const [action] = useContentActionMutation()
  const [createRecord, createState] = useCreateRecordMutation()
  const [createNote, setCreateNote] = useState('')
  const [titleDraft, setTitleDraft] = useState('')
  const [rejectId, setRejectId] = useState<string | null>(null)
  const [comments, setComments] = useState('')
  const { can } = usePermission()
  const { user } = useAuth()
  const title = mode === 'reviews' ? 'Review Queue' : mode === 'studio' ? 'Content Studio' : 'Content Library'
  const rows = (query.data?.items ?? []).filter((row) =>
    mode === 'reviews' ? row.status === 'PENDING_REVIEW' : true,
  )

  return (
    <>
      <PageHeader crumb="Content" title={title} badge="LMS-02 · LMS-03" />
      {createNote ? <div className="note mb">{createNote}</div> : null}
      {query.data ? (
        <DataTable
          columns={[
            { key: 'title', label: 'Item' },
            { key: 'type', label: 'Type' },
            { key: 'language', label: 'Language' },
            { key: 'status', label: 'Status', render: (row) => <StatusBadge value={String(row.status)} /> },
            {
              key: 'actions',
              label: 'Action',
              render: (row) => (
                <div className="flex">
                  {can(Permission.EDIT_CONTENT) && row.status !== 'PUBLISHED' ? (
                    <button
                      className="btn sm"
                      type="button"
                      onClick={() => {
                        void action({ id: String(row.id), action: 'submit' })
                        setCreateNote('Submitted for review.')
                      }}
                    >
                      Send to review
                    </button>
                  ) : null}
                  {can(Permission.APPROVE_CONTENT) ? (
                    <>
                      <button
                        className="btn sm ok"
                        type="button"
                        onClick={() => {
                          void action({ id: String(row.id), action: 'approve' })
                          setCreateNote('Content approved.')
                        }}
                      >
                        Approve
                      </button>
                      <button className="btn sm" type="button" onClick={() => setRejectId(String(row.id))}>
                        Reject
                      </button>
                    </>
                  ) : null}
                  {can(Permission.PUBLISH_CONTENT) ? (
                    <button
                      className="btn sm pri"
                      type="button"
                      onClick={() => {
                        void action({ id: String(row.id), action: 'publish' })
                        setCreateNote('Publish requested.')
                      }}
                    >
                      Publish
                    </button>
                  ) : null}
                </div>
              ),
            },
          ]}
          rows={rows}
        />
      ) : (
        <div className="note">Loading content…</div>
      )}
      {mode === 'studio' && can(Permission.CREATE_CONTENT) ? (
        <div className="card mt">
          <h3>New lesson draft</h3>
          <div className="field">
            <label htmlFor="draft-title">Title</label>
            <input
              id="draft-title"
              className="in"
              value={titleDraft}
              onChange={(event) => setTitleDraft(event.target.value)}
            />
          </div>
          <button
            className="btn pri"
            type="button"
            disabled={createState.isLoading}
            onClick={async () => {
              if (!titleDraft.trim()) {
                setCreateNote('Enter a lesson title.')
                return
              }
              await createRecord({
                collection: 'content',
                body: {
                  title: titleDraft.trim(),
                  description: titleDraft.trim(),
                  type: 'Lesson text',
                  language: 'EN',
                  status: 'DRAFT',
                  authorId: user?.id,
                  version: 1,
                },
              }).unwrap()
              setTitleDraft('')
              setCreateNote('Draft created.')
            }}
          >
            Create draft
          </button>
        </div>
      ) : null}
      {rejectId ? (
        <div className="card mt">
          <h3>Rejection comments</h3>
          <div className="field">
            <label htmlFor="reject-comments">Comments</label>
            <textarea
              id="reject-comments"
              className="in"
              value={comments}
              onChange={(event) => setComments(event.target.value)}
            />
          </div>
          <div className="flex">
            <button className="btn" type="button" onClick={() => setRejectId(null)}>
              Cancel
            </button>
            <button
              className="btn pri"
              type="button"
              onClick={async () => {
                if (!comments.trim()) {
                  setCreateNote('Rejection comments are required.')
                  return
                }
                await action({ id: rejectId, action: 'reject', comments }).unwrap()
                setCreateNote('Content rejected with comments.')
                setRejectId(null)
                setComments('')
              }}
            >
              Reject
            </button>
          </div>
        </div>
      ) : null}
    </>
  )
}

export function ApprovalsPage() {
  const query = useListQuery({ collection: 'approvals', pageSize: 10 })
  const [decide] = useDecideApprovalMutation()
  return (
    <>
      <PageHeader crumb="School" title="Approvals" badge="SH-06 · TMS-03" />
      {query.data ? (
        <DataTable
          columns={[
            { key: 'request', label: 'Request' },
            { key: 'from', label: 'From' },
            { key: 'details', label: 'Details' },
            { key: 'submitted', label: 'Submitted' },
            { key: 'status', label: 'Status' },
            {
              key: 'actions',
              label: 'Decision',
              render: (row) => (
                <div className="flex">
                  <button className="btn sm ok" type="button" onClick={() => void decide({ id: String(row.id), decision: 'approve' })}>
                    Approve
                  </button>
                  <button className="btn sm" type="button" onClick={() => void decide({ id: String(row.id), decision: 'reject' })}>
                    Reject
                  </button>
                </div>
              ),
            },
          ]}
          rows={query.data.items}
        />
      ) : (
        <div className="note">Loading approvals…</div>
      )}
    </>
  )
}

export function AttendancePage() {
  const students = useListQuery({ collection: 'students', pageSize: 12 })
  const [saveAttendance, saveState] = useSaveAttendanceMutation()
  const [marks, setMarks] = useState<Record<string, string>>({})
  const [saved, setSaved] = useState('')
  return (
    <>
      <PageHeader crumb="Teaching" title="Attendance" badge="TMS-06" />
      <div className="seats">
        {students.data?.items.map((student) => {
          const status = marks[String(student.id)] ?? 'ABSENT'
          return (
            <div className="seat" key={String(student.id)}>
              <b>
                {String(student.firstName)} {String(student.lastName)}
              </b>
              <div className="st">{status}</div>
              <div className="flex mt">
                {['PRESENT', 'ABSENT', 'LATE'].map((value) => (
                  <button
                    className={`btn sm ${status === value ? 'pri' : ''}`}
                    key={value}
                    type="button"
                    onClick={() => setMarks((current) => ({ ...current, [String(student.id)]: value }))}
                  >
                    {value[0]}
                    {value.slice(1).toLowerCase()}
                  </button>
                ))}
              </div>
            </div>
          )
        })}
      </div>
      <button
        className="btn pri mt"
        type="button"
        disabled={saveState.isLoading}
        onClick={async () => {
          const records = (students.data?.items ?? []).map((student) => ({
            studentId: String(student.id),
            classId: String(student.classId),
            status: marks[String(student.id)] ?? 'ABSENT',
          }))
          const result = await saveAttendance({ records }).unwrap()
          setSaved(`Saved attendance for ${result.saved} pupils.`)
        }}
      >
        Save attendance
      </button>
      {saved ? <div className="note mt">{saved}</div> : null}
    </>
  )
}

export function ClassroomPage() {
  const students = useListQuery({ collection: 'students', pageSize: 16 })
  const [paused, setPaused] = useState(false)
  return (
    <>
      <PageHeader
        crumb="Teaching"
        title="Classroom Mode"
        badge="LMS-05"
        actions={
          <button className="btn" type="button" onClick={() => setPaused((value) => !value)}>
            {paused ? 'Unlock lesson' : 'Pause screens'}
          </button>
        }
      />
      <div className="note mb">{paused ? 'Learner screens are paused.' : 'Live seats update as pupils progress.'}</div>
      <div className="seats">
        {students.data?.items.map((student) => {
          const atRisk = Boolean(student.atRisk)
          const lowScore = Number(student.quizAverage ?? 100) < 50
          const state = paused ? 'Paused' : atRisk ? 'Help' : lowScore ? 'Stuck' : 'On task'
          return (
            <div className={`seat ${atRisk ? 'help' : lowScore ? 'stuck' : 'done'}`} key={String(student.id)}>
              <b>
                {String(student.firstName)} {String(student.lastName)}
              </b>
              <div className="st">{state}</div>
            </div>
          )
        })}
      </div>
    </>
  )
}

export function SettingsPage() {
  const query = useSettingsQuery()
  const [save] = useSaveSettingsMutation()
  const [form, setForm] = useState<Record<string, string>>({})
  const values = { ...(query.data ?? {}), ...form }
  return (
    <>
      <PageHeader crumb="Insights" title="Settings, Languages & Safety" badge="SH-02 · SH-06" />
      <div className="card">
        {(
          [
            ['termStructure', 'Term structure'],
            ['periodLength', 'Period length (minutes)'],
            ['defaultPassMark', 'Default pass mark'],
            ['defaultLanguage', 'Default language'],
            ['branding', 'Branding'],
          ] as const
        ).map(([key, label]) => (
          <div className="field" key={key}>
            <label htmlFor={key}>{label}</label>
            <input
              id={key}
              className="in"
              value={String(values[key] ?? '')}
              onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))}
            />
          </div>
        ))}
        <button className="btn pri" type="button" onClick={() => void save(values)}>
          Save
        </button>
      </div>
    </>
  )
}

export function NotificationsPage() {
  const query = useListQuery({ collection: 'notifications', pageSize: 12 })
  const [markRead] = useMarkNotificationReadMutation()
  return (
    <>
      <PageHeader crumb="Communication" title="Notifications" badge="SH-03" />
      <div className="list">
        {query.data?.items.map((item) => (
          <div className="li" key={String(item.id)}>
            <div className="grow">
              <b>{String(item.title)}</b>
              <div className="small muted">{String(item.body)}</div>
            </div>
            {item.read ? <span className="badge b-grey">Read</span> : (
              <button className="btn sm" type="button" onClick={() => void markRead(String(item.id))}>
                Mark read
              </button>
            )}
          </div>
        ))}
      </div>
    </>
  )
}

export function ProfilePage() {
  const { user } = useAuth()
  const [name, setName] = useState(user?.name ?? '')
  const [updateProfile] = useUpdateProfileMutation()
  const dispatch = useAppDispatch()
  return (
    <>
      <PageHeader crumb="Account" title="My Profile & Preferences" badge="SH-01 · SH-03" />
      <div className="card">
        <div className="field">
          <label htmlFor="profile-name">Full name</label>
          <input id="profile-name" className="in" value={name} onChange={(event) => setName(event.target.value)} />
        </div>
        <p className="muted">{user?.email}</p>
        <button
          className="btn pri"
          type="button"
          onClick={async () => {
            const result = await updateProfile({ name }).unwrap()
            dispatch(setUser(result.user))
          }}
        >
          Save
        </button>
      </div>
    </>
  )
}

export function ReportsPage() {
  const query = useListQuery({ collection: 'reports', pageSize: 12 })
  return (
    <>
      <PageHeader crumb="Insights" title="Reports" badge="SH-05" />
      <div className="grid g3">
        {query.data?.items.map((report) => (
          <div className="card" key={String(report.id)}>
            <h3>{String(report.name)}</h3>
            <p className="muted">{String(report.category)}</p>
            <div className="flex">
              <button
                className="btn sm"
                type="button"
                onClick={() => downloadReport(String(report.name), 'pdf')}
              >
                PDF
              </button>
              <button
                className="btn sm"
                type="button"
                onClick={() => downloadReport(String(report.name), 'csv')}
              >
                Excel
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

function downloadReport(name: string, format: 'pdf' | 'csv') {
  const content =
    format === 'csv'
      ? `Report,Generated\n"${name}","${new Date().toISOString()}"\n`
      : `${name}\nGenerated ${new Date().toISOString()}\nDemonstration export from EduLearn.\n`
  const blob = new Blob([content], { type: format === 'csv' ? 'text/csv' : 'text/plain' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${name.replaceAll(' ', '-').toLowerCase()}.${format === 'csv' ? 'csv' : 'txt'}`
  link.click()
  URL.revokeObjectURL(url)
}

export function AiGovernancePage() {
  const query = useAiGovernanceQuery()
  const data = query.data ?? {}
  const providers = Array.isArray(data.providers) ? (data.providers as Record<string, unknown>[]) : []
  const events = Array.isArray(data.events) ? (data.events as Record<string, unknown>[]) : []
  return (
    <>
      <PageHeader crumb="Platform" title="AI Governance" badge="SH-04 · LMS-03/08" />
      {query.isLoading ? <div className="note">Loading governance data…</div> : null}
      <div className="grid g2">
        <div className="card">
          <h3>Providers</h3>
          <DataTable
            columns={[
              { key: 'name', label: 'Provider' },
              { key: 'model', label: 'Model' },
              { key: 'status', label: 'Status' },
            ]}
            rows={providers}
          />
        </div>
        <div className="card">
          <h3>Guardrail events</h3>
          <DataTable
            columns={[
              { key: 'type', label: 'Event' },
              { key: 'detail', label: 'Detail' },
              { key: 'severity', label: 'Severity' },
            ]}
            rows={events}
          />
        </div>
      </div>
      <div className="card mt">
        <p>Human review is required before AI-generated lessons can be published.</p>
      </div>
    </>
  )
}
