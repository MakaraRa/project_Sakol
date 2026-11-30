import { defineStore } from 'pinia'

function readIds(key: string): number[] {
  try {
    const saved = localStorage.getItem(key)

    if (!saved) return []

    const parsed: unknown = JSON.parse(saved)

    if (!Array.isArray(parsed)) return []

    return parsed.filter((id): id is number => typeof id === 'number')
  } catch {
    return []
  }
}

export const useSavedStore = defineStore('saved', {
  state: () => ({
    savedUniversityIds: readIds('sakol-saved-universities'),
    savedMajorIds: readIds('sakol-saved-majors'),
  }),

  actions: {
    toggleUniversity(id: number) {
      if (this.savedUniversityIds.includes(id)) {
        this.savedUniversityIds = this.savedUniversityIds.filter(
          (savedId) => savedId !== id,
        )
      } else {
        this.savedUniversityIds.push(id)
      }

      localStorage.setItem(
        'sakol-saved-universities',
        JSON.stringify(this.savedUniversityIds),
      )
    },

    toggleMajor(id: number) {
      if (this.savedMajorIds.includes(id)) {
        this.savedMajorIds = this.savedMajorIds.filter(
          (savedId) => savedId !== id,
        )
      } else {
        this.savedMajorIds.push(id)
      }

      localStorage.setItem(
        'sakol-saved-majors',
        JSON.stringify(this.savedMajorIds),
      )
    },

    isUniversitySaved(id: number) {
      return this.savedUniversityIds.includes(id)
    },

    isMajorSaved(id: number) {
      return this.savedMajorIds.includes(id)
    },
  },
})