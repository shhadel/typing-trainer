import { Button, Card, PageTitle, StatCard } from '@typing-trainer/ui'
import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'

import type { TrainingResult } from '../data/model.ts'
import type { KeyboardEvent, ReactElement } from 'react'

import PracticeText from '../components/PracticeText.tsx'
import RaceTrack from '../components/RaceTrack.tsx'
import { calculateMetrics } from '../data/metrics.ts'
import { addResult, readResults } from '../data/resultStorage.ts'
import { practiceTexts } from '../data/texts.ts'

export default function TrainingPage(): ReactElement {
  const [searchParams] = useSearchParams()
  const [text] = useState(() => {
    const selectedText = practiceTexts.find((item) => item.id === searchParams.get('textId'))

    return selectedText || practiceTexts[Math.floor(Math.random() * practiceTexts.length)]
  })
  const [value, setValue] = useState<string>('')
  const [startedAt, setStartedAt] = useState<number | null>(null)
  const [elapsed, setElapsed] = useState<number>(0)
  const [result, setResult] = useState<TrainingResult | null>(null)
  const [total, setTotal] = useState<number>(0)
  const [correct, setCorrect] = useState<number>(0)
  const [errors, setErrors] = useState<number>(0)
  const doneRef = useRef(false)
  const target = text.text
  const best = readResults()
    .filter((item) => item.textTitle === text.title)
    .reduce((max, item) => Math.max(max, item.cpm || 0), 0)

  useEffect(() => {
    if (!startedAt || result) return undefined
    const timer = window.setInterval(() => setElapsed((Date.now() - startedAt) / 1000), 100)

    return () => window.clearInterval(timer)
  }, [startedAt, result])

  useEffect(() => {
    if (value.length < target.length || doneRef.current) return
    doneRef.current = true
    const seconds = Math.max(1, (Date.now() - (startedAt || Date.now())) / 1000)
    const metrics = calculateMetrics({ target, typed: value, elapsedSeconds: seconds, correctCharacters: correct, totalKeystrokes: total, rawErrors: errors })
    const attempt = {
      id: Date.now(), textTitle: text.title,
      ...metrics,
      createdAt: new Date().toISOString(),
    }

    addResult(attempt)
    setResult(attempt)
    setElapsed(seconds)
  }, [value, target, startedAt, text.title, correct, total, errors])

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>): void {
    if (event.key.length !== 1 || event.metaKey || event.ctrlKey || event.altKey || doneRef.current) return
    if (!startedAt) setStartedAt(Date.now())
    setTotal((count) => count + 1)
    const characterIndex = Array.from(value.slice(0, event.currentTarget.selectionStart)).length
    const expected = Array.from(target)[characterIndex]

    if (event.key === expected) setCorrect((count) => count + 1)
    else setErrors((count) => count + 1)
  }

  function restart(): void {
    doneRef.current = false
    setTotal(0)
    setCorrect(0)
    setErrors(0)
    setValue(''); setStartedAt(null); setElapsed(0); setResult(null)
  }

  const liveMetrics = calculateMetrics({ target, typed: value, elapsedSeconds: elapsed, correctCharacters: correct, totalKeystrokes: total, rawErrors: errors })
  const cpm = startedAt ? liveMetrics.cpm : 0
  const accuracy = liveMetrics.accuracy
  const progress = target.length ? value.length / target.length * 100 : 0
  const ghostProgress = best && target.length ? best * elapsed / (60 * target.length) * 100 : 0

  return (
    <>
      <PageTitle eyebrow="ЗАЕЗД" title="Приготовься" description="Набирай текст ниже. Твоя машинка движется вместе с каждым символом." action={<Button variant="ghost" onClick={restart}>↺ Сначала</Button>} />
      <Card className="race-card">
        <div className="race-card-heading">
          <div>
            <span className="ui-eyebrow">{text.title.toUpperCase()}</span>
            <h2>Личная гонка</h2>
          </div>
          <span className="race-tag">⏱ {text.duration}</span>
        </div>
        <RaceTrack progress={progress} ghostProgress={ghostProgress} />
      </Card>
      <section className="training-metrics">
        <StatCard label="Чистая скорость" value={`${cpm} ЗПМ`} note="верные знаки в минуту" />
        <StatCard label="Точность" value={`${accuracy}%`} note="верных нажатий" />
        <StatCard label="Ошибки" value={errors} note="включая исправленные" />
      </section>
      <Card className="typing-card">
        <PracticeText target={target} value={value} onChange={(event) => setValue(event.target.value.slice(0, target.length))} onKeyDown={handleKeyDown} onPaste={(event) => event.preventDefault()} disabled={Boolean(result)} />
      </Card>
      {result && <Card className="result-banner">
        <span className="result-confetti">✳</span>
        <div>
          <span className="ui-eyebrow">ФИНИШ!</span>
          <h2>Отличный заезд</h2>
          <p>{result.cpm} ЗПМ · {result.accuracy}% точности · ошибок {result.rawErrors} (осталось в тексте {result.remainingErrors})</p>
        </div>
        <Link to="/stats">
          <Button variant="secondary">Моя статистика ↗</Button>
        </Link>
      </Card>
      }
      <p className="training-hint">Ошибки можно исправлять клавишей Backspace - они всё равно останутся в статистике попытки.</p>
    </>
  )
}
