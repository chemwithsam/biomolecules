import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Home,
})

const sections = [
  {
    to: '/learn',
    icon: '📖',
    title: 'Learn',
    text: 'Short, clear notes on carbohydrates, proteins, enzymes, vitamins and nucleic acids.',
  },
  {
    to: '/quiz',
    icon: '📝',
    title: 'Quiz',
    text: 'Board-style questions with instant feedback to check what you know.',
  },
  {
    to: '/games',
    icon: '🎮',
    title: 'Games',
    text: 'Fun challenges that make the structures and reactions easy to remember.',
  },
] as const

function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-4xl text-center">
        <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground mb-3">
          Class 12 · Chemistry · Biomolecules
        </p>
        <h1 className="text-5xl md:text-7xl font-black mb-5 tracking-tight">
          Helix &amp; Hexose
        </h1>
        <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto text-muted-foreground">
          Learn Biomolecules the easy way. Read, practise and play your way
          through the NCERT Class XII chapter.
        </p>

        <div className="grid gap-4 sm:grid-cols-3 text-left">
          {sections.map((s) => (
            <Link
              key={s.to}
              to={s.to}
              className="group rounded-xl border bg-card p-5 transition hover:-translate-y-1 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="text-3xl mb-3" aria-hidden="true">
                {s.icon}
              </div>
              <h2 className="text-xl font-bold mb-1">{s.title}</h2>
              <p className="text-sm text-muted-foreground">{s.text}</p>
              <span className="mt-4 inline-block text-sm font-semibold group-hover:underline">
                Start →
              </span>
            </Link>
          ))}
        </div>

        <p className="mt-10 text-xs text-muted-foreground">
          Follows the NCERT Class XII syllabus. Your scores and progress are
          saved only in this browser.
        </p>
      </div>
    </div>
  )
}
