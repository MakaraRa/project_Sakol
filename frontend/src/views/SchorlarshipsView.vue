
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { getScholarships } from '../api/scholarships'
import { getUniversities } from '../api/universities'
import type { Scholarship, University } from '../types'

const scholarships = ref<Scholarship[]>([])
const universities = ref<University[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

const searchQuery = ref('')
const selectedUniversity = ref('All')

const filteredScholarships = computed(() => {
  return scholarships.value.filter((scholarship) => {
    const matchesSearch =
      scholarship.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      scholarship.provider.toLowerCase().includes(searchQuery.value.toLowerCase())

    const matchesUniversity =
      selectedUniversity.value === 'All' ||
      scholarship.universityIds.includes(Number(selectedUniversity.value))

    return matchesSearch && matchesUniversity
  })
})

function getUniversityNames(ids: number[]) {
  return universities.value
    .filter((university) => ids.includes(university.id))
    .map((university) => university.name)
    .join(', ')
}

async function fetchScholarships() {
  loading.value = true
  error.value = null

  try {
    const [scholarshipData, universityData] = await Promise.all([
      getScholarships(),
      getUniversities(),
    ])

    scholarships.value = scholarshipData
    universities.value = universityData
  } catch (err) {
    error.value =
      err instanceof Error ? err.message : 'Unable to load scholarships.'
  } finally {
    loading.value = false
  }
}

onMounted(fetchScholarships)
</script>

<template>
  <main class="scholarships-page">
    <section class="page-heading">
      <h1>Explore Scholarships</h1>
      <p>
        Discover scholarship opportunities that may help support your
        university education.
      </p>
    </section>

    <section class="filters">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search scholarships or providers..."
      />

      <select v-model="selectedUniversity">
        <option value="All">All Universities</option>
        <option
          v-for="university in universities"
          :key="university.id"
          :value="String(university.id)"
        >
          {{ university.name }}
        </option>
      </select>
    </section>

    <section v-if="loading" class="message">
      <p>Loading scholarships...</p>
    </section>

    <section v-else-if="error" class="message error">
      <p>{{ error }}</p>
      <button @click="fetchScholarships">Try Again</button>
    </section>

    <section v-else-if="scholarships.length === 0" class="message">
      <p>No scholarships are currently available.</p>
    </section>

    <section
      v-else-if="filteredScholarships.length > 0"
      class="scholarship-grid"
    >
      <article
        v-for="scholarship in filteredScholarships"
        :key="scholarship.id"
        class="scholarship-card"
      >
        <span class="provider">{{ scholarship.provider }}</span>

        <h2>{{ scholarship.name }}</h2>

        <p class="description">{{ scholarship.description }}</p>

        <div class="scholarship-info">
          <strong>Available at</strong>
          <p>{{ getUniversityNames(scholarship.universityIds) || 'Not specified' }}</p>
        </div>

        <div class="scholarship-info">
          <strong>Application deadline</strong>
          <p>{{ scholarship.deadline || 'Not specified' }}</p>
        </div>
      </article>
    </section>

    <section v-else class="message">
      <p>No scholarships match your search.</p>
    </section>
  </main>
</template>

<style scoped>
.scholarships-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 48px 32px;
}

.page-heading {
  margin-bottom: 32px;
}

.page-heading h1 {
  margin-bottom: 10px;
  font-size: 32px;
  color: #0f172a;
}

.page-heading p {
  color: #64748b;
  line-height: 1.6;
}

.filters {
  display: flex;
  gap: 16px;
  margin-bottom: 32px;
}

.filters input,
.filters select {
  padding: 12px 16px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  background: white;
}

.filters input {
  flex: 1;
}

.scholarship-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.scholarship-card {
  padding: 24px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
}

.provider {
  color: #2563eb;
  font-size: 13px;
  font-weight: 600;
}

.scholarship-card h2 {
  margin: 12px 0;
  font-size: 20px;
}

.description,
.scholarship-info p {
  color: #64748b;
  font-size: 14px;
  line-height: 1.6;
}

.scholarship-info {
  margin-top: 20px;
}

.scholarship-info strong {
  font-size: 13px;
}

.scholarship-info p {
  margin-top: 6px;
}

.message {
  padding: 40px;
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

@media (max-width: 700px) {
  .scholarship-grid {
    grid-template-columns: 1fr;
  }

  .filters {
    flex-direction: column;
  }
}
</style>
