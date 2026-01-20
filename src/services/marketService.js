import api from './api'

export async function fetchMarketStatus() {
  const response = await api.get('/mercado/status')
  return response.data
}
