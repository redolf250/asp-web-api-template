// src/services/tasks/task.types.ts
// Mirrors BizBoard.EntityModels Task entity + BizBoard.Services DTOs

import type { AuditFields, ListParams } from '../api/types'

export type TaskStatus   = 'Todo' | 'InProgress' | 'Done' | 'Cancelled'
export type TaskPriority = 'Low' | 'Medium' | 'High' | 'Critical'
export type TaskLabel    = 'Bug' | 'Feature' | 'Improvement' | 'Documentation'

// ── Entity ────────────────────────────────────────────────────────────────────
export interface Task extends AuditFields {
  id:          string
  title:       string
  description?: string
  status:      TaskStatus
  priority:    TaskPriority
  label:       TaskLabel
  assigneeId?:  string
  assigneeName?: string
  dueDate?:    string   // ISO 8601
}

// ── DTOs ──────────────────────────────────────────────────────────────────────
export interface CreateTaskDto {
  title:        string
  description?: string
  status:       TaskStatus
  priority:     TaskPriority
  label:        TaskLabel
  assigneeId?:  string
  dueDate?:     string
}

// Fix: Use type alias instead of empty interface
export type UpdateTaskDto = Partial<CreateTaskDto>

export interface TaskListParams extends ListParams {
  status?:   TaskStatus
  priority?: TaskPriority
  label?:    TaskLabel
  assigneeId?: string
}

export interface BulkDeleteTasksDto {
  ids: string[]
}

export interface ImportTasksDto {
  file: File
}