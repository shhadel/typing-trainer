import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

import { Button } from './Button.tsx'

describe('Button', () => {
  it('по умолчанию используется основной вариант и перенаправляются атрибуты', () => {
    const html = renderToStaticMarkup(createElement(Button, { id: 'start', children: 'Start' }))

    expect(html).toContain('class="ui-button ui-button--primary"')
    expect(html).toContain('id="start"')
  })

  it('поддерживает именованные варианты и пользовательские классы', () => {
    const html = renderToStaticMarkup(createElement(Button, { variant: 'ghost', className: 'wide', children: 'Go' }))

    expect(html).toContain('ui-button--ghost wide')
  })
})
