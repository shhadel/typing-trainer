import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

import { PageTitle } from './PageTitle.tsx'

it('отображает заголовок, описание и действие', () => {
  const html = renderToStaticMarkup(createElement(PageTitle, { title: 'Start', description: 'Type', action: createElement('button', null, 'Go') }))

  expect(html).toContain('<h1>Start</h1>')
  expect(html).toContain('<p>Type</p>')
  expect(html).toContain('Go')
})
