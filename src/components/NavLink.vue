<template>
  <router-link
    :to="to"
    class="px-3 py-2 text-sm font-medium text-gray-600 hover:text-green-600 transition"
    :class="{
      'text-green-600 border-b-2 border-green-600': isActive
    }"
  >
    <slot />
  </router-link>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { computed } from 'vue'

const props = defineProps({
  to: {
    type: String,
    required: true
  }
})

const route = useRoute()

const isActive = computed(() => route.path === props.to)
</script>
