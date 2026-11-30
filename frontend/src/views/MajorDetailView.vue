
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { getMajorById } from '../api/majors'
import { getUniversities } from '../api/universities'
import type { Major, University } from '../types'

const route = useRoute()

const major = ref<Major | null>(null)
const universities = ref<University[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

const offeringUniversities = computed(() => {
  if (!major.value) return []

  return universities.value.filter((university) =>
    major.value!.universityIds.includes(university.id),
  )
})

async function fetchMajorDetails() {
  loading.value = true
  error.value = null

  try {
    const id = Number(route.params.id)

    if (!Number.isInteger(id) || id <= 0) {
      throw new Error('Invalid major ID.')
    }

    const [majorData, universityData] = await Promise.all([
      getMajorById(id),
      getUniversities(),
    ])

    major.value = majorData
    universities.value = universityData
  } catch (err) {
    major.value = null
    error.value =
      err instanceof Error ? err.message : 'Unable to load major details.'
  } finally {
    loading.value = false
  }
}

onMounted(fetchMajorDetails)
</script>

<template>
  <main class="detail-page">
    <section v-if="loading" class="message">
      <p>Loading major details...</p>
    </section>

    <section v-else-if="error" class="message error">
      <p>{{ error }}</p>
      <button @click="fetchMajorDetails">Try Again</button>
    </section>

    <section v-else-if="major" class="major-detail">
      <RouterLink to="/majors" class="back-link">
        ← Back to Majors
      </RouterLink>

      <div class="detail-header">
        <span class="category">{{ major.category }}</span>
        <h1>{{ major.name }}</h1>
        <p>{{ major.description }}</p>
      </div>

      <section class="info-section">
        <h2>Possible Career Paths</h2>

        <div class="career-list">
          <div
            v-for="career in major.careers"
            :key="career"
            class="career-item"
          >
            {{ career }}
          </div>
        </div>
      </section>

      <section class="info-section">
        <h2>Universities Offering This Major</h2>

        <div v-if="offeringUniversities.length > 0" class="university-list">
          <article
            v-for="university in offeringUniversities"
            :key="university.id"
            class="university-card"
          >
            <div>
              <h3>{{ university.name }}</h3>
              <p>{{ university.location }} · {{ university.type }}</p>
            </div>

            <RouterLink
              :to="`/universities/${university.id}`"
              class="details-link"
            >
              View University
            </RouterLink>
          </article>
        </div>

        <p v-else class="empty-message">
          No university information is currently available for this major.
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
  margin-bottom: 28px;
  color: #2563eb;
  font-weight: 600;
  text-decoration: none;
}

.detail-header {
  padding: 36px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
}

.category {
  color: #2563eb;
  font-size: 13px;
  font-weight: 600;
}

.detail-header h1 {
  margin: 12px 0;
  font-size: 32px;
  color: #0f172a;
}

.detail-header p {
  color: #64748b;
  line-height: 1.7;
}

.info-section {
  margin-top: 36px;
}

.info-section h2 {
  margin-bottom: 18px;
  font-size: 22px;
}

.career-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

.career-item {
  padding: 18px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
}

.university-list {
  display: grid;
  gap: 14px;
}

.university-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 20px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
}

.university-card h3 {
  margin-bottom: 8px;
}

.university-card p,
.empty-message {
  color: #64748b;
  font-size: 14px;
}

.details-link {
  color: #2563eb;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}

@media (max-width: 600px) {
  .career-list {
    grid-template-columns: 1fr;
  }

  .university-card {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
