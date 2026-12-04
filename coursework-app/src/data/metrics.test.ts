import { calculateMetrics } from './metrics.ts'

describe('calculateMetrics', () => {
  it('вычисляет скорость, точность и количество ошибок', () => {
    expect(calculateMetrics({ target: 'cat', typed: 'car', elapsedSeconds: 30, correctCharacters: 3, totalKeystrokes: 4, rawErrors: 1 }))
      .toEqual({ cpm: 6, accuracy: 75, rawErrors: 1, remainingErrors: 1 })
  })

  it('использует безопасные значения по умолчанию перед первым нажатием клавиши и по истечении нулевого времени', () => {
    expect(calculateMetrics({ target: 'hi', typed: '', elapsedSeconds: 0, correctCharacters: 0, totalKeystrokes: 0, rawErrors: 0 }))
      .toEqual({ cpm: 0, accuracy: 100, rawErrors: 0, remainingErrors: 2 })
  })

  it('измеряет оставшиеся ошибки по символам', () => {
    expect(calculateMetrics({ target: 'я*', typed: 'я*', elapsedSeconds: 60, correctCharacters: 2, totalKeystrokes: 2, rawErrors: 0 }).remainingErrors).toBe(0)
  })
})
