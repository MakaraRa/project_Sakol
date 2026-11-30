
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { getUniversityById } from '../api/universities'
import { getMajors } from '../api/majors'
import type { University, Major } from '../types'

const route = useRoute()

const university = ref<University | null>(null)
const majors = ref<Major[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

const universityMajors = computed(() => {
  if (!university.value) return []

  return majors.value.filter((major) =>
    major.universityIds.includes(university.value!.id),
  )
})

async function fetchUniversityDetails() {
  loading.value = true
  error.value = null

  try {
    const id = Number(route.params.id)

    if (!Number.isInteger(id) || id <= 0) {
      throw new Error('Invalid university ID.')
    }

    const [universityData, majorsData] = await Promise.all([
      getUniversityById(id),
      getMajors(),
    ])

    university.value = universityData
    majors.value = majorsData
  } catch (err) {
    university.value = null
    error.value =
      err instanceof Error
        ? err.message
        : 'Unable to load university details.'
  } finally {
    loading.value = false
  }
}

onMounted(fetchUniversityDetails)
</script>

<template>
  <main class="detail-page">
    <section v-if="loading" class="message">
      <p>Loading university details...</p>
    </section>

    <section v-else-if="error" class="message error">
      <p>{{ error }}</p>
      <button @click="fetchUniversityDetails">Try Again</button>
    </section>

    <section v-else-if="university" class="university-detail">
      <RouterLink to="/universities" class="back-link">
        ← Back to Universities
      </RouterLink>

      <div class="detail-header">
        <div class="university-icon">
          {{ university.name.charAt(0) }}
        </div>

        <div>
          <span class="university-type">{{ university.type }}</span>
          <h1>{{ university.name }}</h1>
          <p>{{ university.location }}</p>
        </div>
      </div>

      <section class="info-section">
        <h2>About This University</h2>
        <p>{{ university.description }}</p>
      </section>

      <section class="info-section">
        <h2>Available Majors</h2>

        <div v-if="universityMajors.length > 0" class="major-list">
          <article
            v-for="major in universityMajors"
            :key="major.id"
            class="major-card"
          >
            <h3>{{ major.name }}</h3>
            <p>{{ major.category }}</p>
          </article>
        </div>

        <p v-else class="no-majors">
          No major information is currently available.
        </p>
      </section>
    </section>
  </main>
</template>

<style scoped>
.detail-page {
  max-width: 1000px;
  margin: 0 auto;
  padding: 48px 32px;
}

.message {
  padding: 60px 20px;
  text-align: center;
  color: #64748b;
}

.error {
  color: #dc2626;
}

.error button {
  margin-top: 12px;
  padding: 10px 18px;
  border: none;
  border-radius: 6px;
  background: #2563eb;
  color: white;
  cursor: pointer;
}

.back-link {
  display: inline-block;
  margin-bottom: 32px;
  color: #2563eb;
  text-decoration: none;
  font-weight: 600;
}

.detail-header {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 32px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
}

.university-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 72px;
  height: 72px;
  flex-shrink: 0;
  border-radius: 14px;
  background: #eff6ff;
  color: #2563eb;
  font-size: 30px;
  font-weight: bold;
}

.university-type {
  color: #2563eb;
  font-size: 13px;
  font-weight: 600;
}

.detail-header h1 {
  margin: 8px 0;
  font-size: 30px;
  color: #0f172a;
}

.detail-header p,
.info-section p {
  color: #64748b;
  line-height: 1.7;
}

.info-section {
  margin-top: 36px;
}

.info-section h2 {
  margin-bottom: 18px;
  color: #0f172a;
  font-size: 22px;
}

.major-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.major-card {
  padding: 20px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
}

.major-card h3 {
  margin-bottom: 8px;
  font-size: 17px;
}

.major-card p {
  margin: 0;
  color: #64748b;
  font-size: 14px;
}

.no-majors {
  padding: 20px;
  background: white;
  border-radius: 8px;
}

@media (max-width: 600px) {
  .detail-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .major-list {
    grid-template-columns: 1fr;
  }
}
</style>
