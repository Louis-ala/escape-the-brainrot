import { http, query } from '../../shared/api/http'

export interface GameResultInput {
  booking_id: number
  escaped: boolean
  duration_seconds: number
  hints_used: number
}

export interface GameResult extends GameResultInput {
  id: number
  room_id: number
  team_name: string
  score_seconds: number
  recorded_at: string
}

export const gamesApi = {
  record: (input: GameResultInput) => http.post<GameResult>('/games/results', input),
  history: (room_id?: number) => http.get<GameResult[]>(`/games/results${query({ room_id })}`),
  leaderboard: (room_id?: number, limit = 10) =>
    http.get<GameResult[]>(`/games/leaderboard${query({ room_id, limit })}`),
}
