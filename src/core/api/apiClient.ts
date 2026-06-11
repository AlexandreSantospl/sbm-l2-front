import axios from 'axios'

export const apiBaseUrl =
  import.meta.env.VITE_API_URL ?? 'http://localhost:5133'

export const apiClient = axios.create({
  baseURL: apiBaseUrl,
})
