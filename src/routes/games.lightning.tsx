import { useCallback, useEffect, useRef, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Check, X, Zap } from 'lucide-react'

import { EndCard, GameHeader, StatPill, useCountdown } from '@/components/game-kit'
import { Button } from '@/components/ui/button'
import { LIGHTNING_STATEMENTS } from '@/data/games'
import { recordGame, shuffle } from '@/lib/progress'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/games/lightning')({
  head: () => ({ meta: [{ title: 'Lightning Round — Helix & Hexose' }] }),
  component: LightningGame,
})

const DURATION = 60
type Statement = (typeof LIGHTNING_STATEMENTS)[number]

function LightningGame() {
  const [running, setRunning] = useState(false)
  const [deck, setDeck] = useState<Statement[]>([])
  const [i, setI] = useState(0)
  const [right, setRight] = useState(0)
  const [log, setLog] = useState<{ s: Statement; ok: boolean }[]>([])
  const [flash, setFlash] = useState<{ ok: boolean; key: number } | null>(null)
  const [result, setResult] = useState<{ best: boolean } | null>(null)
  const rightRef = useRef(0)

  useEffect(() => {
    rightRef.current = right
  }, [right])

  const finish = useCallback(() => {
    setRunning(false)
    setResult({ best: recordGame('lightning', rightRef.current) })
  }, [])

  const left = useCountdown(DURATION, running, finish)

  const begin = () => {
    setDeck(shuffle(LIGHTNING_STATEMENTS))
    setI(0)
    setRight(0)
    setLog([])
    setFlash(null)
    setResult(null)
    setRunning(true)
  }

  const answer = useCallback(
    (says: boolean) => {
      if (!running) return
      const s = deck[i]
      const ok = s.truth === says
      if (ok) setRight((r) => r + 1)
      setLog((l) => [...l, { s, ok }])
      setFlash({ ok, key: i })
      if (i + 1 >= deck.length) {
        // ran out of statements before time — finish early
        setRunning(false)
        const total = rightRef.current + (ok ? 1 : 0)
        setResult({ best: recordGame('lightning', total) })
        setRight(total)
      } else {
        setI(i + 1)
      }
    },
    [running, deck, i],
  )

  useEffect(() => {
    if (!running) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 't') answer(true)
      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'f') answer(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [running, answer])

  const misses = log.filter((l) => !l.ok)
  const lastMiss = flash && !flash.ok ? log[log.length - 1] : null

  return (
    <main className="mx-auto max-w-content px-4 py-10 sm:px-6 lg:py-14">
      <GameHeader
        game="lightning"
        title="Lightning Round"
        color="var(--t-hormone)"
        blurb="True or false? One minute, as many statements as you can. Trust your first instinct."
      />

      {!running && !result && (
        <div className="rise flex flex-col items-start gap-6 rounded-3xl bg-primary p-8 text-primary-foreground sm:flex-row sm:items-center sm:justify-between sm:p-12">
          <div>
            <Zap className="size-10 text-highlight" aria-hidden="true" />
            <p className="mt-4 font-display text-3xl font-bold">{LIGHTNING_STATEMENTS.length} statements. 60 seconds.</p>
            <p className="mt-2 text-primary-foreground/80">Keyboard: T or ← for true, F or → for false.</p>
          </div>
          <Button size="lg" onClick={begin} className="rounded-full bg-highlight px-10 text-lg text-foreground hover:bg-highlight/90">
            Go!
          </Button>
        </div>
      )}

      {result && (
        <EndCard
          title="Time!"
          score={right}
          newBest={result.best}
          detail={`${right} correct out of ${log.length} answered`}
          onReplay={begin}
        >
          {misses.length > 0 && (
            <div className="mx-auto mt-8 max-w-xl text-left">
              <p className="mb-2 font-bold">Fix these in your notes:</p>
              <ul className="space-y-2">
                {misses.map(({ s }) => (
                  <li key={s.text} className="rounded-lg bg-secondary/70 px-3 py-2 text-sm">
                    <span className="font-bold">{s.truth ? 'True' : 'False'}:</span> {s.text}{' '}
                    <span className="text-muted-foreground">— {s.fix}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </EndCard>
      )}

      {running && deck[i] && (
        <div className="mx-auto max-w-3xl">
          <div className="mb-6 flex flex-wrap justify-center gap-3">
            <StatPill label="Time" value={`${left}s`} warn={left <= 10} />
            <StatPill label="Correct" value={right} />
            <StatPill label="Answered" value={log.length} />
          </div>
          <div className="relative h-2 overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full origin-left bg-accent transition-transform duration-300 motion-reduce:transition-none"
              style={{ transform: `scaleX(${left / DURATION})` }}
            />
          </div>

          <div
            key={i}
            className="rise mt-8 flex min-h-56 items-center justify-center rounded-3xl border-2 border-foreground/80 bg-card p-8 text-center shadow-[6px_6px_0_var(--foreground)]"
          >
            <p className="font-display text-3xl leading-snug font-bold sm:text-4xl">{deck[i].text}</p>
          </div>

          <div className="mt-3 min-h-7 text-center text-sm" aria-live="polite">
            {flash && (
              <p key={flash.key} className={cn('rise font-bold', flash.ok ? 'text-success' : 'text-destructive')}>
                {flash.ok ? 'Correct' : `Wrong — ${lastMiss?.s.fix ?? ''}`}
              </p>
            )}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4">
            <button
              onClick={() => answer(true)}
              className="flex items-center justify-center gap-2 rounded-2xl border-2 border-foreground/80 bg-success py-6 font-display text-2xl font-bold text-primary-foreground shadow-[4px_4px_0_var(--foreground)] active:translate-x-1 active:translate-y-1 active:shadow-none"
            >
              <Check className="size-6" /> True
            </button>
            <button
              onClick={() => answer(false)}
              className="flex items-center justify-center gap-2 rounded-2xl border-2 border-foreground/80 bg-destructive py-6 font-display text-2xl font-bold text-primary-foreground shadow-[4px_4px_0_var(--foreground)] active:translate-x-1 active:translate-y-1 active:shadow-none"
            >
              <X className="size-6" /> False
            </button>
          </div>
        </div>
      )}
    </main>
  )
}
