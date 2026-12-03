import { cn } from '@/lib/utils'

/** Pyranose-ring logo mark: five carbons + one ring oxygen. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn('size-9', className)} aria-hidden="true">
      <polygon
        points="20,3 35,11.5 35,28.5 20,37 5,28.5 5,11.5"
        fill="var(--primary)"
      />
      <polygon
        points="20,9 29.5,14.5 29.5,25.5 20,31 10.5,25.5 10.5,14.5"
        fill="none"
        stroke="var(--background)"
        strokeWidth="2"
      />
      <circle cx="29.5" cy="14.5" r="4" fill="var(--accent)" />
      <text
        x="29.5"
        y="16.6"
        textAnchor="middle"
        fontSize="5.6"
        fontWeight="700"
        fill="var(--accent-foreground)"
        fontFamily="var(--font-formula)"
      >
        O
      </text>
    </svg>
  )
}

type Sub = { up: string; down: string }

/**
 * Haworth projection of D-glucopyranose. Toggle `anomer` to flip C1.
 * Geometry: C1 right, ring O back-right, C5 back-left, C4 left, C3/C2 front.
 */
export function HaworthGlucose({
  anomer,
  className,
  showLabels = true,
}: {
  anomer: 'alpha' | 'beta'
  className?: string
  showLabels?: boolean
}) {
  const v = {
    c1: [292, 128],
    o: [236, 84],
    c5: [124, 84],
    c4: [68, 128],
    c3: [124, 172],
    c2: [236, 172],
  } as const
  const subs: { at: readonly [number, number]; sub: Sub; name: string; anomeric?: boolean }[] = [
    { at: v.c1, sub: anomer === 'alpha' ? { up: 'H', down: 'OH' } : { up: 'OH', down: 'H' }, name: '1', anomeric: true },
    { at: v.c2, sub: { up: 'H', down: 'OH' }, name: '2' },
    { at: v.c3, sub: { up: 'OH', down: 'H' }, name: '3' },
    { at: v.c4, sub: { up: 'H', down: 'OH' }, name: '4' },
    { at: v.c5, sub: { up: 'CH₂OH', down: 'H' }, name: '5' },
  ]
  return (
    <svg
      viewBox="0 0 360 260"
      className={className}
      role="img"
      aria-label={`Haworth projection of ${anomer === 'alpha' ? 'α' : 'β'}-D-glucopyranose`}
    >
      {/* back edges */}
      <path
        d={`M${v.c4} L${v.c5} L${v.o} L${v.c1}`}
        stroke="var(--foreground)"
        strokeWidth="2.5"
        fill="none"
        strokeLinejoin="round"
      />
      {/* front edges (thick, closer to viewer) */}
      <path
        d={`M${v.c1} L${v.c2} L${v.c3} L${v.c4}`}
        stroke="var(--foreground)"
        strokeWidth="9"
        fill="none"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {/* ring oxygen */}
      <circle cx={v.o[0]} cy={v.o[1]} r="13" fill="var(--background)" />
      <text
        x={v.o[0]}
        y={v.o[1] + 6}
        textAnchor="middle"
        fontSize="18"
        fontWeight="700"
        fill="var(--accent)"
        fontFamily="var(--font-formula)"
      >
        O
      </text>
      {subs.map(({ at, sub, name, anomeric }) => {
        const [x, y] = at
        const len = 38
        return (
          <g key={name} fontFamily="var(--font-formula)" fontSize="14">
            <line x1={x} y1={y} x2={x} y2={y - len} stroke="var(--foreground)" strokeWidth="2" />
            <line x1={x} y1={y} x2={x} y2={y + len} stroke="var(--foreground)" strokeWidth="2" />
            <text
              x={x}
              y={y - len - 6}
              textAnchor="middle"
              fill={anomeric && sub.up === 'OH' ? 'var(--accent)' : 'var(--foreground)'}
              fontWeight={anomeric ? 700 : 400}
              key={`${name}-up-${sub.up}`}
              className="pop"
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            >
              {sub.up}
            </text>
            <text
              x={x}
              y={y + len + 17}
              textAnchor="middle"
              fill={anomeric && sub.down === 'OH' ? 'var(--accent)' : 'var(--foreground)'}
              fontWeight={anomeric ? 700 : 400}
              key={`${name}-down-${sub.down}`}
              className="pop"
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            >
              {sub.down}
            </text>
            {showLabels && (
              <text
                x={x + (name === '4' ? -16 : name === '1' ? 16 : name === '5' ? -14 : 12)}
                y={y + (name === '5' ? -6 : 18)}
                fontSize="11"
                fill="var(--muted-foreground)"
                textAnchor="middle"
              >
                C{name}
              </text>
            )}
          </g>
        )
      })}
      {/* C6 hint */}
      {showLabels && (
        <text x={v.c5[0] + 34} y={v.c5[1] - 48} fontSize="11" fill="var(--muted-foreground)" fontFamily="var(--font-formula)">
          C6
        </text>
      )}
    </svg>
  )
}

