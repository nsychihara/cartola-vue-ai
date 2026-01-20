<template>
  <input
    v-model="model"
    type="text"
    placeholder="Buscar jogador..."
    class="w-full p-2 border rounded-lg"
  />
</template>

<script setup>
const model = defineModel()
</script>
