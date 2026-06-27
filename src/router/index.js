import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes = [
  { path: '/', component: () => import('../pages/StartPage.vue') },
  { path: '/jobs', component: () => import('../pages/JobsPage.vue') },
  { path: '/job-details', component: () => import('../pages/DetailsPage.vue') },
  {
    path: '/login',
    component: () => import('../pages/LoginPage.vue'),
    meta: { guestOnly: true },
  },
  {
    path: '/register',
    component: () => import('../pages/RegistrationPage.vue'),
    meta: { guestOnly: true },
  },
  {
    path: '/reset-password',
    component: () => import('../pages/ResetPasswordPage.vue'),
    meta: { guestOnly: true },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.meta.guestOnly && auth.user) return '/'
})

export default router
