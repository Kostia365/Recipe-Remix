<template>
  <div class="ingredient-card" :class="{ 'in-draft': isInDraft }">
    <button type="button" class="delete-btn" title="Delete ingredient" @click="confirmDelete">
      ✕
    </button>

    <div v-if="isInDraft" class="draft-indicator">✓ In draft</div>

    <div class="image">{{ ingredient.image }}</div>
    <h3 class="name">{{ ingredient.name }}</h3>
    <p class="type">{{ typeLabel }}</p>

    <AmountControl
      :model-value="ingredient.amount"
      :step="step"
      :unit="unit"
      @update:model-value="updateAmount"
    />

    <button v-if="ingredient.amount > 0" type="button" class="add-to-draft-btn" @click="addToDraft">
      📋 Add to draft
    </button>
  </div>
</template>

<script>
import { mapActions, mapState } from 'pinia'
import { useIngredientsStore, productTypes } from '@/stores/ingredients'
import { useDraftStore } from '@/stores/draft'
import { useRecipesStore } from '@/stores/recipes'
import AmountControl from '@/components/AmountControl.vue'

export default {
  name: 'IngredientCard',

  components: {
    AmountControl,
  },

  props: {
    ingredient: {
      type: Object,
      required: true,
    },
  },

  computed: {
    ...mapState(useDraftStore, ['isIngredientInDraft']),
    ...mapState(useRecipesStore, { allRecipes: 'allRecipes' }),

    typeLabel: function () {
      return productTypes[this.ingredient.type] ? productTypes[this.ingredient.type].label : ''
    },

    unit: function () {
      return productTypes[this.ingredient.type] ? productTypes[this.ingredient.type].unit : ''
    },

    step: function () {
      switch (this.ingredient.type) {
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

    isInDraft: function () {
      return this.isIngredientInDraft(this.ingredient.id)
    },

    usedInRecipes: function () {
      var self = this
      var recipesUsingThis = []

      for (var i = 0; i < this.allRecipes.length; i++) {
        var recipe = this.allRecipes[i]
        if (recipe.ingredients) {
          for (var j = 0; j < recipe.ingredients.length; j++) {
            if (recipe.ingredients[j].ingredientId === self.ingredient.id) {
              recipesUsingThis.push(recipe.name)
              break
            }
          }
        }
      }

      return recipesUsingThis
    },
  },

  methods: {
    ...mapActions(useIngredientsStore, {
      updateIngredientAmount: 'updateAmount',
      resetIngredientAmount: 'resetAmount',
      deleteIngredient: 'removeIngredient',
    }),
    ...mapActions(useDraftStore, {
      addIngredientToDraft: 'addIngredient',
      removeFromDraft: 'removeIngredient',
    }),

    updateAmount: function (value) {
      this.updateIngredientAmount(this.ingredient.id, value)
    },

    addToDraft: function () {
      this.addIngredientToDraft(this.ingredient.id, this.ingredient.amount)
      this.resetIngredientAmount(this.ingredient.id)
    },

    confirmDelete: function () {
      var message = 'Delete ingredient "' + this.ingredient.name + '"?'

      if (this.usedInRecipes.length > 0) {
        message += '\n\n⚠️ Warning! This ingredient is used in recipes:\n• '
        message += this.usedInRecipes.join('\n• ')
        message += '\n\nIt will be removed from these recipes after deletion.'
      }

      if (this.isInDraft) {
        message += '\n\n⚠️ This ingredient is also in the draft and will be removed from there.'
      }

      if (confirm(message)) {
        if (this.isInDraft) {
          this.removeFromDraft(this.ingredient.id)
        }
        this.deleteIngredient(this.ingredient.id)
      }
    },
  },
}
</script>

<style scoped>
.ingredient-card {
  background: var(--bg-card);
  border: 2px solid var(--border-color);
  border-radius: 10px;
  padding: 20px;
  text-align: center;
  transition:
    border-color 0.2s,
    background 0.2s;
  position: relative;
}

.ingredient-card:hover {
  border-color: var(--accent);
}

.ingredient-card.in-draft {
  border-color: var(--accent);
  background: var(--bg-card-hover);
}

.delete-btn {
  position: absolute;
  top: 8px;
  left: 8px;
  width: 24px;
  height: 24px;
  border: none;
  background: var(--bg-darker);
  color: var(--text-muted);
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.8em;
  opacity: 0;
  transition: all 0.2s;
}

.ingredient-card:hover .delete-btn {
  opacity: 1;
}

.delete-btn:hover {
  background: var(--danger);
  color: white;
}

.draft-indicator {
  position: absolute;
  top: 10px;
  right: 10px;
  background: var(--accent);
  color: var(--bg-dark);
  font-size: 0.7em;
  padding: 3px 8px;
  border-radius: 10px;
  font-weight: bold;
}

.image {
  font-size: 3em;
  margin-bottom: 10px;
}

.name {
  color: var(--text-primary);
  margin-bottom: 5px;
  font-size: 1em;
}

.type {
  color: var(--text-muted);
  font-size: 0.8em;
  margin-bottom: 15px;
}

.add-to-draft-btn {
  width: 100%;
  margin-top: 10px;
  padding: 8px;
  background: var(--accent);
  color: var(--bg-dark);
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 0.85em;
  font-weight: bold;
  transition: transform 0.2s;
}

.add-to-draft-btn:hover {
  transform: scale(1.05);
  background: var(--accent-hover);
}
</style>
