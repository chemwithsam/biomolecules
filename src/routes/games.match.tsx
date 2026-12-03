import { useEffect, useRef, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'

import { EndCard, GameHeader, StatPill, useStopwatch } from '@/components/game-kit'
import { Button } from '@/components/ui/button'
import { MATCH_DECKS, type MatchDeck } from '@/data/games'
import { recordGame, shuffle } from '@/lib/progress'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/games/match')({
  head: () => ({ meta: [{ title: 'Pair Up — Helix & Hexose' }] }),
  component: MatchGame,
})

interface Card {
  key: string
  pair: number
  side: 'a' | 'b'
  text: string
}

function buildDeck(deck: MatchDeck): Card[] {
  return shuffle(
    deck.pairs.flatMap((p, i) => [
      { key: `${i}a`, pair: i, side: 'a' as const, text: p.a },
      { key: `${i}b`, pair: i, side: 'b' as const, text: p.b },
    ]),
  )
}

function scoreFor(moves: number, seconds: number) {
  return Math.max(50, 1000 - Math.max(0, moves - 6) * 40 - seconds * 4)
}

function MatchGame() {
  const [deck, setDeck] = useState<MatchDeck | null>(null)
  const [cards, setCards] = useState<Card[]>([])
  const [open, setOpen] = useState<number[]>([])
  const [matched, setMatched] = useState<Set<number>>(new Set())
  const [moves, setMoves] = useState(0)
  const [miss, setMiss] = useState<number[]>([])
  const [result, setResult] = useState<{ score: number; best: boolean; seconds: number } | null>(null)
  const timer = useRef<number | undefined>(undefined)

  const playing = deck !== null && result === null
  const seconds = useStopwatch(playing)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const begin = (d: MatchDeck) => {
    window.clearTimeout(timer.current)
    setDeck(d)
    setCards(buildDeck(d))
    setOpen([])
    setMatched(new Set())
    setMoves(0)
    setMiss([])
    setResult(null)
  }

  const flip = (i: number) => {
    if (open.length === 2 || open.includes(i) || matched.has(cards[i].pair)) return
    const nextOpen = [...open, i]
    setOpen(nextOpen)
    if (nextOpen.length < 2) return
    setMoves((m) => m + 1)
    const [x, y] = nextOpen
    if (cards[x].pair === cards[y].pair) {
      const nextMatched = new Set(matched).add(cards[x].pair)
      setMatched(nextMatched)
      setOpen([])
      if (nextMatched.size === cards.length / 2) {
        const score = scoreFor(moves + 1, seconds)
        setResult({ score, best: recordGame('match', score), seconds })
      }
    } else {
      setMiss(nextOpen)
      timer.current = window.setTimeout(() => {
        setOpen([])
        setMiss([])
      }, 950)
    }
  }

  return (
    <main className="mx-auto max-w-content px-4 py-10 sm:px-6 lg:py-14">
      <GameHeader
        game="match"
        title="Pair Up"
        color="var(--t-protein)"
        blurb="A memory game. Flip two cards at a time and find the pairs that belong together. Fewer moves and less time earn more points."
      />

      {!deck && (
        <div className="grid gap-4 md:grid-cols-3">
          {MATCH_DECKS.map((d, i) => (
            <button
              key={d.id}
              onClick={() => begin(d)}
              className="rise group rounded-2xl border-2 border-foreground/80 bg-card p-6 text-left shadow-[5px_5px_0_var(--foreground)] transition-transform hover:-translate-y-1 motion-reduce:transition-none"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <p className="font-chem text-xs text-muted-foreground">Deck {i + 1} · 6 pairs</p>
              <p className="mt-2 font-display text-2xl font-bold">{d.title}</p>
              <p className="mt-2 text-muted-foreground">{d.blurb}</p>
              <p className="mt-5 inline-flex items-center gap-1 font-bold text-accent">
                Play <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </p>
            </button>
          ))}
        </div>
      )}

      {deck && result && (
        <EndCard
          title={`${deck.title} — cleared`}
          score={result.score}
          newBest={result.best}
          detail={`${moves} moves in ${result.seconds} seconds`}
          onReplay={() => begin(deck)}
        >
          <div className="mx-auto mt-8 grid max-w-xl gap-2 text-left sm:grid-cols-2">
            {deck.pairs.map((p) => (
              <p key={p.a} className="rounded-lg bg-secondary/70 px-3 py-2 text-sm">
                <span className="font-bold">{p.a}</span> → {p.b}
              </p>
            ))}
          </div>
          <Button variant="link" className="mt-4" onClick={() => setDeck(null)}>
            Choose another deck
          </Button>
        </EndCard>
      )}

      {deck && !result && (
        <>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="font-display text-xl font-bold">{deck.title}</p>
            <div className="flex gap-3">
              <StatPill label="Pairs" value={`${matched.size}/6`} />
              <StatPill label="Moves" value={moves} />
              <StatPill label="Time" value={`${seconds}s`} />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4">
            {cards.map((c, i) => {
              const shown = open.includes(i) || matched.has(c.pair)
              const done = matched.has(c.pair)
              return (
                <button
                  key={c.key}
                  onClick={() => flip(i)}
                  className="flip aspect-[4/3] w-full rounded-xl focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:outline-none"
                  aria-label={shown ? c.text : `Hidden card ${i + 1}`}
                  aria-pressed={shown}
                  disabled={done}
                >
                  <span className={cn('flip-inner relative block size-full', shown && 'is-flipped')}>
                    <span className="flip-face absolute inset-0 flex items-center justify-center rounded-xl border-2 border-foreground/80 bg-primary shadow-[3px_3px_0_var(--foreground)]">
                      <svg viewBox="0 0 40 40" className="size-10 opacity-60" aria-hidden="true">
                        <polygon points="20,4 34,12 34,28 20,36 6,28 6,12" fill="none" stroke="var(--highlight)" strokeWidth="2.5" />
                      </svg>
                    </span>
                    <span
                      className={cn(
                        'flip-face flip-back absolute inset-0 flex flex-col items-center justify-center rounded-xl border-2 p-2 text-center',
                        done ? 'border-success bg-success/15' : 'border-foreground/80 bg-card',
                        miss.includes(i) && 'border-destructive bg-destructive/10',
                      )}
                    >
                      <span
                        className="mb-1 h-1.5 w-8 rounded-full"
                        style={{ background: c.side === 'a' ? 'var(--t-protein)' : 'var(--t-nucleic)' }}
                        aria-hidden="true"
                      />
                      <span className="text-sm leading-tight font-bold sm:text-base">{c.text}</span>
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
          <Button variant="ghost" className="mt-6" onClick={() => setDeck(null)}>
            Quit to deck list
          </Button>
        </>
      )}
    </main>
  )
}
