import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

import { EmptyState } from './EmptyState.tsx'

it('отображает его заголовок и пояснительное содержание', () => {
  const html = renderToStaticMarkup(createElement(EmptyState, { title: 'No attempts', children: 'Start training' }))

  expect(html).toContain('<h3>No attempts</h3>')
  expect(html).toContain('<p>Start training</p>')
})
