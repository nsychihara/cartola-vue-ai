import { defineStore } from 'pinia'
import { fetchPlayers } from '@/services/playersService'
import { fetchMarketStatus } from '@/services/marketService'

export const usePlayersStore = defineStore('players', {
  state: () => ({
    players: [],
    round: null,
    marketOpen: false,
    loading: false,
    error: null
  }),

  actions: {
    async loadPlayers() {
      this.loading = true
      this.error = null

      try {
        const market = await fetchMarketStatus()

        this.round = market.rodada_atual
        this.marketOpen = market.status_mercado === 1

        const data = await fetchPlayers()

        this.players = data.atletas.map(a => ({
          id: a.atleta_id,
          name: a.apelido,
          team: a.clube_id,
          position: a.posicao_id,
          average: a.media_num ?? 0,
          games: a.jogos_num ?? 0,
          photo: a.foto?.replace('FORMATO', '140x140') || ''
        }))

      } catch (err) {
        this.error = 'Erro ao carregar dados do Cartola'
        console.error(err)
      } finally {
        this.loading = false
      }
    }
  }
})
