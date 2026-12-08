import { useEffect, useState, type FormEvent } from 'react'
import { useAction } from '../../shared/hooks/useAction'
import { ErrorNotice } from '../../shared/ui/Feedback'
import { staffApi, type GameMaster, type GameMasterInput } from './api'

const EMPTY: GameMasterInput = { first_name: '', last_name: '', email: '', is_active: true }

export function GameMasterForm({ gm, onSaved, onCancel }: { gm: GameMaster | null; onSaved: () => void; onCancel: () => void }) {
  const [form, setForm] = useState<GameMasterInput>(EMPTY)
  const action = useAction()
  useEffect(() => {
    setForm(gm ? { ...gm } : EMPTY)
    action.clearError()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gm])

  async function submit(e: FormEvent) {
    e.preventDefault()
    const saved = await action.run(() => (gm ? staffApi.update(gm.id, form) : staffApi.hire(form)))
    if (saved) { setForm(EMPTY); onSaved() }
  }

  return (
    <form className="form-grid" onSubmit={submit}>
      <div className="form-row">
        <label className="field"><span>Prénom</span><input className="input" required value={form.first_name} onChange={(e) => setForm({ ...form, first_name: e.target.value })} /></label>
        <label className="field"><span>Nom</span><input className="input" required value={form.last_name} onChange={(e) => setForm({ ...form, last_name: e.target.value })} /></label>
      </div>
      <label className="field"><span>E-mail</span><input className="input" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
      <label className="check"><input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} />En activité</label>
      <ErrorNotice message={action.error} />
      <div className="form-actions">
        {gm && <button type="button" className="btn btn-ghost" onClick={onCancel}>Annuler</button>}
        <button className="btn btn-primary" disabled={action.pending}>{gm ? 'Enregistrer' : 'Ajouter au staff'}</button>
      </div>
    </form>
  )
}
