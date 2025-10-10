<template>
  <div class="min-h-screen flex flex-col bg-gray-50 text-gray-800">
    <!-- Top Navigation -->
    <header class="bg-white shadow-md">
      <div class="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 class="text-2xl font-bold text-green-600">My Ecommerce 🎉</h1>
        <nav class="space-x-4">
          <RouterLink 
            to="/dashboard" 
            class="text-gray-600 hover:text-green-600 transition">
            Dashboard
          </RouterLink>
          <button 
            @click="logout" 
            class="text-gray-600 hover:text-red-600 transition">
            Logout
          </button>
        </nav>
      </div>
    </header>

    <!-- Main content -->
    <main class="flex-1 max-w-7xl mx-auto p-6">
      <RouterView />
    </main>

    <!-- Footer -->
    <footer class="bg-white shadow-inner">
      <div class="max-w-7xl mx-auto px-4 py-4 text-center text-gray-500 text-sm">
        © 2025 My Ecommerce. All rights reserved.
      </div>
    </footer>
  </div>
</template>

<script setup>
import { RouterView, RouterLink, useRouter } from "vue-router"
import { useUserStore } from '@/store/userStore'

const router = useRouter()
const userStore = useUserStore()

const logout = async () => {
  try {
    await userStore.logout()
    console.log("User logged out successfully")
    
    router.push("/login")
  } catch (error) {
    console.error("Logout failed:", error)
  }
}
</script>
