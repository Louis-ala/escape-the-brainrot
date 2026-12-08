import { CalendarClock, CalendarPlus, DoorOpen, Gamepad2, Swords, TicketPlus, UserPlus, Users, Wallet } from 'lucide-react'
import { useMemo } from 'react'
import { bookingsApi } from '../bookings'
import { gamesApi } from '../games'
import { planningApi, Timeline } from '../planning'
import { RoomTile, useRooms, type Room } from '../rooms'
import { Avatar, staffApi, useGameMasters } from '../staff'
import { useAsync } from '../../shared/hooks/useAsync'
import { formatDay, formatDuration, formatMoney, formatRange, formatTime, isSameDay, parseLocal, toDayKey } from '../../shared/lib/format'
import { Badge } from '../../shared/ui/Badge'
import { EmptyState } from '../../shared/ui/Feedback'
import { Panel } from '../../shared/ui/Panel'
import { DungeonArt } from './DungeonArt'
import { useSlotLabels } from './useSlotLabels'
import './dashboard.css'

/**
 * Le tableau de bord est la seule feature qui en compose plusieurs :
 * il lit chaque module via son API publique (index.ts) et croise les données.
 */
export function DashboardPage() {
  const today = useMemo(() => new Date(), [])
  const { rooms, byId: roomsById } = useRooms()
  const { byId: gmsById } = useGameMasters()
  const slots = useAsync(() => planningApi.list({ day: toDayKey(today) }), [])
  const bookings = useAsync(() => bookingsApi.list(), [])
  const assignments = useAsync(() => staffApi.listAssignments(), [])
  const results = useAsync(() => gamesApi.history(), [])

  const todaySlots = slots.data ?? []
  const todaySlotIds = new Set(todaySlots.map((s) => s.id))
  const todayBookings = (bookings.data ?? []).filter((b) => todaySlotIds.has(b.slot_id) && b.status !== 'cancelled')
  const todayAssignments = (assignments.data ?? []).filter((a) => isSameDay(a.starts_at, today))
  const todayResults = (results.data ?? []).filter((r) => isSameDay(r.recorded_at, today))

  const kpis = [
    { label: 'Réservations du jour', value: String(todayBookings.length), icon: TicketPlus, tone: 'violet' },
    { label: 'Parties jouées', value: String(todayResults.length), icon: Gamepad2, tone: 'violet' },
    { label: 'Joueurs attendus', value: String(todayBookings.reduce((n, b) => n + b.players_count, 0)), icon: Users, tone: 'blue' },
    { label: "Chiffre d'affaires", value: formatMoney(todayBookings.reduce((n, b) => n + Number(b.total_price), 0)), icon: Wallet, tone: 'gold' },
  ]

  // Étiquettes de la frise : équipe + maître du jeu, croisées depuis 3 modules.
  const labels = useSlotLabels(todaySlots)

  const now = new Date()
  function roomStatus(room: Room) {
    if (!room.is_active) return <Badge tone="muted">Fermée</Badge>
    const live = todaySlots.find((s) => s.room_id === room.id && s.status === 'booked' && parseLocal(s.starts_at) <= now && parseLocal(s.ends_at) > now)
    return live ? <Badge tone="gold">{`En partie · fin ${formatTime(live.ends_at)}`}</Badge> : <Badge tone="green">Disponible</Badge>
  }

  const staffToday = [...new Set(todayAssignments.map((a) => a.game_master_id))].map((id) => {
    const mine = todayAssignments.filter((a) => a.game_master_id === id)
    return { gm: gmsById.get(id), count: mine.length, from: mine[0].starts_at, to: mine[mine.length - 1].ends_at }
  })

  return (
    <div className="dashboard">
      <section className="dash-banner">
        <div>
          <h1>Le donjon du jour</h1>
          <p className="dim">{formatDay(today)} · {todaySlots.filter((s) => s.status !== 'cancelled').length} créneaux, {todaySlots.filter((s) => s.status === 'open').length} encore libres</p>
        </div>
        <DungeonArt />
      </section>

      <section className="kpis" aria-label="Indicateurs du jour">
        {kpis.map(({ label, value, icon: Icon, tone }) => (
          <div key={label} className={`kpi kpi-${tone}`}>
            <div><span className="kpi-label">{label}</span><span className="kpi-value num">{value}</span></div>
            <Icon size={34} strokeWidth={1.6} />
          </div>
        ))}
      </section>

      <div className="dash-main">
        <Panel title="Planning du jour" icon={CalendarClock} actions={<a className="btn btn-sm" href="#/planning">Ouvrir le planning</a>}>
          <Timeline rooms={rooms} slots={todaySlots} day={today} labels={labels} status={roomStatus} onSelect={() => { location.hash = '#/planning' }} />
        </Panel>
        <Panel title="Salles" icon={DoorOpen} actions={<a className="btn btn-sm" href="#/salles">Gérer</a>}>
          {rooms.length === 0 ? <EmptyState icon={DoorOpen} title="Aucune salle" /> : (
            <ul className="room-list">
              {rooms.map((r) => (
                <li key={r.id}>
                  <RoomTile roomId={r.id} size={46} />
                  <div><span className="strong">{r.name}</span>{roomStatus(r)}</div>
                  <span className="dim num"><Users size={15} /> {r.min_players}–{r.max_players}</span>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>

      <div className="dash-bottom">
        <Panel title="Dernières parties" icon={Gamepad2} actions={<a className="link" href="#/parties">Tout voir</a>}>
          {(results.data ?? []).length === 0 ? <p className="dim">Aucune partie terminée pour l'instant.</p> : (
            <ul className="mini-list">
              {(results.data ?? []).slice(0, 3).map((r) => (
                <li key={r.id}>
                  <RoomTile roomId={r.room_id} size={36} />
                  <div><span className="strong">{r.team_name}</span><span className="faint">{roomsById.get(r.room_id)?.name}</span></div>
                  {r.escaped ? <Badge tone="green">{`Sortie · ${formatDuration(r.duration_seconds)}`}</Badge> : <Badge tone="red">Enfermée</Badge>}
                </li>
              ))}
            </ul>
          )}
        </Panel>
        <Panel title="Staff du jour" icon={Users} actions={<a className="link" href="#/staff">Gérer</a>}>
          {staffToday.length === 0 ? <p className="dim">Aucun maître du jeu affecté aujourd'hui.</p> : (
            <ul className="mini-list">
              {staffToday.map(({ gm, count, from, to }) => gm && (
                <li key={gm.id}>
                  <Avatar gm={gm} size={36} />
                  <div><span className="strong">{gm.first_name} {gm.last_name[0]}.</span><span className="faint">{count} partie{count > 1 ? 's' : ''}</span></div>
                  <span className="dim num">{formatRange(from, to)}</span>
                </li>
              ))}
            </ul>
          )}
        </Panel>
        <Panel title="Actions rapides" icon={Swords}>
          <div className="quick">
            <a className="quick-btn is-primary" href="#/reservations"><TicketPlus size={24} />Nouvelle réservation</a>
            <a className="quick-btn" href="#/parties"><Swords size={24} />Saisir un résultat</a>
            <a className="quick-btn" href="#/planning"><CalendarPlus size={24} />Planifier un créneau</a>
            <a className="quick-btn" href="#/staff"><UserPlus size={24} />Ajouter au staff</a>
          </div>
        </Panel>
      </div>
    </div>
  )
}
