import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { BookOpenText, Gamepad2, ListChecks, Menu, RotateCcw } from 'lucide-react'
import { toast } from 'sonner'

import { LogoMark } from '@/components/molecules'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { resetProgress } from '@/lib/progress'

const NAV = [
  { to: '/learn', label: 'Learn', icon: BookOpenText },
  { to: '/quiz', label: 'Quiz', icon: ListChecks },
  { to: '/games', label: 'Games', icon: Gamepad2 },
] as const

const linkBase =
  'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-colors motion-reduce:transition-none'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-content items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="group flex items-center gap-3" aria-label="Helix & Hexose home">
          <LogoMark className="transition-transform group-hover:rotate-[30deg] motion-reduce:transition-none" />
          <span className="leading-none">
            <span className="block font-display text-xl font-bold tracking-tight">
              Helix <span className="italic text-accent">&amp;</span> Hexose
            </span>
            <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
              Class 12 · Biomolecules
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {NAV.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className={`${linkBase} text-foreground/80 hover:bg-secondary hover:text-foreground`}
              activeProps={{ className: `${linkBase} bg-primary text-primary-foreground` }}
            >
              <Icon className="size-4" aria-hidden="true" />
              {label}
            </Link>
          ))}
        </nav>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="md:hidden" aria-label="Open menu">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-background">
            <SheetHeader>
              <SheetTitle className="font-display text-2xl">Helix &amp; Hexose</SheetTitle>
              <SheetDescription>Jump to a section of the chapter.</SheetDescription>
            </SheetHeader>
            <nav aria-label="Mobile" className="flex flex-col gap-2 px-4">
              {NAV.map(({ to, label, icon: Icon }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 font-bold"
                >
                  <Icon className="size-5 text-accent" aria-hidden="true" />
                  {label}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border/70 bg-secondary/40">
      <div className="mx-auto flex max-w-content flex-col gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="max-w-reading">
          Follows the NCERT Class XII Chemistry chapter on Biomolecules. Scores and progress are saved
          only in this browser.
        </p>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            resetProgress()
            toast('Progress cleared', { description: 'Your scores start fresh.' })
          }}
        >
          <RotateCcw /> Reset my progress
        </Button>
      </div>
    </footer>
  )
}
