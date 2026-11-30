
import { http } from './http'
import type { AssessmentQuestion } from '../types'

export function getAssessmentQuestions() {
  return http<AssessmentQuestion[]>('/assessmentQuestions')
}

export function getAssessmentQuestionById(id: number) {
  return http<AssessmentQuestion>(`/assessmentQuestions/${id}`)
}
