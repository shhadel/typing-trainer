import type { ReactElement, ReactNode } from 'react'

export interface PageTitleProps { eyebrow?: string; title: string; description?: string; action?: ReactNode }
export function PageTitle({ eyebrow, title, description, action }: PageTitleProps): ReactElement {
  return <div className="ui-page-title"><div>{eyebrow && <div className="ui-eyebrow">{eyebrow}</div>}<h1>{title}</h1>{description && <p>{description}</p>}</div>{action && <div className="ui-page-title__action">{action}</div>}</div>
}
