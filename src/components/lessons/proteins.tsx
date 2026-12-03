import { useState } from 'react'
import { Flame, Plus } from 'lucide-react'

import { cn } from '@/lib/utils'
import { Widget } from './widget'

const LEVELS = [
  {
    name: 'Primary',
    what: 'The sequence of amino acids in the chain.',
    bonds: 'Peptide bonds (covalent)',
    detail: 'Any change in this sequence creates a different protein.',
  },
  {
    name: 'Secondary',
    what: 'The shape a long chain adopts: α-helix or β-pleated sheet.',
    bonds: 'H-bonds between –C=O and –NH– of the backbone',
    detail: 'In the α-helix the chain twists into a right-handed screw; in a β-sheet chains lie side by side.',
  },
  {
    name: 'Tertiary',
    what: 'Further folding of the chain into the overall 3D shape.',
    bonds: 'H-bonds, disulphide links, van der Waals and electrostatic forces',
    detail: 'Gives rise to the two major shapes: fibrous and globular.',
  },
  {
    name: 'Quaternary',
    what: 'Spatial arrangement of two or more polypeptide subunits.',
    bonds: 'Same forces as tertiary, between subunits',
    detail: 'Haemoglobin has four subunits.',
  },
]

function LevelArt({ level, denatured }: { level: number; denatured: boolean }) {
  const colors = ['var(--t-protein)', 'var(--t-carb)', 'var(--t-nucleic)', 'var(--t-vitamin)', 'var(--t-enzyme)']
  if (level === 0 || denatured) {
    const pts = Array.from({ length: 11 }, (_, i) => {
      const x = 24 + i * 32
      const y = denatured ? 90 + Math.sin(i * 1.7) * 34 : 90
      return [x, y]
    })
    return (
      <svg viewBox="0 0 380 180" className="h-48 w-full" role="img" aria-label={denatured ? 'Unfolded chain after denaturation' : 'Linear chain of amino acids'}>
        <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke="var(--foreground)" strokeWidth="2.5" />
        {pts.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="11" fill={colors[i % colors.length]} stroke="var(--foreground)" strokeWidth="2" />
        ))}
      </svg>
    )
  }
  if (level === 1) {
    const path: string[] = []
    for (let t = 0; t <= 300; t += 3) {
      const x = 40 + t
      const y = 90 + 40 * Math.sin(t / 14)
      path.push(`${x},${y}`)
    }
    return (
      <svg viewBox="0 0 380 180" className="h-48 w-full" role="img" aria-label="Alpha helix">
        <polyline points={path.join(' ')} fill="none" stroke="var(--t-protein)" strokeWidth="9" strokeLinecap="round" />
        {Array.from({ length: 6 }, (_, i) => (
          <line key={i} x1={62 + i * 44} y1="54" x2={62 + i * 44} y2="126" stroke="var(--accent)" strokeDasharray="4 4" strokeWidth="2" />
        ))}
        <text x="40" y="170" fontSize="11" fill="var(--muted-foreground)" fontFamily="var(--font-formula)">
          dashed = hydrogen bonds
        </text>
      </svg>
    )
  }
  if (level === 2) {
    return (
      <svg viewBox="0 0 380 180" className="h-48 w-full" role="img" aria-label="Folded globular chain">
        <path
          d="M120,40 C220,10 300,60 260,100 C220,140 140,90 150,130 C160,170 270,160 280,130 M120,40 C60,60 70,120 110,110 C150,100 130,60 190,60"
          fill="none"
          stroke="var(--t-protein)"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <line x1="150" y1="130" x2="110" y2="110" stroke="var(--highlight)" strokeWidth="4" strokeDasharray="2 5" />
        <text x="18" y="170" fontSize="11" fill="var(--muted-foreground)" fontFamily="var(--font-formula)">
          yellow = disulphide bridge (–S–S–)
        </text>
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 380 180" className="h-48 w-full" role="img" aria-label="Four subunits packed together">
      {[
        [150, 60, 'var(--t-protein)'],
        [230, 60, 'var(--t-nucleic)'],
        [150, 125, 'var(--t-nucleic)'],
        [230, 125, 'var(--t-protein)'],
      ].map(([x, y, c], i) => (
        <ellipse key={i} cx={x as number} cy={y as number} rx="44" ry="34" fill={c as string} stroke="var(--foreground)" strokeWidth="2.5" opacity="0.9" />
      ))}
      <text x="300" y="170" fontSize="11" fill="var(--muted-foreground)" fontFamily="var(--font-formula)">
        α₂β₂
      </text>
    </svg>
  )
}

