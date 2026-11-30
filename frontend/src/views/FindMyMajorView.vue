
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { getAssessmentQuestions } from '../api/assessmentQuestions'
import { getMajors } from '../api/majors'
import type { AssessmentQuestion, Major } from '../types'

const questions = ref<AssessmentQuestion[]>([])
const majors = ref<Major[]>([])
const answers = ref<Record<number, number>>({})
const loading = ref(true)
const error = ref<string | null>(null)
const showResults = ref(false)

const answeredCount = computed(() => Object.keys(answers.value).length)

const progress = computed(() => {
  if (questions.value.length === 0) return 0
  return Math.round((answeredCount.value / questions.value.length) * 100)
})

const recommendedMajors = computed(() => {
  const scores: Record<string, number> = {}

  questions.value.forEach((question) => {
    const selectedOption = question.options.find(
      (option) => option.id === answers.value[question.id],
    )

    if (!selectedOption) return

    // Demo scoring: the option text contains a major category.
    majors.value.forEach((major) => {
      if (
        selectedOption.text.toLowerCase().includes(major.category.toLowerCase())
      ) {
        scores[major.id] = (scores[major.id] || 0) + 1
      }
    })
  })

  return majors.value
    .map((major) => ({
      ...major,
      score: scores[major.id] || 0,
    }))
    .filter((major) => major.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
})

async function fetchAssessmentData() {
  loading.value = true
  error.value = null

  try {
    const [questionData, majorData] = await Promise.all([
      getAssessmentQuestions(),
      getMajors(),
    ])

    questions.value = questionData
    majors.value = majorData
  } catch (err) {
    error.value =
      err instanceof Error
        ? err.message
        : 'Unable to load assessment questions.'
  } finally {
    loading.value = false
  }
}

function submitAssessment() {
  if (answeredCount.value !== questions.value.length) return
  showResults.value = true
}

function restartAssessment() {
  answers.value = {}
  showResults.value = false
}
onMounted(fetchAssessmentData)
</script>

<template>
  <main class="assessment-page">
    <section class="page-heading">
      <span class="eyebrow">SAKOL SELF-ASSESSMENT</span>
      <h1>Find My Major</h1>
      <p>
        Explore study fields that may connect with your interests, strengths,
        and preferences.
      </p>
    </section>

    <section v-if="loading" class="message">
      Loading assessment questions...
    </section>

    <section v-else-if="error" class="message error">
      <p>{{ error }}</p>
      <button @click="fetchAssessmentData">Try Again</button>
    </section>

    <section v-else-if="questions.length === 0" class="message">
      No assessment questions are available right now.
    </section>

    <section v-else-if="!showResults" class="assessment-card">
      <div class="progress-header">
        <span>Your progress</span>
        <strong>{{ progress }}%</strong>
      </div>

      <div class="progress-track">
        <div class="progress-fill" :style="{ width: `${progress}%` }"></div>
      </div>

      <div
        v-for="(question, index) in questions"
        :key="question.id"
        class="question-block"
      >
        <span class="question-number">QUESTION {{ index + 1 }}</span>
        <h2>{{ question.question }}</h2>

        <div class="options">
          <label
            v-for="option in question.options"
            :key="option.id"
            class="option"
            :class="{ selected: answers[question.id] === option.id }"
          >
            <input
              v-model="answers[question.id]"
              type="radio"
              :name="`question-${question.id}`"
              :value="option.id"
            />
            <span>{{ option.text }}</span>
          </label>
        </div>
      </div>

      <div class="submit-area">
        <p>{{ answeredCount }} of {{ questions.length }} questions answered</p>
        <button
          :disabled="answeredCount !== questions.length"
          @click="submitAssessment"
        >
          View My Results
        </button>
      </div>
    </section>

    <section v-else class="results-card">
      <span class="eyebrow">YOUR ASSESSMENT RESULTS</span>
      <h2>Explore These Study Fields</h2>
      <p class="result-description">
        Based on your answers, these fields may be worth exploring. They are
        suggestions, not guaranteed matches or a final decision about your future.
      </p>

      <div v-if="recommendedMajors.length > 0" class="result-list">
        <article
          v-for="major in recommendedMajors"
          :key="major.id"
          class="result-item"
        >
          <div>
            <span>{{ major.category }}</span>
            <h3>{{ major.name }}</h3>
            <p>{{ major.description }}</p>
          </div>

          <RouterLink :to="`/majors/${major.id}`">
            Explore
          </RouterLink>
        </article>
      </div>

      <p v-else class="no-results">
        We don't have enough matching information to suggest a study field yet.
        You can explore all available majors instead.
      </p>

      <RouterLink to="/majors" class="all-majors-link">
        Browse All Majors
      </RouterLink>

      <button class="restart-button" @click="restartAssessment">
        Take Assessment Again
      </button>
    </section>
  </main>
</template>

<style scoped>
.assessment-page {
  max-width: 850px;
  margin: 0 auto;
  padding: 48px 32px;
}

.page-heading {
  margin-bottom: 32px;
}

.eyebrow {
  color: #2563eb;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
}

.page-heading h1 {
  margin: 12px 0;
  font-size: 34px;
  color: #0f172a;
}

.page-heading p,
.result-description {
  color: #64748b;
  line-height: 1.7;
}

.assessment-card,
.results-card {
  padding: 32px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
}

.progress-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  font-size: 14px;
}

.progress-track {
  height: 8px;
  overflow: hidden;
  margin-bottom: 36px;
  border-radius: 10px;
  background: #e2e8f0;
}

.progress-fill {
  height: 100%;
  border-radius: 10px;
  background: #2563eb;
  transition: width 0.2s;
}

.question-block {
  padding-bottom: 28px;
  margin-bottom: 28px;
  border-bottom: 1px solid #e2e8f0;
}

.question-number {
  color: #2563eb;
  font-size: 11px;
  font-weight: 700;
}

.question-block h2 {
  margin: 12px 0 18px;
  font-size: 19px;
}

.options {
  display: grid;
  gap: 12px;
}

.option {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 15px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  cursor: pointer;
}

.option.selected {
  border-color: #2563eb;
  background: #eff6ff;
}

.option input {
  accent-color: #2563eb;
}

.submit-area {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

.submit-area p {
  color: #64748b;
  font-size: 14px;
}

button {
  padding: 12px 20px;
  border: none;
  border-radius: 8px;
  background: #2563eb;
  color: white;
  font-weight: 600;
  cursor: pointer;
}

button:disabled {
  background: #94a3b8;
  cursor: not-allowed;
}

.results-card h2 {
  margin: 12px 0;
  font-size: 26px;
}

.result-list {
  display: grid;
  gap: 16px;
  margin: 24px 0;
}

.result-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 20px;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
}

.result-item span {
  color: #2563eb;
  font-size: 12px;
}

.result-item h3 {
  margin: 8px 0;
}

.result-item p,
.no-results {
  color: #64748b;
  font-size: 14px;
  line-height: 1.6;
}

.result-item a,
.all-majors-link {
  color: #2563eb;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}

.all-majors-link {
  display: inline-block;
  margin-top: 12px;
}

.restart-button {
  display: block;
  margin-top: 24px;
  background: #e2e8f0;
  color: #334155;
}

.message {
  padding: 40px;
  text-align: center;
  color: #64748b;
}

.error {
  color: #dc2626;
}

@media (max-width: 600px) {
  .assessment-card,
  .results-card {
    padding: 20px;
  }

  .submit-area,
  .result-item {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
