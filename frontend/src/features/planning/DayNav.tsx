import { ChevronLeft, ChevronRight } from 'lucide-react'
import { addDays, formatDay, toDayKey } from '../../shared/lib/format'

export function DayNav({ day, onChange }: { day: Date; onChange: (d: Date) => void }) {
  const isToday = toDayKey(day) === toDayKey(new Date())
  return (
    <div className="day-nav">
      <button className="btn btn-icon" onClick={() => onChange(addDays(day, -1))} aria-label="Jour précédent"><ChevronLeft size={18} /></button>
      <span className="day-label">{formatDay(day)}</span>
      <button className="btn btn-icon" onClick={() => onChange(addDays(day, 1))} aria-label="Jour suivant"><ChevronRight size={18} /></button>
      <button className="btn" disabled={isToday} onClick={() => onChange(new Date())}>Aujourd'hui</button>
    </div>
  )
}
