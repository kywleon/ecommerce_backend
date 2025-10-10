// 📄 store/userStore.js
import { defineStore } from 'pinia'
import axios from '@/plugins/axios'

export const useUserStore = defineStore('userStore', {
  state: () => ({
    user: null,
    token: localStorage.getItem('token') || null,
    checked: false,
  }),

  actions: {
    setUser(userData) {
      this.user = userData
    },

    setToken(token) {
      this.token = token
      localStorage.setItem('token', token)
    },

    async fetchUser() {
      if (!this.token) {
        this.checked = true
        return
      }

      try {
        const { data } = await axios.get('/user')
        this.user = data
      } catch (error) {
        console.error('fetchUser failed:', error)
        this.user = null
        this.token = null
        localStorage.removeItem('token')
      } finally {
        this.checked = true
      }
    },

    async logout() {
      try {
        console.log("Logging out...")
        await axios.post('/logout')
      } catch (error) {
        console.error('Logout failed:', error)
      } finally {
        console.log("Clearing user data...")
        this.user = null
        this.token = null
        this.checked = false
        localStorage.removeItem('token')
      }
    },
  },
})
