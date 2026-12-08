import { DoorOpen, Pencil, Plus } from 'lucide-react'
import { useState } from 'react'
import { formatMoney } from '../../shared/lib/format'
import { Badge } from '../../shared/ui/Badge'
import { EmptyState, ErrorNotice, LoadingRows } from '../../shared/ui/Feedback'
import { PageHeader } from '../../shared/ui/PageHeader'
import { Panel } from '../../shared/ui/Panel'
import type { Room } from './api'
import { DIFFICULTY_LABELS } from './labels'
import { RoomForm } from './RoomForm'
import { RoomTile } from './RoomTile'
import { useRooms } from './useRooms'

export function RoomsPage() {
  const { rooms, loading, error, reload } = useRooms()
  const [editing, setEditing] = useState<Room | null>(null)

  return (
    <>
      <PageHeader title="Salles" subtitle={`${rooms.filter((r) => r.is_active).length} salles ouvertes sur ${rooms.length}`} />
      <div className="rooms-layout">
        <Panel title="Toutes les salles" icon={DoorOpen}>
          <ErrorNotice message={error} />
          {loading && !rooms.length ? <LoadingRows /> : rooms.length === 0 ? (
            <EmptyState icon={DoorOpen} title="Aucune salle pour l'instant">Créez la première salle avec le formulaire.</EmptyState>
          ) : (
            <div className="table-wrap">
              <table className="table">
                <thead><tr><th>Salle</th><th>Difficulté</th><th>Durée</th><th>Joueurs</th><th>Prix / joueur</th><th>État</th><th /></tr></thead>
                <tbody>
                  {rooms.map((room) => (
                    <tr key={room.id} className={editing?.id === room.id ? 'is-selected' : ''}>
                      <td><div className="room-cell"><RoomTile roomId={room.id} size={38} /><div><span className="strong">{room.name}</span><small>{room.theme}</small></div></div></td>
                      <td>{DIFFICULTY_LABELS[room.difficulty]}</td>
                      <td className="num">{room.duration_minutes} min</td>
                      <td className="num">{room.min_players} – {room.max_players}</td>
                      <td className="num">{formatMoney(room.price_per_player)}</td>
                      <td>{room.is_active ? <Badge tone="green">Ouverte</Badge> : <Badge tone="muted">Fermée</Badge>}</td>
                      <td className="actions">
                        <button className="btn btn-ghost btn-sm" onClick={() => setEditing(room)} aria-label={`Modifier ${room.name}`}><Pencil size={16} /> Modifier</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Panel>
        <Panel title={editing ? `Modifier « ${editing.name} »` : 'Nouvelle salle'} icon={editing ? Pencil : Plus}>
          <RoomForm room={editing} onCancel={() => setEditing(null)} onSaved={() => { setEditing(null); void reload() }} />
        </Panel>
      </div>
    </>
  )
}
