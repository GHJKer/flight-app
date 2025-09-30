import axios from 'axios'
import type { AxiosInstance } from 'axios'
import type { AuthTokenRequest, AuthTokenResponse } from '../types/auth'

interface checkTokenResponse {
  type: string;
  username: string;
  application_name: string;
  client_id: string;
  token_type: string;
  access_token: string;
  expires_in: number,
  state: string;
  scope: string;
}

export class AuthService {
  private api: AxiosInstance
  private readonly clientId = 'TCrh8LbUqxwP1M7BHU2AqUPkzalXh60z'
  private readonly clientSecret = 'P71ou2QfxtZnjCRE'

  private token: string | null = null
  private expiresAt: number | null = null

  constructor() {
    this.api = axios.create({
      baseURL: 'https://test.api.amadeus.com/v1',
      timeout: 10000,
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    })

    this.loadTokenFromStorage()
  }

  /**
   * Загрузка токена из localStorage
   */
  private loadTokenFromStorage() {
    try {
      const stored = localStorage.getItem('amadeus_token')
      if (stored) {
        const { token, expiresAt } = JSON.parse(stored)
        this.token = token
        this.expiresAt = expiresAt
      }
    } catch (error) {
      console.error('Failed to load token from storage:', error)
      this.clearToken()
    }
  }

  /**
   * Сохранение токена в localStorage
   */
  private saveTokenToStorage() {
    if (this.token && this.expiresAt) {
      localStorage.setItem('amadeus_token', JSON.stringify({
        token: this.token,
        expiresAt: this.expiresAt
      }))
    }
  }

  /**
   * Очистка токена
   */
  private clearToken() {
    this.token = null
    this.expiresAt = null
    localStorage.removeItem('amadeus_token')
  }

  /**
   * Проверка статуса токена через API
   */
  private async checkTokenStatus(token: string): Promise<boolean> {
    try {
      const response  = await axios.get<checkTokenResponse>(
        `https://test.api.amadeus.com/v1/security/oauth2/token/${token}`,
        { timeout: 5000 }
      )
      return response.data.state === 'approved'
    } catch (error) {
      return false
    }
  }

  /**
   * Получение нового токена
   */
  private async requestNewToken(): Promise<void> {
    const requestData: AuthTokenRequest = {
      grant_type: 'client_credentials',
      client_id: this.clientId,
      client_secret: this.clientSecret,
    }

    const formData = new URLSearchParams()
    Object.entries(requestData).forEach(([key, value]) => {
      formData.append(key, value)
    })

    const response = await this.api.post<AuthTokenResponse>('/security/oauth2/token', formData)

    this.token = response.data.access_token
    this.expiresAt = Date.now() + (response.data.expires_in * 1000)
    this.saveTokenToStorage()
  }

  /**
   * Получение действующего токена (основной публичный метод)
   */
  async getValidToken(): Promise<string> {
    // Если токена нет, получаем новый
    if (!this.token) {
      await this.requestNewToken()
      return this.token!
    }

    // Проверяем статус существующего токена
    const isValid = await this.checkTokenStatus(this.token)

    if (!isValid) {
      // Токен недействителен, получаем новый
      await this.requestNewToken()
    }

    return this.token!
  }

  /**
   * Очистка авторизации (logout)
   */
  logout(): void {
    this.clearToken()
  }
}

export const authService = new AuthService()
