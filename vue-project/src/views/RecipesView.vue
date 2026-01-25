<template>
  <div class="recipes-page">
    <h1 class="page-title">📖 Recipes</h1>

    <div class="cards-grid">
      <RecipeCard v-for="recipe in recipes" :key="recipe.id" :recipe="recipe" />

      <AddCard text="Add recipe" @click="openAddModal" />
    </div>

    <ModalDialog :visible="isModalOpen" title="New recipe" max-width="550px" @close="closeModal">
      <form @submit.prevent="addNewRecipe">
        <div class="form-group">
          <label class="form-label">Name:</label>
          <input
            v-model="newRecipe.name"
            type="text"
            class="form-input"
            placeholder="Recipe name"
            required
          />
        </div>

        <div class="form-group">
          <label class="form-label">Emoji:</label>
          <input v-model="newRecipe.image" type="text" class="form-input" placeholder="🍕" />
        </div>

        <div class="form-group">
          <label class="form-label">Description:</label>
          <textarea
            v-model="newRecipe.description"
            class="form-textarea"
            placeholder="Brief description of the dish"
          ></textarea>
        </div>

        <div class="form-group">
          <label class="form-label">Ingredients:</label>
          <div class="ingredients-select">
            <div v-for="ingredient in ingredients" :key="ingredient.id" class="ingredient-checkbox">
              <input
                type="checkbox"
                :id="'ing-' + ingredient.id"
                :value="ingredient.id"
                v-model="selectedIngredientIds"
              />
              <label :for="'ing-' + ingredient.id">
                {{ ingredient.image }} {{ ingredient.name }}
              </label>
              <input
                v-if="selectedIngredientIds.includes(ingredient.id)"
                type="number"
                v-model.number="ingredientAmounts[ingredient.id]"
                min="1"
                class="amount-input"
                :placeholder="getUnit(ingredient.type)"
              />
            </div>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Instructions:</label>
          <textarea
            v-model="newRecipe.instructions"
            class="form-textarea"
            placeholder="Step by step recipe..."
            rows="5"
          ></textarea>
        </div>
      </form>

      <template #footer>
        <button type="button" class="btn btn-secondary" @click="closeModal">Cancel</button>
        <button
          type="button"
          class="btn btn-primary"
          :disabled="!isFormValid"
          @click="addNewRecipe"
        >
          Add
        </button>
      </template>
    </ModalDialog>
  </div>
</template>

<script>
import { mapState, mapActions } from 'pinia'
import { useRecipesStore } from '@/stores/recipes'
import { useIngredientsStore, productTypes } from '@/stores/ingredients'
import RecipeCard from '@/components/RecipeCard.vue'
import AddCard from '@/components/AddCard.vue'
import ModalDialog from '@/components/ModalDialog.vue'

export default {
  name: 'RecipesView',

  components: {
    RecipeCard,
    AddCard,
    ModalDialog,
  },

  data: function () {
    return {
      isModalOpen: false,
      newRecipe: {
        name: '',
        image: '',
        description: '',
        instructions: '',
      },
      selectedIngredientIds: [],
      ingredientAmounts: {},
    }
  },

  computed: {
    ...mapState(useRecipesStore, { recipes: 'allRecipes' }),
    ...mapState(useIngredientsStore, { ingredients: 'allIngredients' }),

    isFormValid: function () {
      return this.newRecipe.name.trim() !== ''
    },
  },

  methods: {
    ...mapActions(useRecipesStore, ['addRecipe']),

    getUnit: function (type) {
      return productTypes[type] ? productTypes[type].unit : ''
    },

    openAddModal: function () {
      this.isModalOpen = true
    },

    closeModal: function () {
      this.isModalOpen = false
      this.resetForm()
    },

    resetForm: function () {
      this.newRecipe = {
        name: '',
        image: '',
        description: '',
        instructions: '',
      }
      this.selectedIngredientIds = []
      this.ingredientAmounts = {}
    },

    addNewRecipe: function () {
      if (this.isFormValid) {
        var self = this
        var ingredients = this.selectedIngredientIds.map(function (id) {
          return {
            ingredientId: id,
            amount: self.ingredientAmounts[id] || 1,
          }
        })

        this.addRecipe({
          name: this.newRecipe.name.trim(),
          image: this.newRecipe.image || '📝',
          description: this.newRecipe.description,
          instructions: this.newRecipe.instructions,
          ingredients: ingredients,
        })

        this.closeModal()
      }
    },
  },
}
</script>

<style scoped>
.ingredients-select {
  max-height: 180px;
  overflow-y: auto;
  border: 1px solid var(--border-color);
  border-radius: 5px;
  padding: 10px;
  background: var(--bg-darker);
}

.ingredient-checkbox {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 5px;
  border-bottom: 1px solid var(--border-color);
}

.ingredient-checkbox:last-child {
  border-bottom: none;
}

.ingredient-checkbox input[type='checkbox'] {
  width: 18px;
  height: 18px;
  accent-color: var(--accent);
}

.ingredient-checkbox label {
  flex: 1;
  cursor: pointer;
}

.amount-input {
  width: 70px;
  padding: 5px;
  border: 1px solid var(--border-color);
  border-radius: 3px;
  background: var(--bg-card);
  color: var(--text-primary);
  text-align: center;
}

.amount-input:focus {
  outline: none;
  border-color: var(--accent);
}
</style>
