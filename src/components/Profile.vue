<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 pb-20">
    <div class="max-w-md mx-auto">
      <!-- 用户信息卡片 -->
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 mb-6">
        <div class="flex items-center space-x-4 mb-6">
          <div class="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
            {{ userInitials }}
          </div>
          <div>
            <h1 class="text-xl font-bold text-gray-800 dark:text-gray-100">用户名称</h1>
            <p class="text-gray-500 dark:text-gray-400 text-sm">user@example.com</p>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4 text-center">
          <div class="bg-blue-50 dark:bg-blue-900/30 rounded-lg p-3">
            <div class="text-2xl font-bold text-blue-600 dark:text-blue-400">12</div>
            <div class="text-xs text-gray-600 dark:text-gray-300">待办事项</div>
          </div>
          <div class="bg-green-50 dark:bg-green-900/30 rounded-lg p-3">
            <div class="text-2xl font-bold text-green-600 dark:text-green-400">8</div>
            <div class="text-xs text-gray-600 dark:text-gray-300">已完成</div>
          </div>
        </div>
      </div>

      <!-- 设置选项 -->
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden">
        <div class="divide-y divide-gray-100 dark:divide-gray-700">
          <button
            @click="navigateToAccountSettings"
            class="w-full px-6 py-4 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200 flex items-center justify-between group"
          >
            <div class="flex items-center">
              <svg class="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
              <span class="text-gray-700 dark:text-gray-200 group-hover:text-blue-600 transition-colors duration-200">账户设置</span>
            </div>
            <svg class="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </button>

          <button
            @click="showPrivacySecurity"
            class="w-full px-6 py-4 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200 flex items-center justify-between group"
          >
            <div class="flex items-center">
              <svg class="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
              </svg>
              <span class="text-gray-700 dark:text-gray-200 group-hover:text-blue-600 transition-colors duration-200">隐私与安全</span>
            </div>
            <svg class="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </button>

          <button
            @click="navigateToThemeSettings"
            class="w-full px-6 py-4 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200 flex items-center justify-between group"
          >
            <div class="flex items-center">
              <svg class="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
              </svg>
              <span class="text-gray-700 dark:text-gray-200 group-hover:text-blue-600 transition-colors duration-200">主题设置</span>
            </div>
            <svg class="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </button>

          <button class="w-full px-6 py-4 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200 flex items-center justify-between group text-red-600 dark:text-red-400">
            <div class="flex items-center">
              <svg class="w-5 h-5 text-red-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
              </svg>
              <span class="group-hover:text-red-800 dark:group-hover:text-red-300 transition-colors duration-200">退出登录</span>
            </div>
            <svg class="w-5 h-5 text-red-400 dark:text-red-500 group-hover:text-red-600 dark:group-hover:text-red-300 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </button>
        </div>
      </div>

      <!-- 版本信息 -->
      <div class="text-center text-gray-400 dark:text-gray-500 text-xs mt-8">
        v1.0.0
      </div>
    </div>

    <!-- 隐私与安全模态框 -->
    <PrivacySecurityModal ref="privacyModalRef" />
  </div>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router'
import { ref } from 'vue'
import PrivacySecurityModal from './PrivacySecurityModal.vue'

const router = useRouter()
const userInitials = '用户'
const privacyModalRef = ref<InstanceType<typeof PrivacySecurityModal> | null>(null)

const navigateToAccountSettings = () => {
  router.push('/settings/account')
}

const navigateToThemeSettings = () => {
  router.push('/settings/theme')
}

const showPrivacySecurity = () => {
  privacyModalRef.value?.openModal()
}
</script>