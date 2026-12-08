/**
 * API publique de la feature Salles : les autres features n'importent QUE d'ici,
 * comme les modules backend n'importent que rooms/public.py.
 */
export { roomsApi } from './api'
export type { Room, Difficulty } from './api'
export { DIFFICULTY_LABELS } from './labels'
export { RoomTile } from './RoomTile'
export { RoomsPage } from './RoomsPage'
export { useRooms } from './useRooms'
