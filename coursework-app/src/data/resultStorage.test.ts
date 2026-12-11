import type { TrainingResult } from './model.ts'

import { addResult, readResults, RESULTS_KEY } from './resultStorage.ts'

function makeResult(id: number): TrainingResult {
  return { id, textTitle: 'Тихое утро', cpm: 120, accuracy: 98, rawErrors: 2, remainingErrors: 1, createdAt: '2026-11-21T00:00:00.000Z' }
}

describe('result storage', () => {
  beforeEach(() => localStorage.clear())

  it('возвращает пустой список, если хранилище пусто или содержит недопустимый JSON', () => {
    expect(readResults()).toEqual([])
    localStorage.setItem(RESULTS_KEY, '{invalid')
    expect(readResults()).toEqual([])
  })

  it('фильтрует недопустимые записи', () => {
    localStorage.setItem(RESULTS_KEY, JSON.stringify([makeResult(1), { id: 'bad' }]))
    expect(readResults()).toEqual([makeResult(1)])
  })

  it('ставит новые результаты на первое место и ограничивает историю сотней', () => {
    localStorage.setItem(RESULTS_KEY, JSON.stringify(Array.from({ length: 100 }, (_, index) => makeResult(index))))
    const results = addResult(makeResult(100))

    expect(results).toHaveLength(100)
    expect(results[0]).toEqual(makeResult(100))
    expect(readResults()).toEqual(results)
  })
})
