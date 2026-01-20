<template>
  <div v-if="player" class="space-y-6">

    <div class="flex items-center gap-4">
      <img
        :src="player.photo"
        class="w-20 h-20 rounded-full object-cover"
      />
      <div>
        <h1 class="text-2xl font-bold">{{ player.name }}</h1>
        <p class="text-gray-500">
          {{ player.team }} • {{ player.position }}
        </p>
      </div>
    </div>
    
    <div
      v-if="!hasStats"
      class="bg-yellow-50 border border-yellow-200 p-4 rounded"
    >
      ⚠️ Estatísticas ainda não disponíveis.<br />
      O campeonato não começou ou o mercado está fechado.
    </div>

    <div
      v-else
      class="grid grid-cols-2 md:grid-cols-4 gap-4"
    >
      <StatCard label="Jogos" :value="player.games" />
      <StatCard label="Gols" :value="player.goals" />
      <StatCard label="Assistências" :value="player.assists" />
      <StatCard label="Média" :value="player.average" />
    </div>

  </div>

  <div v-else class="text-center text-gray-500">
    Jogador não encontrado.
  </div>
</template>


<script setup>
import { useRoute } from 'vue-router'
import { onMounted, computed } from 'vue'
import { usePlayersStore } from '@/stores/players'

const route = useRoute()
const store = usePlayersStore()

onMounted(async () => {
  if (store.players.length === 0) {
    await store.loadPlayers()
  }
})

const player = computed(() =>
  store.getById(route.params.id)
)
</script>



