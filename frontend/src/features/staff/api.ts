import { http, query } from '../../shared/api/http'

export interface GameMasterInput {
  first_name: string
  last_name: string
  email: string
  is_active: boolean
}

export interface GameMaster extends GameMasterInput {
  id: number
}

export interface Assignment {
  id: number
  game_master_id: number
  slot_id: number
  starts_at: string
  ends_at: string
}

export const staffApi = {
  listGameMasters: () => http.get<GameMaster[]>('/staff/game-masters'),
  hire: (input: GameMasterInput) => http.post<GameMaster>('/staff/game-masters', input),
  update: (id: number, input: GameMasterInput) => http.put<GameMaster>(`/staff/game-masters/${id}`, input),
  listAssignments: (game_master_id?: number) =>
    http.get<Assignment[]>(`/staff/assignments${query({ game_master_id })}`),
  assign: (game_master_id: number, slot_id: number) =>
    http.post<Assignment>('/staff/assignments', { game_master_id, slot_id }),
  unassign: (id: number) => http.delete(`/staff/assignments/${id}`),
}
