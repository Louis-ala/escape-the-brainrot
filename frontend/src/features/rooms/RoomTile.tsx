import { Brain, DoorClosed, FlaskConical, Ghost, KeyRound, Skull, type LucideIcon } from 'lucide-react'
import './rooms.css'

const ICONS: LucideIcon[] = [DoorClosed, Ghost, FlaskConical, Skull, KeyRound, Brain]
const HUES = [276, 318, 196, 32, 150, 252]

/** Vignette d'une salle : icône et teinte dérivées de son identifiant. */
export function RoomTile({ roomId, size = 44 }: { roomId: number; size?: number }) {
  const Icon = ICONS[roomId % ICONS.length]
  const hue = HUES[roomId % HUES.length]
  return (
    <span className="room-tile" style={{ width: size, height: size, ['--hue' as string]: hue }} aria-hidden="true">
      <Icon size={size * 0.5} strokeWidth={2} />
    </span>
  )
}
