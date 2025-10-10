<template>
    <div class="min-h-screen flex items-center justify-center bg-gray-100">
        <div class="w-full max-w-md bg-white rounded-lg shadow-lg p-8">
            <!-- Logo -->
            <div class="flex justify-center mb-8">
                <RouterLink 
            to="/dashboard" 
            class="text-gray-600 hover:text-green-600 transition">
            Dashboard
          </RouterLink>
            </div>
            <!-- Login Form -->
            <form @submit.prevent="handleLogin" class="space-y-6">
                <div class="mb-1">
                    <label for="username" class="block text-sm font-medium text-gray-700">Username</label>
                    <input
                        id="username"
                        v-model="email"
                        type="text"
                        required
                        class="text-black mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>
                <div v-if="errorMessage" class="text-red-600 text-sm mb-4">
                    {{ errorMessage }}
                </div>
                <div>
                    <label for="password" class="block text-sm font-medium text-gray-700">Password</label>
                    <input
                        id="password"
                        v-model="password"
                        type="password"
                        required
                        class="text-black mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>
                <div class="flex items-center justify-between">
                    <router-link to="/forgot-password" class="text-sm text-blue-600 hover:underline">
                        Forgot password?
                    </router-link>
                    <router-link to="/signup" class="text-sm text-blue-600 hover:underline">
                        Sign up
                    </router-link>
                </div>
                <button
                    type="submit"
                    class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
                >
                    Login
                </button>
            </form>
        </div>
    </div>
</template>

<script setup>
import { inject, ref } from 'vue'
import { RouterLink , useRouter } from 'vue-router'
import { useUserStore } from '@/store/userStore'

const axios = inject('axios')
const email = ref('')
const password = ref('')
const errorMessage = ref('')

const router = useRouter()
const userStore = useUserStore()

const handleLogin = async () => {
  try {
    const response = await axios.post('/login', { 
        email: email.value,
        password: password.value
    })

    console.log('Login response:', response.data)
    const token = response.data.token

    userStore.setToken(token)
    userStore.setUser(response.data.user)

    console.log('User state after login:', userStore.user)

    router.push({ name: 'dashboard' })
  } catch (error) {
    if (error.response) {
      errorMessage.value = error.response.data.message || 'Login failed.'
      console.error('Login error:', error.response.data)
    } else {
      errorMessage.value = 'Something went wrong. Please try again.'
      console.error(error)
    }
  }
}

</script>