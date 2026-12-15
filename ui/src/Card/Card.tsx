import type { HTMLAttributes, ReactElement } from 'react'

export type CardProps = HTMLAttributes<HTMLElement>
export function Card({ className = '', children, ...props }: CardProps): ReactElement {
  return <section className={`ui-card ${className}`.trim()} {...props}>{children}</section>
}