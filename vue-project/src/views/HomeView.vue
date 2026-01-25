<template>
  <div class="home-page">
    <h1 class="title">🍳 Recipe Book</h1>
    <p class="subtitle">Simple recipe application</p>

    <div class="navigation-cards">
      <router-link to="/ingredients" class="nav-card">
        <span class="icon">🥕</span>
        <h2>Ingredients</h2>
        <p>Add and manage ingredients</p>
        <span class="count">{{ ingredientsCount }} items</span>
      </router-link>

      <router-link to="/recipes" class="nav-card">
        <span class="icon">📖</span>
        <h2>Recipes</h2>
        <p>View and create recipes</p>
        <span class="count">{{ recipesCount }} items</span>
      </router-link>

      <router-link to="/draft" class="nav-card draft-card" :class="{ 'has-items': draftCount > 0 }">
        <span class="icon">📋</span>
        <h2>Draft</h2>
        <p v-if="draftCount > 0">{{ draftCount }} ingredient(s) added</p>
        <p v-else>Build your recipe</p>
        <span v-if="draftCount > 0" class="badge">{{ draftCount }}</span>
      </router-link>
    </div>
  </div>
</template>

<script>
import { mapState } from 'pinia'
import { useIngredientsStore } from '@/stores/ingredients'
import { useRecipesStore } from '@/stores/recipes'
import { useDraftStore } from '@/stores/draft'

export default {
  name: 'HomeView',

  computed: {
    ...mapState(useIngredientsStore, { ingredientsCount: 'count' }),
    ...mapState(useRecipesStore, { recipesCount: 'count' }),
    ...mapState(useDraftStore, { draftCount: 'ingredientCount' }),
  },
}
</script>

<style scoped>
.home-page {
  text-align: center;
  padding: 40px 20px;
}

.title {
  font-size: 2.5em;
  color: var(--accent);
  margin-bottom: 10px;
}

.subtitle {
  color: var(--text-secondary);
  margin-bottom: 40px;
}

.navigation-cards {
  display: flex;
  gap: 30px;
  justify-content: center;
  flex-wrap: wrap;
}

.nav-card {
  background: var(--bg-card);
  border: 2px solid var(--border-color);
  border-radius: 10px;
  padding: 30px;
  width: 250px;
  text-decoration: none;
  color: inherit;
  transition:
    transform 0.2s,
    box-shadow 0.2s,
    border-color 0.2s;
  position: relative;
}

.nav-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
  border-color: var(--accent);
}

.draft-card.has-items {
  border-color: var(--accent);
  background: var(--bg-card-hover);
}

.icon {
  font-size: 3em;
  display: block;
  margin-bottom: 15px;
}

.nav-card h2 {
  color: var(--accent);
  margin-bottom: 10px;
}

.nav-card p {
  color: var(--text-secondary);
  font-size: 0.9em;
  margin-bottom: 10px;
}

.count {
  display: inline-block;
  background: var(--bg-darker);
  color: var(--text-muted);
  padding: 3px 10px;
  border-radius: 10px;
  font-size: 0.8em;
}

.badge {
  position: absolute;
  top: 15px;
  right: 15px;
  background: var(--accent);
  color: var(--bg-dark);
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 0.9em;
}
</style>
