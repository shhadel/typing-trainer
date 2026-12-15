import type { AttemptMetrics } from './model.ts'

export interface MetricInput {
  target: string
  typed: string
  elapsedSeconds: number
  correctCharacters: number
  totalKeystrokes: number
  rawErrors: number
}

export function calculateMetrics(input: MetricInput): AttemptMetrics {
  const seconds = Math.max(input.elapsedSeconds, 1)
  const typedCharacters = Array.from(input.typed)
  const remainingErrors = Array.from(input.target).reduce(
    (count, character, index) => count + (typedCharacters[index] === character ? 0 : 1),
    0,
  )

  return {
    cpm: Math.round(input.correctCharacters * 60 / seconds),
    accuracy: input.totalKeystrokes ? Math.round(input.correctCharacters / input.totalKeystrokes * 100) : 100,
    rawErrors: input.rawErrors,
    remainingErrors,
  }
}
