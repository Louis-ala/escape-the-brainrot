import type { GameMaster } from './api'
import './staff.css'

export function Avatar({ gm, size = 38 }: { gm: GameMaster; size?: number }) {
  const initials = `${gm.first_name[0] ?? ''}${gm.last_name[0] ?? ''}`.toUpperCase()
  return <span className="gm-avatar" style={{ width: size, height: size, fontSize: size * 0.38 }} aria-hidden="true">{initials}</span>
}
