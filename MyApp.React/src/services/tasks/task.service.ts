// src/services/tasks/task.service.ts
// Calls BizBoard.WebApi TasksController

import apiClient, { type ApiResponse, type PagedResult } from '../api/client'
import { ENDPOINTS } from '../api/endpoints'
import type {
  Task,
  CreateTaskDto,
  UpdateTaskDto,
  TaskListParams,
  BulkDeleteTasksDto,
} from './task.types'

class TaskService {

  async getAll(params?: TaskListParams): Promise<ApiResponse<PagedResult<Task>>> {
    const { data } = await apiClient.get<ApiResponse<PagedResult<Task>>>(
      ENDPOINTS.TASKS.BASE,
      { params }
    )
    return data
  }

  async getById(id: string): Promise<ApiResponse<Task>> {
    const { data } = await apiClient.get<ApiResponse<Task>>(ENDPOINTS.TASKS.BY_ID(id))
    return data
  }

  async create(dto: CreateTaskDto): Promise<ApiResponse<Task>> {
    const { data } = await apiClient.post<ApiResponse<Task>>(ENDPOINTS.TASKS.BASE, dto)
    return data
  }

  async update(id: string, dto: UpdateTaskDto): Promise<ApiResponse<Task>> {
    const { data } = await apiClient.put<ApiResponse<Task>>(ENDPOINTS.TASKS.BY_ID(id), dto)
    return data
  }

  async patch(id: string, dto: Partial<UpdateTaskDto>): Promise<ApiResponse<Task>> {
    const { data } = await apiClient.patch<ApiResponse<Task>>(ENDPOINTS.TASKS.BY_ID(id), dto)
    return data
  }

  async delete(id: string): Promise<ApiResponse<void>> {
    const { data } = await apiClient.delete<ApiResponse<void>>(ENDPOINTS.TASKS.BY_ID(id))
    return data
  }

  async bulkDelete(dto: BulkDeleteTasksDto): Promise<ApiResponse<void>> {
    const { data } = await apiClient.post<ApiResponse<void>>(ENDPOINTS.TASKS.BULK_DELETE, dto)
    return data
  }

  async import(file: File): Promise<ApiResponse<{ imported: number; failed: number }>> {
    const form = new FormData()
    form.append('file', file)
    const { data } = await apiClient.post<ApiResponse<{ imported: number; failed: number }>>(
      ENDPOINTS.TASKS.IMPORT,
      form,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    )
    return data
  }
}

export const taskService = new TaskService()
export default taskService