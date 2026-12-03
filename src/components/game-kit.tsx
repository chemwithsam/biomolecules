import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowLeft, RotateCcw, Trophy } from 'lucide-react'

import { Button } from '@/components/ui/button'
import type { GameId } from '@/lib/progress'
import { useProgress } from '@/lib/progress'

export function GameHeader({
  game,
  title,
  blurb,
  color,
}: {
  game: GameId
  title: string
  blurb: string
  color: string
}) {
  const progress = useProgress()
  const best = progress.gameBest[game]
  return (
    <header className="mb-8">
      <Link to="/games" className="group inline-flex items-center gap-1.5 text-sm font-bold text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" /> All games
      </Link>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl leading-none font-bold sm:text-6xl">
            <span className="mr-3 inline-block size-4 rounded-sm align-middle sm:size-5" style={{ background: color }} aria-hidden="true" />
            {title}
          </h1>
          <p className="mt-3 max-w-reading text-lg text-muted-foreground">{blurb}</p>
        </div>
        {best !== undefined && (
          <p className="inline-flex items-center gap-2 rounded-full border-2 border-foreground/80 bg-card px-4 py-1.5 text-sm font-bold">
            <Trophy className="size-4 text-accent" /> Best: {best}
          </p>
        )}
      </div>
    </header>
  )
}

export function StatPill({ label, value, warn }: { label: string; value: ReactNode; warn?: boolean }) {
  return (
    <div className={`rounded-xl border-2 px-4 py-2 text-center ${warn ? 'border-destructive bg-destructive/10' : 'border-foreground/80 bg-card'}`}>
      <p className="text-[10px] font-bold tracking-[0.16em] text-muted-foreground uppercase">{label}</p>
      <p className="font-display text-2xl leading-tight font-bold tabular-nums">{value}</p>
    </div>
  )
}

export function EndCard({
  title,
  score,
  detail,
  newBest,
  onReplay,
  children,
}: {
  title: string
  score: ReactNode
  detail: ReactNode
  newBest: boolean
  onReplay: () => void
  children?: ReactNode
}) {
  return (
    <div className="rise rounded-3xl border-2 border-foreground/80 bg-card p-8 text-center shadow-[6px_6px_0_var(--foreground)] sm:p-12">
      {newBest && (
        <p className="pop mb-4 inline-flex items-center gap-1.5 rounded-full bg-highlight px-3 py-1 text-sm font-bold">
          <Trophy className="size-4" /> New personal best
        </p>
      )}
      <p className="font-display text-2xl font-bold text-muted-foreground">{title}</p>
      <p className="mt-2 font-display text-7xl font-bold tabular-nums">{score}</p>
      <p className="mt-3 text-muted-foreground">{detail}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button size="lg" className="rounded-full" onClick={onReplay}>
          <RotateCcw /> Play again
        </Button>
        <Button size="lg" variant="outline" className="rounded-full" asChild>
          <Link to="/games">Other games</Link>
        </Button>
      </div>
      {children}
    </div>
  )
}

/** Seconds remaining; calls onEnd once when it reaches zero. */
export function useCountdown(seconds: number, running: boolean, onEnd: () => void) {
  const [left, setLeft] = useState(seconds)
  const endRef = useRef(onEnd)
  useEffect(() => {
    endRef.current = onEnd
  })

  useEffect(() => {
    if (!running) return
    setLeft(seconds)
    const started = Date.now()
    const id = window.setInterval(() => {
      const remaining = Math.max(0, seconds - Math.floor((Date.now() - started) / 1000))
      setLeft(remaining)
      if (remaining === 0) {
        window.clearInterval(id)
        endRef.current()
      }
    }, 250)
    return () => window.clearInterval(id)
  }, [running, seconds])

  return left
}

/** Seconds elapsed while running. */
export function useStopwatch(running: boolean) {
  const [elapsed, setElapsed] = useState(0)
  useEffect(() => {
    if (!running) return
    setElapsed(0)
    const started = Date.now()
    const id = window.setInterval(() => setElapsed(Math.floor((Date.now() - started) / 1000)), 500)
    return () => window.clearInterval(id)
  }, [running])
  return elapsed
}
