import { Fragment, useState } from 'react'

import type { ChangeEvent, ChangeEventHandler, ClipboardEventHandler, KeyboardEventHandler, ReactElement, SyntheticEvent } from 'react'

interface PracticeTextProps {
  target: string
  value: string
  onChange: ChangeEventHandler<HTMLTextAreaElement>
  onKeyDown: KeyboardEventHandler<HTMLTextAreaElement>
  disabled: boolean
  onPaste: ClipboardEventHandler<HTMLTextAreaElement>
}

export default function PracticeText({ target, value, onChange, onKeyDown, disabled, onPaste }: PracticeTextProps): ReactElement {
  const targetCharacters = Array.from(target)
  const typedCharacters = Array.from(value)
  const [cursorIndex, setCursorIndex] = useState(typedCharacters.length)
  const visibleCursorIndex = value ? cursorIndex : 0

  function updateCursor(event: SyntheticEvent<HTMLTextAreaElement>): void {
    const position = event.currentTarget.selectionStart

    setCursorIndex(Array.from(event.currentTarget.value.slice(0, position)).length)
  }

  function handleChange(event: ChangeEvent<HTMLTextAreaElement>): void {
    onChange(event)
    updateCursor(event)
  }

  return (
    <div className="practice-panel">
      <div className="practice-label">
        <span>ВАШ ТЕКСТ</span>
        <span>Печатайте в поле ниже</span>
      </div>
      <p className="target-text" aria-label="Текст для набора">
        {targetCharacters.map((char, index) => {
          const typed = typedCharacters[index]
          const state = typed == null ? '' : typed === char ? 'char--correct' : 'char--wrong'

          return <Fragment key={`${index}-${char}`}>
            {index === visibleCursorIndex && !disabled && <span className="typing-cursor" aria-hidden="true" />}
            <span className={state}>{char}</span>
          </Fragment>
        })}
        {visibleCursorIndex >= targetCharacters.length && !disabled && <span className="typing-cursor" aria-hidden="true" />}
      </p>
      <textarea
        className="typing-input"
        value={value}
        onChange={handleChange}
        onKeyDown={onKeyDown}
        onKeyUp={updateCursor}
        onClick={updateCursor}
        onSelect={updateCursor}
        onPaste={onPaste}
        disabled={disabled}
        placeholder="Начните набирать здесь…"
        aria-label="Поле для набора текста"
        rows={3}
        spellCheck="false"
        autoCapitalize="off"
        autoComplete="off"
      />
    </div>
  )
}
