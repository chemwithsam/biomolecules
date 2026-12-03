import { useCallback, useEffect, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { ArrowRight, Check, Shuffle, X } from 'lucide-react'

import { EndCard, GameHeader, StatPill } from '@/components/game-kit'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { SORT_ROUNDS, type SortRound } from '@/data/games'
import { recordGame, shuffle } from '@/lib/progress'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/games/sort')({
  head: () => ({ meta: [{ title: 'Sort the Molecules — Helix & Hexose' }] }),
  component: SortGame,
})

interface Item {
  label: string
  bin: number
  why: string
  bins: string[]
  round: string
}

const BIN_COLORS = ['var(--t-carb)', 'var(--t-nucleic)', 'var(--t-protein)']

function itemsFor(round: SortRound): Item[] {
  return round.items.map((it) => ({ ...it, bins: round.bins, round: round.title }))
}

function SortGame() {
  const [mode, setMode] = useState<SortRound | 'mixed' | null>(null)
  const [queue, setQueue] = useState<Item[]>([])
  const [i, setI] = useState(0)
  const [points, setPoints] = useState(0)
  const [streak, setStreak] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [feedback, setFeedback] = useState<{ ok: boolean; chosen: number } | null>(null)
  const [result, setResult] = useState<{ best: boolean } | null>(null)

  const begin = (m: SortRound | 'mixed') => {
    setMode(m)
    setQueue(m === 'mixed' ? shuffle(SORT_ROUNDS.flatMap(itemsFor)).slice(0, 15) : shuffle(itemsFor(m)))
    setI(0)
    setPoints(0)
    setStreak(0)
    setCorrect(0)
    setFeedback(null)
    setResult(null)
  }

  const current = queue[i]

  const advance = useCallback(() => {
    setFeedback(null)
    if (i + 1 >= queue.length) {
      setResult({ best: recordGame('sort', points) })
    } else {
      setI(i + 1)
    }
  }, [i, queue.length, points])

  const choose = useCallback(
    (bin: number) => {
      if (!current || feedback) return
      const ok = bin === current.bin
      setFeedback({ ok, chosen: bin })
      if (ok) {
        const s = streak + 1
        setStreak(s)
        setCorrect((c) => c + 1)
        setPoints((p) => p + 10 + Math.min(s - 1, 5) * 2)
      } else {
        setStreak(0)
      }
    },
    [current, feedback, streak],
  )

  // auto-advance after a correct answer; a wrong answer waits for the student
  useEffect(() => {
    if (!feedback?.ok) return
    const id = window.setTimeout(advance, 900)
    return () => window.clearTimeout(id)
  }, [feedback, advance])

  useEffect(() => {
    if (!current || result) return
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key)
      if (n >= 1 && n <= current.bins.length) choose(n - 1)
      if (e.key === 'Enter' && feedback && !feedback.ok && !(e.target instanceof HTMLButtonElement)) advance()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [current, result, choose, feedback, advance])

  return (
    <main className="mx-auto max-w-content px-4 py-10 sm:px-6 lg:py-14">
      <GameHeader
        game="sort"
        title="Sort the Molecules"
        color="var(--t-carb)"
        blurb="A molecule drops in. Send it to the right bin before you lose your streak. Streaks add bonus points."
      />

      {!mode && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <button
            onClick={() => begin('mixed')}
            className="rise flex flex-col justify-between rounded-2xl bg-primary p-6 text-left text-primary-foreground shadow-[5px_5px_0_var(--accent)] transition-transform hover:-translate-y-1 motion-reduce:transition-none sm:row-span-2"
          >
            <Shuffle className="size-8 text-highlight" aria-hidden="true" />
            <div className="mt-8">
              <p className="font-display text-3xl font-bold">Mixed bag</p>
              <p className="mt-2 text-primary-foreground/80">15 items from every category — the bins change each time.</p>
              <p className="mt-5 inline-flex items-center gap-1 font-bold text-highlight">
                Start <ArrowRight className="size-4" />
              </p>
            </div>
          </button>
          {SORT_ROUNDS.map((r, idx) => (
            <button
              key={r.id}
              onClick={() => begin(r)}
              className="rise rounded-2xl border-2 border-foreground/80 bg-card p-5 text-left transition-transform hover:-translate-y-1 motion-reduce:transition-none"
              style={{ animationDelay: `${(idx + 1) * 60}ms` }}
            >
              <p className="font-display text-xl font-bold">{r.title}</p>
              <p className="mt-2 flex flex-wrap gap-1.5">
                {r.bins.map((b, bi) => (
                  <span key={b} className="rounded-full px-2 py-0.5 text-xs font-bold" style={{ background: `color-mix(in oklch, ${BIN_COLORS[bi]} 30%, transparent)` }}>
                    {b}
                  </span>
                ))}
              </p>
              <p className="mt-3 font-chem text-xs text-muted-foreground">{r.items.length} items</p>
            </button>
          ))}
        </div>
      )}

      {mode && result && (
        <EndCard
          title="Sorted!"
          score={points}
          newBest={result.best}
          detail={`${correct} of ${queue.length} in the right bin`}
          onReplay={() => begin(mode)}
        >
          <Button variant="link" className="mt-4" onClick={() => setMode(null)}>
            Choose another round
          </Button>
        </EndCard>
      )}

      {mode && !result && current && (
        <div className="mx-auto max-w-3xl">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-bold">
              {i + 1} / {queue.length} <span className="text-muted-foreground">· {current.round}</span>
            </p>
            <div className="flex gap-3">
              <StatPill label="Points" value={points} />
              <StatPill label="Streak" value={streak > 1 ? `×${streak}` : streak} />
            </div>
          </div>
          <Progress value={(i / queue.length) * 100} className="h-2" />

          <div className="mt-8 flex min-h-48 flex-col items-center justify-center">
            <div
              key={`${i}-${current.label}`}
              className={cn(
                'rise rounded-2xl border-2 bg-card px-10 py-8 text-center shadow-[6px_6px_0_var(--foreground)]',
                feedback ? (feedback.ok ? 'border-success' : 'shake border-destructive') : 'border-foreground/80',
              )}
            >
              <p className="font-display text-4xl font-bold sm:text-5xl">{current.label}</p>
            </div>
            <div className="mt-4 min-h-16 text-center" aria-live="polite">
              {feedback && (
                <p className={cn('rise inline-flex items-start gap-2 font-bold', feedback.ok ? 'text-success' : 'text-destructive')}>
                  {feedback.ok ? <Check className="mt-0.5 size-5 shrink-0" /> : <X className="mt-0.5 size-5 shrink-0" />}
                  <span>
                    {feedback.ok ? 'Right! ' : `Answer: ${current.bins[current.bin]}. `}
                    <span className="font-normal text-foreground">{current.why}</span>
                  </span>
                </p>
              )}
            </div>
          </div>

          <div className={cn('mt-4 grid gap-3', current.bins.length === 3 ? 'sm:grid-cols-3' : 'grid-cols-2')}>
            {current.bins.map((b, bi) => {
              const isAnswer = feedback && bi === current.bin
              const isWrongPick = feedback && !feedback.ok && feedback.chosen === bi
              return (
                <button
                  key={b}
                  onClick={() => choose(bi)}
                  disabled={!!feedback}
                  className={cn(
                    'group relative flex min-h-28 flex-col items-center justify-end overflow-hidden rounded-b-3xl border-2 border-t-0 border-foreground/80 px-4 pt-6 pb-4 font-bold transition-transform motion-reduce:transition-none',
                    !feedback && 'hover:-translate-y-1',
                    isAnswer && 'ring-4 ring-success',
                    isWrongPick && 'opacity-60',
                  )}
                  style={{ background: `color-mix(in oklch, ${BIN_COLORS[bi]} 28%, var(--card))` }}
                >
                  <span className="absolute top-2 left-3 font-chem text-xs text-muted-foreground">{bi + 1}</span>
                  <span className="text-lg">{b}</span>
                </button>
              )
            })}
          </div>

          {feedback && !feedback.ok && (
            <div className="mt-6 text-center">
              <Button onClick={advance} className="rounded-full" autoFocus>
                Got it — next <ArrowRight />
              </Button>
            </div>
          )}
        </div>
      )}
    </main>
  )
}
