import { useEffect, useState } from 'react'

const read = () => window.location.hash.replace(/^#\/?/, '')

/** Navigation minimale par l'ancre de l'URL (#/planning) : pas besoin d'un routeur. */
export function useHashRoute() {
  const [path, setPath] = useState(read)
  useEffect(() => {
    const onChange = () => {
      setPath(read())
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return path
}
