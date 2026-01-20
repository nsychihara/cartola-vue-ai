<template>
  <nav class="bg-white shadow sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
      
      <router-link
        to="/"
        class="text-xl font-bold text-green-600"
      >
        🎩 Cartola Jêminai
      </router-link>

      <div class="flex gap-6">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/players">Jogadores</NavLink>
        <NavLink to="/compare">Comparar</NavLink>
      </div>
    </div>
  </nav>
</template>

<script setup>
import NavLink from '@/components/NavLink.vue'
</script>
