import { useState } from 'react'
import { ArrowRight, FlaskConical } from 'lucide-react'

import { FischerGlucose, HaworthGlucose } from '@/components/molecules'
import { cn } from '@/lib/utils'
import { Widget } from './widget'

const CLASSES = [
  {
    key: 'mono',
    name: 'Monosaccharides',
    rule: 'Cannot be hydrolysed into simpler units',
    examples: ['Glucose', 'Fructose', 'Ribose', 'Galactose'],
    note: 'Aldoses carry –CHO (glucose); ketoses carry >C=O (fructose). Named by carbon count: triose, tetrose, pentose, hexose.',
  },
  {
    key: 'oligo',
    name: 'Oligosaccharides',
    rule: 'Give 2–10 monosaccharide units on hydrolysis',
    examples: ['Sucrose', 'Maltose', 'Lactose'],
    note: 'Disaccharides are the most common. Two units are joined by an oxide linkage called a glycosidic linkage.',
  },
  {
    key: 'poly',
    name: 'Polysaccharides',
    rule: 'Give a large number of monosaccharide units',
    examples: ['Starch', 'Cellulose', 'Glycogen'],
    note: 'Not sweet in taste, so called non-sugars. Mainly act as food storage (starch, glycogen) or structural material (cellulose).',
  },
] as const

export function CarbClassifier() {
  const [active, setActive] = useState<(typeof CLASSES)[number]['key']>('mono')
  const current = CLASSES.find((c) => c.key === active)!
  return (
    <Widget
      title="Classify by hydrolysis"
      hint="Tap a branch of the tree"
    >
      <div className="grid gap-6 md:grid-cols-[1fr_1.1fr]">
        <div className="relative pl-6">
          <div className="absolute top-3 bottom-8 left-2 w-0.5 bg-border" aria-hidden="true" />
          <p className="mb-3 font-display text-lg font-bold">Carbohydrates</p>
          <div className="flex flex-col gap-3" role="tablist" aria-label="Carbohydrate classes">
            {CLASSES.map((c) => (
              <button
                key={c.key}
                role="tab"
                aria-selected={active === c.key}
                onClick={() => setActive(c.key)}
                className={cn(
                  'relative rounded-xl border-2 px-4 py-3 text-left transition-all motion-reduce:transition-none',
                  active === c.key
                    ? 'border-t-carb bg-t-carb/15 shadow-[4px_4px_0_var(--t-carb)]'
                    : 'border-border bg-card hover:border-t-carb/60',
                )}
              >
                <span className="absolute top-1/2 -left-4 h-0.5 w-4 bg-border" aria-hidden="true" />
                <span className="block font-bold">{c.name}</span>
                <span className="block text-sm text-muted-foreground">{c.rule}</span>
              </button>
            ))}
          </div>
        </div>
        <div key={current.key} className="rise rounded-xl bg-secondary/60 p-5">
          <p className="text-xs font-bold tracking-[0.16em] text-muted-foreground uppercase">Examples</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {current.examples.map((e) => (
              <span key={e} className="rounded-full border border-t-carb bg-card px-3 py-1 text-sm font-bold">
                {e}
              </span>
            ))}
          </div>
          <p className="mt-4 leading-relaxed">{current.note}</p>
        </div>
      </div>
    </Widget>
  )
}

type View = 'open' | 'alpha' | 'beta'

