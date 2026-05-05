// src/services/settings/settings.types.ts

export interface ProfileSettings {
  fullName:  string
  email:     string
  phone?:    string
  bio?:      string
  avatarUrl?: string
}

export interface AccountSettings {
  currentPassword: string
  newPassword:     string
  confirmPassword: string
}

export interface NotificationSettings {
  emailNotifications:   boolean
  pushNotifications:    boolean
  smsNotifications:     boolean
  marketingEmails:      boolean
  securityAlerts:       boolean
}

export interface AppearanceSettings {
  theme:    'light' | 'dark' | 'system'
  fontSize: 'sm' | 'md' | 'lg'
  radius:   number
}

export interface DisplaySettings {
  density:         'compact' | 'default' | 'comfortable'
  sidebarLayout:   'sidebar' | 'floating' | 'inset'
  contentLayout:   'compact' | 'default' | 'full'
}
