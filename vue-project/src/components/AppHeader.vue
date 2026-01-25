<template>
  <header class="app-header">
    <nav class="nav">
      <router-link to="/" class="nav-link">Home</router-link>
      <router-link to="/ingredients" class="nav-link">Ingredients</router-link>
      <router-link to="/recipes" class="nav-link">Recipes</router-link>

      <router-link to="/draft" class="nav-link draft-link" :class="{ 'has-items': draftCount > 0 }">
        📋
        <span v-if="draftCount > 0" class="draft-badge">{{ draftCount }}</span>
      </router-link>
    </nav>
  </header>
</template>

<script>
import { mapState } from 'pinia'
import { useDraftStore } from '@/stores/draft'

export default {
  name: 'AppHeader',

  computed: {
    ...mapState(useDraftStore, ['ingredientCount']),

    draftCount: function () {
      return this.ingredientCount
    },
  },
}
</script>

<style scoped>
.app-header {
  background-color: var(--bg-darker);
  padding: 15px;
  border-bottom: 2px solid var(--accent);
}

.nav {
  display: flex;
  gap: 20px;
  justify-content: center;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
}

.nav-link {
  color: var(--text-primary);
  text-decoration: none;
  padding: 8px 16px;
  border: 2px solid transparent;
  border-radius: 5px;
  transition: all 0.2s;
}

.nav-link:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.nav-link.router-link-active {
  background-color: var(--accent);
  color: var(--bg-dark);
  font-weight: bold;
}

.draft-link {
  position: relative;
  font-size: 1.3em;
  padding: 5px 10px;
}

.draft-link.has-items {
  animation: pulse 2s infinite;
}

.draft-badge {
  position: absolute;
  top: -5px;
  right: -5px;
  background: var(--accent);
  color: var(--bg-dark);
  font-size: 0.5em;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
}

@keyframes pulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
}
</style>
