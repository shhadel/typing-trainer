export interface PracticeText {
  id: string
  category: string
  title: string
  text: string
  duration: string
}

export interface TrainingResult {
  id: number
  textTitle: string
  cpm: number
  accuracy: number
  rawErrors: number
  remainingErrors: number
  createdAt: string
}

export interface AttemptMetrics {
  cpm: number
  accuracy: number
  rawErrors: number
  remainingErrors: number
}
