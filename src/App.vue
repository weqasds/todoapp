<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { invoke } from "@tauri-apps/api/core";

import BottomNavigation from "./components/BottomNavigation.vue";
import { themeManager } from "./utils/themeManager";

// 监听系统主题变化
let cleanupThemeWatcher: (() => void) | null = null

onMounted(() => {
  // 初始应用主题
  themeManager.applyTheme()
  
  // 监听系统主题变化
  cleanupThemeWatcher = themeManager.watchSystemTheme()
})

onUnmounted(() => {
  if (cleanupThemeWatcher) {
    cleanupThemeWatcher()
  }
})
</script>

<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <main class="container pb-16">
      <router-view />
    </main>
    <BottomNavigation />
  </div>
</template>

