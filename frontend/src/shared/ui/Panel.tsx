import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

interface PanelProps {
  title?: string
  icon?: LucideIcon
  actions?: ReactNode
  className?: string
  children: ReactNode
}

export function Panel({ title, icon: Icon, actions, className = '', children }: PanelProps) {
  return (
    <section className={`panel ${className}`}>
      {(title || actions) && (
        <header className="panel-head">
          {title && (
            <h2>
              {Icon && <Icon size={20} strokeWidth={2.2} />}
              {title}
            </h2>
          )}
          {actions}
        </header>
      )}
      {children}
    </section>
  )
}