export function GlucoseStructures() {
  const [view, setView] = useState<View>('open')
  const caption: Record<View, string> = {
    open: 'Open-chain D-(+)-glucose. The –OH on C5 (the lowest asymmetric carbon) points right, so it belongs to the D-series. The aldehyde at C1 explains reactions with HCN, NH₂OH and bromine water.',
    alpha:
      'α-D-glucopyranose: the –OH at C5 has attacked the C1 aldehyde to form a six-membered ring with one oxygen. Here the new –OH at C1 points down, on the opposite face to the CH₂OH group. Melting point 419 K.',
    beta: 'β-D-glucopyranose: identical except at C1, where –OH now points up. α and β are anomers and C1 is the anomeric carbon. Melting point 423 K.',
  }
  return (
    <Widget title="Glucose: open chain vs ring" hint="Switch structures and watch C1">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Glucose structure">
        {(
          [
            ['open', 'Fischer (open chain)'],
            ['alpha', 'α-anomer (Haworth)'],
            ['beta', 'β-anomer (Haworth)'],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            role="tab"
            aria-selected={view === k}
            onClick={() => setView(k)}
            className={cn(
              'rounded-full border-2 px-4 py-1.5 text-sm font-bold transition-colors motion-reduce:transition-none',
              view === k ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card hover:border-primary/50',
            )}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="mt-5 grid items-center gap-6 md:grid-cols-[1.1fr_1fr]">
        <div className="rounded-xl border border-border bg-card p-3">
          {view === 'open' ? (
            <FischerGlucose className="mx-auto h-64 w-full" />
          ) : (
            <HaworthGlucose anomer={view} className="mx-auto h-64 w-full" />
          )}
        </div>
        <p key={view} className="rise leading-relaxed">
          {caption[view]}
        </p>
      </div>
    </Widget>
  )
}

const EVIDENCE = [
  {
    reagent: 'HI, prolonged heating',
    product: 'n-Hexane',
    proves: 'All six carbons are in one straight chain.',
  },
  {
    reagent: 'Hydroxylamine (NH₂OH)',
    product: 'Oxime',
    proves: 'A carbonyl group (>C=O) is present.',
  },
  {
    reagent: 'HCN',
    product: 'Cyanohydrin',
    proves: 'Confirms the carbonyl group.',
  },
  {
    reagent: 'Bromine water',
    product: 'Gluconic acid (C₆ acid)',
    proves: 'The carbonyl is an aldehyde (–CHO), since it oxidises without losing carbon.',
  },
  {
    reagent: 'Acetic anhydride',
    product: 'Glucose pentaacetate',
    proves: 'Five –OH groups, each on a different carbon.',
  },
  {
    reagent: 'Nitric acid',
    product: 'Saccharic acid (dicarboxylic)',
    proves: 'A primary alcohol (–CH₂OH) is present besides –CHO.',
  },
]

const ANOMALIES = [
  'No Schiff’s test and no 2,4-DNP test despite an aldehyde group.',
  'Does not form the hydrogensulphite addition product with NaHSO₃.',
  'Glucose pentaacetate does not react with hydroxylamine — so no free –CHO.',
  'Exists in two crystalline forms, α and β.',
]

export function GlucoseEvidence() {
  const [picked, setPicked] = useState<number | null>(null)
  const [seen, setSeen] = useState<Set<number>>(new Set())
  const [showTwist, setShowTwist] = useState(false)
  const pick = (i: number) => {
    setPicked(i)
    setSeen((s) => new Set(s).add(i))
  }
  return (
    <Widget title="Reaction bench: how we know glucose’s structure" hint={`${seen.size}/${EVIDENCE.length} reagents tried`}>
      <div className="grid gap-5 md:grid-cols-[1fr_1.2fr]">
        <div className="grid grid-cols-2 gap-2">
          {EVIDENCE.map((e, i) => (
            <button
              key={e.reagent}
              onClick={() => pick(i)}
              className={cn(
                'flex items-start gap-2 rounded-lg border-2 p-3 text-left text-sm font-bold transition-all motion-reduce:transition-none',
                picked === i
                  ? 'border-accent bg-accent/10'
                  : seen.has(i)
                    ? 'border-t-carb/60 bg-card'
                    : 'border-dashed border-border bg-card hover:border-accent/60',
              )}
            >
              <FlaskConical className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              {e.reagent}
            </button>
          ))}
        </div>
        <div className="flex min-h-48 flex-col justify-center rounded-xl bg-primary p-6 text-primary-foreground" aria-live="polite">
          {picked === null ? (
            <p className="text-primary-foreground/75">
              Add a reagent to glucose (C₆H₁₂O₆) and see what forms. Each reaction is one clue in the
              puzzle of its structure.
            </p>
          ) : (
            <div key={picked} className="rise">
              <p className="font-chem text-sm text-primary-foreground/70">
                Glucose + {EVIDENCE[picked].reagent}
              </p>
              <p className="mt-2 flex items-center gap-2 font-display text-2xl font-bold">
                <ArrowRight className="size-5 text-highlight" aria-hidden="true" />
                {EVIDENCE[picked].product}
              </p>
              <p className="mt-4 border-t border-primary-foreground/20 pt-3">
                <span className="font-bold text-highlight">Proves: </span>
                {EVIDENCE[picked].proves}
              </p>
            </div>
          )}
        </div>
      </div>
      <div className="mt-5">
        <button
          onClick={() => setShowTwist((v) => !v)}
          className="text-sm font-bold text-accent underline underline-offset-4"
          aria-expanded={showTwist}
        >
          {showTwist ? 'Hide' : 'Plot twist:'} facts the open chain can’t explain
        </button>
        {showTwist && (
          <ul className="rise mt-3 grid gap-2 sm:grid-cols-2">
            {ANOMALIES.map((a) => (
              <li key={a} className="rounded-lg border border-border bg-card p-3 text-sm">
                {a}
              </li>
            ))}
            <li className="rounded-lg bg-t-carb/20 p-3 text-sm font-bold sm:col-span-2">
              Conclusion: glucose exists mostly as a cyclic hemiacetal (pyranose ring), formed when the
              C5–OH adds to the C1 aldehyde.
            </li>
          </ul>
        )}
      </div>
    </Widget>
  )
}

const DISACCHARIDES = [
  {
    name: 'Sucrose',
    units: 'α-D-glucose + β-D-fructose',
    link: 'C1 (glucose) – C2 (fructose)',
    reducing: false,
    fact: 'Cane sugar. Hydrolysis gives laevorotatory invert sugar.',
  },
  {
    name: 'Maltose',
    units: '2 × α-D-glucose',
    link: 'C1 – C4',
    reducing: true,
    fact: 'Malt sugar; free aldehyde can form at C1 of the second unit.',
  },
  {
    name: 'Lactose',
    units: 'β-D-galactose + β-D-glucose',
    link: 'C1 (galactose) – C4 (glucose)',
    reducing: true,
    fact: 'Milk sugar.',
  },
]

export function DisaccharideTable() {
  return (
    <Widget title="Disaccharides side by side">
      <div className="grid gap-3 md:grid-cols-3">
        {DISACCHARIDES.map((d) => (
          <div key={d.name} className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center justify-between">
              <p className="font-display text-xl font-bold">{d.name}</p>
              <span
                className={cn(
                  'rounded-full px-2.5 py-0.5 text-xs font-bold',
                  d.reducing ? 'bg-success/15 text-success' : 'bg-destructive/10 text-destructive',
                )}
              >
                {d.reducing ? 'Reducing' : 'Non-reducing'}
              </span>
            </div>
            <dl className="mt-3 space-y-2 text-sm">
              <div>
                <dt className="text-xs font-bold tracking-wide text-muted-foreground uppercase">Units</dt>
                <dd>{d.units}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold tracking-wide text-muted-foreground uppercase">Glycosidic link</dt>
                <dd className="font-chem">{d.link}</dd>
              </div>
            </dl>
            <p className="mt-3 border-t border-border pt-3 text-sm text-muted-foreground">{d.fact}</p>
          </div>
        ))}
      </div>
    </Widget>
  )
}

export function PolysaccharideCompare() {
  const [which, setWhich] = useState<'amylose' | 'amylopectin' | 'cellulose' | 'glycogen'>('amylose')
  const info = {
    amylose: { desc: 'Water-soluble part of starch (15–20%). Long unbranched chain of 200–1000 α-D-glucose units, C1–C4 linked.', branch: 0, beta: false },
    amylopectin: { desc: 'Insoluble part of starch (80–85%). Branched: C1–C4 links along the chain, C1–C6 links at branch points.', branch: 2, beta: false },
    cellulose: { desc: 'Most abundant organic substance in plants and main component of cell walls. Straight chains of β-D-glucose, C1–C4 linked.', branch: 0, beta: true },
    glycogen: { desc: 'Animal starch — stored in liver, muscles and brain; also in yeast and fungi. Like amylopectin but more highly branched.', branch: 4, beta: false },
  }[which]
  const beads = 12
  return (
    <Widget title="Polysaccharide shapes" hint="Each bead is one glucose unit">
      <div className="flex flex-wrap gap-2">
        {(['amylose', 'amylopectin', 'cellulose', 'glycogen'] as const).map((k) => (
          <button
            key={k}
            onClick={() => setWhich(k)}
            aria-pressed={which === k}
            className={cn(
              'rounded-full border-2 px-4 py-1.5 text-sm font-bold capitalize',
              which === k ? 'border-t-carb bg-t-carb text-foreground' : 'border-border bg-card',
            )}
          >
            {k}
          </button>
        ))}
      </div>
      <div className="mt-5 grid items-center gap-5 md:grid-cols-[1.3fr_1fr]">
        <svg viewBox="0 0 400 150" className="w-full rounded-xl border border-border bg-card" role="img" aria-label={`Bead model of ${which}`}>
          {Array.from({ length: beads }, (_, i) => {
            const x = 26 + i * 32
            const y = 100
            return (
              <g key={`m-${which}-${i}`}>
                {i > 0 && <line x1={x - 32} y1={y} x2={x} y2={y} stroke="var(--foreground)" strokeWidth="2" />}
                <polygon
                  points={hex(x, y, 11)}
                  fill={info.beta ? 'var(--card)' : 'var(--t-carb)'}
                  stroke="var(--foreground)"
                  strokeWidth="2"
                  transform={info.beta && i % 2 ? `rotate(180 ${x} ${y})` : undefined}
                />
              </g>
            )
          })}
          {Array.from({ length: info.branch }, (_, b) => {
            const baseX = 26 + (2 + b * (info.branch > 2 ? 2 : 5)) * 32
            return Array.from({ length: 3 }, (_, j) => {
              const x = baseX + j * 26
              const y = 62 - j * 18
              return (
                <g key={`b-${which}-${b}-${j}`} className="pop" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
                  <line x1={j === 0 ? baseX : x - 26} y1={j === 0 ? 100 : y + 18} x2={x} y2={y} stroke="var(--accent)" strokeWidth="2" />
                  <polygon points={hex(x, y, 9)} fill="var(--t-carb)" stroke="var(--foreground)" strokeWidth="2" />
                </g>
              )
            })
          })}
          <text x="10" y="140" fontSize="11" fill="var(--muted-foreground)" fontFamily="var(--font-formula)">
            {info.branch ? 'orange links = C1–C6 branch points' : info.beta ? 'β-links: alternate units flip' : 'unbranched C1–C4 chain'}
          </text>
        </svg>
        <p key={which} className="rise leading-relaxed">
          {info.desc}
        </p>
      </div>
    </Widget>
  )
}

function hex(cx: number, cy: number, r: number) {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i + Math.PI / 6
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`
  }).join(' ')
}
