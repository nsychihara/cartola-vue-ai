<template>
  <div class="bg-gray-50 rounded-lg p-4 text-center">
    <p class="text-sm text-gray-500">{{ label }}</p>
    <p class="text-2xl font-bold">{{ value }}</p>
  </div>
</template>

<script setup>
defineProps({
  label: String,
  value: [String, Number]
})
</script>
