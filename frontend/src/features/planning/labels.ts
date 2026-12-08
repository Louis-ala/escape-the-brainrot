import type { BadgeTone } from '../../shared/ui/Badge'
import type { SlotStatus } from './api'

export const SLOT_STATUS: Record<SlotStatus, { label: string; tone: BadgeTone }> = {
  open: { label: 'Libre', tone: 'green' },
  booked: { label: 'Réservé', tone: 'violet' },
  cancelled: { label: 'Annulé', tone: 'red' },
}
