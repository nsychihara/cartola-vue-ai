import api from './api'

export async function fetchPlayers() {
  const response = await api.get('/atletas/mercado')
  
  return response.data
}
