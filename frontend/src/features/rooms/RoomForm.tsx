import { useEffect, useState, type FormEvent } from 'react'
import { useAction } from '../../shared/hooks/useAction'
import { ErrorNotice } from '../../shared/ui/Feedback'
import { roomsApi, type Difficulty, type Room, type RoomInput } from './api'
import { DIFFICULTY_LABELS } from './labels'

const EMPTY: RoomInput = {
  name: '', theme: '', difficulty: 'medium', duration_minutes: 60,
  min_players: 2, max_players: 6, price_per_player: '25.00', is_active: true,
}

export function RoomForm({ room, onSaved, onCancel }: { room: Room | null; onSaved: (r: Room) => void; onCancel: () => void }) {
  const [form, setForm] = useState<RoomInput>(EMPTY)
  const action = useAction()

  useEffect(() => {
    setForm(room ? { ...room } : EMPTY)
    action.clearError()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [room])

  const set = <K extends keyof RoomInput>(key: K, value: RoomInput[K]) => setForm((f) => ({ ...f, [key]: value }))

  async function submit(e: FormEvent) {
    e.preventDefault()
    const saved = await action.run(() => (room ? roomsApi.update(room.id, form) : roomsApi.create(form)))
    if (saved) onSaved(saved)
  }

  return (
    <form className="form-grid" onSubmit={submit}>
      <label className="field"><span>Nom de la salle</span>
        <input className="input" required value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="La Cellule 404" />
      </label>
      <label className="field"><span>Thème</span>
        <input className="input" required value={form.theme} onChange={(e) => set('theme', e.target.value)} placeholder="Laboratoire, horreur…" />
      </label>
      <div className="form-row">
        <label className="field"><span>Difficulté</span>
          <select className="select" value={form.difficulty} onChange={(e) => set('difficulty', e.target.value as Difficulty)}>
            {Object.entries(DIFFICULTY_LABELS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <label className="field"><span>Durée (min)</span>
          <input className="input num" type="number" min={30} max={180} step={5} required value={form.duration_minutes}
            onChange={(e) => set('duration_minutes', Number(e.target.value))} />
        </label>
      </div>
      <div className="form-row">
        <label className="field"><span>Joueurs min.</span>
          <input className="input num" type="number" min={1} required value={form.min_players} onChange={(e) => set('min_players', Number(e.target.value))} />
        </label>
        <label className="field"><span>Joueurs max.</span>
          <input className="input num" type="number" min={1} required value={form.max_players} onChange={(e) => set('max_players', Number(e.target.value))} />
        </label>
      </div>
      <label className="field"><span>Prix par joueur (€)</span>
        <input className="input num" type="number" min={1} step="0.5" required value={form.price_per_player} onChange={(e) => set('price_per_player', e.target.value)} />
      </label>
      <label className="check">
        <input type="checkbox" checked={form.is_active} onChange={(e) => set('is_active', e.target.checked)} />
        Salle ouverte à la réservation
      </label>
      <ErrorNotice message={action.error} />
      <div className="form-actions">
        {room && <button type="button" className="btn btn-ghost" onClick={onCancel}>Annuler</button>}
        <button className="btn btn-primary" disabled={action.pending}>{room ? 'Enregistrer' : 'Créer la salle'}</button>
      </div>
    </form>
  )
}
