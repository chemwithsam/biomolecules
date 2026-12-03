import { useSyncExternalStore } from 'react'
import type { TopicId } from '@/data/topics'

// Progress lives only in this browser (localStorage). No accounts needed —
// students can open the site on any device and start immediately.

export type GameId = 'match' | 'sort' | 'dna' | 'lightning'

export interface Progress {
  visited: TopicId[]
  /** best quiz percentage per topic key ('all' or a TopicId) */
  quizBest: Record<string, number>
  /** best score per game (higher is better) */
  gameBest: Partial<Record<GameId, number>>
}

const KEY = 'helix-hexose-progress-v1'
const EMPTY: Progress = { visited: [], quizBest: {}, gameBest: {} }

let cache: Progress | null = null
const listeners = new Set<() => void>()

function read(): Progress {
  if (cache) return cache
  try {
    const raw = window.localStorage.getItem(KEY)
    cache = raw ? { ...EMPTY, ...(JSON.parse(raw) as Progress) } : EMPTY
  } catch {
    cache = EMPTY
  }
  return cache
}

function write(next: Progress) {
  cache = next
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // storage full or disabled — keep the in-tab copy
  }
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** Server render (and the first client render) sees empty progress. */
export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, read, () => EMPTY)
}

export function markVisited(topic: TopicId) {
  const p = read()
  if (p.visited.includes(topic)) return
  write({ ...p, visited: [...p.visited, topic] })
}

/** Returns true if this is a new personal best. */
export function recordQuiz(key: string, percent: number): boolean {
  const p = read()
  const prev = p.quizBest[key]
  if (prev !== undefined && prev >= percent) return false
  write({ ...p, quizBest: { ...p.quizBest, [key]: percent } })
  return true
}

/** Returns true if this is a new personal best. */
export function recordGame(game: GameId, score: number): boolean {
  const p = read()
  const prev = p.gameBest[game]
  if (prev !== undefined && prev >= score) return false
  write({ ...p, gameBest: { ...p.gameBest, [game]: score } })
  return true
}

export function resetProgress() {
  write(EMPTY)
}

export function shuffle<T>(items: readonly T[]): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
