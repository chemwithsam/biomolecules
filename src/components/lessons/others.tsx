import { useMemo, useState } from 'react'
import { Dices, Eye, EyeOff } from 'lucide-react'

import { baseColor } from '@/components/molecules'
import { VITAMINS } from '@/data/games'
import { cn } from '@/lib/utils'
import { Widget } from './widget'

// ——— Vitamins ———

export function VitaminExplorer() {
  const [filter, setFilter] = useState<'all' | 'fat' | 'water'>('all')
  const [revealed, setRevealed] = useState<Set<string>>(new Set())
  const list = VITAMINS.filter((v) => filter === 'all' || v.solubility === filter)
  const allShown = list.every((v) => revealed.has(v.name))
  const toggle = (name: string) =>
    setRevealed((s) => {
      const n = new Set(s)
      if (n.has(name)) n.delete(name)
      else n.add(name)
      return n
    })
  return (
    <Widget title="Vitamin field guide" hint="Guess the deficiency, then tap to check">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Filter by solubility">
          {([
            ['all', 'All nine'],
            ['fat', 'Fat-soluble (A D E K)'],
            ['water', 'Water-soluble (B, C)'],
          ] as const).map(([k, label]) => (
            <button
              key={k}
              role="radio"
              aria-checked={filter === k}
              onClick={() => setFilter(k)}
              className={cn(
                'rounded-full border-2 px-4 py-1.5 text-sm font-bold',
                filter === k ? 'border-t-vitamin bg-t-vitamin text-primary-foreground' : 'border-border bg-card',
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          onClick={() =>
            setRevealed((s) => {
              const n = new Set(s)
              list.forEach((v) => (allShown ? n.delete(v.name) : n.add(v.name)))
              return n
            })
          }
          className="inline-flex items-center gap-1.5 text-sm font-bold text-accent"
        >
          {allShown ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          {allShown ? 'Hide answers' : 'Show all answers'}
        </button>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((v) => {
          const open = revealed.has(v.name)
          return (
            <button
              key={v.name}
              onClick={() => toggle(v.name)}
              aria-expanded={open}
              className={cn(
                'group flex min-h-40 flex-col rounded-xl border-2 p-4 text-left transition-colors motion-reduce:transition-none',
                open ? 'border-t-vitamin bg-t-vitamin/10' : 'border-border bg-card hover:border-t-vitamin/60',
              )}
            >
              <span className="flex w-full items-start justify-between gap-2">
                <span>
                  <span className="block font-display text-xl font-bold">{v.name}</span>
                  {v.chemical && <span className="block text-sm text-muted-foreground">{v.chemical}</span>}
                </span>
                <span
                  className={cn(
                    'shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold uppercase',
                    v.solubility === 'fat' ? 'bg-highlight/40' : 'bg-t-nucleic/15 text-t-nucleic',
                  )}
                >
                  {v.solubility}
                </span>
              </span>
              <span className="mt-2 text-sm">
                <span className="font-bold">Sources: </span>
                {v.sources}
              </span>
              <span className="mt-auto pt-3 text-sm">
                {open ? (
                  <span className="rise block font-bold text-destructive">{v.deficiency}</span>
                ) : (
                  <span className="text-muted-foreground italic">Deficiency → tap to reveal</span>
                )}
              </span>
            </button>
          )
        })}
      </div>
    </Widget>
  )
}

// ——— Nucleic acids ———

const DNA_PAIR: Record<string, string> = { A: 'T', T: 'A', G: 'C', C: 'G' }
const RNA_PAIR: Record<string, string> = { A: 'U', T: 'A', G: 'C', C: 'G' }

export function ComplementBuilder() {
  const [seq, setSeq] = useState('ATGCGTAC')
  const [mode, setMode] = useState<'dna' | 'rna'>('dna')
  const clean = seq.toUpperCase().replace(/[^ATGC]/g, '').slice(0, 16)
  const partner = clean.split('').map((b) => (mode === 'dna' ? DNA_PAIR : RNA_PAIR)[b])
  const hbonds = useMemo(
    () => clean.split('').reduce((n, b) => n + (b === 'G' || b === 'C' ? 3 : 2), 0),
    [clean],
  )
  const gc = clean.length ? Math.round((clean.replace(/[AT]/g, '').length / clean.length) * 100) : 0
  const random = () => {
    const bases = 'ATGC'
    setSeq(Array.from({ length: 10 }, () => bases[Math.floor(Math.random() * 4)]).join(''))
  }
  return (
    <Widget title="Base-pairing bench" hint="Type a DNA strand (A, T, G, C)">
      <div className="flex flex-wrap items-end gap-3">
        <label className="flex-1">
          <span className="mb-1 block text-xs font-bold tracking-[0.16em] text-muted-foreground uppercase">
            Template strand 5′ → 3′
          </span>
          <input
            value={seq}
            onChange={(e) => setSeq(e.target.value.toUpperCase().replace(/[^ATGC]/g, '').slice(0, 16))}
            className="w-full rounded-lg border-2 border-foreground/80 bg-background px-3 py-2 font-chem text-lg tracking-[0.3em] uppercase outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            aria-describedby="seq-help"
            spellCheck={false}
          />
        </label>
        <button onClick={random} className="inline-flex h-11 items-center gap-2 rounded-lg border-2 border-border bg-card px-4 text-sm font-bold">
          <Dices className="size-4" aria-hidden="true" /> Random
        </button>
        <div className="inline-flex h-11 rounded-lg border-2 border-foreground/80 bg-card p-1" role="radiogroup" aria-label="Partner strand type">
          {([
            ['dna', 'DNA partner'],
            ['rna', 'mRNA copy'],
          ] as const).map(([k, label]) => (
            <button
              key={k}
              role="radio"
              aria-checked={mode === k}
              onClick={() => setMode(k)}
              className={cn('rounded-md px-3 text-sm font-bold', mode === k ? 'bg-t-nucleic text-primary-foreground' : '')}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <p id="seq-help" className="mt-2 text-xs text-muted-foreground">
        Up to 16 bases. Other letters are ignored.
      </p>

      {clean.length === 0 ? (
        <div className="mt-5 rounded-xl border-2 border-dashed border-border p-8 text-center text-muted-foreground">
          Type a few bases above — try <span className="font-chem">GATTACA</span>.
        </div>
      ) : (
        <div className="mt-5 overflow-x-auto rounded-xl bg-primary p-4">
          <div className="inline-flex flex-col gap-1 font-chem text-primary-foreground">
            <span className="text-[11px] opacity-70">5′</span>
            <div className="flex gap-1.5">
              {clean.split('').map((b, i) => (
                <Tile key={`t-${i}-${b}`} base={b} />
              ))}
            </div>
            <div className="flex gap-1.5" aria-hidden="true">
              {clean.split('').map((b, i) => (
                <div key={`h-${i}`} className="flex h-8 w-10 items-center justify-center gap-1">
                  {Array.from({ length: b === 'G' || b === 'C' ? 3 : 2 }, (_, k) => (
                    <span key={k} className="h-full w-0.5 rounded bg-highlight" />
                  ))}
                </div>
              ))}
            </div>
            <div className="flex gap-1.5">
              {partner.map((b, i) => (
                <Tile key={`p-${i}-${b}-${mode}`} base={b} pop />
              ))}
            </div>
            <span className="text-[11px] opacity-70">3′</span>
          </div>
        </div>
      )}
      <dl className="mt-4 grid grid-cols-3 gap-3 text-center">
        <Stat label="Bases" value={clean.length} />
        <Stat label="H-bonds" value={mode === 'dna' ? hbonds : '—'} />
        <Stat label="GC content" value={`${gc}%`} />
      </dl>
      <p className="mt-3 text-sm text-muted-foreground">
        {mode === 'dna'
          ? 'A=T pairs share two hydrogen bonds, G≡C pairs share three — so GC-rich DNA holds together more tightly.'
          : 'In RNA, uracil (U) replaces thymine, so adenine on the template pairs with U on the mRNA copy.'}
      </p>
    </Widget>
  )
}

function Tile({ base, pop }: { base: string; pop?: boolean }) {
  return (
    <span
      className={cn('flex size-10 items-center justify-center rounded-md text-lg font-bold text-primary-foreground', pop && 'pop')}
      style={{ background: baseColor(base) }}
    >
      {base}
    </span>
  )
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg border border-border bg-card py-2">
      <dt className="text-[11px] font-bold tracking-wide text-muted-foreground uppercase">{label}</dt>
      <dd className="font-display text-2xl font-bold">{value}</dd>
    </div>
  )
}

const PARTS = {
  phosphate: { label: 'Phosphate group', text: 'Attached at the 5′ carbon of the sugar. Phosphates link nucleotides into a chain through 5′–3′ phosphodiester bonds.' },
  sugar: { label: 'Pentose sugar', text: 'β-D-2-deoxyribose in DNA (no –OH at C2′) or β-D-ribose in RNA.' },
  base: { label: 'Nitrogenous base', text: 'Joined at the 1′ carbon of the sugar. Purines: A, G. Pyrimidines: C, T (DNA) or U (RNA).' },
} as const

export function NucleotideAnatomy() {
  const [part, setPart] = useState<keyof typeof PARTS | null>(null)
  const [view, setView] = useState<'nucleoside' | 'nucleotide'>('nucleotide')
  const inView = (p: keyof typeof PARTS) => view === 'nucleotide' || p !== 'phosphate'
  return (
    <Widget title="Anatomy of a nucleotide" hint="Tap each part">
      <div className="grid items-center gap-5 md:grid-cols-[1fr_1fr]">
        <svg viewBox="0 0 340 200" className="w-full rounded-xl border border-border bg-card" role="img" aria-label="Phosphate, sugar and base of a nucleotide">
          <g opacity={inView('phosphate') ? 1 : 0.18} className="cursor-pointer" onClick={() => setPart('phosphate')}>
            <circle cx="56" cy="70" r="34" fill="var(--highlight)" stroke="var(--foreground)" strokeWidth={part === 'phosphate' ? 4 : 2} />
            <text x="56" y="76" textAnchor="middle" fontSize="16" fontWeight="700" fontFamily="var(--font-formula)" fill="var(--foreground)">PO₄</text>
          </g>
          <line x1="90" y1="78" x2="128" y2="96" stroke="var(--foreground)" strokeWidth="2.5" opacity={inView('phosphate') ? 1 : 0.18} />
          <g className="cursor-pointer" onClick={() => setPart('sugar')}>
            <polygon points="170,70 210,98 196,146 144,146 130,98" fill="var(--t-carb)" stroke="var(--foreground)" strokeWidth={part === 'sugar' ? 4 : 2} />
            <text x="170" y="118" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-formula)" fill="var(--foreground)">sugar</text>
          </g>
          <line x1="210" y1="98" x2="236" y2="88" stroke="var(--foreground)" strokeWidth="2.5" />
          <g className="cursor-pointer" onClick={() => setPart('base')}>
            <rect x="236" y="54" width="86" height="66" rx="12" fill="var(--t-nucleic)" stroke="var(--foreground)" strokeWidth={part === 'base' ? 4 : 2} />
            <text x="279" y="93" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="var(--font-formula)" fill="var(--primary-foreground)">base</text>
          </g>
          <text x="128" y="94" fontSize="10" fill="var(--muted-foreground)" fontFamily="var(--font-formula)">5′</text>
          <text x="214" y="112" fontSize="10" fill="var(--muted-foreground)" fontFamily="var(--font-formula)">1′</text>
          <text x="20" y="186" fontSize="12" fill="var(--muted-foreground)" fontFamily="var(--font-formula)">
            {view === 'nucleotide' ? 'nucleotide = base + sugar + phosphate' : 'nucleoside = base + sugar'}
          </text>
        </svg>
        <div className="space-y-4">
          <div className="inline-flex rounded-full border-2 border-foreground/80 bg-card p-1" role="radiogroup" aria-label="Show">
            {(['nucleoside', 'nucleotide'] as const).map((k) => (
              <button
                key={k}
                role="radio"
                aria-checked={view === k}
                onClick={() => setView(k)}
                className={cn('rounded-full px-4 py-1.5 text-sm font-bold capitalize', view === k ? 'bg-t-nucleic text-primary-foreground' : '')}
              >
                {k}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(PARTS) as (keyof typeof PARTS)[]).map((k) => (
              <button
                key={k}
                onClick={() => setPart(k)}
                aria-pressed={part === k}
                className={cn('rounded-full border-2 px-3 py-1 text-sm font-bold', part === k ? 'border-t-nucleic bg-t-nucleic/15' : 'border-border bg-card')}
              >
                {PARTS[k].label}
              </button>
            ))}
          </div>
          <p key={part ?? 'none'} className="rise min-h-20 leading-relaxed" aria-live="polite">
            {part ? PARTS[part].text : 'Select a part of the diagram to learn what it does.'}
          </p>
        </div>
      </div>
    </Widget>
  )
}

const DNA_RNA = [
  ['Sugar', 'β-D-2-deoxyribose', 'β-D-ribose'],
  ['Bases', 'A, G, C, T', 'A, G, C, U'],
  ['Strands', 'Double helix', 'Usually single'],
  ['Replication', 'Replicates itself', 'Does not replicate'],
  ['Main job', 'Stores hereditary information', 'Protein synthesis (mRNA, rRNA, tRNA)'],
]

export function DnaVsRna() {
  return (
    <Widget title="DNA vs RNA">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b-2 border-foreground/80 text-xs tracking-wide uppercase">
              <th className="py-2 pr-4"> </th>
              <th className="py-2 pr-4 text-t-nucleic">DNA</th>
              <th className="py-2 text-t-hormone">RNA</th>
            </tr>
          </thead>
          <tbody>
            {DNA_RNA.map(([k, d, r]) => (
              <tr key={k} className="border-b border-border">
                <th scope="row" className="py-2.5 pr-4 font-bold">{k}</th>
                <td className="py-2.5 pr-4">{d}</td>
                <td className="py-2.5">{r}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Widget>
  )
}

// ——— Hormones ———

const HORMONE_GROUPS = [
  {
    type: 'Steroids',
    items: [
      { name: 'Testosterone', job: 'Major male sex hormone, produced by the testes; responsible for male secondary characteristics.' },
      { name: 'Estradiol', job: 'Main female sex hormone; controls development of female secondary characteristics.' },
      { name: 'Progesterone', job: 'Prepares the uterus for implantation of the fertilised egg.' },
      { name: 'Glucocorticoids', job: 'From the adrenal cortex; control carbohydrate metabolism, inflammation and stress reactions.' },
      { name: 'Mineralocorticoids', job: 'From the adrenal cortex; control excretion of water and salt by the kidney.' },
    ],
  },
  {
    type: 'Polypeptides',
    items: [
      { name: 'Insulin', job: 'Lowers blood glucose. Works with glucagon to keep glucose within a narrow range.' },
      { name: 'Glucagon', job: 'Raises blood glucose — the counterpart of insulin.' },
      { name: 'Endorphins', job: 'Polypeptide messengers of the nervous system.' },
    ],
  },
  {
    type: 'Amino acid derivatives',
    items: [
      { name: 'Epinephrine', job: 'Adrenaline: “fight or flight” response.' },
      { name: 'Norepinephrine', job: 'Works with epinephrine in the fight-or-flight response.' },
      { name: 'Thyroxine', job: 'Iodinated tyrosine derivative from the thyroid. Low levels → hypothyroidism (lethargy, obesity); iodine deficiency → goitre; high levels → hyperthyroidism.' },
    ],
  },
]

export function HormoneBoard() {
  const [picked, setPicked] = useState('Insulin')
  const all = HORMONE_GROUPS.flatMap((g) => g.items.map((i) => ({ ...i, type: g.type })))
  const current = all.find((h) => h.name === picked)!
  return (
    <Widget title="Hormones by chemical type" hint="Tap a hormone">
      <div className="grid gap-5 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4">
          {HORMONE_GROUPS.map((g) => (
            <div key={g.type}>
              <p className="mb-2 text-xs font-bold tracking-[0.16em] text-muted-foreground uppercase">{g.type}</p>
              <div className="flex flex-wrap gap-2">
                {g.items.map((h) => (
                  <button
                    key={h.name}
                    onClick={() => setPicked(h.name)}
                    aria-pressed={picked === h.name}
                    className={cn(
                      'rounded-full border-2 px-3 py-1 text-sm font-bold',
                      picked === h.name ? 'border-t-hormone bg-t-hormone text-primary-foreground' : 'border-border bg-card hover:border-t-hormone/60',
                    )}
                  >
                    {h.name}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div key={picked} className="rise rounded-xl bg-primary p-5 text-primary-foreground" aria-live="polite">
          <p className="text-xs font-bold tracking-[0.16em] text-highlight uppercase">{current.type}</p>
          <p className="mt-1 font-display text-2xl font-bold">{current.name}</p>
          <p className="mt-3 leading-relaxed text-primary-foreground/85">{current.job}</p>
        </div>
      </div>
    </Widget>
  )
}
