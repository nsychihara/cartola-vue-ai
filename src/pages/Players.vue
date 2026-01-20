<template>
  <div class="space-y-4">
    <h1 class="text-2xl font-bold">Jogadores</h1>

    <SearchBar v-model="search" />

    <div class="grid md:grid-cols-4 gap-4">
      <PlayerCard
        v-for="p in filteredPlayers"
        :key="p.id"
        :player="p"
        @select="goToPlayer"
      />
    </div>
  </div>

  <div v-if="store.loading" class="text-center py-10">
    Carregando jogadores...
  </div>

  <div v-else-if="store.error" class="text-red-500">
    {{ store.error }}
  </div>
</template>

<script setup>
import { onMounted, computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { usePlayersStore } from '@/stores/players'

import PlayerCard from '@/components/PlayerCard.vue'
import SearchBar from '@/components/SearchBar.vue'

const router = useRouter()
const store = usePlayersStore()
const search = ref('')

onMounted(() => {
  if (!store.players.length) {
    store.loadPlayers()
  }
})

const filteredPlayers = computed(() =>
  store.players.filter(p =>
    p.name.toLowerCase().includes(search.value.toLowerCase())
  )
)

function goToPlayer(id) {
  router.push(`/players/${id}`)
}
</script>


