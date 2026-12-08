import type { ReactNode } from 'react'

/** Petit trou de serrure lumineux : la marque « donjon » de chaque en-tête de page. */
function KeyholeMark() {
  return (
    <svg width="30" height="36" viewBox="0 0 30 36" aria-hidden="true">
      <rect x="1" y="1" width="28" height="34" rx="9" fill="#24173d" stroke="#a46bff" strokeOpacity="0.6" />
      <path d="M15 8a5.5 5.5 0 0 0-3 10.1L10.5 28h9L18 18.1A5.5 5.5 0 0 0 15 8z" fill="#ffc94d" />
    </svg>
  )
}

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="page-header">
      <div>
        <h1 className="page-title"><KeyholeMark />{title}</h1>
        {subtitle && <p className="dim page-sub">{subtitle}</p>}
      </div>
      {actions && <div className="page-actions">{actions}</div>}
    </header>
  )
}
