
import { http } from './http'
import type { University } from '../types'

export function getUniversities() {
  return http<University[]>('/universities')
}

export function getUniversityById(id: number) {
  return http<University>(`/universities/${id}`)
}
