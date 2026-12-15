import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

import { StatCard } from './StatCard.tsx'

it('отображает метку, значение и необязательное примечание', () => {
  const html = renderToStaticMarkup(createElement(StatCard, { label: 'Speed', value: 42, note: 'chars/min' }))

  expect(html).toContain('Speed')
  expect(html).toContain('42')
  expect(html).toContain('chars/min')
})
