import type { ReactElement, ReactNode } from 'react'

import { Card } from '../Card/Card.tsx'

export interface StatCardProps { label: string; value: ReactNode; note?: ReactNode }
export function StatCard({ label, value, note }: StatCardProps): ReactElement {
  return <Card className="ui-stat-card"><span className="ui-stat-card__label">{label}</span><strong className="ui-stat-card__value">{value}</strong>{note && <span className="ui-stat-card__note">{note}</span>}</Card>
}
