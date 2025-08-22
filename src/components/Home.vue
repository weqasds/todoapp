<template>
  <div class="p-4 space-y-4">
    <WeatherWidget />
    <div class="flex justify-between items-center">
      <h1 class="text-2xl font-bold text-gray-800 dark:text-gray-100">今天的待办事项</h1>
      <button class="px-3 py-2 bg-green-500 hover:bg-green-600 dark:bg-sky-200 dark:hover:bg-sky-500 text-white dark:text-black rounded-lg transition-colors duration-200 font-medium" @click="openEditor">+ 新建</button>
    </div>

    <div class="space-y-3">
      <TodoItem
        v-for="(todo, idx) in todos"
        :key="todo.id"
        :index="idx"
        :todo="todo"
        @delete="deleteTodo"
        @edit="editTodo"
      />

    </div>

    <TodoEditor 
      :visible="editorVisible" 
      :todo="editingTodo"
      @save="saveTodo"
      @close="closeEditor"
    />
  </div>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import WeatherWidget from "../components/WeatherWidget.vue";
import TodoItem from "../components/TodoItem.vue";
import TodoEditor from "../components/TodoEditor.vue";

interface Todo {
  id: number;
  title: string;
  createdAt: string;
  image?: string;
  media?: string;
}

const todos = ref<Todo[]>([
  { id: 1, title: "学习 Vue 3", createdAt: "2025-08-18 10:00" },
  { id: 2, title: "写待办事项项目", createdAt: "2025-08-18 11:00" }
]);

const editorVisible = ref(false);
const editingTodo = ref<Todo | null>(null);

const openEditor = () => {
  editingTodo.value = null;
  editorVisible.value = true;
};

const closeEditor = () => (editorVisible.value = false);

const saveTodo = (todo: any) => {
  if (editingTodo.value) {
    Object.assign(editingTodo.value, todo);
  } else {
    todos.value.push({
      id: Date.now(),
      title: todo.title,
      createdAt: new Date().toLocaleString(),
      media: todo.media
    });
  }
};

const editTodo = (todo: Todo) => {
  editingTodo.value = todo;
  editorVisible.value = true;
};

const deleteTodo = (id: number) => {
  todos.value = todos.value.filter((t) => t.id !== id);
};
</script>
