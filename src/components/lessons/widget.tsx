import type { ReactNode } from 'react'
import { Sparkles } from 'lucide-react'

/** Framed "lab bench" panel that holds one interactive lesson widget. */
export function Widget({
  title,
  hint,
  children,
}: {
  title: string
  hint?: string
  children: ReactNode
}) {
  return (
    <section className="rounded-2xl border-2 border-foreground/80 bg-card/90 p-5 shadow-[6px_6px_0_var(--foreground)] sm:p-6">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="flex items-center gap-2 font-display text-xl font-bold sm:text-2xl">
          <Sparkles className="size-5 text-accent" aria-hidden="true" />
          {title}
        </h3>
        {hint && (
          <span className="font-chem text-xs text-muted-foreground">{hint}</span>
        )}
      </div>
      {children}
    </section>
  )
}
