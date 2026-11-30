
import { defineStore } from 'pinia'
import { getUniversities } from '../api/universities'
import type { University } from '../types'

export const useUniversitiesStore = defineStore('universities', {
  state: () => ({
    universities: [] as University[],
    loading: false,
    error: null as string | null,
  }),

  actions: {
    async fetchUniversities() {
      this.loading = true
      this.error = null

      try {
        this.universities = await getUniversities()
      } catch (error) {
        this.error =
          error instanceof Error
            ? error.message
            : 'Something went wrong while loading universities.'

        this.universities = []
      } finally {
        this.loading = false
      }
    },
  },
})
