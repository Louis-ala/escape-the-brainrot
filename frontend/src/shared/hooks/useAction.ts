import { useState } from 'react'

/**
 * Exécute une action (création, annulation…) et garde son message d'erreur
 * métier, pour l'afficher à côté du bouton qui l'a déclenchée.
 */
export function useAction() {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function run<T>(action: () => Promise<T>): Promise<T | undefined> {
    setPending(true)
    setError(null)
    try {
      return await action()
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
      return undefined
    } finally {
      setPending(false)
    }
  }

  return { run, pending, error, clearError: () => setError(null) }
}
