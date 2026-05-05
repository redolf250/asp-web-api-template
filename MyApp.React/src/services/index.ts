// src/services/index.ts
// Barrel — import anything from '@/services' directly.

// ── API core ──────────────────────────────────────────────────────────────────
export { apiClient }                      from './api/client'
export type { ApiResponse, ApiError, PagedResult } from './api/client'
export { ENDPOINTS }                      from './api/endpoints'
export type { ListParams, PaginationParams, SortParams, SearchParams, AuditFields } from './api/types'

// ── Auth ──────────────────────────────────────────────────────────────────────
export { authService }                    from './auth/auth.service'
export type { LoginDto, RegisterDto, AuthUser, AuthTokens, AuthResponse } from './auth/auth.service'

// ── Users ─────────────────────────────────────────────────────────────────────
export { userService }                    from './users/user.service'
export type { User, CreateUserDto, UpdateUserDto, InviteUserDto, UserListParams } from './users/user.types'

// ── Tasks ─────────────────────────────────────────────────────────────────────
export { taskService }                    from './tasks/task.service'
export type { Task, CreateTaskDto, UpdateTaskDto, TaskListParams } from './tasks/task.types'

// ── Dashboard ─────────────────────────────────────────────────────────────────
export { dashboardService }               from './dashboard/dashboard.service'
export type { DashboardSummary, OverviewDataPoint, RecentSale } from './dashboard/dashboard.types'

// ── Settings ──────────────────────────────────────────────────────────────────
export { settingsService }                from './settings/settings.service'
export type { ProfileSettings, NotificationSettings, AppearanceSettings, DisplaySettings } from './settings/settings.types'

// ── Chats ─────────────────────────────────────────────────────────────────────
export { chatService }                    from './chats/chat.service'
export type { Chat, ChatMessage, SendMessageDto } from './chats/chat.types'
