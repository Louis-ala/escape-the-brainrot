import { Ban, Ticket, TicketPlus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { planningApi } from '../planning'
import { useRooms } from '../rooms'
import { useAction } from '../../shared/hooks/useAction'
import { useAsync } from '../../shared/hooks/useAsync'
import { formatMoney, formatShortDay, formatTime } from '../../shared/lib/format'
import { Badge } from '../../shared/ui/Badge'
import { EmptyState, ErrorNotice, LoadingRows } from '../../shared/ui/Feedback'
import { PageHeader } from '../../shared/ui/PageHeader'
import { Panel } from '../../shared/ui/Panel'
import { bookingsApi, type BookingStatus } from './api'
import { BookingForm } from './BookingForm'
import { BOOKING_STATUS } from './labels'
import './bookings.css'

const FILTERS: { value: BookingStatus | undefined; label: string }[] = [
  { value: undefined, label: 'Toutes' },
  { value: 'confirmed', label: 'Confirmées' },
  { value: 'completed', label: 'Jouées' },
  { value: 'cancelled', label: 'Annulées' },
]

export function BookingsPage() {
  const [status, setStatus] = useState<BookingStatus | undefined>(undefined)
  const { byId: roomsById } = useRooms()
  const bookings = useAsync(() => bookingsApi.list(status), [status])
  const slots = useAsync(() => planningApi.list(), [])
  const slotsById = useMemo(() => new Map((slots.data ?? []).map((s) => [s.id, s])), [slots.data])
  const cancel = useAction()
  const list = bookings.data ?? []

  async function cancelBooking(id: number) {
    if (await cancel.run(() => bookingsApi.cancel(id))) {
      void bookings.reload()
      void slots.reload()
    }
  }

  return (
    <>
      <PageHeader title="Réservations" subtitle={`${list.length} réservation${list.length > 1 ? 's' : ''} affichée${list.length > 1 ? 's' : ''}`} />
      <div className="bookings-layout">
        <Panel
          title="Registre"
          icon={Ticket}
          actions={
            <div className="tabs" role="tablist" aria-label="Filtrer par état">
              {FILTERS.map((f) => (
                <button key={f.label} role="tab" aria-selected={status === f.value} className={`tab${status === f.value ? ' is-active' : ''}`} onClick={() => setStatus(f.value)}>
                  {f.label}
                </button>
              ))}
            </div>
          }
        >
          <ErrorNotice message={bookings.error ?? cancel.error} />
          {bookings.loading && !bookings.data ? <LoadingRows /> : list.length === 0 ? (
            <EmptyState icon={Ticket} title="Aucune réservation">Rien ne correspond à ce filtre pour le moment.</EmptyState>
          ) : (
            <div className="table-wrap">
              <table className="table">
                <thead><tr><th>Équipe</th><th>Salle</th><th>Créneau</th><th>Joueurs</th><th>Montant</th><th>État</th><th /></tr></thead>
                <tbody>
                  {list.map((b) => {
                    const slot = slotsById.get(b.slot_id)
                    return (
                      <tr key={b.id}>
                        <td><span className="strong">{b.team_name}</span><br /><span className="faint">{b.contact_email}</span></td>
                        <td>{roomsById.get(b.room_id)?.name ?? `#${b.room_id}`}</td>
                        <td className="num">{slot ? `${formatShortDay(slot.starts_at)} · ${formatTime(slot.starts_at)}` : '—'}</td>
                        <td className="num">{b.players_count}</td>
                        <td className="num strong">{formatMoney(b.total_price)}</td>
                        <td><Badge tone={BOOKING_STATUS[b.status].tone}>{BOOKING_STATUS[b.status].label}</Badge></td>
                        <td className="actions">
                          {b.status === 'confirmed' && (
                            <button className="btn btn-ghost-danger btn-sm" onClick={() => cancelBooking(b.id)} disabled={cancel.pending}><Ban size={15} /> Annuler</button>
                          )}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Panel>
        <Panel title="Nouvelle réservation" icon={TicketPlus}>
          <BookingForm roomsById={roomsById} onBooked={() => { void bookings.reload(); void slots.reload() }} />
        </Panel>
      </div>
    </>
  )
}
