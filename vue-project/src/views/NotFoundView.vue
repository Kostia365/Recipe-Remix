<template>
  <div class="not-found-page">
    <h1 class="error-code">404</h1>
    <p class="emoji">🤷‍♂️</p>
    <h2>Страница не найдена</h2>
    <p class="message">Такой страницы не существует. Может, она убежала?</p>
    <router-link to="/" class="btn btn-primary"> ← На главную </router-link>
  </div>
</template>

<script>
export default {
  name: 'NotFoundView',
}
</script>

<style scoped>
.not-found-page {
  text-align: center;
  padding: 60px 20px;
}

.error-code {
  font-size: 8em;
  color: var(--border-color);
  margin: 0;
  line-height: 1;
}

.emoji {
  font-size: 4em;
  margin: 20px 0;
}

h2 {
  color: var(--text-primary);
  margin-bottom: 10px;
}

.message {
  color: var(--text-secondary);
  margin-bottom: 30px;
}
</style>
