// Tipos globais da aplicação (UI, domínio, utilitários)
// Tipos específicos de API ficam em src/api/types.ts

export type Nullable<T> = T | null

export type AsyncState<T> = {
  data: Nullable<T>
  loading: boolean
  error: Nullable<string>
}

// Extende as props nativas de um elemento HTML — útil em componentes de UI
export type PropsWithClassName = {
  className?: string
}
