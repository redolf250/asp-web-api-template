// src/services/users/user.types.ts
// Mirrors BizBoard.EntityModels User entity + BizBoard.Services DTOs

import type { AuditFields, ListParams } from '../api/types'

export type UserRole   = 'Admin' | 'Manager' | 'Staff' | 'Viewer'
export type UserStatus = 'Active' | 'Inactive' | 'Pending'

// ── Entity (mirrors BizBoard.EntityModels.User) ───────────────────────────────
export interface User extends AuditFields {
  id:        string
  email:     string
  fullName:  string
  role:      UserRole
  status:    UserStatus
  avatarUrl?: string
  phone?:    string
  branch?:   string
}

// ── DTOs (mirrors BizBoard.Services input/output models) ─────────────────────
export interface CreateUserDto {
  email:    string
  fullName: string
  role:     UserRole
  phone?:   string
  branch?:  string
}

export interface UpdateUserDto {
  fullName?: string
  role?:     UserRole
  phone?:    string
  branch?:   string
}

export interface InviteUserDto {
  email:  string
  role:   UserRole
  branch?: string
}

export interface UserListParams extends ListParams {
  role?:   UserRole
  status?: UserStatus
  branch?: string
}
