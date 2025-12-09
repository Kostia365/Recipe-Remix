import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import BrowseView from '@/views/BrowseView.vue'
import RecipeView from '@/views/RecipeView.vue'
import EditorPageView from '@/views/EditorPageView.vue'
import NotFoundView from '@/views/NotFoundView.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/browse',
      name: 'browse',
      component: BrowseView,
    },
    {
      path: '/recipe/:id',
      name: 'recipe',
      component: RecipeView,
      props: true,
    },
    {
      path: '/editor/:id?',
      name: 'editor',
      component: EditorPageView,
      props: true,
    },

    // Страница 404 (обязательно в конце)
    {
      path: '/:pathMatch(.*)*',
      name: 'notfound',
      component: NotFoundView,
    },
  ],
})

export default router
