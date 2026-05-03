export type Answer = {
  index: number
  text: string
  isCorrect: boolean
}

export type Question = {
  id: number
  text: string
  imageUrl: string | null
  isVideo: boolean
  points: number
  correctAnswersCount: number
  answers: Answer[]
}

export type QuestionsData = {
  total: number
  questions: Question[]
}

export type AnswerState = 'unanswered' | 'correct' | 'incorrect'

export type CompletedSession = {
  sessionId: string
  completedAt: string
  score: number
  maxScore: number
  totalQuestions: number
}
