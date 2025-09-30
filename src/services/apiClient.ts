import axios from 'axios'
import type { AxiosInstance, AxiosError } from 'axios'
import { authService } from './authService'

export class ApiClient {
  private api: AxiosInstance

  constructor() {
    this.api = axios.create({
      baseURL: 'https://test.api.amadeus.com',
      timeout: 70000,
      headers: {
        'Content-Type': 'application/json',
      },
    })

    this.setupInterceptors()
  }

  private setupInterceptors() {
    // Перехватчик запросов - автоматически добавляем действующий токен
    this.api.interceptors.request.use(
      async (config) => {
        try {
          const token = await authService.getValidToken()
          config.headers.Authorization = `Bearer ${token}`
          return config
        } catch (error) {
          console.error('Failed to get valid token:', error)
          return Promise.reject(error)
        }
      },
      (error) => Promise.reject(error)
    )

    // Перехватчик ответов - базовая обработка ошибок
    this.api.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          // Токен недействителен, очищаем
          authService.logout()
        }
        return Promise.reject(error)
      }
    )
  }

  // Простые методы для HTTP запросов
  async get<T>(url: string, config?: any): Promise<T> {
    const response = await this.api.get(url, config)
    return response.data
  }

  async post<T>(url: string, data?: any, config?: any): Promise<T> {
    const response = await this.api.post(url, data, config)
    return response.data
  }

  async put<T>(url: string, data?: any, config?: any): Promise<T> {
    const response = await this.api.put(url, data, config)
    return response.data
  }

  async delete<T>(url: string, config?: any): Promise<T> {
    const response = await this.api.delete(url, config)
    return response.data
  }
}

export const apiClient = new ApiClient()
