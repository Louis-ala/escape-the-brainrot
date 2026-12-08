import { Link2, Pencil, UserPlus, Users, X } from 'lucide-react'
import { useMemo, useState, type FormEvent } from 'react'
import { planningApi } from '../planning'
import { useRooms } from '../rooms'
import { useAction } from '../../shared/hooks/useAction'
import { useAsync } from '../../shared/hooks/useAsync'
import { formatRange, formatShortDay, parseLocal } from '../../shared/lib/format'
import { Badge } from '../../shared/ui/Badge'
import { EmptyState, ErrorNotice, LoadingRows, SuccessNotice } from '../../shared/ui/Feedback'
import { PageHeader } from '../../shared/ui/PageHeader'
import { Panel } from '../../shared/ui/Panel'
import { staffApi, type GameMaster } from './api'
import { Avatar } from './Avatar'
import { GameMasterForm } from './GameMasterForm'
import { useGameMasters } from './useStaff'

export function StaffPage() {
  const gms = useGameMasters()
  const { byId: roomsById } = useRooms()
  const [editing, setEditing] = useState<GameMaster | null>(null)
  const assignments = useAsync(() => staffApi.listAssignments(), [])
  const slots = useAsync(async () => {
    const now = new Date()
    return (await planningApi.list()).filter((s) => s.status !== 'cancelled' && parseLocal(s.ends_at) > now)
  }, [])
  const slotsById = useMemo(() => new Map((slots.data ?? []).map((s) => [s.id, s])), [slots.data])

  const now = new Date()
  const upcoming = (assignments.data ?? []).filter((a) => parseLocal(a.ends_at) > now)
  const assignedSlotIds = new Set(upcoming.map((a) => a.slot_id))
  const freeSlots = (slots.data ?? []).filter((s) => !assignedSlotIds.has(s.id))
  const activeGms = gms.gameMasters.filter((g) => g.is_active)

  const [gmId, setGmId] = useState<number | ''>('')
  const [slotId, setSlotId] = useState<number | ''>('')
  const [done, setDone] = useState<string | null>(null)
  const assign = useAction()
  const unassign = useAction()

  async function submit(e: FormEvent) {
    e.preventDefault()
    const g = gmId === '' ? activeGms[0] : gms.byId.get(gmId)
    const s = slotId === '' ? freeSlots[0] : slotsById.get(slotId)
    if (!g || !s) return
    setDone(null)
    if (await assign.run(() => staffApi.assign(g.id, s.id))) {
      setDone(`${g.first_name} anime le créneau de ${formatRange(s.starts_at, s.ends_at)}.`)
      setSlotId('')
      void assignments.reload()
    }
  }

  async function remove(id: number) {
    if (await unassign.run(() => staffApi.unassign(id))) void assignments.reload()
  }

  return (
    <>
      <PageHeader title="Staff" subtitle={`${activeGms.length} maîtres du jeu en activité · ${upcoming.length} parties à animer`} />
      <div className="staff-layout">
        <Panel title="Maîtres du jeu" icon={Users}>
          <ErrorNotice message={gms.error} />
          {gms.loading && !gms.data ? <LoadingRows /> : gms.gameMasters.length === 0 ? (
            <EmptyState icon={Users} title="Personne dans l'équipe">Ajoutez votre premier maître du jeu.</EmptyState>
          ) : (
            <ul className="gm-list">
              {gms.gameMasters.map((g) => {
                const count = upcoming.filter((a) => a.game_master_id === g.id).length
                return (
                  <li key={g.id} className={editing?.id === g.id ? 'is-selected' : ''}>
                    <Avatar gm={g} />
                    <div className="gm-main"><span className="strong">{g.first_name} {g.last_name}</span><span className="faint">{g.email}</span></div>
                    <span className="dim num">{count} partie{count > 1 ? 's' : ''}</span>
                    {g.is_active ? <Badge tone="green">Actif</Badge> : <Badge tone="muted">Inactif</Badge>}
                    <button className="btn btn-ghost btn-sm" onClick={() => setEditing(g)} aria-label={`Modifier ${g.first_name}`}><Pencil size={15} /></button>
                  </li>
                )
              })}
            </ul>
          )}
          <h3 className="sub-title">{editing ? `Modifier ${editing.first_name}` : 'Ajouter un maître du jeu'}</h3>
          <GameMasterForm gm={editing} onCancel={() => setEditing(null)} onSaved={() => { setEditing(null); void gms.reload() }} />
        </Panel>

        <Panel title="Affectations à venir" icon={Link2}>
          <form className="assign-form" onSubmit={submit}>
            <label className="field"><span>Maître du jeu</span>
              <select className="select" value={gmId === '' ? activeGms[0]?.id ?? '' : gmId} onChange={(e) => setGmId(Number(e.target.value))}>
                {activeGms.map((g) => <option key={g.id} value={g.id}>{g.first_name} {g.last_name}</option>)}
              </select>
            </label>
            <label className="field"><span>Créneau sans maître du jeu</span>
              <select className="select" value={slotId === '' ? freeSlots[0]?.id ?? '' : slotId} onChange={(e) => setSlotId(Number(e.target.value))}>
                {freeSlots.map((s) => <option key={s.id} value={s.id}>{formatShortDay(s.starts_at)} · {formatRange(s.starts_at, s.ends_at)} · {roomsById.get(s.room_id)?.name}</option>)}
              </select>
            </label>
            <button className="btn btn-primary" disabled={assign.pending || !activeGms.length || !freeSlots.length}><UserPlus size={17} /> Affecter</button>
          </form>
          <ErrorNotice message={assign.error ?? unassign.error} />
          <SuccessNotice message={done} />
          {upcoming.length === 0 ? (
            <EmptyState icon={Link2} title="Aucune affectation à venir" />
          ) : (
            <div className="table-wrap">
              <table className="table">
                <thead><tr><th>Quand</th><th>Salle</th><th>Maître du jeu</th><th /></tr></thead>
                <tbody>
                  {upcoming.map((a) => {
                    const g = gms.byId.get(a.game_master_id)
                    const s = slotsById.get(a.slot_id)
                    return (
                      <tr key={a.id}>
                        <td className="num"><span className="strong">{formatShortDay(a.starts_at)}</span> · {formatRange(a.starts_at, a.ends_at)}</td>
                        <td>{s ? roomsById.get(s.room_id)?.name : '—'}</td>
                        <td>{g ? `${g.first_name} ${g.last_name}` : '—'}</td>
                        <td className="actions"><button className="btn btn-ghost btn-sm" onClick={() => remove(a.id)} aria-label="Retirer l'affectation"><X size={15} /> Retirer</button></td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Panel>
      </div>
    </>
  )
}