export function ProteinLevels() {
  const [level, setLevel] = useState(0)
  const [denatured, setDenatured] = useState(false)
  const L = LEVELS[level]
  return (
    <Widget title="Four levels of protein structure" hint="Step through, then try to denature it">
      <ol className="grid grid-cols-4 gap-2" aria-label="Structure levels">
        {LEVELS.map((l, i) => (
          <li key={l.name}>
            <button
              onClick={() => {
                setLevel(i)
                setDenatured(false)
              }}
              aria-current={level === i ? 'step' : undefined}
              className={cn(
                'w-full rounded-lg border-2 px-2 py-2 text-center text-xs font-bold sm:text-sm',
                level === i ? 'border-t-protein bg-t-protein text-accent-foreground' : 'border-border bg-card hover:border-t-protein/60',
              )}
            >
              <span className="block font-chem text-[10px] opacity-75">{i + 1}°</span>
              {l.name}
            </button>
          </li>
        ))}
      </ol>
      <div className="mt-5 grid items-center gap-5 md:grid-cols-[1.2fr_1fr]">
        <div className={cn('rounded-xl border border-border bg-card p-2', denatured && 'shake')}>
          <LevelArt level={level} denatured={denatured} />
        </div>
        <div key={`${level}-${denatured}`} className="rise space-y-3">
          {denatured ? (
            <>
              <p className="font-display text-xl font-bold text-destructive">Denatured</p>
              <p className="leading-relaxed">
                Heat or a change in pH broke the hydrogen bonds. Globules unfold and helices uncoil, so the
                protein loses its biological activity.
              </p>
              <p className="rounded-lg bg-highlight/30 p-3 text-sm font-bold">
                The primary structure — the amino acid sequence — survives, because peptide bonds are not
                broken.
              </p>
            </>
          ) : (
            <>
              <p className="font-display text-xl font-bold">{L.name} structure</p>
              <p className="leading-relaxed">{L.what}</p>
              <p className="text-sm">
                <span className="font-bold">Held by: </span>
                {L.bonds}
              </p>
              <p className="text-sm text-muted-foreground">{L.detail}</p>
            </>
          )}
          {level > 0 && (
            <button
              onClick={() => setDenatured((d) => !d)}
              className="inline-flex items-center gap-2 rounded-full border-2 border-destructive px-4 py-1.5 text-sm font-bold text-destructive hover:bg-destructive/10"
            >
              <Flame className="size-4" aria-hidden="true" />
              {denatured ? 'Restore the protein' : 'Heat it (boil the egg)'}
            </button>
          )}
        </div>
      </div>
    </Widget>
  )
}

const AMINO = [
  { name: 'Glycine', abbr: 'Gly', r: 'H' },
  { name: 'Alanine', abbr: 'Ala', r: 'CH₃' },
  { name: 'Valine', abbr: 'Val', r: 'CH(CH₃)₂' },
  { name: 'Serine', abbr: 'Ser', r: 'CH₂OH' },
  { name: 'Cysteine', abbr: 'Cys', r: 'CH₂SH' },
  { name: 'Lysine', abbr: 'Lys', r: '(CH₂)₄NH₂' },
]

function alphaCarbon(r: string) {
  return r === 'H' ? 'CH₂' : `CH(${r})`
}

