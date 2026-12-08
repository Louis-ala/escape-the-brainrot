/** Illustration du bandeau : arche de pierre, trou de serrure lumineux et chaînes (SVG original). */
function Chain({ x, links }: { x: number; links: number }) {
  return (
    <g stroke="#7d64b8" strokeWidth="3.5" fill="none">
      {Array.from({ length: links }, (_, i) =>
        i % 2 === 0
          ? <rect key={i} x={x - 5} y={i * 13 - 2} width="10" height="17" rx="5" />
          : <line key={i} x1={x} y1={i * 13 - 1} x2={x} y2={i * 13 + 14} strokeWidth="4" />,
      )}
    </g>
  )
}

export function DungeonArt() {
  return (
    <svg className="dungeon-art" viewBox="0 0 420 200" aria-hidden="true">
      <defs>
        <radialGradient id="keyglow" cx="50%" cy="55%" r="50%">
          <stop offset="0" stopColor="#ffe9a8" />
          <stop offset="0.35" stopColor="#ffc94d" />
          <stop offset="1" stopColor="#ffc94d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b2766" />
          <stop offset="1" stopColor="#21153b" />
        </linearGradient>
        <pattern id="bricks" width="44" height="22" patternUnits="userSpaceOnUse">
          <path d="M0 21.5h44M22 0v11M0 11h44M11 11v11M33 11v11" stroke="#140c24" strokeWidth="2" fill="none" />
        </pattern>
      </defs>
      <path d="M130 200V110a80 80 0 0 1 160 0v90z" fill="url(#stone)" />
      <path d="M130 200V110a80 80 0 0 1 160 0v90z" fill="url(#bricks)" opacity="0.7" />
      <path d="M156 200V114a54 54 0 0 1 108 0v86z" fill="#0b0614" />
      <circle cx="210" cy="140" r="64" fill="url(#keyglow)" opacity="0.55" />
      <path d="M210 112a16 16 0 0 0-8.5 29.6L195 178h30l-6.5-36.4A16 16 0 0 0 210 112z" fill="#ffd56b" />
      <Chain x={78} links={9} />
      <Chain x={342} links={7} />
      <path d="M68 116h20v14a10 10 0 0 1-20 0z" fill="#c99a2e" />
      <path d="M72 116v-6a6 6 0 0 1 12 0v6" stroke="#c99a2e" strokeWidth="3" fill="none" />
    </svg>
  )
}
