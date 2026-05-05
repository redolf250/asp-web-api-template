// src/services/auth/auth.service.ts

import apiClient from '../api/client'
import { ENDPOINTS } from '../api/endpoints'
import { useAuthStore } from '@/stores/auth-store'

// Export DTOs
export interface LoginDto {
  email: string
  password: string
}

export interface RegisterDto {
  email: string
  password: string
  confirmPassword: string
}

export interface AccessTokenModel {
  accessToken: string
  refreshToken: string
  tokenType: string
  userId: string
  userName: string
  roles: string[]
  expireTimeStamp: number
}

// Convert backend user to AuthUser format expected by store
function convertToAuthUser(data: AccessTokenModel) {
  return {
    id: data.userId,
    email: data.userName,
    fullName: data.userName,
    role: data.roles?.length > 0 ? data.roles[0] : 'user',
  }
}

class AuthService {
  async login(dto: LoginDto): Promise<AccessTokenModel> {
    const response = await apiClient.post<AccessTokenModel>(
      ENDPOINTS.AUTH.LOGIN,
      dto
    )
    
    const data = response.data
    
    if (data.accessToken) {
      const authUser = convertToAuthUser(data)
      useAuthStore.getState().auth.setAccessToken(data.accessToken)
      useAuthStore.getState().auth.setUser(authUser)
      
      localStorage.setItem('bizboard_token', data.accessToken)
      localStorage.setItem('bizboard_refresh_token', data.refreshToken)
      localStorage.setItem('bizboard_user', JSON.stringify(authUser))
    }
    
    return data
  }

  async register(dto: RegisterDto): Promise<AccessTokenModel> {
    const response = await apiClient.post<AccessTokenModel>(
      ENDPOINTS.AUTH.REGISTER,
      dto
    )
    return response.data
  }

  async logout(): Promise<void> {
    try {
      const refreshToken = localStorage.getItem('bizboard_refresh_token')
      if (refreshToken) {
        await apiClient.post(ENDPOINTS.AUTH.LOGOUT, { refreshToken })
      }
    } catch {
      // Ignore logout errors
    } finally {
      localStorage.removeItem('bizboard_token')
      localStorage.removeItem('bizboard_refresh_token')
      localStorage.removeItem('bizboard_user')
      useAuthStore.getState().auth.reset()
    }
  }

  async refreshToken(): Promise<AccessTokenModel | null> {
    const refreshToken = localStorage.getItem('bizboard_refresh_token')
    if (!refreshToken) return null
    
    const accessToken = localStorage.getItem('bizboard_token')
    
    const response = await apiClient.post<AccessTokenModel>(
      ENDPOINTS.AUTH.REFRESH,
      { accessToken, refreshToken }
    )
    
    const data = response.data
    
    if (data.accessToken) {
      localStorage.setItem('bizboard_token', data.accessToken)
      localStorage.setItem('bizboard_refresh_token', data.refreshToken)
      useAuthStore.getState().auth.setAccessToken(data.accessToken)
    }
    
    return data
  }

  async forgotPassword(dto: ForgotPasswordDto): Promise<void> {
    await apiClient.post(ENDPOINTS.AUTH.FORGOT_PASSWORD, dto)
  }

  async resetPassword(dto: ResetPasswordDto): Promise<void> {
    await apiClient.post(ENDPOINTS.AUTH.RESET_PASSWORD, dto)
  }

  isAuthenticated(): boolean {
    const token = localStorage.getItem('bizboard_token')
    return !!token
  }

  getUser() {
    const userStr = localStorage.getItem('bizboard_user')
    if (!userStr) return null
    try {
      return JSON.parse(userStr)
    } catch {
      return null
    }
  }

  getToken(): string | null {
    return localStorage.getItem('bizboard_token')
  }
}

// Add missing DTOs
export interface ForgotPasswordDto {
  email: string
}

export interface ResetPasswordDto {
  email: string
  token: string
  newPassword: string
  confirmPassword: string
}

export const authService = new AuthService()
export default authService