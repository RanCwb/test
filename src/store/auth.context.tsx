import { createContext, useContext, useState, type ReactNode } from 'react'

// Credenciais estáticas para demo
const STATIC_USER = { username: 'admin', password: 'admin123' }

type User = { username: string }

type AuthContextValue = {
  user: User | null
  login: (username: string, password: string) => boolean
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  function login(username: string, password: string): boolean {
    if (username === STATIC_USER.username && password === STATIC_USER.password) {
      setUser({ username })
      return true
    }
    return false
  }

  function logout() {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth deve ser usado dentro de <AuthProvider>')
  return ctx
}
