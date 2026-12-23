import { useMemo, useState } from 'react'

export function usePagination(total: number, pageSize = 8) {
  const [page, setPage] = useState(1)
  const pages = Math.max(1, Math.ceil(total / pageSize))
  const safePage = Math.min(page, pages)
  return useMemo(
    () => ({ page: safePage, pages, pageSize, setPage }),
    [safePage, pages, pageSize],
  )
}
