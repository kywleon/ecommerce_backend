import { createRouter, createWebHistory } from 'vue-router'
import Layout from "../views/layouts/Layout.vue";
import Login from '../views/Login.vue'
import Dashboard from '../views/Dashboard.vue'

const routes = [
  { 
    path: '/login',
    name: "login",
    component: Login 
  },
  { 
    path: "/",
    component: Layout,
    children: [
      {
        path: "dashboard",
        name: "dashboard",
        component: Dashboard,
      },
    ]
  },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
