
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useUniversitiesStore } from '../stores/universities'
import { useSavedStore } from '../stores/saved'

const store = useUniversitiesStore()

const savedStore = useSavedStore()

const searchQuery = ref('')
const selectedType = ref('All')

onMounted(() => {
  store.fetchUniversities()
})

const filteredUniversities = computed(() => {
  return store.universities.filter((university) => {
    const matchesSearch =
      university.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      university.location.toLowerCase().includes(searchQuery.value.toLowerCase())

    const matchesType =
      selectedType.value === 'All' || university.type === selectedType.value

    return matchesSearch && matchesType
  })
})
</script>

<template>
  <main class="universities-page">
    <section class="page-heading">
      <h1>Explore Universities</h1>
      <p>Discover universities and explore higher education opportunities in Cambodia.</p>
    </section>

    <section class="filters">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search universities..."
      />

      <select v-model="selectedType">
        <option value="All">All Types</option>
        <option value="Public">Public</option>
        <option value="Private">Private</option>
      </select>
    </section>

    <!-- Loading State -->
    <section v-if="store.loading" class="message">
      <p>Loading universities...</p>
    </section>

    <!-- Error State -->
    <section v-else-if="store.error" class="message error">
      <p>{{ store.error }}</p>
      <button @click="store.fetchUniversities()">Try Again</button>
    </section>

    <!-- Empty State -->
    <section v-else-if="store.universities.length === 0" class="message">
      <p>No universities are currently available.</p>
    </section>

    <!-- Success State -->
    <section v-else-if="filteredUniversities.length > 0" class="university-grid">
      <article
        v-for="university in filteredUniversities"
        :key="university.id"
        class="university-card"
      >
        <div class="university-icon">
          {{ university.name.charAt(0) }}
        </div>

        <span class="university-type">{{ university.type }}</span>

        <h2>{{ university.name }}</h2>

        <p class="location">{{ university.location }}</p>

        <p class="description">{{ university.description }}</p>

        <RouterLink
          :to="`/universities/${university.id}`"
          class="details-link"
        >
          View Details
        </RouterLink>

        <button
  class="save-button"
  :class="{ 'is-saved': savedStore.isUniversitySaved(university.id) }"
  @click="savedStore.toggleUniversity(university.id)"
>
  <span v-if="savedStore.isUniversitySaved(university.id)">✓ Saved</span>
  <span v-else>♡ Save</span>
</button>

      </article>
    </section>

    <!-- No Search Results -->
    <section v-else class="message">
      <p>No universities match your search.</p>
    </section>
  </main>
</template>

<style scoped>
.universities-page {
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

.university-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.university-card {
  padding: 24px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  background: white;
}

.university-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  margin-bottom: 16px;
  border-radius: 10px;
  background: #eff6ff;
  color: #2563eb;
  font-size: 20px;
  font-weight: bold;
}

.university-type {
  color: #2563eb;
  font-size: 12px;
  font-weight: 600;
}

.university-card h2 {
  font-size: 19px;
  margin: 12px 0;
}

.location,
.description {
  color: #64748b;
  font-size: 14px;
  line-height: 1.6;
}

.details-link {
  display: inline-block;
  margin-top: 12px;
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

@media (max-width: 800px) {
  .university-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 550px) {
  .university-grid {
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
