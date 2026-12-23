import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { SessionUser } from '@/mocks/types'

interface AuthState {
  user: SessionUser | null
  status: 'unknown' | 'authenticated' | 'anonymous'
}

const initialState: AuthState = {
  user: null,
  status: 'unknown',
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<SessionUser | null>) {
      state.user = action.payload
      state.status = action.payload ? 'authenticated' : 'anonymous'
    },
  },
})

export const { setUser } = authSlice.actions
export const authReducer = authSlice.reducer
