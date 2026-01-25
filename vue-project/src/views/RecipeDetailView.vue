<template>
  <div class="recipe-detail-page">
    <template v-if="recipe">
      <router-link to="/recipes" class="back-link"> ← Back to recipes </router-link>

      <div class="recipe-card">
        <div class="recipe-header">
          <span class="recipe-icon">{{ recipe.image }}</span>
          <h1>{{ recipe.name }}</h1>
        </div>

        <p v-if="recipe.description" class="description">
          {{ recipe.description }}
        </p>

        <div class="section">
          <h2>🥗 Ingredients:</h2>
          <ul class="ingredients-list">
            <li v-for="item in recipeIngredients" :key="item.ingredientId">
              {{ item.image }} {{ item.name }} —
              <strong>{{ item.amount }} {{ item.unit }}</strong>
            </li>
          </ul>
        </div>

        <div v-if="recipe.instructions" class="section">
          <h2>📝 Instructions:</h2>
          <pre class="instructions">{{ recipe.instructions }}</pre>
        </div>

        <div class="action-buttons">
          <button type="button" class="btn btn-primary" @click="openEditModal">✏️ Edit</button>
          <button type="button" class="btn btn-danger" @click="confirmDelete">🗑️ Delete</button>
        </div>
      </div>

      <ModalDialog
        :visible="isEditModalOpen"
        title="Edit recipe"
        max-width="500px"
        @close="closeEditModal"
      >
        <form @submit.prevent="saveChanges">
          <div class="form-group">
            <label class="form-label">Name:</label>
            <input v-model="editForm.name" type="text" class="form-input" required />
          </div>

          <div class="form-group">
            <label class="form-label">Emoji:</label>
            <input v-model="editForm.image" type="text" class="form-input" />
          </div>

          <div class="form-group">
            <label class="form-label">Description:</label>
            <textarea v-model="editForm.description" class="form-textarea"></textarea>
          </div>

          <div class="form-group">
            <label class="form-label">Instructions:</label>
            <textarea v-model="editForm.instructions" class="form-textarea" rows="5"></textarea>
          </div>
        </form>

        <template #footer>
          <button type="button" class="btn btn-secondary" @click="closeEditModal">Cancel</button>
          <button type="button" class="btn btn-primary" @click="saveChanges">Save</button>
        </template>
      </ModalDialog>
    </template>

    <div v-else class="not-found">
      <h1>Recipe not found 😕</h1>
      <p>It may have been deleted</p>
      <router-link to="/recipes" class="btn btn-primary"> Back to recipes </router-link>
    </div>
  </div>
</template>

<script>
import { mapState, mapActions } from 'pinia'
import { useRecipesStore } from '@/stores/recipes'
import { useIngredientsStore, productTypes } from '@/stores/ingredients'
import ModalDialog from '@/components/ModalDialog.vue'

export default {
  name: 'RecipeDetailView',

  components: {
    ModalDialog,
  },

  data: function () {
    return {
      isEditModalOpen: false,
      editForm: {
        name: '',
        image: '',
        description: '',
        instructions: '',
      },
    }
  },

  computed: {
    ...mapState(useRecipesStore, ['getById']),
    ...mapState(useIngredientsStore, { getIngredientById: 'getById' }),

    recipeId: function () {
      return this.$route.params.id
    },

    recipe: function () {
      return this.getById(this.recipeId)
    },

    recipeIngredients: function () {
      if (!this.recipe || !this.recipe.ingredients) {
        return []
      }

      var self = this
      return this.recipe.ingredients.map(function (item) {
        var ingredient = self.getIngredientById(item.ingredientId)
        return {
          ingredientId: item.ingredientId,
          amount: item.amount,
          name: ingredient ? ingredient.name : 'Unknown',
          image: ingredient ? ingredient.image : '❓',
          unit:
            ingredient && productTypes[ingredient.type] ? productTypes[ingredient.type].unit : '',
        }
      })
    },
  },

  watch: {
    recipe: {
      immediate: true,
      handler: function (newRecipe) {
        if (newRecipe) {
          this.editForm = {
            name: newRecipe.name,
            image: newRecipe.image,
            description: newRecipe.description || '',
            instructions: newRecipe.instructions || '',
          }
        }
      },
    },
  },

  methods: {
    ...mapActions(useRecipesStore, ['updateRecipe', 'deleteRecipe']),

    openEditModal: function () {
      this.isEditModalOpen = true
    },

    closeEditModal: function () {
      this.isEditModalOpen = false
    },

    saveChanges: function () {
      this.updateRecipe(this.recipeId, this.editForm)
      this.closeEditModal()
    },

    confirmDelete: function () {
      if (confirm('Are you sure you want to delete this recipe?')) {
        this.deleteRecipe(this.recipeId)
        this.$router.push('/recipes')
      }
    },
  },
}
</script>

<style scoped>
.recipe-detail-page {
  max-width: 700px;
  margin: 0 auto;
}

.back-link {
  color: var(--accent);
  text-decoration: none;
  display: inline-block;
  margin-bottom: 20px;
  transition: opacity 0.2s;
}

.back-link:hover {
  opacity: 0.8;
  text-decoration: underline;
}

.recipe-card {
  background: var(--bg-card);
  padding: 30px;
  border-radius: 10px;
  border: 1px solid var(--border-color);
}

.recipe-header {
  text-align: center;
  margin-bottom: 20px;
}

.recipe-icon {
  font-size: 4em;
  display: block;
  margin-bottom: 10px;
}

.recipe-header h1 {
  color: var(--accent);
  margin: 0;
}

.description {
  color: var(--text-secondary);
  text-align: center;
  margin-bottom: 30px;
  font-style: italic;
}

.section {
  margin-bottom: 25px;
}

.section h2 {
  color: var(--accent);
  margin-bottom: 15px;
  font-size: 1.2em;
}

.ingredients-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.ingredients-list li {
  padding: 10px 0;
  border-bottom: 1px solid var(--border-color);
  color: var(--text-primary);
}

.ingredients-list li:last-child {
  border-bottom: none;
}

.instructions {
  background: var(--bg-darker);
  padding: 15px;
  border-radius: 5px;
  white-space: pre-wrap;
  font-family: inherit;
  line-height: 1.6;
  color: var(--text-primary);
  border: 1px solid var(--border-color);
  margin: 0;
}

.action-buttons {
  display: flex;
  gap: 10px;
  margin-top: 25px;
  padding-top: 20px;
  border-top: 1px solid var(--border-color);
}

.not-found {
  text-align: center;
  padding: 60px 20px;
}

.not-found h1 {
  color: var(--text-secondary);
  margin-bottom: 10px;
}

.not-found p {
  color: var(--text-muted);
  margin-bottom: 20px;
}
</style>
