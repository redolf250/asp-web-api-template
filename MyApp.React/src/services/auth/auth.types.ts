// src/services/auth/auth.types.ts

export interface LoginDto {
  email: string
  password: string
}

// This matches what the backend actually returns
export interface AccessTokenModel {
  accessToken: string
  refreshToken: string
  tokenType: string
  userId: string
  userName: string
  roles: string[]
  expireTimeStamp: number
}

export interface RegisterDto {
  email: string
  password: string
  confirmPassword: string
}

export interface ForgotPasswordDto {
  email: string
}

export interface ResetPasswordDto {
  email: string
  token: string
  newPassword: string
  confirmPassword: string
}