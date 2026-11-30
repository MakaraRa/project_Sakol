
<script setup lang="ts">
import { ref } from 'vue'

const student = ref({
  fullName: 'Demo Student',
  email: 'student@example.com',
  educationLevel: 'High School Graduate',
  location: 'Phnom Penh, Cambodia',
  joinedDate: 'November 2026',
})
</script>

<template>
  <main class="profile-page">
    <section class="page-heading">
      <h1>My Profile</h1>
      <p>View your personal information and Sakol account details.</p>
    </section>

    <section class="profile-card">
      <div class="profile-header">
        <div class="avatar">
          {{ student.fullName.charAt(0) }}
        </div>

        <div>
          <h2>{{ student.fullName }}</h2>
          <p>{{ student.email }}</p>
        </div>
      </div>

      <div class="profile-details">
        <div class="detail-item">
          <span>Full Name</span>
          <strong>{{ student.fullName }}</strong>
        </div>

        <div class="detail-item">
          <span>Email Address</span>
          <strong>{{ student.email }}</strong>
        </div>

        <div class="detail-item">
          <span>Education Level</span>
          <strong>{{ student.educationLevel }}</strong>
        </div>

        <div class="detail-item">
          <span>Location</span>
          <strong>{{ student.location }}</strong>
        </div>

        <div class="detail-item">
          <span>Joined Sakol</span>
          <strong>{{ student.joinedDate }}</strong>
        </div>
      </div>

      <div class="profile-note">
        <p>
          This is a demonstration profile. Real account information and profile
          editing will be connected when authentication and the backend are implemented.
        </p>
      </div>
    </section>

    <section class="profile-links">
      <RouterLink to="/universities">Explore Universities</RouterLink>
      <RouterLink to="/majors">Explore Majors</RouterLink>
      <RouterLink to="/find-my-major">Find My Major</RouterLink>
    </section>
  </main>
</template>

<style scoped>
.profile-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 48px 32px;
}

.page-heading {
  margin-bottom: 28px;
}

.page-heading h1 {
  margin-bottom: 10px;
  font-size: 32px;
  color: #0f172a;
}

.page-heading p {
  color: #64748b;
}

.profile-card {
  padding: 32px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
}

.profile-header {
  display: flex;
  align-items: center;
  gap: 20px;
  padding-bottom: 28px;
  border-bottom: 1px solid #e2e8f0;
}

.avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: #eff6ff;
  color: #2563eb;
  font-size: 26px;
  font-weight: bold;
}

.profile-header h2 {
  margin-bottom: 8px;
}

.profile-header p {
  color: #64748b;
  font-size: 14px;
}

.profile-details {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  padding: 28px 0;
}

.detail-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.detail-item span {
  color: #64748b;
  font-size: 13px;
}

.detail-item strong {
  color: #0f172a;
  font-size: 15px;
}

.profile-note {
  padding: 16px;
  border-radius: 8px;
  background: #eff6ff;
  color: #1d4ed8;
  font-size: 13px;
  line-height: 1.6;
}

.profile-links {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 24px;
}

.profile-links a {
  color: #2563eb;
  font-weight: 600;
  text-decoration: none;
}

@media (max-width: 550px) {
  .profile-details {
    grid-template-columns: 1fr;
  }

  .profile-card {
    padding: 22px;
  }
}
</style>
