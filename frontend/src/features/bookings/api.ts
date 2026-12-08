import { http, query } from '../../shared/api/http'

export type BookingStatus = 'confirmed' | 'cancelled' | 'completed'

export interface BookingInput {
  slot_id: number
  team_name: string
  contact_email: string
  players_count: number
}

export interface Booking extends BookingInput {
  id: number
  room_id: number
  total_price: string
  status: BookingStatus
  created_at: string
}

export const bookingsApi = {
  list: (status?: BookingStatus) => http.get<Booking[]>(`/bookings${query({ status })}`),
  create: (input: BookingInput) => http.post<Booking>('/bookings', input),
  cancel: (id: number) => http.post<Booking>(`/bookings/${id}/cancel`),
}
