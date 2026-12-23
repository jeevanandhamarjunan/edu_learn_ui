import { Link } from 'react-router'
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { DataTable } from '@/components/common/DataTable'
import { PageHeader } from '@/components/common/PageHeader'
import { StatusBadge } from '@/components/common/StatusBadge'
import { useAuth } from '@/hooks/useAuth'
import { useDashboardQuery } from '@/services/api/baseApi'

export function DashboardPage({
  crumb,
  title,
  badge,
  action,
}: {
  crumb: string
  title: string
  badge: string
  action?: { label: string; to: string }
}) {
  const { user } = useAuth()
  const query = useDashboardQuery(user?.role ?? 'school')

  if (query.isLoading) return <div className="note">Loading dashboard…</div>
  if (query.isError || !query.data) return <div className="note warn">Unable to load dashboard.</div>

  const data = query.data
  const role = user?.role
  const heading = role === 'TEACHER' ? `Good morning, ${user?.name.split(' ')[0]}` : title
  const kpis =
    role === 'CONTENT_AUTHOR' || role === 'CONTENT_REVIEWER'
      ? [
          ['My drafts', data.drafts],
          ['Waiting for review', data.pendingReviews],
          ['Published', data.publishedLessons],
          ['Rejected', data.rejected],
        ]
      : role === 'TEACHER'
        ? [
            ['Lessons on timetable', data.timetableToday.length],
            ['Pupils at risk', data.atRiskCount],
            ['Attendance (my classes)', `${data.attendanceRate}%`],
            ['Average score', `${data.averageScore}%`],
          ]
        : role === 'PRINCIPAL'
          ? [
              ['School attendance', `${data.attendanceRate}%`],
              ['Classes behind', data.classesBehindCount],
              ['Average score', `${data.averageScore}%`],
              ['Pupils at risk', data.atRiskCount],
            ]
          : role === 'PLATFORM_ADMIN'
            ? [
                ['Schools / labs', data.schools],
                ['Active learners', data.students],
                ['Published lessons', data.publishedLessons],
                ['Attendance', `${data.attendanceRate}%`],
              ]
            : [
                ['Enrolled pupils', data.students],
                ['Attendance this week', `${data.attendanceRate}%`],
                ['Classes behind', data.classesBehindCount],
                ['Average quiz score', `${data.averageScore}%`],
              ]

  return (
    <>
      <PageHeader
        crumb={crumb}
        title={heading}
        badge={badge}
        actions={
          action && role !== 'CONTENT_REVIEWER' ? (
            <Link className="btn pri" to={action.to}>
              {action.label}
            </Link>
          ) : null
        }
      />
      <div className="grid g4">
        {kpis.map(([label, value]) => (
          <div className="card kpi" key={String(label)}>
            <span className="l">{label}</span>
            <span className="v">{value}</span>
          </div>
        ))}
      </div>
      <div className="grid g32 mt">
        <div className="card">
          <div className="card-h">
            <h3>
              {role === 'PLATFORM_ADMIN'
                ? 'Schools'
                : role === 'CONTENT_AUTHOR' || role === 'CONTENT_REVIEWER'
                  ? 'My lessons'
                  : role === 'TEACHER'
                    ? "Today's syllabus"
                    : 'Classes behind schedule'}
            </h3>
          </div>
          {role === 'TEACHER' ? (
            <div className="list">
              {data.timetableToday.map((row) => (
                <div className="li" key={String(row.id)}>
                  <b style={{ width: 52 }}>{String(row.time)}</b>
                  <div className="grow">
                    <b>{String(row.className)}</b> · {String(row.subject)}
                    <div className="small muted">{String(row.room)}</div>
                  </div>
                  <Link className="btn sm pri" to="/teacher/classroom">
                    Start class
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <DataTable
              columns={
                role === 'PLATFORM_ADMIN'
                  ? [
                      { key: 'name', label: 'School' },
                      { key: 'country', label: 'Country' },
                      { key: 'learners', label: 'Learners' },
                      { key: 'edition', label: 'Licence' },
                      { key: 'status', label: 'Status' },
                    ]
                  : role === 'CONTENT_AUTHOR' || role === 'CONTENT_REVIEWER'
                    ? [
                        { key: 'title', label: 'Lesson' },
                        { key: 'language', label: 'Language' },
                        {
                          key: 'status',
                          label: 'Status',
                          render: (row) => <StatusBadge value={String(row.status)} />,
                        },
                      ]
                    : [
                        { key: 'name', label: 'Class' },
                        { key: 'track', label: 'Track' },
                        { key: 'behindLessons', label: 'Behind' },
                      ]
              }
              rows={
                role === 'PLATFORM_ADMIN'
                  ? data.schoolsTable
                  : role === 'CONTENT_AUTHOR' || role === 'CONTENT_REVIEWER'
                    ? data.contentTable
                    : data.classesBehind
              }
            />
          )}
        </div>
        <div className="card">
          <div className="card-h">
            <h3>{role === 'TEACHER' ? 'Alerts' : 'Weekly lab usage'}</h3>
          </div>
          {role === 'TEACHER' ? (
            <div className="list">
              <div className="li">
                <div className="grow">{data.atRiskCount} pupils at risk in assigned classes</div>
              </div>
              <div className="li">
                <div className="grow">{data.pendingReviews} lessons waiting for review</div>
              </div>
            </div>
          ) : (
            <div style={{ height: 180 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.usage}>
                  <XAxis dataKey="day" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#2E6DA8" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
      <div className="card mt">
        <div className="card-h">
          <h3>At-risk pupils</h3>
        </div>
        <DataTable
          columns={[
            { key: 'firstName', label: 'First name' },
            { key: 'lastName', label: 'Last name' },
            { key: 'quizAverage', label: 'Quiz' },
            { key: 'attendanceRate', label: 'Attendance' },
          ]}
          rows={data.atRisk}
          empty="No at-risk pupils in the current scope."
        />
      </div>
    </>
  )
}
