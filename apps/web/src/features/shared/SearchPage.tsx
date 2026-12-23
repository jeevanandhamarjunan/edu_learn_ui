import { Link, useSearchParams } from 'react-router'
import { PageHeader } from '@/components/common/PageHeader'
import { useSearchQuery } from '@/services/api/baseApi'

export function SearchPage() {
  const [params] = useSearchParams()
  const queryText = params.get('q') ?? ''
  const query = useSearchQuery(queryText, { skip: queryText.trim().length < 2 })

  return (
    <>
      <PageHeader crumb="Search" title="Search results" />
      {queryText.trim().length < 2 ? (
        <div className="note">Type at least two characters in the header search.</div>
      ) : query.isLoading ? (
        <div className="note">Searching…</div>
      ) : query.isError ? (
        <div className="note warn">Search is unavailable.</div>
      ) : query.data?.items.length ? (
        <div className="list">
          {query.data.items.map((item) => (
            <Link className="li" key={`${item.type}-${item.id}`} to={item.path}>
              <span className="badge b-grey">{item.type}</span>
              <div className="grow">
                <b>{item.label}</b>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="note">No matches for “{queryText}”.</div>
      )}
    </>
  )
}
