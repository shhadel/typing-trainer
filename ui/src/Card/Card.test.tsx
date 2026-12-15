import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

import { Card } from './Card.tsx'

it('отображает дочерние элементы, атрибуты класса и раздела', () => {
  const html = renderToStaticMarkup(createElement(Card, { className: 'history', id: 'history', children: 'Attempts' }))

  expect(html).toContain('class="ui-card history"')
  expect(html).toContain('id="history"')
  expect(html).toContain('Attempts')
})
