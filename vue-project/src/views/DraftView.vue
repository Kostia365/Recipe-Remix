<template>
  <div class="draft-page">
    <h1 class="page-title">📋 Recipe Draft</h1>

    <div v-if="isEmpty" class="empty-draft">
      <p class="big-emoji">🥣</p>
      <h2>Draft is empty</h2>
      <p>
        Add ingredients on the
        <router-link to="/ingredients">Ingredients</router-link> page
      </p>
    </div>

    <div v-else class="draft-content">
      <div class="draft-section">
        <div class="form-group">
          <label class="form-label">Recipe name:</label>
          <input
            :value="draftName"
            type="text"
            class="form-input"
            placeholder="What shall we call it?"
            @input="updateName($event.target.value)"
          />
        </div>

        <div class="form-group">
          <label class="form-label">Emoji:</label>
          <input
            :value="draftImage"
            type="text"
            class="form-input"
            placeholder="🍽️"
            @input="updateImage($event.target.value)"
          />
        </div>

        <div class="form-group">
          <label class="form-label">Description:</label>
          <textarea
            :value="draftDescription"
            class="form-textarea"
            placeholder="Brief description of the dish..."
            @input="updateDescription($event.target.value)"
          ></textarea>
        </div>
      </div>

      <div class="draft-section">
        <h2 class="section-title">🥗 Ingredients ({{ ingredientCount }})</h2>

        <div class="ingredient-list">
          <div
            v-for="item in draftIngredients"
            :key="item.ingredientId"
            class="draft-ingredient-row"
          >
            <span class="ing-image">{{ item.image }}</span>
            <span class="ing-name">{{ item.name }}</span>

            <div class="ing-amount">
              <button type="button" @click="decreaseAmount(item)">-</button>
              <input
                type="number"
                :value="item.amount"
                min="1"
                @change="handleAmountChange(item.ingredientId, $event)"
              />
              <span class="unit">{{ item.unit }}</span>
              <button type="button" @click="increaseAmount(item)">+</button>
            </div>

            <button type="button" class="remove-btn" @click="removeIngredient(item.ingredientId)">
              ✕
            </button>
          </div>
        </div>

        <button type="button" class="add-more-btn" @click="goToIngredients">
          + Add more ingredients
        </button>
      </div>

      <div class="draft-section">
        <h2 class="section-title">📝 Instructions</h2>
        <textarea
          :value="draftInstructions"
          class="form-textarea"
          placeholder="Describe the step-by-step cooking process..."
          rows="6"
          @input="updateInstructions($event.target.value)"
        ></textarea>
      </div>

      <div class="draft-actions">
        <button
          type="button"
          class="btn btn-primary save-btn"
          :disabled="!isValid"
          @click="saveRecipe"
        >
          ✓ Save recipe
        </button>
        <button type="button" class="btn btn-secondary" @click="clearDraft">🗑️ Clear</button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapActions } from 'pinia'
import { useDraftStore } from '@/stores/draft'
import { useIngredientsStore, productTypes } from '@/stores/ingredients'
import { useRecipesStore } from '@/stores/recipes'

