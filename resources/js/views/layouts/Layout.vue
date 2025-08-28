<template>
  <div class="min-h-screen flex flex-col bg-gray-50 text-gray-800">
    <!-- 顶部导航 -->
    <header class="bg-white shadow-md">
      <div class="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 class="text-2xl font-bold text-green-600">My Ecommerce 🎉</h1>
        <nav class="space-x-4">
          <RouterLink 
            to="/dashboard" 
            class="text-gray-600 hover:text-green-600 transition">
            Dashboard
          </RouterLink>
          <RouterLink 
            to="/logout" 
            class="text-gray-600 hover:text-red-600 transition">
            Logout
          </RouterLink>
        </nav>
      </div>
    </header>

    <!-- 主内容 -->
    <main class="flex-1 max-w-7xl mx-auto p-6">
      <RouterView />
    </main>

    <!-- 页脚 -->
    <footer class="bg-white shadow-inner">
      <div class="max-w-7xl mx-auto px-4 py-4 text-center text-gray-500 text-sm">
        © 2025 My Ecommerce. All rights reserved.
      </div>
    </footer>
  </div>
</template>

<script setup>
import { RouterView, RouterLink } from "vue-router";
</script>
