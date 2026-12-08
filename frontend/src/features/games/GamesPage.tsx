import { History, Swords, Trophy } from 'lucide-react'
import { useState } from 'react'
import { RoomTile, useRooms } from '../rooms'
import { useAsync } from '../../shared/hooks/useAsync'
import { formatDuration, formatShortDay } from '../../shared/lib/format'
import { Badge } from '../../shared/ui/Badge'
import { EmptyState, ErrorNotice, LoadingRows } from '../../shared/ui/Feedback'
import { PageHeader } from '../../shared/ui/PageHeader'
import { Panel } from '../../shared/ui/Panel'
import { gamesApi } from './api'
import { ResultForm } from './ResultForm'
import './games.css'

export function GamesPage() {
  const { rooms, byId: roomsById } = useRooms()
  const [roomId, setRoomId] = useState<number | undefined>(undefined)
  const board = useAsync(() => gamesApi.leaderboard(roomId), [roomId])
  const history = useAsync(() => gamesApi.history(), [])
  const played = history.data ?? []
  const escapedRate = played.length ? Math.round((played.filter((r) => r.escaped).length / played.length) * 100) : null

  const refresh = () => { void board.reload(); void history.reload() }

  return (
    <>
      <PageHeader
        title="Parties"
        subtitle={escapedRate === null ? 'Aucune partie jouée pour le moment' : `${played.length} parties jouées · ${escapedRate} % d'équipes sorties`}
      />
      <div className="games-layout">
        <Panel
          title="Classement"
          icon={Trophy}
          actions={
            <select className="select select-inline" value={roomId ?? ''} onChange={(e) => setRoomId(e.target.value ? Number(e.target.value) : undefined)} aria-label="Filtrer par salle">
              <option value="">Toutes les salles</option>
              {rooms.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
          }
        >
          <ErrorNotice message={board.error} />
          {board.loading && !board.data ? <LoadingRows /> : (board.data ?? []).length === 0 ? (
            <EmptyState icon={Trophy} title="Personne n'est encore sorti">Le classement se remplit à chaque équipe qui s'échappe.</EmptyState>
          ) : (
            <ol className="leaderboard">
              {(board.data ?? []).map((r, i) => (
                <li key={r.id} className={i < 3 ? `podium-${i + 1}` : ''}>
                  <span className="rank num">{i + 1}</span>
                  <RoomTile roomId={r.room_id} size={34} />
                  <div className="lb-main"><span className="strong">{r.team_name}</span><span className="faint">{roomsById.get(r.room_id)?.name} · {r.hints_used} indice{r.hints_used > 1 ? 's' : ''}</span></div>
                  <span className="lb-score num" title={`Temps réel ${formatDuration(r.duration_seconds)}`}>{formatDuration(r.score_seconds)}</span>
                </li>
              ))}
            </ol>
          )}
        </Panel>

        <div className="games-side">
          <Panel title="Fin de partie" icon={Swords}>
            <ResultForm roomsById={roomsById} onRecorded={refresh} />
          </Panel>
          <Panel title="Historique" icon={History}>
            {played.length === 0 ? <p className="dim">Aucun résultat enregistré.</p> : (
              <table className="table">
                <tbody>
                  {played.slice(0, 8).map((r) => (
                    <tr key={r.id}>
                      <td><span className="strong">{r.team_name}</span><br /><span className="faint">{formatShortDay(r.recorded_at)}</span></td>
                      <td className="num">{formatDuration(r.duration_seconds)}</td>
                      <td className="actions">{r.escaped ? <Badge tone="green">Sortie</Badge> : <Badge tone="red">Enfermée</Badge>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </Panel>
        </div>
      </div>
    </>
  )
}
