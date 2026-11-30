
<script setup lang="ts">
</script>

<template>
  <div class="app">
    <!-- Main Navigation -->
    <header class="navbar">
      <RouterLink to="/universities" class="logo">Sakol.</RouterLink>

      <nav class="nav-links">
        <RouterLink to="/universities">Universities</RouterLink>
        <RouterLink to="/majors">Majors</RouterLink>
        <RouterLink to="/scholarships">Scholarships</RouterLink>
        <RouterLink to="/find-my-major">Find My Major</RouterLink>
        <RouterLink to="/register">Register</RouterLink>
        <RouterLink to="/login">Login</RouterLink>
        <RouterLink to="/profile">Profile</RouterLink>
        <RouterLink to="/saved">Saved</RouterLink>
      </nav>
    </header>

    <!-- Current Page -->
    <main class="page-content">
      <RouterView />
    </main>
  </div>
</template>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Inter, Arial, sans-serif;
  background: #f8fafc;
  color: #0f172a;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 40px;
  background: #ffffff;
  border-bottom: 1px solid #e2e8f0;
}

.logo {
  font-size: 24px;
  font-weight: 700;
  color: #2563eb;
  text-decoration: none;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 28px;
}

.nav-links a {
  color: #475569;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
}

.nav-links a:hover,
.nav-links a.router-link-active {
  color: #2563eb;
}

.page-content {
  min-height: calc(100vh - 65px);
}

@media (max-width: 700px) {
  .navbar {
    flex-direction: column;
    gap: 16px;
    padding: 16px;
  }

  .nav-links {
    flex-wrap: wrap;
    justify-content: center;
    gap: 14px;
  }
}
</style>
