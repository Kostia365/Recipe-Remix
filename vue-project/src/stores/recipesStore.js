import { defineStore } from 'pinia'

export const useRecipesStore = defineStore('recipes', {
  state: () => ({
    recipes: [],
    currentRecipe: null
  }),
  actions: {
    setRecipes(list) {
      this.recipes = list
    },
    setCurrent(recipe) {
      this.currentRecipe = recipe
    },
    addRecipe(recipe) {
      this.recipes.push(recipe)
    }
  }
})
