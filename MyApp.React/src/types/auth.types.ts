// src/types/auth.types.ts
// Shared authentication types used across the application

export interface AuthUser {
  id: string
  email: string
  fullName: string
  role: string
  avatarUrl?: string
  // For backward compatibility with existing store
  accountNo?: string
  exp?: number
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
  expiresIn: number
}

export interface AuthResponse {
  user: AuthUser
  tokens: AuthTokens
}

export interface LoginDto {
  email: string
  password: string
}

export interface RegisterDto {
  email: string
  password: string
  confirmPassword: string
  fullName?: string
}

export interface ForgotPasswordDto {
  email: string
}

export interface ResetPasswordDto {
  token: string
  email: string
  newPassword: string
  confirmPassword: string
}

export interface VerifyOtpDto {
  email: string
  otp: string
}
