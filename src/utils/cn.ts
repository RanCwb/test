// Utilitário para combinar classes CSS condicionalmente
// Alternativa leve a clsx/classnames sem dependência extra

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}
