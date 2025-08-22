<template>
  <nav class="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 shadow-lg z-40">
    <div class="flex justify-around items-center h-16">
      <button
        @click="navigateTo('/')"
        class="flex flex-col items-center justify-center w-16 h-16 transition-colors duration-200"
        :class="{
          'text-blue-600 dark:text-blue-400': currentRoute === '/',
          'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300': currentRoute !== '/'
        }"
      >
        <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
        </svg>
        <span class="text-xs font-medium">主页</span>
      </button>
      
      <button
        @click="navigateTo('/profile')"
        class="flex flex-col items-center justify-center w-16 h-16 transition-colors duration-200"
        :class="{
          'text-blue-600 dark:text-blue-400': currentRoute === '/profile',
          'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300': currentRoute !== '/profile'
        }"
      >
        <svg class="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
        </svg>
        <span class="text-xs font-medium">个人中心</span>
      </button>
    </div>
  </nav>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const currentRoute = computed(() => route.path)

const navigateTo = (path: string) => {
  router.push(path)
}
</script>