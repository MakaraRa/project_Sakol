
<template>
  <main class="not-found">
    <div class="content">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>
        Sorry, the page you are looking for doesn't exist or may have been moved.
      </p>

      <RouterLink to="/universities" class="home-button">
        Back to Universities
      </RouterLink>
    </div>
  </main>
</template>

<style scoped>
.not-found {
  min-height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  text-align: center;
}

.content {
  max-width: 480px;
}

h1 {
  margin: 0;
  color: #2563eb;
  font-size: 100px;
  font-weight: 800;
}

h2 {
  margin: 8px 0;
  color: #1e3a8a;
  font-size: 28px;
}

p {
  margin: 16px 0 28px;
  color: #64748b;
  line-height: 1.6;
}

.home-button {
  display: inline-block;
  padding: 12px 22px;
  border-radius: 8px;
  background: #2563eb;
  color: white;
  font-weight: 600;
  text-decoration: none;
  transition: background 0.2s ease;
}

.home-button:hover {
  background: #1d4ed8;
}
</style>
