import type { CompletedSession } from './types/quiz.types'

const SESSIONS_KEY = 'avtoizpit_sessions'
const ANON_ID_KEY = 'avtoizpit_anon_id'

export function getAnonId(): string {
  if (typeof window === 'undefined') return ''
  const existing = localStorage.getItem(ANON_ID_KEY)
  if (existing) return existing
  const id = crypto.randomUUID()
  localStorage.setItem(ANON_ID_KEY, id)
  return id
}

export function getCompletedSessions(): CompletedSession[] {
  if (typeof window === 'undefined') return []
  try {
    return JSON.parse(localStorage.getItem(SESSIONS_KEY) ?? '[]')
  } catch {
    return []
  }
}

export function saveCompletedSession(session: CompletedSession): void {
  if (typeof window === 'undefined') return
  const sessions = getCompletedSessions()
  sessions.push(session)
  localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions))
}

export function clearSessions(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(SESSIONS_KEY)
}
