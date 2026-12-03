import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowUpRight, Trophy } from 'lucide-react'

import { baseColor } from '@/components/molecules'
import type { GameId } from '@/lib/progress'
import { useProgress } from '@/lib/progress'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/games/')({
  head: () => ({ meta: [{ title: 'Games — Helix & Hexose' }] }),
  component: GamesHub,
})

const GAMES: {
  id: GameId
  to: '/games/match' | '/games/sort' | '/games/dna' | '/games/lightning'
  title: string
  kind: string
  blurb: string
  color: string
  art: () => React.ReactNode
}[] = [
  {
    id: 'match',
    to: '/games/match',
    title: 'Pair Up',
    kind: 'Memory · 3 decks',
    blurb: 'Flip cards to pair vitamins with deficiency diseases, polymers with their building blocks, and glucose reagents with their products.',
    color: 'var(--t-protein)',
    art: () => (
      <div className="grid grid-cols-3 gap-2">
        {['Vit C', '', 'Scurvy', '', 'HI', ''].map((t, i) => (
          <span
            key={i}
            className={cn(
              'flex h-14 items-center justify-center rounded-lg border-2 border-foreground/80 font-chem text-xs font-bold',
              t ? 'bg-card' : 'bg-primary',
            )}
            style={{ transform: `rotate(${[-4, 3, -2, 5, -3, 2][i]}deg)` }}
          >
            {t}
          </span>
        ))}
      </div>
    ),
  },
  {
    id: 'sort',
    to: '/games/sort',
    title: 'Sort the Molecules',
    kind: 'Classification · 5 rounds',
    blurb: 'Mono, di or poly? Reducing or not? Fat- or water-soluble? Drop each molecule in the right bin and build a streak.',
    color: 'var(--t-carb)',
    art: () => (
      <div className="flex items-end gap-2">
        {['var(--t-carb)', 'var(--t-nucleic)', 'var(--t-protein)'].map((c, i) => (
          <span
            key={c}
            className="w-16 rounded-b-2xl border-2 border-t-0 border-foreground/80"
            style={{ height: 50 + i * 14, background: `color-mix(in oklch, ${c} 35%, var(--card))` }}
          />
        ))}
      </div>
    ),
  },
  {
    id: 'dna',
    to: '/games/dna',
    title: 'Base Pair Rush',
    kind: 'Speed · 60 seconds',
    blurb: 'Build complementary DNA or an mRNA copy against the clock. A pairs with T (or U), G pairs with C.',
    color: 'var(--t-nucleic)',
    art: () => (
      <div className="flex flex-col gap-1.5">
        {['ATGC', 'TACG'].map((row) => (
          <div key={row} className="flex gap-1.5">
            {row.split('').map((b, i) => (
              <span
                key={i}
                className="flex size-10 items-center justify-center rounded-md font-chem font-bold text-primary-foreground"
                style={{ background: baseColor(b) }}
              >
                {b}
              </span>
            ))}
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 'lightning',
    to: '/games/lightning',
    title: 'Lightning Round',
    kind: 'True / false · 60 seconds',
    blurb: 'Rapid-fire statements from across the chapter. Answer as many as you can — mistakes show the correction instantly.',
    color: 'var(--t-hormone)',
    art: () => (
      <div className="flex gap-2">
        <span className="rounded-xl bg-success px-5 py-3 font-display text-lg font-bold text-primary-foreground">True</span>
        <span className="rounded-xl bg-destructive px-5 py-3 font-display text-lg font-bold text-primary-foreground">False</span>
      </div>
    ),
  },
]

function GamesHub() {
  const progress = useProgress()
  return (
    <main className="mx-auto max-w-content px-4 py-10 sm:px-6 lg:py-14">
      <header className="rise max-w-3xl">
        <p className="font-chem text-sm text-accent">4 games · no sign-up</p>
        <h1 className="mt-1 font-display text-5xl leading-none font-bold sm:text-7xl">
          Learn it by <span className="italic">playing</span> it.
        </h1>
        <p className="mt-4 max-w-reading text-lg text-muted-foreground">
          Short games built around the facts that come up again and again in board exams. Your best score in
          each is kept on this device.
        </p>
      </header>

      <div className="mt-12 space-y-6">
        {GAMES.map((g, i) => {
          const best = progress.gameBest[g.id]
          return (
            <Link
              key={g.id}
              to={g.to}
              className={cn(
                'rise group grid items-center gap-6 rounded-3xl border-2 border-foreground/80 bg-card p-6 shadow-[6px_6px_0_var(--foreground)] transition-transform hover:-translate-y-1 motion-reduce:transition-none sm:p-8',
                i % 2 === 1 ? 'md:ml-16 md:grid-cols-[auto_1fr]' : 'md:grid-cols-[1fr_auto]',
                i % 2 === 0 && 'md:mr-16',
              )}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full px-3 py-0.5 text-xs font-bold" style={{ background: g.color }}>
                    {g.kind}
                  </span>
                  {best !== undefined && (
                    <span className="inline-flex items-center gap-1 font-chem text-xs text-muted-foreground">
                      <Trophy className="size-3.5 text-accent" /> best {best}
                    </span>
                  )}
                </div>
                <h2 className="mt-3 flex items-center gap-2 font-display text-3xl font-bold sm:text-4xl">
                  {g.title}
                  <ArrowUpRight className="size-6 text-accent transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transition-none" />
                </h2>
                <p className="mt-2 max-w-reading text-muted-foreground">{g.blurb}</p>
              </div>
              <div className={cn('justify-self-start md:justify-self-end', i % 2 === 1 && 'md:order-first')} aria-hidden="true">
                {g.art()}
              </div>
            </Link>
          )
        })}
      </div>
    </main>
  )
}
