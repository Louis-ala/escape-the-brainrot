import { CalendarClock, CalendarPlus, MousePointerClick } from 'lucide-react'
import { useState } from 'react'
import { useRooms } from '../rooms'
import { useAction } from '../../shared/hooks/useAction'
import { useAsync } from '../../shared/hooks/useAsync'
import { formatRange, toDayKey } from '../../shared/lib/format'
import { Badge } from '../../shared/ui/Badge'
import { EmptyState, ErrorNotice, LoadingRows } from '../../shared/ui/Feedback'
import { PageHeader } from '../../shared/ui/PageHeader'
import { Panel } from '../../shared/ui/Panel'
import { planningApi, type Slot } from './api'
import { DayNav } from './DayNav'
import { SLOT_STATUS } from './labels'
import { SlotForm } from './SlotForm'
import { Timeline, type SlotLabel } from './Timeline'

const noLabels = (): Map<number, SlotLabel> | undefined => undefined

interface PlanningPageProps {
  /** Hook injecté par la composition pour enrichir les créneaux (équipe, MJ…). */
  useLabels?: (slots: Slot[]) => Map<number, SlotLabel> | undefined
}

export function PlanningPage({ useLabels = noLabels }: PlanningPageProps) {
  const [day, setDay] = useState(() => new Date())
  const [selected, setSelected] = useState<Slot | null>(null)
  const { rooms, byId } = useRooms()
  const slots = useAsync(() => planningApi.list({ day: toDayKey(day) }), [toDayKey(day)])
  const cancel = useAction()
  const list = slots.data ?? []
  const labels = useLabels(list)
  const counts = { open: 0, booked: 0, cancelled: 0 }
  list.forEach((s) => counts[s.status]++)

  async function cancelSelected() {
    if (!selected) return
    const updated = await cancel.run(() => planningApi.cancel(selected.id))
    if (updated) { setSelected(updated); void slots.reload() }
  }

  return (
    <>
      <PageHeader
        title="Planning"
        subtitle={`${list.length} créneaux · ${counts.booked} réservés · ${counts.open} libres · ${counts.cancelled} annulés`}
        actions={<DayNav day={day} onChange={(d) => { setDay(d); setSelected(null) }} />}
      />
      <div className="planning-layout">
        <Panel title="Frise de la journée" icon={CalendarClock}>
          <ErrorNotice message={slots.error} />
          {slots.loading && !slots.data ? <LoadingRows rows={4} /> : (
            <Timeline rooms={rooms} slots={list} day={day} labels={labels} selectedId={selected?.id} onSelect={(s) => { setSelected(s); cancel.clearError() }} />
          )}
          <div className="legend" aria-hidden="true">
            <span><i style={{ background: '#4a2596', borderColor: 'var(--violet)' }} />Réservé</span>
            <span><i style={{ background: '#6e470c', borderColor: 'var(--gold)' }} />En partie</span>
            <span><i style={{ borderColor: 'var(--green)', borderStyle: 'dashed' }} />Libre</span>
            <span><i style={{ borderColor: 'var(--red)' }} />Annulé</span>
          </div>
        </Panel>

        <div className="planning-side">
          <Panel title="Créneau sélectionné" icon={MousePointerClick}>
            {!selected ? (
              <EmptyState icon={MousePointerClick} title="Aucun créneau sélectionné">Cliquez sur un créneau de la frise.</EmptyState>
            ) : (
              <>
                <dl className="slot-facts">
                  <div><dt>Salle</dt><dd>{byId.get(selected.room_id)?.name ?? `#${selected.room_id}`}</dd></div>
                  <div><dt>Horaire</dt><dd className="num">{formatRange(selected.starts_at, selected.ends_at)}</dd></div>
                  {labels?.get(selected.id) && <div><dt>Équipe</dt><dd>{labels.get(selected.id)!.title}<br /><span className="faint">{labels.get(selected.id)!.detail}</span></dd></div>}
                  <div><dt>État</dt><dd><Badge tone={SLOT_STATUS[selected.status].tone}>{SLOT_STATUS[selected.status].label}</Badge></dd></div>
                </dl>
                <ErrorNotice message={cancel.error} />
                {selected.status !== 'cancelled' && (
                  <div className="form-actions">
                    <button className="btn btn-danger" onClick={cancelSelected} disabled={cancel.pending}>Annuler le créneau</button>
                  </div>
                )}
              </>
            )}
          </Panel>
          <Panel title="Planifier un créneau" icon={CalendarPlus}>
            <SlotForm rooms={rooms} day={day} onPlanned={() => void slots.reload()} />
          </Panel>
        </div>
      </div>
    </>
  )
}
