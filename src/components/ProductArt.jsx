// Jednoduchá SVG ilustrace produktu podle tvaru obalu – místo fotek.
export default function ProductArt({ shape, color, size = 'md' }) {
  const shapes = {
    bottle: (
      <>
        <rect x="68" y="22" width="24" height="18" rx="3" fill="#2a2522" opacity=".85" />
        <rect x="74" y="38" width="12" height="8" fill="#2a2522" opacity=".6" />
        <rect x="46" y="46" width="68" height="92" rx="16" fill={color} />
        <rect x="56" y="58" width="10" height="66" rx="5" fill="#fff" opacity=".35" />
        <rect x="62" y="96" width="36" height="20" rx="3" fill="#fff" opacity=".7" />
      </>
    ),
    jar: (
      <>
        <rect x="40" y="58" width="80" height="22" rx="6" fill="#2a2522" opacity=".8" />
        <rect x="36" y="78" width="88" height="62" rx="14" fill={color} />
        <rect x="46" y="88" width="10" height="40" rx="5" fill="#fff" opacity=".35" />
        <rect x="62" y="100" width="40" height="18" rx="3" fill="#fff" opacity=".7" />
      </>
    ),
    tube: (
      <>
        <path d="M58 30 h44 l-4 96 h-36 z" fill={color} />
        <rect x="62" y="124" width="36" height="18" rx="4" fill="#2a2522" opacity=".8" />
        <rect x="56" y="26" width="48" height="8" rx="2" fill={color} opacity=".7" />
        <rect x="68" y="62" width="24" height="28" rx="3" fill="#fff" opacity=".7" />
        <rect x="64" y="40" width="6" height="74" rx="3" fill="#fff" opacity=".3" />
      </>
    ),
    dropper: (
      <>
        <ellipse cx="80" cy="30" rx="9" ry="12" fill="#2a2522" opacity=".85" />
        <rect x="70" y="38" width="20" height="16" rx="3" fill="#2a2522" opacity=".7" />
        <rect x="52" y="54" width="56" height="86" rx="12" fill={color} />
        <rect x="60" y="64" width="8" height="64" rx="4" fill="#fff" opacity=".35" />
        <rect x="66" y="92" width="30" height="18" rx="3" fill="#fff" opacity=".7" />
      </>
    ),
    candle: (
      <>
        <path d="M80 30 c6 8 6 14 0 20 c-6 -6 -6 -12 0 -20z" fill="#f2a541" />
        <rect x="79" y="48" width="2" height="12" fill="#2a2522" />
        <rect x="42" y="60" width="76" height="80" rx="10" fill={color} />
        <rect x="42" y="60" width="76" height="12" rx="6" fill="#fff" opacity=".35" />
        <rect x="56" y="96" width="48" height="22" rx="3" fill="#fff" opacity=".75" />
      </>
    ),
    diffuser: (
      <>
        <line x1="72" y1="66" x2="58" y2="14" stroke="#7a5c45" strokeWidth="3" />
        <line x1="80" y1="66" x2="80" y2="10" stroke="#7a5c45" strokeWidth="3" />
        <line x1="88" y1="66" x2="104" y2="16" stroke="#7a5c45" strokeWidth="3" />
        <rect x="70" y="58" width="20" height="12" rx="2" fill="#2a2522" opacity=".8" />
        <path d="M52 140 q-8 -40 18 -70 h20 q26 30 18 70 z" fill={color} />
        <rect x="64" y="106" width="32" height="18" rx="3" fill="#fff" opacity=".75" />
      </>
    ),
  }
  return (
    <svg className={`art art-${size}`} viewBox="0 0 160 160" aria-hidden="true">
      <ellipse cx="80" cy="146" rx="46" ry="6" fill="#2a2522" opacity=".08" />
      {shapes[shape] ?? shapes.bottle}
    </svg>
  )
}