/** Fischer projection of open-chain D-(+)-glucose. */
export function FischerGlucose({ className }: { className?: string }) {
  const rows: [string, string][] = [
    ['H', 'OH'],
    ['HO', 'H'],
    ['H', 'OH'],
    ['H', 'OH'],
  ]
  const x = 180
  return (
    <svg viewBox="0 0 360 260" className={className} role="img" aria-label="Fischer projection of open-chain D-glucose">
      <g fontFamily="var(--font-formula)" fontSize="15" fill="var(--foreground)">
        <text x={x} y="26" textAnchor="middle" fontWeight="700" fill="var(--accent)">
          CHO
        </text>
        <text x={x + 52} y="26" fontSize="11" fill="var(--muted-foreground)">
          C1
        </text>
        <line x1={x} y1="34" x2={x} y2="226" stroke="var(--foreground)" strokeWidth="2" />
        {rows.map(([l, r], i) => {
          const y = 66 + i * 40
          return (
            <g key={i}>
              <line x1={x - 50} y1={y} x2={x + 50} y2={y} stroke="var(--foreground)" strokeWidth="2" />
              <text x={x - 58} y={y + 5} textAnchor="end">
                {l}
              </text>
              <text x={x + 58} y={y + 5}>
                {r}
              </text>
              <text x={x + 108} y={y + 5} fontSize="11" fill="var(--muted-foreground)">
                C{i + 2}
              </text>
            </g>
          )
        })}
        <text x={x} y="248" textAnchor="middle" fontWeight="700">
          CH₂OH
        </text>
      </g>
    </svg>
  )
}

const BASE_COLORS: Record<string, string> = {
  A: 'var(--t-protein)',
  T: 'var(--t-carb)',
  U: 'var(--t-hormone)',
  G: 'var(--t-nucleic)',
  C: 'var(--t-vitamin)',
}

export function baseColor(b: string) {
  return BASE_COLORS[b] ?? 'var(--muted-foreground)'
}

/** Decorative vertical double helix. */
export function HelixArt({ className, rungs = 14 }: { className?: string; rungs?: number }) {
  const seq = 'ATGCGTACCGATTGCA'
  const pairOf: Record<string, string> = { A: 'T', T: 'A', G: 'C', C: 'G' }
  const h = 520
  const w = 160
  const step = h / rungs
  const amp = 56
  const strand = (phase: number) => {
    const pts: string[] = []
    for (let y = 0; y <= h; y += 6) {
      const x = w / 2 + amp * Math.sin((y / h) * Math.PI * 3 + phase)
      pts.push(`${x.toFixed(1)},${y}`)
    }
    return `M${pts.join(' L')}`
  }
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className} aria-hidden="true">
      {Array.from({ length: rungs }, (_, i) => {
        const y = step / 2 + i * step
        const t = (y / h) * Math.PI * 3
        const x1 = w / 2 + amp * Math.sin(t)
        const x2 = w / 2 + amp * Math.sin(t + Math.PI)
        const b = seq[i % seq.length]
        const mid = (x1 + x2) / 2
        return (
          <g key={i} strokeWidth="6" strokeLinecap="round">
            <line x1={x1} y1={y} x2={mid} y2={y} stroke={baseColor(b)} />
            <line x1={mid} y1={y} x2={x2} y2={y} stroke={baseColor(pairOf[b])} />
          </g>
        )
      })}
      <path d={strand(0)} stroke="var(--primary)" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d={strand(Math.PI)} stroke="var(--primary)" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.55" />
    </svg>
  )
}
