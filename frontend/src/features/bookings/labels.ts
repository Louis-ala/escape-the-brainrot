import type { BadgeTone } from '../../shared/ui/Badge'
import type { BookingStatus } from './api'

export const BOOKING_STATUS: Record<BookingStatus, { label: string; tone: BadgeTone }> = {
  confirmed: { label: 'Confirmée', tone: 'violet' },
  completed: { label: 'Jouée', tone: 'green' },
  cancelled: { label: 'Annulée', tone: 'red' },
}
