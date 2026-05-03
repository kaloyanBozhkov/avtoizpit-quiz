'use client'

import { create } from 'zustand'
import type { Question } from '@/utils/types/quiz.types'

type SelectedAnswers = Record<number, number[]> // questionId -> selected answer indices

type QuizStore = {
  questions: Question[]
  currentIndex: number
  selectedAnswers: SelectedAnswers
  submitted: boolean
  xp: number
  setQuestions: (questions: Question[]) => void
  selectAnswer: (questionId: number, answerIndex: number) => void
  nextQuestion: () => void
  prevQuestion: () => void
  submitQuiz: () => void
  resetQuiz: () => void
}

export const useQuizStore = create<QuizStore>((set, get) => ({
  questions: [],
  currentIndex: 0,
  selectedAnswers: {},
  submitted: false,
  xp: 0,

  setQuestions: (questions) => set({ questions }),

  selectAnswer: (questionId, answerIndex) => {
    const { questions, selectedAnswers } = get()
    const question = questions.find((q) => q.id === questionId)
    if (!question || get().submitted) return

    const current = selectedAnswers[questionId] ?? []
    const isMulti = question.correctAnswersCount > 1

    if (isMulti) {
      const updated = current.includes(answerIndex)
        ? current.filter((i) => i !== answerIndex)
        : [...current, answerIndex]
      set({ selectedAnswers: { ...selectedAnswers, [questionId]: updated } })
    } else {
      set({ selectedAnswers: { ...selectedAnswers, [questionId]: [answerIndex] } })
    }
  },

  nextQuestion: () => {
    const { currentIndex, questions } = get()
    if (currentIndex < questions.length - 1) {
      set({ currentIndex: currentIndex + 1 })
    }
  },

  prevQuestion: () => {
    const { currentIndex } = get()
    if (currentIndex > 0) {
      set({ currentIndex: currentIndex - 1 })
    }
  },

  submitQuiz: () => {
    const { questions, selectedAnswers } = get()
    let xp = 0
    for (const q of questions) {
      const selected = selectedAnswers[q.id] ?? []
      const correctIndices = q.answers.filter((a) => a.isCorrect).map((a) => a.index)
      const isCorrect =
        selected.length === correctIndices.length &&
        correctIndices.every((i) => selected.includes(i))
      if (isCorrect) xp += q.points * 10
    }
    set({ submitted: true, xp })
  },

  resetQuiz: () =>
    set({ currentIndex: 0, selectedAnswers: {}, submitted: false, xp: 0 }),
}))
