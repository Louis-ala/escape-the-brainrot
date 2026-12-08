import { ROUTES } from './routes'
import { useHashRoute } from './useHashRoute'
import './shell.css'

export function App() {
  const path = useHashRoute()
  const current = ROUTES.find((r) => r.path === path) ?? ROUTES[0]
  const Page = current.page

  return (
    <div className="shell">
      <aside className="sidebar">
        <a href="#/" className="brand" aria-label="Escape the Brainrot, tableau de bord">
          <img src="/logo.webp" alt="Escape the Brainrot" width={210} height={95} />
        </a>
        <nav aria-label="Modules">
          {ROUTES.map(({ path: p, label, icon: Icon }) => (
            <a key={p} href={`#/${p}`} className={`nav-item${p === current.path ? ' is-active' : ''}`} aria-current={p === current.path ? 'page' : undefined}>
              <Icon size={20} strokeWidth={2} />
              {label}
            </a>
          ))}
        </nav>
        <p className="sidebar-foot">admin abuse<br /><span>back-office de l'accueil</span></p>
      </aside>
      <main className="content" key={current.path}>
        <Page />
      </main>
    </div>
  )
}
