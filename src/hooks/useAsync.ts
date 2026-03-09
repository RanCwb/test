import { useState, useCallback } from 'react'
import type { AsyncState } from '../types'

// Hook genérico para qualquer chamada assíncrona
// Uso: const { data, loading, error, run } = useAsync(getMessage)

export function useAsync<T>(fn: () => Promise<T>) {
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    loading: false,
    error: null,
  })

  const run = useCallback(async () => {
    setState({ data: null, loading: true, error: null })
    try {
      const data = await fn()
      setState({ data, loading: false, error: null })
    } catch (err) {
      const error = err instanceof Error ? err.message : 'Erro desconhecido'
      setState({ data: null, loading: false, error })
    }
  }, [fn])

  return { ...state, run }
}
