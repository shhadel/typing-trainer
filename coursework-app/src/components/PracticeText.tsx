import { Fragment } from 'react'
import type { ChangeEventHandler, ClipboardEventHandler, KeyboardEventHandler, ReactElement } from 'react'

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
  const cursorIndex = typedCharacters.length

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
            {index === cursorIndex && !disabled && <span className="typing-cursor" aria-hidden="true" />}
            <span className={state}>{char}</span>
          </Fragment>
        })}
        {cursorIndex >= targetCharacters.length && !disabled && <span className="typing-cursor" aria-hidden="true" />}
      </p>
      <textarea
        className="typing-input"
        value={value}
        onChange={onChange}
        onKeyDown={onKeyDown}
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
