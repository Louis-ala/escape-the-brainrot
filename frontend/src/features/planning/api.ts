import { http, query } from '../../shared/api/http'

export type SlotStatus = 'open' | 'booked' | 'cancelled'

export interface Slot {
  id: number
  room_id: number
  starts_at: string
  ends_at: string
  status: SlotStatus
}

export const planningApi = {
  list: (filters: { room_id?: number; day?: string; status?: SlotStatus } = {}) =>
    http.get<Slot[]>(`/slots${query({ ...filters })}`),
  plan: (room_id: number, starts_at: string) => http.post<Slot>('/slots', { room_id, starts_at }),
  cancel: (id: number) => http.post<Slot>(`/slots/${id}/cancel`),
}
