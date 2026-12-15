import type { ReactElement, ReactNode } from 'react'

export interface EmptyStateProps { title: string; children: ReactNode }
export function EmptyState({ title, children }: EmptyStateProps): ReactElement {
  return <div className="ui-empty-state"><span className="ui-empty-state__mark">✳</span><h3>{title}</h3><p>{children}</p></div>
}
