<template>
  <div class="p-4 bg-blue-100 dark:bg-blue-900 rounded-2xl shadow-md flex justify-between items-center">
    <div>
      <h2 class="text-xl font-bold text-gray-800 dark:text-gray-100">{{ today }}</h2>
      <p class="text-gray-600 dark:text-gray-300">{{ weekday }}</p>
    </div>
    <div class="flex items-center gap-2">
      <span class="text-2xl">☀️</span>
      <span class="text-gray-800 dark:text-gray-100">{{ weatherData?.daily?.[0]?.tempMax || '--' }}°C </span>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref } from "vue";
import {getDailyForecast} from "../api/weather"; 

const now = new Date();
const today = now.toLocaleDateString();
const weekday = now.toLocaleDateString(undefined, { weekday: "long" });
const weatherData = ref<any>(null);
const loading = ref(false);
const error = ref<string | null>(null);
onMounted(async () => {
  console.log("onMounted called - before try block")
  loading.value = true
  try {
    console.log("Entering try block")
    weatherData.value = await getDailyForecast({
      days: "7d",
      location: "Beijing",
      lang: "zh",
    })
    console.log("Weather data fetched successfully:", weatherData.value)
  } catch (err: any) {
    console.error("Error in onMounted:", err)
    error.value = err.message
  } finally {
    console.log("Finally block executed")
    loading.value = false
  }
})
</script>
