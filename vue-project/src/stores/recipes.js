import { defineStore } from 'pinia'

var defaultRecipes = [
  {
    id: 1,
    name: 'Pancakes',
    image: '🥞',
    description: 'Simple homemade pancakes with milk',
    ingredients: [
      { ingredientId: 1, amount: 2 },
      { ingredientId: 2, amount: 500 },
      { ingredientId: 3, amount: 300 },
      { ingredientId: 4, amount: 50 },
      { ingredientId: 8, amount: 5 },
    ],
    instructions: '1. Mix eggs with sugar\n2. Add milk\n3. Gradually add flour\n4. Fry in a pan',
  },
  {
    id: 2,
    name: 'Fried Eggs',
    image: '🍳',
    description: 'Simple fried eggs for breakfast',
    ingredients: [
      { ingredientId: 1, amount: 3 },
      { ingredientId: 5, amount: 20 },
      { ingredientId: 8, amount: 2 },
    ],
    instructions: '1. Melt butter in a pan\n2. Crack the eggs\n3. Add salt\n4. Fry for 3-5 minutes',
  },
]

export var useRecipesStore = defineStore('recipes', {
  state: function () {
    return {
      items: defaultRecipes.slice(),
      nextId: 3,
    }
  },

  getters: {
    getById: function (state) {
      return function (id) {
        var numId = parseInt(id)
        for (var i = 0; i < state.items.length; i++) {
          if (state.items[i].id === numId) {
            return state.items[i]
          }
        }
        return null
      }
    },

    allRecipes: function (state) {
      return state.items
    },

    count: function (state) {
      return state.items.length
    },
  },

  actions: {
    initialize: function () {
      var saved = localStorage.getItem('recipes')
      if (saved) {
        try {
          var parsed = JSON.parse(saved)
          this.items = parsed.items || defaultRecipes.slice()
          this.nextId = parsed.nextId || 3
        } catch (e) {
          console.error('Error loading recipes:', e)
        }
      }
    },

    saveToStorage: function () {
      localStorage.setItem(
        'recipes',
        JSON.stringify({
          items: this.items,
          nextId: this.nextId,
        }),
      )
    },

    addRecipe: function (recipeData) {
      var newRecipe = {
        id: this.nextId,
        name: recipeData.name,
        image: recipeData.image || '📝',
        description: recipeData.description || '',
        ingredients: recipeData.ingredients || [],
        instructions: recipeData.instructions || '',
      }
      this.items.push(newRecipe)
      this.nextId++
      this.saveToStorage()
      return newRecipe.id
    },

    updateRecipe: function (id, data) {
      var numId = parseInt(id)
      for (var i = 0; i < this.items.length; i++) {
        if (this.items[i].id === numId) {
          for (var key in data) {
            this.items[i][key] = data[key]
          }
          this.saveToStorage()
          break
        }
      }
    },

    deleteRecipe: function (id) {
      var numId = parseInt(id)
      for (var i = 0; i < this.items.length; i++) {
        if (this.items[i].id === numId) {
          this.items.splice(i, 1)
          this.saveToStorage()
          break
        }
      }
    },
  },
})
