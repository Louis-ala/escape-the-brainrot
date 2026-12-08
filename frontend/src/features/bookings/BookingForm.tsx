import { useState, type FormEvent } from 'react'
import type { Room } from '../rooms'
import { planningApi } from '../planning'
import { useAction } from '../../shared/hooks/useAction'
import { useAsync } from '../../shared/hooks/useAsync'
import { formatMoney, formatShortDay, formatTime, parseLocal } from '../../shared/lib/format'
import { ErrorNotice, SuccessNotice } from '../../shared/ui/Feedback'
import { bookingsApi, type BookingInput } from './api'

const EMPTY = { team_name: '', contact_email: '', players_count: 4 }

export function BookingForm({ roomsById, onBooked }: { roomsById: Map<number, Room>; onBooked: () => void }) {
  const openSlots = useAsync(async () => {
    const now = new Date()
    return (await planningApi.list({ status: 'open' })).filter((s) => parseLocal(s.starts_at) > now)
  }, [])
  const [slotId, setSlotId] = useState<number | ''>('')
  const [form, setForm] = useState(EMPTY)
  const [done, setDone] = useState<string | null>(null)
  const action = useAction()

  const slots = openSlots.data ?? []
  const slot = slots.find((s) => s.id === slotId) ?? slots[0]
  const room = slot ? roomsById.get(slot.room_id) : undefined
  const estimate = room ? Number(room.price_per_player) * form.players_count : null

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!slot) return
    setDone(null)
    const input: BookingInput = { slot_id: slot.id, ...form }
    const booking = await action.run(() => bookingsApi.create(input))
    if (booking) {
      setDone(`« ${booking.team_name} » est inscrite : ${formatMoney(booking.total_price)} à régler.`)
      setForm(EMPTY)
      setSlotId('')
      void openSlots.reload()
      onBooked()
    }
  }

  if (!openSlots.loading && slots.length === 0) {
    return <p className="dim">Aucun créneau libre à venir. Planifiez-en depuis l'onglet Planning.</p>
  }

  return (
    <form className="form-grid" onSubmit={submit}>
      <label className="field"><span>Créneau libre</span>
        <select className="select" value={slot?.id ?? ''} onChange={(e) => setSlotId(Number(e.target.value))}>
          {slots.map((s) => (
            <option key={s.id} value={s.id}>
              {formatShortDay(s.starts_at)} · {formatTime(s.starts_at)} · {roomsById.get(s.room_id)?.name ?? `Salle ${s.room_id}`}
            </option>
          ))}
        </select>
      </label>
      <label className="field"><span>Nom de l'équipe</span>
        <input className="input" required value={form.team_name} onChange={(e) => setForm({ ...form, team_name: e.target.value })} placeholder="Les Curieux" />
      </label>
      <label className="field"><span>E-mail de contact</span>
        <input className="input" type="email" required value={form.contact_email} onChange={(e) => setForm({ ...form, contact_email: e.target.value })} placeholder="capitaine@exemple.fr" />
      </label>
      <label className="field">
        <span>Joueurs{room ? ` (${room.min_players} à ${room.max_players})` : ''}</span>
        <input className="input num" type="number" min={1} required value={form.players_count} onChange={(e) => setForm({ ...form, players_count: Number(e.target.value) })} />
      </label>
      {estimate !== null && <p className="dim">Estimation : <span className="strong num">{formatMoney(estimate)}</span>, prix final calculé par le serveur.</p>}
      <ErrorNotice message={action.error} />
      <SuccessNotice message={done} />
      <div className="form-actions"><button className="btn btn-primary" disabled={action.pending || !slot}>Réserver</button></div>
    </form>
  )
}
