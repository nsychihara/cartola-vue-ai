import { createRouter, createWebHistory } from 'vue-router'

import Home from '@/pages/Home.vue'
import Players from '@/pages/Players.vue'
import PlayerDetails from '@/pages/PlayerDetails.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/players', component: Players },
  {
    path: '/players/:id',
    component: PlayerDetails,
    props: true
  }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
