import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/Home.vue'
import productRoutes from './productRoutes'
import authRoute from './authRoute'
import userRoute from './userRoute'
import cartRoute from './cartRoute'
import accountRoute from './accountRoute'
import adminRoute from './adminRoute'
import useAuthStore from '../stores/authStore'

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  linkActiveClass: 'active',
  linkExactActiveClass: 'exact-active',
  routes: [
    { path: '/', component: Home },
    { ...productRoutes },
    { ...authRoute },
    { ...userRoute },
    { ...cartRoute },
    { ...accountRoute },
    { ...adminRoute },
    {
      path: '/:pathMatch(.*)*',
      name: '404',
      redirect: '/'
    }
  ]
})

router.beforeEach(async (to) => {
  if (to.matched.some((record) => record.meta.requiresAuth)) {
    const authStore = useAuthStore()
    if (!authStore.accessToken) {
      return '/auth/login'
    }
    if (to.matched.some((record) => record.meta.requiresAdmin)) {
      // After a page reload the user info is not loaded yet
      if (!authStore.userInfo) await authStore.retrieveUserInfo()
      if (!authStore.userInfo?.roles?.includes('Admin')) return '/'
    }
  }
})