export function PeptideBuilder() {
  const [a, setA] = useState(0)
  const [b, setB] = useState(1)
  const [joined, setJoined] = useState(false)
  const A = AMINO[a]
  const B = AMINO[b]
  const select = (which: 'a' | 'b', i: number) => {
    setJoined(false)
    if (which === 'a') setA(i)
    else setB(i)
  }
  return (
    <Widget title="Build a dipeptide" hint="Pick two amino acids, then join them">
      <div className="grid gap-4 sm:grid-cols-2">
        {(['a', 'b'] as const).map((which) => (
          <fieldset key={which}>
            <legend className="mb-2 text-xs font-bold tracking-[0.16em] text-muted-foreground uppercase">
              {which === 'a' ? 'N-terminal (free –NH₂)' : 'C-terminal (free –COOH)'}
            </legend>
            <div className="flex flex-wrap gap-2">
              {AMINO.map((am, i) => {
                const on = (which === 'a' ? a : b) === i
                return (
                  <button
                    key={am.abbr}
                    onClick={() => select(which, i)}
                    aria-pressed={on}
                    className={cn(
                      'rounded-full border-2 px-3 py-1 text-sm font-bold',
                      on ? 'border-t-protein bg-t-protein/15' : 'border-border bg-card',
                    )}
                  >
                    {am.abbr}
                  </button>
                )
              })}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="mt-5 overflow-x-auto rounded-xl bg-primary p-5 font-chem text-sm text-primary-foreground sm:text-base">
        {!joined ? (
          <p className="flex flex-wrap items-center gap-3 whitespace-nowrap">
            <span>H₂N–{alphaCarbon(A.r)}–CO<span className="text-highlight">OH</span></span>
            <Plus className="size-4" aria-hidden="true" />
            <span><span className="text-highlight">H</span>HN–{alphaCarbon(B.r)}–COOH</span>
          </p>
        ) : (
          <div className="rise space-y-2">
            <p className="whitespace-nowrap">
              H₂N–{alphaCarbon(A.r)}–<span className="rounded bg-accent px-1 text-accent-foreground">CO–NH</span>–
              {alphaCarbon(B.r)}–COOH <span className="text-primary-foreground/60">+ H₂O</span>
            </p>
            <p className="font-sans text-primary-foreground/80">
              {A.name}–{B.name} ({A.abbr}-{B.abbr}). The highlighted –CO–NH– is the peptide bond.
            </p>
          </div>
        )}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          onClick={() => setJoined((j) => !j)}
          className="rounded-full bg-accent px-5 py-2 text-sm font-bold text-accent-foreground shadow-[3px_3px_0_var(--foreground)] transition-transform active:translate-x-0.5 active:translate-y-0.5 active:shadow-none motion-reduce:transition-none"
        >
          {joined ? 'Split again (hydrolysis)' : 'Join them (lose H₂O)'}
        </button>
        {a !== b && (
          <span className="text-sm text-muted-foreground">
            Note: {A.abbr}-{B.abbr} and {B.abbr}-{A.abbr} are different dipeptides.
          </span>
        )}
      </div>
    </Widget>
  )
}

const ESSENTIAL = ['Phenylalanine', 'Valine', 'Threonine', 'Tryptophan', 'Isoleucine', 'Methionine', 'Histidine', 'Arginine', 'Leucine', 'Lysine']

export function EssentialAminoAcids() {
  const [reveal, setReveal] = useState(false)
  return (
    <Widget title="The ten essential amino acids" hint="Memory hook: PVT TIM HALL">
      <div className="flex flex-wrap gap-2">
        {ESSENTIAL.map((n) => (
          <span
            key={n}
            className="rounded-lg border-2 border-foreground/80 bg-card px-3 py-1.5 font-bold"
          >
            <span className="text-accent">{n[0]}</span>
            {reveal ? n.slice(1) : '••••'}
          </span>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <button onClick={() => setReveal((r) => !r)} className="text-sm font-bold text-accent underline underline-offset-4">
          {reveal ? 'Hide names and test yourself' : 'Reveal full names'}
        </button>
        <span className="text-sm text-muted-foreground">
          These cannot be made by the body and must come from food. The others are non-essential.
        </span>
      </div>
    </Widget>
  )
}

export function ActivationEnergy() {
  const [enzyme, setEnzyme] = useState(true)
  // energy profile: reactants at y=150, products at y=180 (exothermic)
  const peakAcid = 40
  const peakEnzyme = 105
  const curve = (peak: number) => `M20,150 C90,150 110,${peak} 160,${peak} C210,${peak} 230,180 300,180 L360,180`
  return (
    <Widget title="How enzymes lower the energy hill" hint="Sucrose hydrolysis">
      <div className="grid items-center gap-5 md:grid-cols-[1.3fr_1fr]">
        <svg viewBox="0 0 380 220" className="w-full rounded-xl border border-border bg-card" role="img" aria-label="Energy profile with and without enzyme">
          <line x1="20" y1="200" x2="370" y2="200" stroke="var(--foreground)" strokeWidth="2" />
          <line x1="20" y1="200" x2="20" y2="20" stroke="var(--foreground)" strokeWidth="2" />
          <text x="26" y="18" fontSize="11" fill="var(--muted-foreground)" fontFamily="var(--font-formula)">energy</text>
          <text x="300" y="214" fontSize="11" fill="var(--muted-foreground)" fontFamily="var(--font-formula)">progress →</text>
          <path d={curve(peakAcid)} fill="none" stroke="var(--muted-foreground)" strokeWidth="3" strokeDasharray={enzyme ? '6 6' : undefined} opacity={enzyme ? 0.5 : 1} />
          {enzyme && <path d={curve(peakEnzyme)} fill="none" stroke="var(--t-enzyme)" strokeWidth="4" className="rise" />}
          <line x1="160" y1="150" x2="160" y2={enzyme ? peakEnzyme : peakAcid} stroke="var(--accent)" strokeWidth="2.5" />
          <text x="168" y={((enzyme ? peakEnzyme : peakAcid) + 150) / 2 + 4} fontSize="13" fontWeight="700" fill="var(--accent)" fontFamily="var(--font-formula)">
            Eₐ = {enzyme ? '2.15' : '6.22'} kJ mol⁻¹
          </text>
          <text x="26" y="142" fontSize="11" fill="var(--foreground)" fontFamily="var(--font-formula)">sucrose + H₂O</text>
          <text x="262" y="194" fontSize="11" fill="var(--foreground)" fontFamily="var(--font-formula)">glucose + fructose</text>
        </svg>
        <div className="space-y-4">
          <div className="inline-flex rounded-full border-2 border-foreground/80 bg-card p-1" role="radiogroup" aria-label="Catalyst">
            {([
              [false, 'Acid (H⁺)'],
              [true, 'Enzyme (sucrase)'],
            ] as const).map(([v, label]) => (
              <button
                key={label}
                role="radio"
                aria-checked={enzyme === v}
                onClick={() => setEnzyme(v)}
                className={cn('rounded-full px-4 py-1.5 text-sm font-bold', enzyme === v ? 'bg-t-enzyme text-primary-foreground' : '')}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="leading-relaxed">
            An enzyme gives the reaction an easier path. The activation energy drops from{' '}
            <strong>6.22</strong> to <strong>2.15 kJ mol⁻¹</strong>, so the reaction runs fast at body
            temperature. The products — and the energy released — stay the same.
          </p>
        </div>
      </div>
    </Widget>
  )
}

const ENZYME_TABLE = [
  ['Maltase', 'Maltose', '2 Glucose'],
  ['Invertase', 'Sucrose', 'Glucose + Fructose'],
  ['Sucrase', 'Sucrose', 'Glucose + Fructose'],
  ['Oxidoreductase', 'Two substrates', 'One oxidised, one reduced'],
]

export function EnzymeTable() {
  return (
    <Widget title="Named after what they act on">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b-2 border-foreground/80 text-xs tracking-wide uppercase">
              <th className="py-2 pr-4">Enzyme</th>
              <th className="py-2 pr-4">Substrate</th>
              <th className="py-2">Products</th>
            </tr>
          </thead>
          <tbody>
            {ENZYME_TABLE.map(([e, s, p]) => (
              <tr key={e} className="border-b border-border">
                <td className="py-2.5 pr-4 font-bold">
                  {e.replace('ase', '')}
                  <span className="text-t-enzyme">ase</span>
                </td>
                <td className="py-2.5 pr-4">{s}</td>
                <td className="py-2.5">{p}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Widget>
  )
}
