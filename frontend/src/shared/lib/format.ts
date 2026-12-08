/** Formatage des dates, heures, montants et durées (fr-FR). */

const timeFmt = new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit' })
const dayFmt = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })
const shortDayFmt = new Intl.DateTimeFormat('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' })
const moneyFmt = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' })

/** Les dates de l'API sont en heure locale, sans fuseau : new Date() les lit comme telles. */
export const parseLocal = (iso: string) => new Date(iso)

export const formatTime = (iso: string) => timeFmt.format(parseLocal(iso))
export const formatRange = (start: string, end: string) => `${formatTime(start)} – ${formatTime(end)}`
export const formatDay = (date: Date) => dayFmt.format(date)
export const formatShortDay = (iso: string) => shortDayFmt.format(parseLocal(iso))
export const formatMoney = (amount: number | string) => moneyFmt.format(Number(amount))

/** 3240 -> "54:00" */
export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

/** Date -> "2027-01-15" (jour local, format attendu par l'API). */
export function toDayKey(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function addDays(date: Date, days: number): Date {
  const copy = new Date(date)
  copy.setDate(copy.getDate() + days)
  return copy
}

export const isSameDay = (iso: string, day: Date) => toDayKey(parseLocal(iso)) === toDayKey(day)
