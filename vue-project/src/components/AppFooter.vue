<template>
  <footer class="app-footer">
    <p>{{ footerText }}</p>
    <p class="stats">Ingredients: {{ ingredientsCount }} | Recipes: {{ recipesCount }}</p>
  </footer>
</template>

<script>
import { mapState } from 'pinia'
import { useIngredientsStore } from '@/stores/ingredients'
import { useRecipesStore } from '@/stores/recipes'

export default {
  name: 'AppFooter',

  data: function () {
    return {
      year: new Date().getFullYear(),
    }
  },

  computed: {
    ...mapState(useIngredientsStore, { ingredientsCount: 'count' }),
    ...mapState(useRecipesStore, { recipesCount: 'count' }),

    footerText: function () {
      return 'Recipe Book © ' + this.year
    },
  },
}
</script>

<style scoped>
.app-footer {
  background-color: var(--bg-darker);
  color: var(--text-secondary);
  text-align: center;
  padding: 15px;
  border-top: 1px solid var(--border-color);
}

.stats {
  font-size: 0.85em;
  color: var(--text-muted);
  margin-top: 5px;
}
</style>
