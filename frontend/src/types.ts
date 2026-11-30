
export interface University {
  id: number
  name: string
  slug: string
  location: string
  type: 'Public' | 'Private'
  description: string
  majorIds: number[]
}

export interface Major {
  id: number
  name: string
  category: string
  description: string
  careers: string[]
  universityIds: number[]
}

export interface Scholarship {
  id: number
  name: string
  provider: string
  description: string
  universityIds: number[]
  deadline?: string
}

export interface AssessmentOption {
  id: number
  text: string
}

export interface AssessmentQuestion {
  id: number
  category: string
  question: string
  options: AssessmentOption[]
}
