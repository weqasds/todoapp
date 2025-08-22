<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 pb-20">
    <div class="max-w-md mx-auto">
      <!-- 返回按钮 -->
      <div class="mb-6">
        <button 
          @click="goBack"
          class="flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors duration-200"
        >
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
          </svg>
          返回
        </button>
      </div>

      <!-- 标题 -->
      <h1 class="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-8">主题设置</h1>

      <!-- 主题选择 -->
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 mb-6">
        <h2 class="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">选择主题</h2>
        
        <div class="space-y-3">
          <!-- 系统默认主题 -->
          <div 
            @click="selectTheme('system')"
            class="p-4 border-2 rounded-xl cursor-pointer transition-all duration-200"
            :class="{
              'border-blue-500 bg-blue-50 dark:bg-blue-900/30': selectedTheme === 'system',
              'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500': selectedTheme !== 'system'
            }"
          >
            <div class="flex items-center justify-between mb-3">
              <div class="flex items-center">
                <div class="w-8 h-8 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full flex items-center justify-center mr-3">
                  <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
                  </svg>
                </div>
                <div>
                  <h3 class="font-medium text-gray-800 dark:text-gray-100">系统默认</h3>
                  <p class="text-sm text-gray-500 dark:text-gray-400">跟随系统主题设置</p>
                </div>
              </div>
              <div 
                class="w-5 h-5 rounded-full border-2 flex items-center justify-center"
                :class="{
                  'border-blue-500 bg-blue-500': selectedTheme === 'system',
                  'border-gray-300 dark:border-gray-500': selectedTheme !== 'system'
                }"
              >
                <div v-if="selectedTheme === 'system'" class="w-2 h-2 bg-white rounded-full"></div>
              </div>
            </div>
            <div class="flex space-x-1">
              <div class="w-1/4 h-12 bg-gray-100 dark:bg-gray-700 rounded"></div>
              <div class="w-1/4 h-12 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded"></div>
              <div class="w-1/4 h-12 bg-gray-800 dark:bg-gray-900 rounded"></div>
              <div class="w-1/4 h-12 bg-blue-500 dark:bg-blue-600 rounded"></div>
            </div>
          </div>

          <!-- 白天风格主题 -->
          <div 
            @click="selectTheme('light')"
            class="p-4 border-2 rounded-xl cursor-pointer transition-all duration-200"
            :class="{
              'border-blue-500 bg-blue-50 dark:bg-blue-900/30': selectedTheme === 'light',
              'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500': selectedTheme !== 'light'
            }"
          >
            <div class="flex items-center justify-between mb-3">
              <div class="flex items-center">
                <div class="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mr-3">
                  <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
                  </svg>
                </div>
                <div>
                  <h3 class="font-medium text-gray-800 dark:text-white">白天风格</h3>
                  <p class="text-sm text-gray-500 dark:text-white">明亮清晰的界面</p>
                </div>
              </div>
              <div 
                class="w-5 h-5 rounded-full border-2 flex items-center justify-center"
                :class="{
                  'border-blue-500 bg-blue-500': selectedTheme === 'light',
                  'border-gray-300 dark:border-gray-500': selectedTheme !== 'light'
                }"
              >
                <div v-if="selectedTheme === 'light'" class="w-2 h-2 bg-white rounded-full"></div>
              </div>
            </div>
            <div class="flex space-x-1">
              <div class="w-1/4 h-12 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded"></div>
              <div class="w-1/4 h-12 bg-gray-50 dark:bg-gray-700 rounded"></div>
              <div class="w-1/4 h-12 bg-blue-100 dark:bg-blue-900/30 rounded"></div>
              <div class="w-1/4 h-12 bg-blue-500 dark:bg-blue-600 rounded"></div>
            </div>
          </div>

          <!-- 黑夜风格主题 -->
          <div 
            @click="selectTheme('dark')"
            class="p-4 border-2 rounded-xl cursor-pointer transition-all duration-200"
            :class="{
              'border-blue-500 bg-blue-50 dark:bg-blue-900/30': selectedTheme === 'dark',
              'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500': selectedTheme !== 'dark'
            }"
          >
            <div class="flex items-center justify-between mb-3">
              <div class="flex items-center">
                <div class="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-800 rounded-full flex items-center justify-center mr-3">
                  <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
                  </svg>
                </div>
                <div>
                  <h3 class="font-medium text-gray-800 dark:text-gray-100">黑夜风格</h3>
                  <p class="text-sm text-gray-500 dark:text-gray-400">护眼暗色模式</p>
                </div>
              </div>
              <div 
                class="w-5 h-5 rounded-full border-2 flex items-center justify-center"
                :class="{
                  'border-blue-500 bg-blue-500': selectedTheme === 'dark',
                  'border-gray-300 dark:border-gray-500': selectedTheme !== 'dark'
                }"
              >
                <div v-if="selectedTheme === 'dark'" class="w-2 h-2 bg-white rounded-full"></div>
              </div>
            </div>
            <div class="flex space-x-1">
              <div class="w-1/4 h-12 bg-gray-800 dark:bg-gray-900 rounded"></div>
              <div class="w-1/4 h-12 bg-gray-900 dark:bg-black rounded"></div>
              <div class="w-1/4 h-12 bg-gray-700 dark:bg-gray-800 rounded"></div>
              <div class="w-1/4 h-12 bg-blue-600 dark:bg-blue-700 rounded"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- 其他设置 -->
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 mb-6">
        <h2 class="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">其他设置</h2>
        
        <div class="space-y-4">
          <!-- 自动切换主题 -->
          <div class="flex items-center justify-between">
            <div>
              <h3 class="font-medium text-gray-800 dark:text-gray-100">自动切换主题</h3>
              <p class="text-sm text-gray-500 dark:text-gray-400">根据时间自动切换白天/黑夜模式</p>
            </div>
            <button
              @click="autoTheme = !autoTheme"
              class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200"
              :class="{
                'bg-blue-600': autoTheme,
                'bg-gray-200 dark:bg-gray-600': !autoTheme
              }"
            >
              <span
                class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200"
                :class="{
                  'translate-x-6': autoTheme,
                  'translate-x-1': !autoTheme
                }"
              />
            </button>
          </div>

          <!-- 跟随系统动画 -->
          <div class="flex items-center justify-between">
            <div>
              <h3 class="font-medium text-gray-800 dark:text-gray-100">过渡动画</h3>
              <p class="text-sm text-gray-500 dark:text-gray-400">启用页面切换动画效果</p>
            </div>
            <button
              @click="enableAnimations = !enableAnimations"
              class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200"
              :class="{
                'bg-blue-600': enableAnimations,
                'bg-gray-200 dark:bg-gray-600': !enableAnimations
              }"
            >
              <span
                class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200"
                :class="{
                  'translate-x-6': enableAnimations,
                  'translate-x-1': !enableAnimations
                }"
              />
            </button>
          </div>
        </div>
      </div>

      <!-- 应用按钮 -->
      <button
        @click="applyTheme"
        class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 shadow-md"
      >
        应用主题
      </button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useTheme, type Theme } from '../../utils/themeManager'

const router = useRouter()
const theme = useTheme()

const selectedTheme = ref<Theme>(theme.currentTheme)
const autoTheme = ref(theme.autoTheme)
const enableAnimations = ref(theme.animationsEnabled)

onMounted(() => {
  // 从主题管理器加载当前设置
  selectedTheme.value = theme.currentTheme
  autoTheme.value = theme.autoTheme
  enableAnimations.value = theme.animationsEnabled
})

const goBack = () => {
  router.back()
}

const selectTheme = (themeOption: Theme) => {
  selectedTheme.value = themeOption
}

const applyTheme = () => {
  // 保存设置到主题管理器
  theme.setTheme(selectedTheme.value)
  theme.setAutoTheme(autoTheme.value)
  theme.setAnimationsEnabled(enableAnimations.value)
  
  // 应用主题
  theme.applyTheme()
  
  console.log('应用主题:', selectedTheme.value)
  // 可以添加应用成功的提示
}
</script>

<style scoped>
/* 移除硬编码的CSS变量，使用Tailwind CSS的原生暗黑模式支持 */
</style>