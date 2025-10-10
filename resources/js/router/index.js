import { createRouter, createWebHistory } from 'vue-router'
import Layout from "../views/layouts/Layout.vue"
import Login from '../views/Login.vue'
import Dashboard from '../views/Dashboard.vue'
import { useUserStore } from '@/store/userStore'

const routes = [
  { 
    path: '/login',
    name: "login",
    component: Login
  },
  { 
    path: "/",
    component: Layout,
    meta: { requiresAuth: true },
    children: [
      {
        path: "dashboard",
        name: "dashboard",
        component: Dashboard,
      },
    ]
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach(async (to, from, next) => {
  const userStore = useUserStore()

  // If this is the first time visiting the site and the user status has not been checked
  
  console.log("userStore.checked :", userStore.checked)
  console.log("userStore.user :", userStore.user)
  console.log("userStore.token :", userStore.token)

  if (!userStore.checked) {
    console.log("Fetching user info...")
    await userStore.fetchUser()
  }

  // If the user is logged in and visits the login page → Redirect to the dashboard
  if (userStore.user && to.name === 'login') {
    return next({ name: 'dashboard' })
  }

  // Accessing a page that requires authentication without logging in → Redirect to login
  if (!userStore.user && to.meta.requiresAuth) {
    return next({ name: 'login' })
  }

  if (!to.matched.length) {
    return next(userStore.user ? '/dashboard' : '/login')
  }

  next()
})

export default router
