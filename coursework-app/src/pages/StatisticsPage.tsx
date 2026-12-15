import { Button, Card, EmptyState, PageTitle, StatCard } from '@typing-trainer/ui'
import { Link } from 'react-router-dom'

import type { ReactElement } from 'react'

import { readResults } from '../data/resultStorage.ts'

interface TrendChartProps {
  title: string
  unit: string
  values: number[]
  color: string
}

function TrendChart({ title, unit, values, color }: TrendChartProps): ReactElement {
  const width = 560
  const height = 150
  const padding = 18
  const min = Math.min(...values)
  const max = Math.max(...values)
  const range = max - min || 1
  const points = values.map((value, index) => ({
    x: values.length === 1 ? width / 2 : padding + index * (width - padding * 2) / (values.length - 1),
    y: height - padding - (value - min) * (height - padding * 2) / range,
    value,
  }))
  const polyline = points.map(({ x, y }) => `${x},${y}`).join(' ')

  return <div className="trend-chart">
    <div className="trend-chart-heading"><h3>{title}</h3><span>{values[values.length - 1]} {unit} сейчас</span></div>
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${title}: ${values.join(', ')}`}>
      <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} className="trend-chart-axis" />
      {points.length > 1 && <polyline points={polyline} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}
      {points.map(({ x, y, value }, index) => <circle key={`${index}-${value}`} cx={x} cy={y} r="4" fill={color}><title>{`Попытка ${index + 1}: ${value} ${unit}`}</title></circle>)}
    </svg>
    <div className="trend-chart-labels"><span>раньше</span><span>последняя</span></div>
  </div>
}

export default function StatisticsPage(): ReactElement {
  const results = readResults()
  const best = results.reduce((max, item) => Math.max(max, item.cpm || 0), 0)
  const avgAccuracy = results.length ? Math.round(results.reduce((sum, item) => sum + item.accuracy, 0) / results.length) : 0
  const totalErrors = results.reduce((sum, item) => sum + item.rawErrors, 0)
  const recent = results.slice(0, 10).reverse()

  return <>
    <PageTitle eyebrow="ТВОЙ ПРОГРЕСС" title="Результаты заездов" description="Каждый заезд помогает увидеть, как меняются скорость и точность."
      action={
        <Link to="/train">
          <Button>Новый заезд</Button>
        </Link>} />
    <section className="stats-grid">
      <StatCard label="Всего заездов" value={results.length} note="сохранено локально" />
      <StatCard label="Лучший темп" value={`${best} ЗПМ`} note="чистая скорость" />
      <StatCard label="Средняя точность" value={`${avgAccuracy}%`} note="по всем попыткам" />
      <StatCard label="Сырые ошибки" value={totalErrors} note="с учётом исправленных" />
    </section>
    {recent.length > 0 && <section className="trends-grid" aria-label="Динамика последних попыток">
      <TrendChart title="Динамика скорости" unit="ЗПМ" values={recent.map((item) => item.cpm)} color="#356db5" />
      <TrendChart title="Динамика точности" unit="%" values={recent.map((item) => item.accuracy)} color="#36a387" />
    </section>}
    <Card className="history-card">
      <div className="card-heading">
        <div>
          <span className="ui-eyebrow">ИСТОРИЯ</span>
          <h2>Последние заезды</h2>
        </div>
      </div>
      {results.length === 0 ?
        <EmptyState title="Пока тихо на трассе">Пройди первую тренировку - и результаты появятся здесь.</EmptyState> : <div className="history-table">
          <div className="history-row history-row--head">
            <span>ТЕКСТ</span>
            <span>СКОРОСТЬ</span>
            <span>ТОЧНОСТЬ</span>
            <span>ОШИБКИ</span><span>ДАТА</span>
          </div>
          {results.map((item) => <div className="history-row" key={item.id}>
            <strong>{item.textTitle}</strong>
            <span>{item.cpm} ЗПМ</span>
            <span>{item.accuracy}%</span>
            <span>{item.rawErrors}
              <small>({item.remainingErrors} ост.)</small>
            </span>
            <span>{new Date(item.createdAt).toLocaleDateString('ru-RU')}</span>
          </div>)}
        </div>}
    </Card>
  </>
}
