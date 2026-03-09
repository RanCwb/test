import { useCallback } from 'react'
import { getMessage } from '../api'
import { Button } from '../components/ui'
import { useAsync } from '../hooks'
import styles from './HomePage.module.css'

export function HomePage() {
  const { data, loading, error, run } = useAsync(useCallback(getMessage, []))

  return (
    <main className={styles.container}>
      <section className={styles.hero}>
        <h1 className={styles.title}>AI Prompt App</h1>
        <p className={styles.subtitle}>
          Conecte-se à API e receba respostas inteligentes em segundos.
        </p>
        <Button onClick={run} loading={loading}>
          Chamar API
        </Button>

        {error && <p className={styles.error}>{error}</p>}
        {data && <p className={styles.response}>{data.message}</p>}
      </section>
    </main>
  )
}
