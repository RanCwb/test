import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../store/auth.context'
import styles from './DashboardPage.module.css'

const STATS = [
  { label: 'Prompts enviados', value: '128' },
  { label: 'Respostas geradas', value: '124' },
  { label: 'Taxa de sucesso', value: '96%' },
]

export function DashboardPage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <h2 className={styles.logo}>AI Prompt</h2>
        <nav className={styles.nav}>
          <span className={styles.navItemActive}>Dashboard</span>
          <span className={styles.navItem}>Prompts</span>
          <span className={styles.navItem}>Histórico</span>
          <span className={styles.navItem}>Configurações</span>
        </nav>
        <button className={styles.logoutBtn} onClick={handleLogout}>
          Sair
        </button>
      </aside>

      <main className={styles.main}>
        <header className={styles.header}>
          <h1>Dashboard</h1>
          <span className={styles.user}>Olá, {user?.username}</span>
        </header>

        <section className={styles.stats}>
          {STATS.map((s) => (
            <div key={s.label} className={styles.statCard}>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </section>

        <section className={styles.panel}>
          <h2>Atividade recente</h2>
          <p className={styles.empty}>Nenhuma atividade ainda.</p>
        </section>
      </main>
    </div>
  )
}
