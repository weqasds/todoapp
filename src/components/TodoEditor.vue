<template>
  <div v-if="visible" class="fixed inset-0 bg-black/60 flex justify-center items-center z-50 backdrop-blur-sm transition-opacity duration-400 fadeInDown scale-95">
    <div class="bg-white dark:bg-gray-800 p-8 rounded-2xl w-96 shadow-2xl transform transition-all duration-200 scale-95 animate__animated animate__fadeInDown zoom-in-90">
      <h2 class="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100 text-center">编辑待办事项</h2>
      
      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">标题</label>
          <input
            v-model="title"
            type="text"
            placeholder="请输入待办事项标题..."
            class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          />
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">内容</label>
          <textarea
            v-model="content"
            placeholder="请输入详细内容..."
            rows="4"
            class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          ></textarea>
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">上传图片/多媒体</label>
          <div class="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-4 text-center hover:border-blue-400 transition-colors duration-200 bg-white dark:bg-gray-700">
            <input
              type="file"
              @change="handleFile"
              class="hidden"
              id="file-input"
              accept="image/*,video/*"
            />
            <label for="file-input" class="cursor-pointer text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium">
              <svg class="w-8 h-8 mx-auto mb-2 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
              </svg>
              {{fileName??"选择文件"}}
            </label>
            <p v-if="!fileUrl" class="text-xs text-gray-500 dark:text-gray-400 mt-1">支持图片和视频文件</p>
          </div>
        </div>
      </div>
      
      <div class="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <button
          class="px-6 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 font-medium"
          @click="$emit('close')"
        >
          取消
        </button>
        <button
          class="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 font-medium"
          @click="saveTodo"
        >
          保存
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from "vue";
const fileName = ref("");
const props = defineProps<{ visible: boolean; todo?: any }>();
const emit = defineEmits(["save", "close"]);

const title = ref(props.todo?.title || "");
const content = ref(props.todo?.content || "");
let fileUrl: string | undefined;

const handleFile = (e: Event) => {
  const file = (e.target as HTMLInputElement).files?.[0];
  if (file) {
    fileUrl = URL.createObjectURL(file);
    fileName.value = file.name;
  }
};

const saveTodo = () => {
  emit("save", { title: title.value, content: content.value, media: fileUrl });
  emit("close");
};
</script>
