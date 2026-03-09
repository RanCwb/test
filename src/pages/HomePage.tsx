import { useCallback } from 'react'
import { getMessage } from '../api'
import { Button } from '../components/ui'
import { useAsync } from '../hooks'

export function HomePage() {
  const { data, loading, error, run } = useAsync(useCallback(getMessage, []))

  return (
    <section>
      <Button onClick={run} loading={loading}>
        Call API
      </Button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {data && <p>{data.message}</p>}
    </section>
  )
}
