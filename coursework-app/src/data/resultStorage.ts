import type { TrainingResult } from './model.ts'

export const RESULTS_KEY = 'stroka-training-results'

function isTrainingResult(value: unknown): value is TrainingResult {
  if (typeof value !== 'object' || value === null) return false
  const result = value as Record<string, unknown>

  return typeof result.id === 'number'
    && typeof result.textTitle === 'string'
    && typeof result.cpm === 'number'
    && typeof result.accuracy === 'number'
    && typeof result.rawErrors === 'number'
    && typeof result.remainingErrors === 'number'
    && typeof result.createdAt === 'string'
    && Number.isFinite(Date.parse(result.createdAt))
}

export function readResults(): TrainingResult[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(RESULTS_KEY) || '[]')

    return Array.isArray(parsed) ? parsed.filter(isTrainingResult) : []
  } catch {
    return []
  }
}

export function addResult(result: TrainingResult): TrainingResult[] {
  const results = [result, ...readResults()].slice(0, 100)

  localStorage.setItem(RESULTS_KEY, JSON.stringify(results))

  return results
}
