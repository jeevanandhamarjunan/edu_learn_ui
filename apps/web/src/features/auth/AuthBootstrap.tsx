import { useEffect, type ReactNode } from 'react'
import { useAppDispatch } from '@/app/hooks'
import { setUser } from '@/features/auth/auth.slice'
import { useMeQuery } from '@/services/api/baseApi'
import { readSessionId } from '@/services/session.service'

export function AuthBootstrap({ children }: { children: ReactNode }) {
  const dispatch = useAppDispatch()
  const sessionId = readSessionId()
  const me = useMeQuery(undefined, { skip: !sessionId })

  useEffect(() => {
    if (!sessionId) {
      dispatch(setUser(null))
      return
    }
    if (me.data?.user) dispatch(setUser(me.data.user))
    if (me.isError) dispatch(setUser(null))
  }, [dispatch, me.data, me.isError, sessionId])

  return children
}
