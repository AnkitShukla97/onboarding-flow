import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { AuthState } from '../../types'
import { AUTH_KEY, loadFromStorage, saveToStorage } from '../../utils/localStorage'

const initialState: AuthState = loadFromStorage<AuthState>(AUTH_KEY) ?? {
  isAuthenticated: false,
  username: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<string>) => {
      state.isAuthenticated = true
      state.username = action.payload
      saveToStorage(AUTH_KEY, state)
    },
    logout: (state) => {
      state.isAuthenticated = false
      state.username = null
      saveToStorage(AUTH_KEY, state)
    },
  },
})

export const { login, logout } = authSlice.actions
export default authSlice.reducer
