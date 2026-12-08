export type BadgeTone = 'green' | 'gold' | 'violet' | 'red' | 'muted'

export function Badge({ tone, children }: { tone: BadgeTone; children: string }) {
  return <span className={`badge badge-${tone}`}>{children}</span>
}
