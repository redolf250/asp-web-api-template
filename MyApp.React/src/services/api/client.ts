// src/services/api/client.ts

import axios, { type AxiosInstance, type InternalAxiosRequestConfig, type AxiosError } from 'axios'

// Use HTTP port 5210
const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5210'
const TIMEOUT = 30000

export interface ApiError {
  message: string
  statusCode: number
  errors?: Record<string, string[]>
}

function createClient(): AxiosInstance {
  const client = axios.create({
    baseURL: BASE_URL,
    timeout: TIMEOUT,
    headers: { 'Content-Type': 'application/json' },
  })

  // Request interceptor
  client.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      const token = localStorage.getItem('bizboard_token')
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
      return config
    },
    (error) => Promise.reject(error)
  )

  // Response interceptor
  client.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      const apiError: ApiError = {
        message: (error.response?.data as { message?: string })?.message ?? error.message ?? 'An error occurred',
        statusCode: error.response?.status ?? 500,
      }
      
      if (error.response?.status === 401) {
        localStorage.removeItem('bizboard_token')
        localStorage.removeItem('bizboard_refresh_token')
        localStorage.removeItem('bizboard_user')
        window.location.href = '/sign-in'
      }
      
      return Promise.reject(apiError)
    }
  )

  return client
}

export const apiClient = createClient()
export default apiClient