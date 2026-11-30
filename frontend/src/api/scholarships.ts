
import { http } from './http'
import type { Scholarship } from '../types'

export function getScholarships() {
  return http<Scholarship[]>('/scholarships')
}

export function getScholarshipById(id: number) {
  return http<Scholarship>(`/scholarships/${id}`)
}
