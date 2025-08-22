<template>
  <div class="relative flex items-center overflow-hidden rounded-2xl border shadow-md bg-white dark:bg-gray-800">
    <!-- 左侧彩色标签 -->
    <div class="w-10 h-[80px]" :class="colorClass"></div>
    <div :style="{ transform: showActions ? 'translateX(-120px)' : 'translateX(0)' }"
      class="flex-1 relative transition-transform duration-300 ease-in-out" @touchstart="startSwipe"
      @touchmove="swipeMove" @touchend="endSwipe">
      <div class="p-4">
        <h3 class="text-lg font-semibold dark:text-white">{{ todo.title }}</h3>
        <p class="text-sm text-gray-500 dark:text-gray-400">创建时间: {{ todo.createdAt }}</p>

        <div v-if="todo.image" class="mt-2">
          <img :src="todo.image" alt="todo-img" class="w-full rounded-lg" />
        </div>

        <div v-if="todo.media" class="mt-2">
          <video controls v-if="todo.media.endsWith('.mp4')" class="w-full rounded-lg"></video>
          <audio controls v-else-if="todo.media.endsWith('.mp3')"></audio>
        </div>
      </div>
    </div>

    <!-- 右侧操作按钮（固定位置，随着滑动露出） -->
    <div v-if="showActions" class="absolute right-0 top-0 h-full flex items-center bg-gray-100 dark:bg-gray-700 shadow-inner">
      <button class="p-4 text-blue-500 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors" @click="$emit('edit', todo)">
        编辑
      </button>
      <button class="p-4 text-red-500 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors" @click="$emit('delete', todo.id)">
        删除
      </button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from "vue";

interface Todo {
  id: number;
  title: string;
  createdAt: string;
  image?: string;
  media?: string;
}

const props = defineProps<{ todo: Todo; index?: number }>();
const showActions = ref(false);
let startX = 0;

const startSwipe = (e: TouchEvent) => {
  startX = e.touches[0].clientX;
};

const swipeMove = (e: TouchEvent) => {
  const diff = e.touches[0].clientX - startX;
  if (diff < -50) {
    showActions.value = true; // 左滑显示按钮
  } else if (diff > 50) {
    showActions.value = false; // 右滑还原
  }
};

const endSwipe = () => {
  startX = 0;
};

// 左侧颜色条（根据 index 或 id）
const colors = [
  "bg-red-400",
  "bg-blue-400",
  "bg-green-400",
  "bg-yellow-400",
  "bg-purple-400",
  "bg-pink-400",
  "bg-indigo-400",
];
const colorClass = computed(() => {
  const idx = props.index ?? props.todo.id;
  return colors[idx % colors.length];
});
</script>
