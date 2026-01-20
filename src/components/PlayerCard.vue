<template>
  <div
    class="bg-white rounded-xl shadow p-4 hover:shadow-lg cursor-pointer transition"
    @click="$emit('select', player.id)"
  >
    <div class="flex items-center gap-4">
      <img
        :src="player.photo"
        class="w-14 h-14 rounded-full object-cover"
      />
      <div>
        <h3 class="font-semibold">{{ player.name }}</h3>
        <p class="text-sm text-gray-500">
          {{ player.team }} • {{ player.position }}
        </p>
      </div>
    </div>

    <div class="flex justify-between mt-4 text-sm">
      <span>Média</span>
      <span class="font-bold">{{ player.average }}</span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  player: Object
})
</script>
