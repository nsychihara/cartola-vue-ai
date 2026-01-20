import axios from 'axios'

const api = axios.create({
  baseURL: 'https://api.cartola.globo.com',
  timeout: 10000
})

export default api
