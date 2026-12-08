import { useState, type FormEvent } from 'react'
import type { Room } from '../rooms'
import { useAction } from '../../shared/hooks/useAction'
import { toDayKey } from '../../shared/lib/format'
import { ErrorNotice, SuccessNotice } from '../../shared/ui/Feedback'
import { planningApi } from './api'

export function SlotForm({ rooms, day, onPlanned }: { rooms: Room[]; day: Date; onPlanned: () => void }) {
  const openRooms = rooms.filter((r) => r.is_active)
  const [roomId, setRoomId] = useState<number | ''>('')
  const [time, setTime] = useState('14:00')
  const [done, setDone] = useState<string | null>(null)
  const action = useAction()
  const selectedRoom = roomId === '' ? openRooms[0] : openRooms.find((r) => r.id === roomId)

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!selectedRoom) return
    setDone(null)
    const slot = await action.run(() => planningApi.plan(selectedRoom.id, `${toDayKey(day)}T${time}:00`))
    if (slot) {
      setDone(`Créneau de ${time} ajouté dans « ${selectedRoom.name} ».`)
      onPlanned()
    }
  }

  if (openRooms.length === 0) return <p className="dim">Ouvrez au moins une salle pour planifier des créneaux.</p>

  return (
    <form className="form-grid" onSubmit={submit}>
      <label className="field"><span>Salle</span>
        <select className="select" value={selectedRoom?.id ?? ''} onChange={(e) => setRoomId(Number(e.target.value))}>
          {openRooms.map((r) => <option key={r.id} value={r.id}>{r.name} · {r.duration_minutes} min</option>)}
        </select>
      </label>
      <label className="field"><span>Heure de début</span>
        <input className="input num" type="time" step={900} required value={time} onChange={(e) => setTime(e.target.value)} />
      </label>
      <p className="faint" style={{ fontSize: '0.85rem' }}>15 min de remise en état sont réservées après chaque partie.</p>
      <ErrorNotice message={action.error} />
      <SuccessNotice message={done} />
      <div className="form-actions"><button className="btn btn-primary" disabled={action.pending}>Planifier</button></div>
    </form>
  )
}
