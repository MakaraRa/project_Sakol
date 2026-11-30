
import { http } from './http'
import type { Major } from '../types'

export function getMajors() {
  return http<Major[]>('/majors')
}

export function getMajorById(id: number) {
  return http<Major>(`/majors/${id}`)
}
