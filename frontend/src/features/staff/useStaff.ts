import { useMemo } from 'react'
import { useAsync } from '../../shared/hooks/useAsync'
import { staffApi, type GameMaster } from './api'

export function useGameMasters() {
  const state = useAsync(() => staffApi.listGameMasters(), [])
  const byId = useMemo(() => new Map<number, GameMaster>((state.data ?? []).map((g) => [g.id, g])), [state.data])
  return { ...state, gameMasters: state.data ?? [], byId }
}
