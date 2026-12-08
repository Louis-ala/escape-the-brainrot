import { http, query } from '../../shared/api/http'

export type Difficulty = 'easy' | 'medium' | 'hard' | 'expert'

export interface RoomInput {
  name: string
  theme: string
  difficulty: Difficulty
  duration_minutes: number
  min_players: number
  max_players: number
  price_per_player: string
  is_active: boolean
}

export interface Room extends RoomInput {
  id: number
}

export const roomsApi = {
  list: (onlyActive = false) => http.get<Room[]>(`/rooms${query({ only_active: onlyActive || undefined })}`),
  create: (input: RoomInput) => http.post<Room>('/rooms', input),
  update: (id: number, input: RoomInput) => http.put<Room>(`/rooms/${id}`, input),
}
