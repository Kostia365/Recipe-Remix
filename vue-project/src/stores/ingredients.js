import { defineStore } from 'pinia'

export var productTypes = {
  piece: { label: 'Piece', unit: 'pcs' },
  liquid: { label: 'Liquid', unit: 'ml' },
  bulk: { label: 'Bulk', unit: 'g' },
}

var defaultIngredients = [
  { id: 1, name: 'Egg', type: 'piece', image: '🥚', amount: 0 },
  { id: 2, name: 'Milk', type: 'liquid', image: '🥛', amount: 0 },
  { id: 3, name: 'Flour', type: 'bulk', image: '🌾', amount: 0 },
  { id: 4, name: 'Sugar', type: 'bulk', image: '🍬', amount: 0 },
  { id: 5, name: 'Butter', type: 'bulk', image: '🧈', amount: 0 },
  { id: 6, name: 'Tomato', type: 'piece', image: '🍅', amount: 0 },
  { id: 7, name: 'Water', type: 'liquid', image: '💧', amount: 0 },
  { id: 8, name: 'Salt', type: 'bulk', image: '🧂', amount: 0 },
]

export var useIngredientsStore = defineStore('ingredients', {
  state: function () {
    return {
      items: defaultIngredients.slice(),
      nextId: 9,
    }
  },

  getters: {
    getById: function (state) {
      return function (id) {
        for (var i = 0; i < state.items.length; i++) {
          if (state.items[i].id === id) {
            return state.items[i]
          }
        }
        return null
      }
    },

    allIngredients: function (state) {
      return state.items
    },

    count: function (state) {
      return state.items.length
    },
  },

  actions: {
    initialize: function () {
      var saved = localStorage.getItem('ingredients')
      if (saved) {
        try {
          var parsed = JSON.parse(saved)
          this.items = parsed.items || defaultIngredients.slice()
          this.nextId = parsed.nextId || 9
        } catch (e) {
          console.error('Error loading ingredients:', e)
        }
      }
    },

    saveToStorage: function () {
      localStorage.setItem(
        'ingredients',
        JSON.stringify({
          items: this.items,
          nextId: this.nextId,
        }),
      )
    },

    addIngredient: function (name, type, image) {
      this.items.push({
        id: this.nextId,
        name: name,
        type: type,
        image: image || '🍽️',
        amount: 0,
      })
      this.nextId++
      this.saveToStorage()
    },

    updateAmount: function (id, amount) {
      for (var i = 0; i < this.items.length; i++) {
        if (this.items[i].id === id) {
          this.items[i].amount = Math.max(0, amount)
          this.saveToStorage()
          break
        }
      }
    },

    resetAmount: function (id) {
      this.updateAmount(id, 0)
    },

    removeIngredient: function (id) {
      for (var i = 0; i < this.items.length; i++) {
        if (this.items[i].id === id) {
          this.items.splice(i, 1)
          this.saveToStorage()
          break
        }
      }
    },
  },
})
