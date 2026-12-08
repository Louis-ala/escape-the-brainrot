import { CalendarX2 } from 'lucide-react'
import { RoomTile, type Room } from '../rooms'
import { formatRange, parseLocal, toDayKey } from '../../shared/lib/format'
import { EmptyState } from '../../shared/ui/Feedback'
import type { Slot } from './api'
import { useNow } from './useNow'
import './planning.css'

const MIN_SPAN_HOURS = 6

export interface SlotLabel {
  title: string
  detail?: string
}

interface TimelineProps {
  rooms: Room[]
  slots: Slot[]
  day: Date
  labels?: Map<number, SlotLabel>
  selectedId?: number | null
  onSelect?: (slot: Slot) => void
  status?: (room: Room) => React.ReactNode
}

const minutesOfDay = (iso: string) => {
  const d = parseLocal(iso)
  return d.getHours() * 60 + d.getMinutes()
}

/** Plage horaire affichée : resserrée sur les créneaux du jour (et l'heure actuelle), 6 h minimum. */
function hourRange(slots: Slot[], nowHour: number | null): [number, number] {
  const starts = slots.map((s) => Math.floor(minutesOfDay(s.starts_at) / 60))
  const ends = slots.map((s) => Math.ceil(minutesOfDay(s.ends_at) / 60) || 24)
  const start = Math.max(0, Math.min(...starts, nowHour ?? 24, 14))
  const end = Math.min(24, Math.max(...ends, nowHour !== null ? nowHour + 1 : 0, start + MIN_SPAN_HOURS))
  return [start, end]
}

/**
 * Frise horaire des salles pour une journée. Chaque créneau est placé et
 * dimensionné selon son heure et sa durée réelles ; la ligne « maintenant »
 * traverse toutes les salles quand on regarde aujourd'hui.
 */
export function Timeline({ rooms, slots, day, labels, selectedId, onSelect, status }: TimelineProps) {
  const now = useNow()
  const isToday = toDayKey(now) === toDayKey(day)
  const [startHour, endHour] = hourRange(slots, isToday ? now.getHours() : null)
  const spanMin = (endHour - startHour) * 60
  const hours = Array.from({ length: endHour - startHour }, (_, i) => startHour + i)
  const minutesOf = (iso: string) => minutesOfDay(iso) - startHour * 60
  const pct = (minutes: number) => `${(Math.min(Math.max(minutes, 0), spanMin) / spanMin) * 100}%`
  const nowMin = now.getHours() * 60 + now.getMinutes() - startHour * 60
  const showNow = isToday && nowMin >= 0 && nowMin <= spanMin

  const visibleRooms = rooms.filter((r) => r.is_active || slots.some((s) => s.room_id === r.id))
  if (visibleRooms.length === 0) {
    return <EmptyState icon={CalendarX2} title="Aucune salle à afficher">Créez une salle pour commencer à planifier.</EmptyState>
  }

  return (
    <div className="timeline" role="grid" aria-label="Planning de la journée par salle" style={{ ['--lane-min' as string]: `${Math.max(hours.length * 76, 480)}px` }}>
      <div className="tl-head" role="row">
        <div className="tl-corner" />
        <div className="tl-track">
          {hours.map((h) => (
            <span key={h} className={`tl-hour num${showNow && Math.abs(nowMin - (h - startHour) * 60) < 28 ? ' is-hidden' : ''}`} style={{ left: pct((h - startHour) * 60) }}>{h}h</span>
          ))}
          {showNow && (
            <span className="tl-now-pill num" style={{ left: pct(nowMin) }}>
              {String(now.getHours()).padStart(2, '0')}:{String(now.getMinutes()).padStart(2, '0')}
            </span>
          )}
        </div>
      </div>

      <div className="tl-body">
        {visibleRooms.map((room) => (
          <div key={room.id} className="tl-row" role="row">
            <div className="tl-room">
              <RoomTile roomId={room.id} size={34} />
              <div>
                <span className="strong">{room.name}</span>
                {status?.(room)}
              </div>
            </div>
            <div className="tl-track tl-lane">
              {hours.map((h) => <span key={h} className="tl-grid" style={{ left: pct((h - startHour) * 60) }} />)}
              {slots.filter((s) => s.room_id === room.id).map((slot) => {
                const label = labels?.get(slot.id)
                const left = minutesOf(slot.starts_at)
                const width = minutesOf(slot.ends_at) - left
                const live = slot.status === 'booked' && isToday && nowMin >= left && nowMin < left + width
                return (
                  <button
                    key={slot.id}
                    type="button"
                    className={`tl-slot is-${live ? 'live' : slot.status}${selectedId === slot.id ? ' is-selected' : ''}`}
                    style={{ left: pct(left), width: `${(width / spanMin) * 100}%` }}
                    onClick={() => onSelect?.(slot)}
                    title={`${room.name} · ${formatRange(slot.starts_at, slot.ends_at)}`}
                  >
                    <span className="num">{formatRange(slot.starts_at, slot.ends_at)}</span>
                    <strong>{label?.title ?? (slot.status === 'open' ? 'Libre' : slot.status === 'cancelled' ? 'Annulé' : 'Réservé')}</strong>
                    {label?.detail && <small>{label.detail}</small>}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
        {showNow && <div className="tl-now" style={{ ['--x' as string]: pct(nowMin) }} aria-hidden="true" />}
      </div>
    </div>
  )
}
