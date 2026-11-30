
<script setup lang="ts">
import { reactive, ref } from 'vue'

const form = reactive({
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
})

const errors = reactive({
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
})

const submitted = ref(false)

function validateForm() {
  errors.fullName = ''
  errors.email = ''
  errors.password = ''
  errors.confirmPassword = ''

  if (form.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).'
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (form.password.length < 8) {
    errors.password = 'Password must be at least 8 characters.'
  }

  if (form.confirmPassword !== form.password) {
    errors.confirmPassword = 'Passwords do not match.'
  }

  return !Object.values(errors).some((error) => error !== '')
}

function handleSubmit() {
  submitted.value = false

  if (validateForm()) {
    submitted.value = true
  }
}
</script>

<template>
  <main class="register-page">
    <section class="register-card">
      <div class="heading">
        <span class="eyebrow">WELCOME TO SAKOL</span>
        <h1>Create Your Account</h1>
        <p>Join Sakol and start exploring your university opportunities.</p>
      </div>

      <form @submit.prevent="handleSubmit" novalidate>
        <div class="form-group">
          <label for="fullName">Full Name</label>
          <input
            id="fullName"
            v-model="form.fullName"
            type="text"
            placeholder="Enter your full name"
          />
          <p v-if="errors.fullName" class="error-text">
            {{ errors.fullName }}
          </p>
        </div>

        <div class="form-group">
          <label for="email">Email Address</label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            placeholder="example@email.com"
          />
          <p v-if="errors.email" class="error-text">
            {{ errors.email }}
          </p>
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <input
            id="password"
            v-model="form.password"
            type="password"
            placeholder="At least 8 characters"
          />
          <p v-if="errors.password" class="error-text">
            {{ errors.password }}
          </p>
        </div>

        <div class="form-group">
          <label for="confirmPassword">Confirm Password</label>
          <input
            id="confirmPassword"
            v-model="form.confirmPassword"
            type="password"
            placeholder="Enter your password again"
          />
          <p v-if="errors.confirmPassword" class="error-text">
            {{ errors.confirmPassword }}
          </p>
        </div>

        <button type="submit" class="submit-button">
          Create Account
        </button>

        <p v-if="submitted" class="success-message">
          Registration form submitted successfully! This is a frontend demo;
          your account has not been created yet.
        </p>
      </form>

      <p class="login-text">
        Already have an account?
        <RouterLink to="/login">Sign in</RouterLink>
      </p>
    </section>
  </main>
</template>

<style scoped>
.register-page {
  min-height: calc(100vh - 65px);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 48px 20px;
}

.register-card {
  width: 100%;
  max-width: 480px;
  padding: 36px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
}

.heading {
  margin-bottom: 28px;
}

.eyebrow {
  color: #2563eb;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
}

.heading h1 {
  margin: 12px 0;
  color: #0f172a;
  font-size: 28px;
}

.heading p,
.login-text {
  color: #64748b;
  font-size: 14px;
  line-height: 1.6;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #334155;
  font-size: 14px;
  font-weight: 600;
}

.form-group input {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 14px;
}

.form-group input:focus {
  outline: 2px solid #bfdbfe;
  border-color: #2563eb;
}

.error-text {
  margin-top: 6px;
  color: #dc2626;
  font-size: 12px;
}

.submit-button {
  width: 100%;
  padding: 13px;
  border: none;
  border-radius: 8px;
  background: #2563eb;
  color: white;
  font-weight: 600;
  cursor: pointer;
}

.success-message {
  margin-top: 16px;
  padding: 12px;
  border-radius: 8px;
  background: #f0fdf4;
  color: #15803d;
  font-size: 13px;
  line-height: 1.5;
}

.login-text {
  margin-top: 24px;
  text-align: center;
}

.login-text a {
  color: #2563eb;
  font-weight: 600;
  text-decoration: none;
}
</style>
