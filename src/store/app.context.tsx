import { createContext, useContext, useReducer, type ReactNode } from 'react'

// ─── State ────────────────────────────────────────────────────────────────────

type AppState = {
  theme: 'light' | 'dark'
}

const initialState: AppState = {
  theme: 'light',
}

// ─── Actions ──────────────────────────────────────────────────────────────────

type AppAction = { type: 'SET_THEME'; payload: AppState['theme'] }

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_THEME':
      return { ...state, theme: action.payload }
    default:
      return state
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────

type AppContextValue = {
  state: AppState
  dispatch: React.Dispatch<AppAction>
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState)
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useAppStore() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useAppStore deve ser usado dentro de <AppProvider>')
  return ctx
}
