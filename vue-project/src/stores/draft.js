import { defineStore } from 'pinia'

export var useDraftStore = defineStore('draft', {
  state: function () {
    return {
      name: '',
      image: '📝',
      description: '',
      instructions: '',
      ingredients: [],
    }
  },

  getters: {
    ingredientCount: function (state) {
      return state.ingredients.length
    },

    isEmpty: function (state) {
      return state.ingredients.length === 0
    },

    isValid: function (state) {
      return state.name.trim() !== '' && state.ingredients.length > 0
    },

    isIngredientInDraft: function (state) {
      return function (ingredientId) {
        for (var i = 0; i < state.ingredients.length; i++) {
          if (state.ingredients[i].ingredientId === ingredientId) {
            return true
          }
        }
        return false
      }
    },
  },

  actions: {
    initialize: function () {
      var saved = localStorage.getItem('draft')
      if (saved) {
        try {
          var parsed = JSON.parse(saved)
          this.name = parsed.name || ''
          this.image = parsed.image || '📝'
          this.description = parsed.description || ''
          this.instructions = parsed.instructions || ''
          this.ingredients = parsed.ingredients || []
        } catch (e) {
          console.error('Error loading draft:', e)
        }
      }
    },

    saveToStorage: function () {
      localStorage.setItem(
        'draft',
        JSON.stringify({
          name: this.name,
          image: this.image,
          description: this.description,
          instructions: this.instructions,
          ingredients: this.ingredients,
        }),
      )
    },

    addIngredient: function (ingredientId, amount) {
      var found = false
      for (var i = 0; i < this.ingredients.length; i++) {
        if (this.ingredients[i].ingredientId === ingredientId) {
          this.ingredients[i].amount += amount
          found = true
          break
        }
      }
      if (!found) {
        this.ingredients.push({
          ingredientId: ingredientId,
          amount: amount,
        })
      }
      this.saveToStorage()
    },

    updateIngredientAmount: function (ingredientId, amount) {
      for (var i = 0; i < this.ingredients.length; i++) {
        if (this.ingredients[i].ingredientId === ingredientId) {
          this.ingredients[i].amount = Math.max(1, amount)
          this.saveToStorage()
          break
        }
      }
    },

    removeIngredient: function (ingredientId) {
      for (var i = 0; i < this.ingredients.length; i++) {
        if (this.ingredients[i].ingredientId === ingredientId) {
          this.ingredients.splice(i, 1)
          this.saveToStorage()
          break
        }
      }
    },

    updateInfo: function (field, value) {
      this[field] = value
      this.saveToStorage()
    },

    clear: function () {
      this.name = ''
      this.image = '📝'
      this.description = ''
      this.instructions = ''
      this.ingredients = []
      localStorage.removeItem('draft')
    },

    getDraftData: function () {
      return {
        name: this.name,
        image: this.image,
        description: this.description,
        instructions: this.instructions,
        ingredients: this.ingredients.slice(),
      }
    },
  },
})
