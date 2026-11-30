
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { getMajors } from '../api/majors'
import type { Major } from '../types'
import { useSavedStore } from '../stores/saved'

const majors = ref<Major[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

const savedStore = useSavedStore()

const searchQuery = ref('')
const selectedCategory = ref('All')

const categories = computed(() => [
  'All',
  ...new Set(majors.value.map((major) => major.category)),
])

const filteredMajors = computed(() => {
  return majors.value.filter((major) => {
    const matchesSearch =
      major.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      major.description.toLowerCase().includes(searchQuery.value.toLowerCase())

    const matchesCategory =
      selectedCategory.value === 'All' ||
      major.category === selectedCategory.value

    return matchesSearch && matchesCategory
  })
})

async function fetchMajors() {
  loading.value = true
  error.value = null

  try {
    majors.value = await getMajors()
  } catch (err) {
    error.value =
      err instanceof Error ? err.message : 'Unable to load majors.'
  } finally {
    loading.value = false
  }
}

onMounted(fetchMajors)
</script>

<template>
  <main class="majors-page">
    <section class="page-heading">
      <h1>Explore Majors</h1>
      <p>
        Discover different fields of study and explore the career opportunities
        they may offer.
      </p>
    </section>

    <section class="filters">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search majors..."
      />

      <select v-model="selectedCategory">
        <option v-for="category in categories" :key="category" :value="category">
          {{ category === 'All' ? 'All Categories' : category }}
        </option>
      </select>
    </section>

    <section v-if="loading" class="message">
      <p>Loading majors...</p>
    </section>

    <section v-else-if="error" class="message error">
      <p>{{ error }}</p>
      <button @click="fetchMajors">Try Again</button>
    </section>

    <section v-else-if="majors.length === 0" class="message">
      <p>No majors are currently available.</p>
    </section>

    <section v-else-if="filteredMajors.length > 0" class="major-grid">
      <article
        v-for="major in filteredMajors"
        :key="major.id"
        class="major-card"
      >
        <span class="category">{{ major.category }}</span>
        <h2>{{ major.name }}</h2>
        <p class="description">{{ major.description }}</p>

        <div class="careers">
          <strong>Possible careers</strong>
          <p>{{ major.careers.join(' · ') }}</p>
        </div>

        <RouterLink :to="`/majors/${major.id}`" class="details-link">
          View Details →
        </RouterLink>

           <button
  class="save-button"
  :class="{ 'is-saved': savedStore.isMajorSaved(major.id) }"
  @click="savedStore.toggleMajor(major.id)"
>
  <span v-if="savedStore.isMajorSaved(major.id)">✓ Saved</span>
  <span v-else>♡ Save</span>
</button>

      </article>

    </section>

    <section v-else class="message">
      <p>No majors match your search.</p>
    </section>
  </main>
</template>

<style scoped>
.majors-page {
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

.major-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.major-card {
  display: flex;
  flex-direction: column;
  padding: 24px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
}

.category {
  color: #2563eb;
  font-size: 12px;
  font-weight: 600;
}

.major-card h2 {
  margin: 12px 0;
  font-size: 20px;
}

.description,
.careers p {
  color: #64748b;
  font-size: 14px;
  line-height: 1.6;
}

.careers {
  margin-top: 12px;
}

.careers strong {
  font-size: 13px;
}

.details-link {
  margin-top: auto;
  padding-top: 20px;
  color: #2563eb;
  font-weight: 600;
  text-decoration: none;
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

@media (max-width: 850px) {
  .major-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 550px) {
  .major-grid {
    grid-template-columns: 1fr;
  }

  .filters {
    flex-direction: column;
  }
}

.save-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 9px 16px;
  border: 1px solid #2563eb;
  border-radius: 8px;
  background: white;
  color: #2563eb;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.save-button:hover {
  background: #eff6ff;
}

.save-button.is-saved {
  background: #dbeafe;
  border-color: #bfdbfe;
  color: #1d4ed8;
}

.save-button.is-saved:hover {
  background: #bfdbfe;
}

</style>
