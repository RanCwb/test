import type { ReactNode } from 'react'
import { APP_NAME } from '../constants'

interface AppLayoutProps {
  children: ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="app-layout">
      <header className="app-header">
        <h1>{APP_NAME}</h1>
      </header>
      <main className="app-main">{children}</main>
      <footer className="app-footer">
        <p>&copy; {new Date().getFullYear()} {APP_NAME}</p>
      </footer>
    </div>
  )
}
