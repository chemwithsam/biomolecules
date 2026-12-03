import { useCallback, useEffect, useRef, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'

import { EndCard, GameHeader, StatPill, useCountdown } from '@/components/game-kit'
import { baseColor } from '@/components/molecules'
import { recordGame } from '@/lib/progress'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/games/dna')({
  head: () => ({ meta: [{ title: 'Base Pair Rush — Helix & Hexose' }] }),
  component: DnaGame,
})

type Mode = 'dna' | 'rna'
const LEN = 8
const DURATION = 60
const BUTTONS: Record<Mode, string[]> = {
  dna: ['A', 'T', 'G', 'C'],
  rna: ['A', 'U', 'G', 'C'],
}
const PAIR: Record<Mode, Record<string, string>> = {
  dna: { A: 'T', T: 'A', G: 'C', C: 'G' },
  rna: { A: 'U', T: 'A', G: 'C', C: 'G' },
}

function randomStrand() {
  return Array.from({ length: LEN }, () => 'ATGC'[Math.floor(Math.random() * 4)])
}

function DnaGame() {
  const [mode, setMode] = useState<Mode | null>(null)
  const [running, setRunning] = useState(false)
  const [template, setTemplate] = useState<string[]>([])
  const [pos, setPos] = useState(0)
  const [score, setScore] = useState(0)
  const [strands, setStrands] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [wrongFlash, setWrongFlash] = useState(0)
  const [wrongAt, setWrongAt] = useState<number | null>(null)
  const [result, setResult] = useState<{ best: boolean; score: number } | null>(null)

  const scoreRef = useRef(0)
  useEffect(() => {
    scoreRef.current = score
  }, [score])

  const finish = useCallback(() => {
    setRunning(false)
    const s = scoreRef.current
    setResult({ best: recordGame('dna', s), score: s })
  }, [])

  const left = useCountdown(DURATION, running, finish)

  const begin = (m: Mode) => {
    setMode(m)
    setTemplate(randomStrand())
    setPos(0)
    setScore(0)
    setStrands(0)
    setMistakes(0)
    setWrongFlash(0)
    setWrongAt(null)
    setResult(null)
    setRunning(true)
  }

  const buttons = BUTTONS[mode ?? 'dna']

  const press = useCallback(
    (b: string) => {
      if (!running || !mode) return
      const need = PAIR[mode][template[pos]]
      if (b !== need) {
        setMistakes((m) => m + 1)
        setWrongFlash((w) => w + 1)
        setWrongAt(pos)
        return
      }
      setWrongAt(null)
      setScore((s) => s + 1)
      if (pos + 1 === LEN) {
        setScore((s) => s + 5)
        setStrands((n) => n + 1)
        setTemplate(randomStrand())
        setPos(0)
      } else {
        setPos(pos + 1)
      }
    },
    [running, mode, template, pos],
  )

  useEffect(() => {
    if (!running) return
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toUpperCase()
      if (buttons.includes(k)) press(k)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [running, press, buttons])

  return (
    <main className="mx-auto max-w-content px-4 py-10 sm:px-6 lg:py-14">
      <GameHeader
        game="dna"
        title="Base Pair Rush"
        color="var(--t-nucleic)"
        blurb="Sixty seconds on the clock. Build the partner strand one base at a time. +1 per base, +5 for every finished strand."
      />

      {!mode && (
        <div className="grid gap-4 md:grid-cols-2">
          {([
            ['dna', 'Replication', 'Build the complementary DNA strand: A↔T, G↔C.'],
            ['rna', 'Transcription', 'Build the mRNA copy: A→U, T→A, G↔C.'],
          ] as const).map(([m, t, d], idx) => (
            <button
              key={m}
              onClick={() => begin(m)}
              className={cn(
                'rise group rounded-2xl border-2 border-foreground/80 p-7 text-left shadow-[5px_5px_0_var(--foreground)] transition-transform hover:-translate-y-1 motion-reduce:transition-none',
                idx === 0 ? 'bg-t-nucleic text-primary-foreground' : 'bg-card',
              )}
            >
              <p className="font-chem text-xs opacity-75">Mode {idx + 1}</p>
              <p className="mt-2 font-display text-3xl font-bold">{t}</p>
              <p className="mt-2 opacity-85">{d}</p>
              <p className="mt-5 inline-flex items-center gap-1 font-bold">
                Start the clock <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </p>
            </button>
          ))}
        </div>
      )}

      {mode && result && (
        <EndCard
          title={mode === 'dna' ? 'Replication complete' : 'Transcription complete'}
          score={result.score}
          newBest={result.best}
          detail={`${strands} strand${strands === 1 ? '' : 's'} built · ${mistakes} mismatch${mistakes === 1 ? '' : 'es'}`}
          onReplay={() => begin(mode)}
        />
      )}

      {mode && !result && (
        <div className="mx-auto max-w-3xl">
          <div className="mb-6 flex flex-wrap justify-center gap-3">
            <StatPill label="Time" value={`${left}s`} warn={left <= 10} />
            <StatPill label="Score" value={score} />
            <StatPill label="Strands" value={strands} />
          </div>

          <div className="overflow-x-auto rounded-3xl bg-primary p-5 sm:p-8">
            <div className="mx-auto flex w-max flex-col gap-2 font-chem">
              <span className="text-xs text-primary-foreground/60">Template 3′ → 5′</span>
              <div className="flex gap-2">
                {template.map((b, i) => (
                  <span
                    key={`t-${strands}-${i}`}
                    className={cn(
                      'flex size-11 items-center justify-center rounded-lg text-xl font-bold text-primary-foreground transition-transform sm:size-14 motion-reduce:transition-none',
                      i === pos && 'scale-110 ring-4 ring-highlight',
                    )}
                    style={{ background: baseColor(b) }}
                  >
                    {b}
                  </span>
                ))}
              </div>
              <div className="flex gap-2" aria-hidden="true">
                {template.map((b, i) => (
                  <span key={`h-${i}`} className="flex h-6 w-11 items-center justify-center gap-1 sm:w-14">
                    {i < pos &&
                      Array.from({ length: b === 'G' || b === 'C' ? 3 : 2 }, (_, k) => (
                        <span key={k} className="h-full w-0.5 rounded bg-highlight" />
                      ))}
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                {template.map((b, i) => {
                  const done = i < pos
                  const pb = PAIR[mode][b]
                  return (
                    <span
                      key={`p-${strands}-${i}-${i === pos ? wrongFlash : 0}`}
                      className={cn(
                        'flex size-11 items-center justify-center rounded-lg border-2 text-xl font-bold sm:size-14',
                        done ? 'pop border-transparent text-primary-foreground' : 'border-dashed border-primary-foreground/30 text-primary-foreground/30',
                        i === pos && wrongAt === pos && 'shake border-destructive text-destructive-foreground',
                      )}
                      style={done ? { background: baseColor(pb) } : undefined}
                    >
                      {done ? pb : i === pos ? '?' : ''}
                    </span>
                  )
                })}
              </div>
              <span className="text-xs text-primary-foreground/60">{mode === 'dna' ? 'New DNA' : 'mRNA'} 5′ → 3′</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-4 gap-3" role="group" aria-label="Choose a base">
            {buttons.map((b) => (
              <button
                key={b}
                onClick={() => press(b)}
                className="rounded-2xl border-2 border-foreground/80 py-5 font-chem text-3xl font-bold text-primary-foreground shadow-[4px_4px_0_var(--foreground)] transition-transform active:translate-x-1 active:translate-y-1 active:shadow-none motion-reduce:transition-none"
                style={{ background: baseColor(b) }}
              >
                {b}
              </button>
            ))}
          </div>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            Keyboard: press {buttons.join(', ')}. Mismatches don’t cost points, but they cost time.
          </p>
        </div>
      )}
    </main>
  )
}
