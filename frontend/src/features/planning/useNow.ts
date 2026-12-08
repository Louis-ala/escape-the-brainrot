import { useEffect, useState } from 'react'

/** L'heure courante, rafraîchie chaque minute (pour la ligne « maintenant »). */
export function useNow(intervalMs = 60_000) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), intervalMs)
    return () => clearInterval(id)
  }, [intervalMs])
  return now
}
