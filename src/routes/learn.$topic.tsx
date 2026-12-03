import { useEffect } from 'react'
import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight, Check, Lightbulb, ListChecks } from 'lucide-react'

import { LESSON_WIDGETS } from '@/components/lessons'
import { Button } from '@/components/ui/button'
import { isTopicId, TOPIC_IDS, TOPIC_LIST, TOPICS } from '@/data/topics'
import { markVisited, useProgress } from '@/lib/progress'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/learn/$topic')({
  loader: ({ params }) => {
    if (!isTopicId(params.topic)) throw notFound()
    return { topic: TOPICS[params.topic] }
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.topic.title} — Helix & Hexose` },
          { name: 'description', content: loaderData.topic.tagline },
        ]
      : [],
  }),
  component: TopicPage,
})

function TopicPage() {
  const { topic } = Route.useLoaderData()
  const progress = useProgress()
  const widgets = LESSON_WIDGETS[topic.id]
  const idx = TOPIC_IDS.indexOf(topic.id)
  const prev = idx > 0 ? TOPIC_IDS[idx - 1] : null
  const next = idx < TOPIC_IDS.length - 1 ? TOPIC_IDS[idx + 1] : null

  useEffect(() => {
    markVisited(topic.id)
  }, [topic.id])

  return (
    <main className="mx-auto grid max-w-content gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[15rem_1fr] lg:py-12">
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <p className="mb-3 hidden text-xs font-bold tracking-[0.18em] text-muted-foreground uppercase lg:block">
          Chapter contents
        </p>
        <nav aria-label="Topics" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:flex-col lg:px-0">
          {TOPIC_LIST.map((t) => {
            const active = t.id === topic.id
            const done = progress.visited.includes(t.id)
            return (
              <Link
                key={t.id}
                to="/learn/$topic"
                params={{ topic: t.id }}
                className={cn(
                  'flex shrink-0 items-center gap-3 rounded-xl border-2 px-3 py-2 text-sm font-bold transition-colors motion-reduce:transition-none',
                  active ? 'border-foreground/80 bg-card shadow-[3px_3px_0_var(--foreground)]' : 'border-transparent hover:bg-secondary',
                )}
              >
                <span
                  className="flex size-7 items-center justify-center rounded-md font-chem text-xs text-foreground"
                  style={{ background: t.color }}
                >
                  {done && !active ? <Check className="size-4" aria-label="visited" /> : t.number}
                </span>
                {t.title}
              </Link>
            )
          })}
        </nav>
      </aside>

      <article className="min-w-0 space-y-8">
        <header className="rise relative overflow-hidden rounded-3xl border-2 border-foreground/80 bg-card p-6 sm:p-10">
          <div
            className="absolute -top-10 -right-10 size-48 rounded-full opacity-40 blur-2xl"
            style={{ background: topic.color }}
            aria-hidden="true"
          />
          <p className="relative font-chem text-sm text-muted-foreground">
            Topic {topic.number} / 06 · <span className="text-foreground">{topic.formulaHint}</span>
          </p>
          <h1 className="relative mt-2 font-display text-4xl leading-[1.05] font-bold sm:text-6xl">{topic.title}</h1>
          <p className="relative mt-2 font-display text-xl text-muted-foreground italic sm:text-2xl">{topic.tagline}</p>
          <p className="relative mt-6 max-w-reading text-lg leading-relaxed">{topic.summary}</p>
        </header>

        <section aria-labelledby="key-ideas" className="grid gap-6 md:grid-cols-[1fr_18rem]">
          <div>
            <h2 id="key-ideas" className="font-display text-2xl font-bold">Key ideas</h2>
            <ol className="mt-4 space-y-3">
              {topic.keyIdeas.map((k, i) => (
                <li key={k} className="flex gap-4">
                  <span
                    className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full font-chem text-xs font-bold"
                    style={{ background: topic.color }}
                  >
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{k}</span>
                </li>
              ))}
            </ol>
          </div>
          <aside className="h-fit rounded-2xl bg-primary p-5 text-primary-foreground md:-rotate-1">
            <p className="flex items-center gap-2 font-display text-lg font-bold">
              <Lightbulb className="size-5 text-highlight" aria-hidden="true" /> Exam pointers
            </p>
            <ul className="mt-3 space-y-3 text-sm leading-relaxed text-primary-foreground/90">
              {topic.examTips.map((t) => (
                <li key={t} className="border-l-2 border-highlight pl-3">
                  {t}
                </li>
              ))}
            </ul>
          </aside>
        </section>

        <div className="space-y-8">
          <h2 className="font-display text-2xl font-bold">Try it yourself</h2>
          {widgets.map((W, i) => (
            <W key={i} />
          ))}
        </div>

        <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border-2 border-dashed border-foreground/40 p-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-xl font-bold">Ready to check yourself?</p>
            <p className="text-muted-foreground">A short quiz on {topic.title.toLowerCase()} only, with explanations.</p>
          </div>
          <Button asChild size="lg" className="rounded-full">
            <Link to="/quiz" search={{ topic: topic.id }}>
              <ListChecks /> Quiz: {topic.title}
            </Link>
          </Button>
        </section>

        <nav aria-label="Topic pagination" className="flex justify-between gap-4">
          {prev ? (
            <Link to="/learn/$topic" params={{ topic: prev }} className="group flex items-center gap-2 font-bold">
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
              {TOPICS[prev].title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link to="/learn/$topic" params={{ topic: next }} className="group flex items-center gap-2 font-bold">
              {TOPICS[next].title}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          ) : (
            <Link to="/games" className="group flex items-center gap-2 font-bold">
              Play the games <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </nav>
      </article>
    </main>
  )
}
