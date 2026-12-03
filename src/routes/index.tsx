
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Home,
})

const sections = [
  {
    to: '/learn',
    icon: '📚',
    number: '01',
    title: 'Explore & Learn',
    text: 'Master carbohydrates, proteins, enzymes, vitamins and nucleic acids through clear, structured lessons.',
    tag: 'CHAPTER NOTES',
  },
  {
    to: '/quiz',
    icon: '🧠',
    number: '02',
    title: 'Test Your Knowledge',
    text: 'Challenge yourself with board-style questions, instant feedback and detailed explanations.',
    tag: 'INTERACTIVE QUIZZES',
  },
  {
    to: '/games',
    icon: '🧬',
    number: '03',
    title: 'Learn Through Play',
    text: 'Discover the fascinating world of biomolecules through fun educational games and challenges.',
    tag: 'LEARNING GAMES',
  },
] as const

const topics = [
  'Carbohydrates',
  'Proteins',
  'Enzymes',
  'Vitamins',
  'Nucleic Acids',
]

function Home() {
  return (
    <main className="min-h-screen bg-[#F6F8F7] text-[#173B3A]">
      {/* Navigation */}
      <header className="border-b border-[#DCE8E3] bg-white/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#164E48] text-2xl text-white">
              🧬
            </span>
            <span>
              <span className="block text-lg font-black tracking-tight">
                HELIX & HEXOSE
              </span>
              <span className="block text-[10px] font-semibold tracking-[0.22em] text-[#66817A]">
                THE CHEMISTRY OF LIFE
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-semibold md:flex">
            <Link to="/learn" className="hover:text-[#238778]">Learn</Link>
            <Link to="/quiz" className="hover:text-[#238778]">Quiz</Link>
            <Link to="/games" className="hover:text-[#238778]">Games</Link>
          </nav>

          <Link
            to="/learn"
            className="rounded-full bg-[#164E48] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#23766A]"
          >
            Start Learning →
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#103D39] text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/10" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:px-10 md:py-28">
          <div>
            <span className="mb-7 inline-flex rounded-full border border-[#8CD3B7]/30 bg-[#8CD3B7]/10 px-4 py-2 text-xs font-bold tracking-widest text-[#A9E5C8]">
              CLASS XII · CHEMISTRY
            </span>

            <h1 className="max-w-2xl text-5xl font-black leading-[1.08] tracking-tight md:text-7xl">
              Explore the
              <span className="block text-[#8DD8B6]">
                Chemistry
              </span>
              of Life.
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-[#C4DCD5] md:text-lg">
              From the energy of carbohydrates to the elegance of DNA,
              discover the molecules that make life possible.
              Learn, practise and master Biomolecules.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/learn"
                className="rounded-full bg-[#A5E5C3] px-7 py-4 font-bold text-[#103D39] transition hover:bg-white"
              >
                Explore Lessons →
              </Link>
              <Link
                to="/quiz"
                className="rounded-full border border-white/30 px-7 py-4 font-bold text-white transition hover:bg-white/10"
              >
                Take a Quiz
              </Link>
            </div>

            <p className="mt-9 text-xs tracking-wide text-[#A9C9BE]">
              LEARN AT YOUR PACE · PRACTISE WITH CONFIDENCE
            </p>
          </div>

          {/* Molecular illustration */}
          <div className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center">
            <div className="absolute inset-8 rounded-full border border-[#91D7B5]/20" />
            <div className="absolute inset-16 rounded-full border border-[#91D7B5]/30" />
            <div className="absolute inset-24 rounded-full border border-dashed border-[#91D7B5]/40" />

            <div className="relative flex h-48 w-48 items-center justify-center rounded-full border border-[#A5E5C3]/40 bg-[#1B5C51] shadow-[0_0_80px_rgba(130,220,180,0.15)]">
              <div className="text-center">
                <div className="text-7xl">🧬</div>
                <p className="mt-2 text-xs font-bold tracking-[0.25em] text-[#B8EBD0]">
                  BIOMOLECULES
                </p>
              </div>
            </div>

            <div className="absolute left-0 top-20 rounded-xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur">
              <span className="text-xl">🍬</span>
              <p className="mt-1 text-xs font-semibold">Carbohydrates</p>
            </div>

            <div className="absolute right-0 top-24 rounded-xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur">
              <span className="text-xl">🥚</span>
              <p className="mt-1 text-xs font-semibold">Proteins</p>
            </div>

            <div className="absolute bottom-12 left-8 rounded-xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur">
              <span className="text-xl">🧪</span>
              <p className="mt-1 text-xs font-semibold">Enzymes</p>
            </div>

            <div className="absolute bottom-8 right-5 rounded-xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur">
              <span className="text-xl">🧬</span>
              <p className="mt-1 text-xs font-semibold">DNA & RNA</p>
            </div>
          </div>
        </div>
      </section>

      {/* Topics */}
      <section className="border-b border-[#DFEAE5] bg-white py-9">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <p className="mb-5 text-center text-xs font-bold tracking-[0.2em] text-[#718C83]">
            DISCOVER THE FIVE KEY TOPICS
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {topics.map((topic) => (
              <span
                key={topic}
                className="rounded-full border border-[#DCE9E2] bg-[#F5F9F6] px-5 py-3 text-sm font-semibold text-[#315B50]"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Learning cards */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#238778]">
              YOUR LEARNING JOURNEY
            </p>
            <h2 className="text-3xl font-black tracking-tight md:text-5xl">
              Learn. Practise. Excel.
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-[#71847C]">
              Everything you need to understand and master the Biomolecules
              chapter, all in one place.
            </p>
          </div>
          <span className="text-sm font-semibold text-[#71847C]">
            THREE WAYS TO LEARN
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {sections.map((section) => (
            <Link
              key={section.to}
              to={section.to}
              className="group rounded-3xl border border-[#DFEAE4] bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="mb-7 flex items-center justify-between">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF5EF] text-4xl">
                  {section.icon}
                </span>
                <span className="text-4xl font-black text-[#E4EEE8]">
                  {section.number}
                </span>
              </div>

              <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-[#278A75]">
                {section.tag}
              </p>

              <h3 className="mb-4 text-2xl font-extrabold">
                {section.title}
              </h3>

              <p className="min-h-24 text-sm leading-7 text-[#71847C]">
                {section.text}
              </p>

              <div className="mt-7 flex items-center justify-between border-t border-[#E8EFEB] pt-5">
                <span className="text-sm font-bold text-[#1D7565]">
                  Explore Now
                </span>
                <span className="text-xl transition group-hover:translate-x-2">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Closing banner */}
      <section className="mx-5 mb-16 rounded-3xl bg-[#DFF0E6] px-6 py-14 text-center md:mx-auto md:max-w-7xl md:px-12">
        <p className="mb-4 text-3xl">🌱</p>
        <h2 className="text-3xl font-black tracking-tight md:text-4xl">
          Small molecules. Extraordinary life.
        </h2>
        <p className="mx-auto mt-4 max-w-xl leading-7 text-[#55766A]">
          Build your understanding one concept at a time.
          Your journey into the chemistry of life starts here.
        </p>
        <Link
          to="/learn"
          className="mt-8 inline-block rounded-full bg-[#164E48] px-8 py-4 font-bold text-white transition hover:bg-[#23766A]"
        >
          Begin Your Journey →
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-[#103D39] px-5 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
          <div>
            <p className="font-black tracking-wider">HELIX & HEXOSE 🧬</p>
            <p className="mt-2 text-xs text-[#B4CEC4]">
              Making the chemistry of life easier to understand.
            </p>
          </div>
          <p className="text-xs text-[#B4CEC4]">
            Class XII Chemistry · Biomolecules · NCERT-aligned learning
          </p>
        </div>
      </footer>
    </main>
  )
}
