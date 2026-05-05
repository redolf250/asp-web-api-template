// src/services/settings/settings.service.ts
// Calls BizBoard.WebApi SettingsController

import apiClient, { type ApiResponse } from '../api/client'
import { ENDPOINTS } from '../api/endpoints'
import type {
  ProfileSettings,
  AccountSettings,
  NotificationSettings,
  AppearanceSettings,
  DisplaySettings,
} from './settings.types'

class SettingsService {

  // ── Profile ────────────────────────────────────────────────────────────────
  async getProfile(): Promise<ApiResponse<ProfileSettings>> {
    const { data } = await apiClient.get<ApiResponse<ProfileSettings>>(
      ENDPOINTS.SETTINGS.PROFILE
    )
    return data
  }

  async updateProfile(dto: Partial<ProfileSettings>): Promise<ApiResponse<ProfileSettings>> {
    const { data } = await apiClient.put<ApiResponse<ProfileSettings>>(
      ENDPOINTS.SETTINGS.PROFILE,
      dto
    )
    return data
  }

  async uploadAvatar(file: File): Promise<ApiResponse<{ avatarUrl: string }>> {
    const form = new FormData()
    form.append('avatar', file)
    const { data } = await apiClient.post<ApiResponse<{ avatarUrl: string }>>(
      `${ENDPOINTS.SETTINGS.PROFILE}/avatar`,
      form,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    )
    return data
  }

  // ── Account (password change) ──────────────────────────────────────────────
  async updateAccount(dto: AccountSettings): Promise<ApiResponse<void>> {
    const { data } = await apiClient.put<ApiResponse<void>>(
      ENDPOINTS.SETTINGS.ACCOUNT,
      dto
    )
    return data
  }

  // ── Notifications ──────────────────────────────────────────────────────────
  async getNotifications(): Promise<ApiResponse<NotificationSettings>> {
    const { data } = await apiClient.get<ApiResponse<NotificationSettings>>(
      ENDPOINTS.SETTINGS.NOTIFICATIONS
    )
    return data
  }

  async updateNotifications(dto: Partial<NotificationSettings>): Promise<ApiResponse<NotificationSettings>> {
    const { data } = await apiClient.put<ApiResponse<NotificationSettings>>(
      ENDPOINTS.SETTINGS.NOTIFICATIONS,
      dto
    )
    return data
  }

  // ── Appearance ─────────────────────────────────────────────────────────────
  async getAppearance(): Promise<ApiResponse<AppearanceSettings>> {
    const { data } = await apiClient.get<ApiResponse<AppearanceSettings>>(
      ENDPOINTS.SETTINGS.APPEARANCE
    )
    return data
  }

  async updateAppearance(dto: Partial<AppearanceSettings>): Promise<ApiResponse<AppearanceSettings>> {
    const { data } = await apiClient.put<ApiResponse<AppearanceSettings>>(
      ENDPOINTS.SETTINGS.APPEARANCE,
      dto
    )
    return data
  }

  // ── Display ────────────────────────────────────────────────────────────────
  async getDisplay(): Promise<ApiResponse<DisplaySettings>> {
    const { data } = await apiClient.get<ApiResponse<DisplaySettings>>(
      ENDPOINTS.SETTINGS.DISPLAY
    )
    return data
  }

  async updateDisplay(dto: Partial<DisplaySettings>): Promise<ApiResponse<DisplaySettings>> {
    const { data } = await apiClient.put<ApiResponse<DisplaySettings>>(
      ENDPOINTS.SETTINGS.DISPLAY,
      dto
    )
    return data
  }
}

export const settingsService = new SettingsService()
export default settingsService