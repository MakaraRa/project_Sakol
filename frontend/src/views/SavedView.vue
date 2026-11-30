
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { getUniversities } from '../api/universities'
import { getMajors } from '../api/majors'
import { useSavedStore } from '../stores/saved'
import type { University, Major } from '../types'

const savedStore = useSavedStore()

const universities = ref<University[]>([])
const majors = ref<Major[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

const savedUniversities = computed(() =>
  universities.value.filter((university) =>
    savedStore.savedUniversityIds.includes(university.id),
  ),
)

const savedMajors = computed(() =>
  majors.value.filter((major) =>
    savedStore.savedMajorIds.includes(major.id),
  ),
)

onMounted(async () => {
  try {
    const [universityData, majorData] = await Promise.all([
      getUniversities(),
      getMajors(),
    ])

    universities.value = universityData
    majors.value = majorData
  } catch (err) {
    error.value =
      err instanceof Error ? err.message : 'Unable to load saved items.'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <main class="saved-page">
    <header class="page-header">
      <h1>Saved Items</h1>
      <p>Your saved universities and majors in one place.</p>
    </header>

    <p v-if="loading">Loading saved items...</p>
    <p v-else-if="error" class="error">{{ error }}</p>

    <template v-else>
      <section class="saved-section">
        <h2>Saved Universities ({{ savedUniversities.length }})</h2>

        <p v-if="savedUniversities.length === 0">
          You haven't saved any universities yet.
        </p>

        <div v-else class="saved-list">
          <article
            v-for="university in savedUniversities"
            :key="university.id"
            class="saved-card"
          >
            <div>
              <h3>{{ university.name }}</h3>
              <p>{{ university.location }}</p>
              <RouterLink :to="`/universities/${university.id}`">
                View University
              </RouterLink>
            </div>

            <button @click="savedStore.toggleUniversity(university.id)">
              Remove
            </button>
          </article>
        </div>
      </section>

      <section class="saved-section">
        <h2>Saved Majors ({{ savedMajors.length }})</h2>

        <p v-if="savedMajors.length === 0">
          You haven't saved any majors yet.
        </p>

        <div v-else class="saved-list">
          <article
            v-for="major in savedMajors"
            :key="major.id"
            class="saved-card"
          >
            <div>
              <h3>{{ major.name }}</h3>
              <p>{{ major.category }}</p>
              <RouterLink :to="`/majors/${major.id}`">
                View Major
              </RouterLink>
            </div>

            <button @click="savedStore.toggleMajor(major.id)">
              Remove
            </button>
          </article>
        </div>
      </section>
    </template>
  </main>
</template>

<style scoped>
.saved-page {
  max-width: 1000px;
  margin: 0 auto;
  padding: 32px 20px;
}

.page-header {
  margin-bottom: 32px;
}

.page-header h1 {
  color: #1e40af;
  margin-bottom: 8px;
}

.page-header p,
.saved-card p {
  color: #64748b;
}

.saved-section {
  margin-bottom: 36px;
}

.saved-section h2 {
  margin-bottom: 16px;
  color: #1e3a8a;
}

.saved-list {
  display: grid;
  gap: 16px;
}

.saved-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 20px;
  border: 1px solid #dbeafe;
  border-radius: 12px;
  background: white;
}

.saved-card h3 {
  margin-bottom: 8px;
}

.saved-card button {
  padding: 8px 14px;
  border: none;
  border-radius: 8px;
  background: #fee2e2;
  color: #b91c1c;
  cursor: pointer;
}

.saved-card a {
  color: #2563eb;
  text-decoration: none;
}

.error {
  color: #dc2626;
}

@media (max-width: 600px) {
  .saved-card {
    align-items: flex-start;
  }
}
</style>
