import { useMemo } from 'react'
import { bookingsApi } from '../bookings'
import type { Slot, SlotLabel } from '../planning'
import { staffApi, useGameMasters } from '../staff'
import { useAsync } from '../../shared/hooks/useAsync'

/**
 * Croise trois modules (planning, réservations, staff) pour étiqueter chaque
 * créneau : équipe, joueurs, maître du jeu. Planning ne connaît pas ces modules ;
 * c'est la composition (app/routes.tsx) qui lui injecte ce hook.
 */
export function useSlotLabels(slots: Slot[]): Map<number, SlotLabel> {
  const key = slots.map((s) => `${s.id}:${s.status}`).join(',')
  const bookings = useAsync(() => bookingsApi.list(), [key])
  const assignments = useAsync(() => staffApi.listAssignments(), [key])
  const { byId: gmsById } = useGameMasters()

  return useMemo(() => {
    const labels = new Map<number, SlotLabel>()
    const slotIds = new Set(slots.map((s) => s.id))
    for (const b of bookings.data ?? []) {
      if (!slotIds.has(b.slot_id) || b.status === 'cancelled') continue
      const a = (assignments.data ?? []).find((x) => x.slot_id === b.slot_id)
      const gm = a ? gmsById.get(a.game_master_id)?.first_name : undefined
      labels.set(b.slot_id, { title: b.team_name, detail: `${b.players_count} joueurs · ${gm ?? 'sans MJ'}` })
    }
    return labels
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bookings.data, assignments.data, gmsById, key])
}
