import { useCallback, useEffect, useState } from 'react'
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { ArrowRight, Check, RotateCcw, Trophy, X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { QUIZ_BANK, type QuizQuestion } from '@/data/quiz'
import { isTopicId, TOPIC_LIST, TOPICS, type TopicId } from '@/data/topics'
import { recordQuiz, shuffle, useProgress } from '@/lib/progress'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/quiz')({
  validateSearch: (search: Record<string, unknown>): { topic?: TopicId } =>
    isTopicId(search.topic) ? { topic: search.topic } : {},
  head: () => ({ meta: [{ title: 'Quiz — Helix & Hexose' }] }),
  component: QuizPage,
})

type Phase = 'setup' | 'playing' | 'done'
interface Answer {
  q: QuizQuestion
  /** shuffled option order: index into q.options */
  order: number[]
  picked: number | null
}

const LENGTHS = [10, 20, 0] as const // 0 = every question

function QuizPage() {
  const { topic } = Route.useSearch()
  const navigate = useNavigate({ from: '/quiz' })
  const progress = useProgress()
  const [phase, setPhase] = useState<Phase>('setup')
  const [length, setLength] = useState<(typeof LENGTHS)[number]>(10)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [index, setIndex] = useState(0)
  const [newBest, setNewBest] = useState(false)

  const pool = topic ? QUIZ_BANK.filter((q) => q.topic === topic) : QUIZ_BANK
  const key = topic ?? 'all'

  const start = () => {
    const chosen = shuffle(pool).slice(0, length === 0 ? pool.length : length)
    setAnswers(chosen.map((q) => ({ q, order: shuffle([0, 1, 2, 3]), picked: null })))
    setIndex(0)
    setNewBest(false)
    setPhase('playing')
  }

  const current = answers[index]
  const score = answers.filter((a) => a.picked !== null && a.order[a.picked] === a.q.answer).length

  const pick = useCallback(
    (slot: number) => {
      setAnswers((prev) =>
        prev.map((a, i) => (i === index && a.picked === null ? { ...a, picked: slot } : a)),
      )
    },
    [index],
  )

  const next = useCallback(() => {
    if (index + 1 < answers.length) {
      setIndex((i) => i + 1)
    } else {
      const pct = Math.round((score / answers.length) * 100)
      setNewBest(recordQuiz(key, pct))
      setPhase('done')
    }
  }, [index, answers.length, score, key])

  useEffect(() => {
    if (phase !== 'playing') return
    const onKey = (e: KeyboardEvent) => {
      if (['1', '2', '3', '4'].includes(e.key) && current?.picked === null) pick(Number(e.key) - 1)
      // a focused button already handles Enter itself
      if (e.key === 'Enter' && current?.picked !== null && !(e.target instanceof HTMLButtonElement)) next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [phase, current, pick, next])

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
      {phase === 'setup' && (
        <section className="rise">
          <p className="font-chem text-sm text-accent">{QUIZ_BANK.length} questions in the bank</p>
          <h1 className="mt-1 font-display text-5xl leading-none font-bold sm:text-7xl">
            Quiz <span className="italic">yourself.</span>
          </h1>
          <p className="mt-4 max-w-reading text-lg text-muted-foreground">
            Board-style multiple choice questions. Every answer comes with a short explanation, so a wrong
            answer still teaches you something.
          </p>

          <div className="mt-10 space-y-8 rounded-3xl border-2 border-foreground/80 bg-card p-6 shadow-[6px_6px_0_var(--foreground)] sm:p-8">
            <fieldset>
              <legend className="mb-3 font-display text-xl font-bold">1. Pick a topic</legend>
              <div className="flex flex-wrap gap-2">
                <TopicChip
                  active={!topic}
                  color="var(--foreground)"
                  label="Whole chapter"
                  best={progress.quizBest.all}
                  onClick={() => navigate({ search: {}, replace: true })}
                />
                {TOPIC_LIST.map((t) => (
                  <TopicChip
                    key={t.id}
                    active={topic === t.id}
                    color={t.color}
                    label={t.title}
                    best={progress.quizBest[t.id]}
                    onClick={() => navigate({ search: { topic: t.id }, replace: true })}
                  />
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-3 font-display text-xl font-bold">2. How many questions?</legend>
              <div className="flex flex-wrap gap-2">
                {LENGTHS.map((n) => {
                  const disabled = n !== 0 && n >= pool.length && n !== LENGTHS[0]
                  return (
                    <button
                      key={n}
                      disabled={disabled}
                      onClick={() => setLength(n)}
                      aria-pressed={length === n}
                      className={cn(
                        'rounded-full border-2 px-5 py-2 font-bold disabled:opacity-40',
                        length === n ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-background',
                      )}
                    >
                      {n === 0 ? `All ${pool.length}` : n}
                    </button>
                  )
                })}
              </div>
            </fieldset>
            <div className="flex flex-wrap items-center gap-4 border-t border-border pt-6">
              <Button size="lg" className="rounded-full bg-accent px-8 text-accent-foreground hover:bg-accent/90" onClick={start}>
                Start quiz <ArrowRight />
              </Button>
              <p className="text-sm text-muted-foreground">
                {Math.min(length === 0 ? pool.length : length, pool.length)} questions on{' '}
                {topic ? TOPICS[topic].title : 'the whole chapter'} · keys 1–4 to answer, Enter for next
              </p>
            </div>
          </div>
        </section>
      )}

      {phase === 'playing' && current && (
        <section aria-live="polite">
          <div className="flex items-center justify-between gap-4 text-sm font-bold">
            <span>
              Question {index + 1} <span className="text-muted-foreground">of {answers.length}</span>
            </span>
            <span className="font-chem">
              Score {score}/{answers.filter((a) => a.picked !== null).length}
            </span>
          </div>
          <Progress value={((index + (current.picked !== null ? 1 : 0)) / answers.length) * 100} className="mt-3 h-2" />

          <div key={current.q.id} className="rise mt-8 rounded-3xl border-2 border-foreground/80 bg-card p-6 shadow-[6px_6px_0_var(--foreground)] sm:p-8">
            <span
              className="inline-block rounded-full px-3 py-0.5 text-xs font-bold"
              style={{ background: TOPICS[current.q.topic].color }}
            >
              {TOPICS[current.q.topic].title}
            </span>
            <h1 className="mt-4 font-display text-2xl leading-snug font-bold sm:text-3xl">{current.q.question}</h1>
            <div className="mt-6 grid gap-3">
              {current.order.map((optIdx, slot) => {
                const answered = current.picked !== null
                const isCorrect = optIdx === current.q.answer
                const isPicked = current.picked === slot
                return (
                  <button
                    key={optIdx}
                    onClick={() => pick(slot)}
                    disabled={answered}
                    className={cn(
                      'flex items-center gap-4 rounded-xl border-2 px-4 py-3 text-left font-bold transition-all motion-reduce:transition-none',
                      !answered && 'border-border bg-background hover:-translate-y-0.5 hover:border-foreground/70',
                      answered && isCorrect && 'border-success bg-success/10',
                      answered && isPicked && !isCorrect && 'shake border-destructive bg-destructive/10',
                      answered && !isPicked && !isCorrect && 'border-border opacity-50',
                    )}
                  >
                    <span
                      className={cn(
                        'flex size-8 shrink-0 items-center justify-center rounded-lg border-2 font-chem text-sm',
                        answered && isCorrect ? 'border-success bg-success text-primary-foreground' : 'border-foreground/30',
                        answered && isPicked && !isCorrect && 'border-destructive bg-destructive text-primary-foreground',
                      )}
                    >
                      {answered && isCorrect ? <Check className="size-4" /> : answered && isPicked ? <X className="size-4" /> : slot + 1}
                    </span>
                    {current.q.options[optIdx]}
                  </button>
                )
              })}
            </div>

            {current.picked !== null && (
              <div className="rise mt-6 flex flex-col gap-4 rounded-2xl bg-primary p-5 text-primary-foreground sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-display text-lg font-bold text-highlight">
                    {current.order[current.picked] === current.q.answer ? 'Correct!' : 'Not quite.'}
                  </p>
                  <p className="mt-1 leading-relaxed text-primary-foreground/90">{current.q.explanation}</p>
                </div>
                <Button onClick={next} className="shrink-0 rounded-full bg-highlight text-foreground hover:bg-highlight/90" autoFocus>
                  {index + 1 < answers.length ? 'Next' : 'See results'} <ArrowRight />
                </Button>
              </div>
            )}
          </div>
        </section>
      )}

      {phase === 'done' && (
        <Results
          answers={answers}
          score={score}
          newBest={newBest}
          topic={topic}
          onRetry={start}
          onSetup={() => setPhase('setup')}
        />
      )}
    </main>
  )
}

function TopicChip({
  active,
  color,
  label,
  best,
  onClick,
}: {
  active: boolean
  color: string
  label: string
  best?: number
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'flex items-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-bold transition-colors motion-reduce:transition-none',
        active ? 'border-foreground bg-foreground text-background' : 'border-border bg-background hover:border-foreground/50',
      )}
    >
      <span className="size-2.5 rounded-full" style={{ background: color }} aria-hidden="true" />
      {label}
      {best !== undefined && <span className="font-chem text-xs opacity-70">best {best}%</span>}
    </button>
  )
}

function Results({
  answers,
  score,
  newBest,
  topic,
  onRetry,
  onSetup,
}: {
  answers: Answer[]
  score: number
  newBest: boolean
  topic?: TopicId
  onRetry: () => void
  onSetup: () => void
}) {
  const pct = Math.round((score / answers.length) * 100)
  const wrong = answers.filter((a) => a.picked === null || a.order[a.picked] !== a.q.answer)
  const verdict =
    pct >= 90 ? 'Board-ready.' : pct >= 70 ? 'Strong work.' : pct >= 50 ? 'Getting there.' : 'Time to revisit.'
  const weakTopics = [...new Set(wrong.map((w) => w.q.topic))]
  return (
    <section className="rise space-y-8">
      <div className="grid gap-6 rounded-3xl border-2 border-foreground/80 bg-card p-6 shadow-[6px_6px_0_var(--foreground)] sm:grid-cols-[auto_1fr] sm:items-center sm:p-10">
        <div className="relative mx-auto size-40">
          <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden="true">
            <circle cx="60" cy="60" r="50" fill="none" stroke="var(--secondary)" strokeWidth="12" />
            <circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke={pct >= 70 ? 'var(--success)' : pct >= 50 ? 'var(--t-carb)' : 'var(--accent)'}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={`${(pct / 100) * 314} 314`}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display text-4xl font-bold">{pct}%</span>
            <span className="font-chem text-xs text-muted-foreground">
              {score}/{answers.length}
            </span>
          </div>
        </div>
        <div>
          {newBest && (
            <p className="pop mb-2 inline-flex items-center gap-1.5 rounded-full bg-highlight px-3 py-1 text-sm font-bold">
              <Trophy className="size-4" /> New personal best
            </p>
          )}
          <h1 className="font-display text-4xl font-bold sm:text-5xl">{verdict}</h1>
          <p className="mt-2 text-muted-foreground">
            {wrong.length === 0
              ? 'A perfect round — every answer correct.'
              : `Review the ${wrong.length} question${wrong.length > 1 ? 's' : ''} below, then try again.`}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button onClick={onRetry} className="rounded-full">
              <RotateCcw /> New round
            </Button>
            <Button variant="outline" onClick={onSetup} className="rounded-full">
              Change topic
            </Button>
          </div>
        </div>
      </div>

      {weakTopics.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-bold">Revise:</span>
          {weakTopics.map((t) => (
            <Link
              key={t}
              to="/learn/$topic"
              params={{ topic: t }}
              className="rounded-full border-2 border-border bg-card px-3 py-1 text-sm font-bold hover:border-foreground/60"
            >
              {TOPICS[t].title} →
            </Link>
          ))}
        </div>
      )}

      {wrong.length > 0 && (
        <ol className="space-y-4">
          {wrong.map((a) => (
            <li key={a.q.id} className="rounded-2xl border border-border bg-card p-5">
              <p className="font-bold">{a.q.question}</p>
              <p className="mt-2 text-sm">
                {a.picked !== null && (
                  <span className="mr-3 text-destructive line-through">{a.q.options[a.order[a.picked]]}</span>
                )}
                <span className="font-bold text-success">{a.q.options[a.q.answer]}</span>
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{a.q.explanation}</p>
            </li>
          ))}
        </ol>
      )}
      {!topic && <p className="text-sm text-muted-foreground">Tip: pick a single topic for a focused round.</p>}
    </section>
  )
}
