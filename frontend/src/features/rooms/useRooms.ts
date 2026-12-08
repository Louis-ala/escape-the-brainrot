import { useMemo } from 'react'
import { useAsync } from '../../shared/hooks/useAsync'
import { roomsApi, type Room } from './api'

/** Liste des salles + index par id, réutilisable par les autres features. */
export function useRooms() {
  const state = useAsync(() => roomsApi.list(), [])
  const byId = useMemo(() => new Map<number, Room>((state.data ?? []).map((r) => [r.id, r])), [state.data])
  return { ...state, rooms: state.data ?? [], byId }
}
