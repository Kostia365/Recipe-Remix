<template>
  <router-link :to="recipeLink" class="recipe-card">
    <div class="image">{{ recipe.image }}</div>
    <h3 class="name">{{ recipe.name }}</h3>
    <p class="description">{{ recipe.description }}</p>
    <div class="meta">
      <span class="ingredients-count"> 🥗 {{ ingredientsCount }} ingredient(s) </span>
    </div>
    <span class="view-link">View →</span>
  </router-link>
</template>

<script>
export default {
  name: 'RecipeCard',

  props: {
    recipe: {
      type: Object,
      required: true,
    },
  },

  computed: {
    recipeLink: function () {
      return '/recipe/' + this.recipe.id
    },

    ingredientsCount: function () {
      return this.recipe.ingredients ? this.recipe.ingredients.length : 0
    },
  },
}
</script>

<style scoped>
.recipe-card {
  display: block;
  background: var(--bg-card);
  border: 2px solid var(--border-color);
  border-radius: 10px;
  padding: 20px;
  text-align: center;
  text-decoration: none;
  color: inherit;
  transition:
    transform 0.2s,
    border-color 0.2s;
}

.recipe-card:hover {
  transform: translateY(-3px);
  border-color: var(--accent);
}

.image {
  font-size: 3em;
  margin-bottom: 10px;
}

.name {
  color: var(--text-primary);
  margin-bottom: 10px;
}

.description {
  color: var(--text-secondary);
  font-size: 0.85em;
  margin-bottom: 10px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 2.5em;
}

.meta {
  margin-bottom: 15px;
}

.ingredients-count {
  color: var(--text-muted);
  font-size: 0.8em;
}

.view-link {
  color: var(--accent);
  font-size: 0.9em;
  font-weight: bold;
}
</style>
