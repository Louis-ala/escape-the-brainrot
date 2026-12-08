import { CircleAlert, CircleCheck, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

export function ErrorNotice({ message }: { message: string | null | undefined }) {
  if (!message) return null
  return (
    <div className="notice notice-error" role="alert">
      <CircleAlert size={18} />
      <span>{message}</span>
    </div>
  )
}

export function SuccessNotice({ message }: { message: string | null | undefined }) {
  if (!message) return null
  return (
    <div className="notice notice-success" role="status">
      <CircleCheck size={18} />
      <span>{message}</span>
    </div>
  )
}

export function EmptyState({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children?: ReactNode }) {
  return (
    <div className="empty">
      <Icon size={36} strokeWidth={1.6} />
      <strong>{title}</strong>
      {children && <p>{children}</p>}
    </div>
  )
}

export function LoadingRows({ rows = 3 }: { rows?: number }) {
  return (
    <div style={{ display: 'grid', gap: 10 }} aria-busy="true" aria-label="Chargement">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="skeleton" style={{ height: 40 }} />
      ))}
    </div>
  )
}
