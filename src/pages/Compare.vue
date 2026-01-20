<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-bold">Comparar Jogadores</h1>

    <div class="grid md:grid-cols-2 gap-6">
      <PlayerCard :player="playerA" />
      <PlayerCard :player="playerB" />
    </div>

    <div class="grid grid-cols-2 gap-4">
      <StatCard label="Média A" :value="playerA.average" />
      <StatCard label="Média B" :value="playerB.average" />
    </div>
  </div>
</template>

<script setup>
import PlayerCard from '@/components/PlayerCard.vue'
import StatCard from '@/components/StatCard.vue'

const playerA = {
  name: 'Pedro',
  team: 'FLA',
  position: 'ATA',
  average: 7.8,
  photo: 'https://via.placeholder.com/100'
}

const playerB = {
  name: 'Veiga',
  team: 'PAL',
  position: 'MEI',
  average: 7.2,
  photo: 'https://via.placeholder.com/100'
}
</script>
