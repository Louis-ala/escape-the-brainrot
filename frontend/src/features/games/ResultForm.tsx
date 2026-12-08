import { useState, type FormEvent } from 'react'
import { bookingsApi } from '../bookings'
import type { Room } from '../rooms'
import { useAction } from '../../shared/hooks/useAction'
import { useAsync } from '../../shared/hooks/useAsync'
import { formatDuration } from '../../shared/lib/format'
import { ErrorNotice, SuccessNotice } from '../../shared/ui/Feedback'
import { gamesApi } from './api'

export function ResultForm({ roomsById, onRecorded }: { roomsById: Map<number, Room>; onRecorded: () => void }) {
  const bookings = useAsync(() => bookingsApi.list('confirmed'), [])
  const [bookingId, setBookingId] = useState<number | ''>('')
  const [escaped, setEscaped] = useState(true)
  const [minutes, setMinutes] = useState(52)
  const [seconds, setSeconds] = useState(0)
  const [hints, setHints] = useState(0)
  const [done, setDone] = useState<string | null>(null)
  const action = useAction()
  const list = bookings.data ?? []
  const booking = list.find((b) => b.id === bookingId) ?? list[0]

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!booking) return
    setDone(null)
    const result = await action.run(() => gamesApi.record({
      booking_id: booking.id, escaped, duration_seconds: minutes * 60 + seconds, hints_used: hints,
    }))
    if (result) {
      setDone(escaped
        ? `${result.team_name} sort en ${formatDuration(result.duration_seconds)} · score ${formatDuration(result.score_seconds)}.`
        : `${result.team_name} est restée enfermée. Résultat enregistré.`)
      setBookingId('')
      void bookings.reload()
      onRecorded()
    }
  }

  if (!bookings.loading && list.length === 0) {
    return <p className="dim">Aucune réservation confirmée en attente de résultat.</p>
  }

  return (
    <form className="form-grid" onSubmit={submit}>
      <label className="field"><span>Équipe</span>
        <select className="select" value={booking?.id ?? ''} onChange={(e) => setBookingId(Number(e.target.value))}>
          {list.map((b) => <option key={b.id} value={b.id}>{b.team_name} · {roomsById.get(b.room_id)?.name ?? `Salle ${b.room_id}`}</option>)}
        </select>
      </label>
      <div className="escape-toggle" role="radiogroup" aria-label="Issue de la partie">
        <button type="button" role="radio" aria-checked={escaped} className={escaped ? 'is-on' : ''} onClick={() => setEscaped(true)}>Sortie</button>
        <button type="button" role="radio" aria-checked={!escaped} className={!escaped ? 'is-off' : ''} onClick={() => setEscaped(false)}>Enfermée</button>
      </div>
      <div className="form-row">
        <label className="field"><span>Temps (min)</span><input className="input num" type="number" min={0} max={240} required value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} /></label>
        <label className="field"><span>Secondes</span><input className="input num" type="number" min={0} max={59} required value={seconds} onChange={(e) => setSeconds(Number(e.target.value))} /></label>
      </div>
      <label className="field"><span>Indices demandés (+2 min chacun au classement)</span>
        <input className="input num" type="number" min={0} required value={hints} onChange={(e) => setHints(Number(e.target.value))} />
      </label>
      <ErrorNotice message={action.error} />
      <SuccessNotice message={done} />
      <div className="form-actions"><button className="btn btn-primary" disabled={action.pending || !booking}>Enregistrer le résultat</button></div>
    </form>
  )
}
