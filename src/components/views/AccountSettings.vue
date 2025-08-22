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
      <h1 class="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-8">账户设置</h1>

      <!-- 个人信息表单 -->
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 mb-6">
        <h2 class="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">个人信息</h2>
        
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">用户名</label>
            <input
              type="text"
              v-model="userInfo.username"
              class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              placeholder="请输入用户名"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">邮箱</label>
            <input
              type="email"
              v-model="userInfo.email"
              class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              placeholder="请输入邮箱地址"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">手机号码</label>
            <input
              type="tel"
              v-model="userInfo.phone"
              class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              placeholder="请输入手机号码"
            />
          </div>
        </div>
      </div>

      <!-- 安全设置 -->
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 mb-6">
        <h2 class="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">安全设置</h2>
        
        <div class="space-y-4">
          <button 
            @click="changePassword"
            class="w-full px-4 py-3 text-left bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-lg transition-colors duration-200 flex items-center justify-between"
          >
            <span class="text-gray-700 dark:text-gray-200">修改密码</span>
            <svg class="w-5 h-5 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </button>

          <button 
            @click="enableTwoFactor"
            class="w-full px-4 py-3 text-left bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 rounded-lg transition-colors duration-200 flex items-center justify-between"
          >
            <div class="flex items-center">
              <span class="text-gray-700 dark:text-gray-200 mr-2">双重认证</span>
              <span class="text-xs text-red-500 dark:text-red-400 bg-red-50 dark:bg-red-900/30 px-2 py-1 rounded-full" v-if="!userInfo.twoFactorEnabled">
                未开启
              </span>
              <span class="text-xs text-green-500 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded-full" v-else>
                已开启
              </span>
            </div>
            <svg class="w-5 h-5 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </button>
        </div>
      </div>

      <!-- 保存按钮 -->
      <button
        @click="saveSettings"
        class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 shadow-md"
      >
        保存设置
      </button>

      <!-- 删除账户 -->
      <div class="mt-8 text-center">
        <button
          @click="showDeleteConfirm = true"
          class="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 text-sm underline transition-colors duration-200"
        >
          删除账户
        </button>
      </div>
    </div>

    <!-- 删除确认对话框 -->
    <div 
      v-if="showDeleteConfirm"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
    >
      <div class="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-sm w-full">
        <h3 class="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-2">确认删除账户</h3>
        <p class="text-gray-600 dark:text-gray-400 mb-6">此操作无法撤销，所有数据将被永久删除。</p>
        
        <div class="flex space-x-3">
          <button
            @click="showDeleteConfirm = false"
            class="flex-1 py-2 px-4 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
          >
            取消
          </button>
          <button
            @click="deleteAccount"
            class="flex-1 py-2 px-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200"
          >
            确认删除
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

interface UserInfo {
  username: string
  email: string
  phone: string
  twoFactorEnabled: boolean
}

const userInfo = ref<UserInfo>({
  username: '用户名称',
  email: 'user@example.com',
  phone: '',
  twoFactorEnabled: false
})

const showDeleteConfirm = ref(false)

const goBack = () => {
  router.back()
}

const saveSettings = () => {
  // 这里实现保存设置的逻辑
  console.log('保存设置:', userInfo.value)
  // 可以添加保存成功的提示
}

const changePassword = () => {
  // 这里实现修改密码的逻辑
  console.log('修改密码')
}

const enableTwoFactor = () => {
  // 这里实现开启双重认证的逻辑
  userInfo.value.twoFactorEnabled = !userInfo.value.twoFactorEnabled
  console.log('双重认证状态:', userInfo.value.twoFactorEnabled)
}

const deleteAccount = () => {
  // 这里实现删除账户的逻辑
  console.log('删除账户')
  showDeleteConfirm.value = false
  // 删除成功后跳转到登录页面或其他页面
}
</script>

<style scoped>
/* 添加滑动动画效果 */
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}
</style>