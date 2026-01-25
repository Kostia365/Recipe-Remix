import { createRouter, createWebHashHistory } from 'vue-router'


// импорт всех компонентов

import HomeView from '@/views/HomeView.vue'
import IngredientsView from '@/views/IngredientsView.vue'
import RecipesView from '@/views/RecipesView.vue'
import RecipeDetailView from '@/views/RecipeDetailView.vue'
import DraftView from '@/views/DraftView.vue'
import NotFoundView from '@/views/NotFoundView.vue'


// выставление ендпойнтов
var routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: 'Home' },
  },
  {
    path: '/ingredients',
    name: 'ingredients',
    component: IngredientsView,
    meta: { title: 'Ingredients' },
  },
  {
    path: '/recipes',
    name: 'recipes',
    component: RecipesView,
    meta: { title: 'Recipes' },
  },
  {
    // передаем конкретный id в :id
    path: '/recipe/:id',
    name: 'recipe-detail',
    component: RecipeDetailView,
    meta: { title: 'Recipe' },
  },
  {
    path: '/draft',
    name: 'draft',
    component: DraftView,
    meta: { title: 'Draft' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFoundView,
    meta: { title: '404' },
  },
]

var router = createRouter({
  history: createWebHashHistory(),
  routes: routes,
})

router.beforeEach(function (to, from, next) {
  document.title = to.meta.title ? to.meta.title + ' | Recipe Book' : 'Recipe Book'
  next()
})

export default router