export default {
  name: 'DraftView',

  computed: {
    ...mapState(useDraftStore, ['isEmpty', 'isValid', 'ingredientCount', 'ingredients']),
    ...mapState(useDraftStore, {
      draftName: 'name',
      draftImage: 'image',
      draftDescription: 'description',
      draftInstructions: 'instructions',
    }),
    ...mapState(useIngredientsStore, { getIngredientById: 'getById' }),

    draftIngredients: function () {
      var self = this
      return this.ingredients.map(function (item) {
        var ingredient = self.getIngredientById(item.ingredientId)
        return {
          ingredientId: item.ingredientId,
          amount: item.amount,
          name: ingredient ? ingredient.name : 'Unknown',
          image: ingredient ? ingredient.image : '❓',
          type: ingredient ? ingredient.type : 'piece',
          unit:
            ingredient && productTypes[ingredient.type] ? productTypes[ingredient.type].unit : '',
        }
      })
    },
  },

  methods: {
    ...mapActions(useDraftStore, [
      'updateInfo',
      'updateIngredientAmount',
      'removeIngredient',
      'clear',
      'getDraftData',
    ]),
    ...mapActions(useRecipesStore, ['addRecipe']),

    updateName: function (value) {
      this.updateInfo('name', value)
    },

    updateImage: function (value) {
      this.updateInfo('image', value)
    },

    updateDescription: function (value) {
      this.updateInfo('description', value)
    },

    updateInstructions: function (value) {
      this.updateInfo('instructions', value)
    },

    getStep: function (type) {
      switch (type) {
        case 'piece':
          return 1
        case 'liquid':
          return 50
        case 'bulk':
          return 25
        default:
          return 1
      }
    },

    increaseAmount: function (item) {
      var step = this.getStep(item.type)
      this.updateIngredientAmount(item.ingredientId, item.amount + step)
    },

    decreaseAmount: function (item) {
      if (item.amount > 1) {
        var step = this.getStep(item.type)
        var newAmount = Math.max(1, item.amount - step)
        this.updateIngredientAmount(item.ingredientId, newAmount)
      }
    },

    handleAmountChange: function (ingredientId, event) {
      var amount = parseInt(event.target.value) || 1
      this.updateIngredientAmount(ingredientId, amount)
    },

    goToIngredients: function () {
      this.$router.push('/ingredients')
    },

    clearDraft: function () {
      if (confirm('Clear draft? All added ingredients will be removed.')) {
        this.clear()
      }
    },

    saveRecipe: function () {
      if (this.isValid) {
        var draftData = this.getDraftData()
        this.addRecipe(draftData)
        this.clear()

        alert('Recipe saved! 🎉')
        this.$router.push('/recipes')
      }
    },
  },
}
</script>

<style scoped>
.empty-draft {
  text-align: center;
  padding: 60px 20px;
  background: var(--bg-card);
  border-radius: 10px;
  border: 2px dashed var(--border-color);
}

.empty-draft .big-emoji {
  font-size: 4em;
  margin-bottom: 20px;
}

.empty-draft h2 {
  color: var(--text-secondary);
  margin-bottom: 10px;
}

.empty-draft p {
  color: var(--text-muted);
}

.empty-draft a {
  color: var(--accent);
}

.draft-content {
  max-width: 700px;
  margin: 0 auto;
}

.draft-section {
  background: var(--bg-card);
  padding: 25px;
  border-radius: 10px;
  border: 1px solid var(--border-color);
  margin-bottom: 20px;
}

.section-title {
  color: var(--accent);
  margin-bottom: 20px;
  font-size: 1.1em;
}

.ingredient-list {
  margin-bottom: 15px;
}

.draft-ingredient-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  background: var(--bg-darker);
  border-radius: 8px;
  margin-bottom: 10px;
  border: 1px solid var(--border-color);
}

.ing-image {
  font-size: 1.5em;
}

.ing-name {
  flex: 1;
  font-weight: 500;
  color: var(--text-primary);
}

.ing-amount {
  display: flex;
  align-items: center;
  gap: 5px;
}

.ing-amount button {
  width: 28px;
  height: 28px;
  border: 1px solid var(--border-color);
  background: var(--bg-card);
  color: var(--text-primary);
  border-radius: 4px;
  cursor: pointer;
}

.ing-amount button:hover {
  background: var(--accent);
  color: var(--bg-dark);
  border-color: var(--accent);
}

.ing-amount input {
  width: 60px;
  padding: 5px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  text-align: center;
  background: var(--bg-card);
  color: var(--text-primary);
}

.ing-amount input:focus {
  outline: none;
  border-color: var(--accent);
}

.unit {
  color: var(--text-muted);
  font-size: 0.9em;
  min-width: 25px;
}

.remove-btn {
  width: 28px;
  height: 28px;
  border: none;
  background: var(--danger);
  color: white;
  border-radius: 4px;
  cursor: pointer;
}

.remove-btn:hover {
  background: var(--danger-hover);
}

.add-more-btn {
  width: 100%;
  padding: 12px;
  background: transparent;
  border: 2px dashed var(--border-color);
  border-radius: 8px;
  cursor: pointer;
  color: var(--text-secondary);
  font-size: 0.95em;
  transition: all 0.2s;
}

.add-more-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.draft-actions {
  display: flex;
  gap: 15px;
}

.save-btn {
  flex: 2;
  padding: 15px;
  font-size: 1.1em;
}

.draft-actions .btn-secondary {
  flex: 1;
}

.draft-actions .btn-secondary:hover {
  border-color: var(--danger);
  color: var(--danger);
}
</style>
