import { Card, PageTitle } from '@typing-trainer/ui'
import { useState } from 'react'
import { Link } from 'react-router-dom'

import type { ReactElement } from 'react'

import { practiceTexts } from '../data/texts.ts'

const categories = ['Все тексты', 'Разминка', 'Природа', 'Технологии'] as const

export default function TextsPage(): ReactElement {
  const [selectedCategory, setSelectedCategory] = useState<(typeof categories)[number]>('Все тексты')
  const visibleTexts = selectedCategory === 'Все тексты'
    ? practiceTexts
    : practiceTexts.filter((text) => text.category === selectedCategory)

  return <>
    <PageTitle eyebrow="БИБЛИОТЕКА" title="Выбери свой текст" description="Короткие отрывки помогают размяться, а длинные - поймать ровный ритм." />
    <div className="category-chips" role="group" aria-label="Фильтр текстов по категории">
      {categories.map((category) => <button
        key={category}
        type="button"
        className={`category-chip${selectedCategory === category ? ' category-chip--active' : ''}`}
        aria-pressed={selectedCategory === category}
        onClick={() => setSelectedCategory(category)}
      >
        {category}{category === 'Все тексты' && <b>{practiceTexts.length}</b>}
      </button>)}
    </div>
    <section className="text-grid" aria-live="polite">{visibleTexts.map((text) => <Card className="text-card" key={text.id}>
      <div className="text-card-meta">
        <span>{text.category}</span>
        <span>{text.duration}</span>
      </div>
      <h2>{text.title}</h2>
      <p>{text.text}</p>
      <Link to={`/texts/${text.id}`} className="text-card-link">Посмотреть текст <span>↗</span></Link></Card>)}
    </section>
  </>
}
