// src/services/users/user.service.ts
// Calls BizBoard.WebApi UsersController

import apiClient, { type ApiResponse, type PagedResult } from '../api/client'
import { ENDPOINTS } from '../api/endpoints'
import type {
  User,
  CreateUserDto,
  UpdateUserDto,
  InviteUserDto,
  UserListParams,
} from './user.types'

class UserService {

  async getAll(params?: UserListParams): Promise<ApiResponse<PagedResult<User>>> {
    const { data } = await apiClient.get<ApiResponse<PagedResult<User>>>(
      ENDPOINTS.USERS.BASE,
      { params }
    )
    return data
  }

  async getById(id: string): Promise<ApiResponse<User>> {
    const { data } = await apiClient.get<ApiResponse<User>>(ENDPOINTS.USERS.BY_ID(id))
    return data
  }

  async create(dto: CreateUserDto): Promise<ApiResponse<User>> {
    const { data } = await apiClient.post<ApiResponse<User>>(ENDPOINTS.USERS.BASE, dto)
    return data
  }

  async update(id: string, dto: UpdateUserDto): Promise<ApiResponse<User>> {
    const { data } = await apiClient.put<ApiResponse<User>>(ENDPOINTS.USERS.BY_ID(id), dto)
    return data
  }

  async delete(id: string): Promise<ApiResponse<void>> {
    const { data } = await apiClient.delete<ApiResponse<void>>(ENDPOINTS.USERS.BY_ID(id))
    return data
  }

  async bulkDelete(ids: string[]): Promise<ApiResponse<void>> {
    const { data } = await apiClient.post<ApiResponse<void>>(
      `${ENDPOINTS.USERS.BASE}/bulk-delete`,
      { ids }
    )
    return data
  }

  async invite(dto: InviteUserDto): Promise<ApiResponse<void>> {
    const { data } = await apiClient.post<ApiResponse<void>>(ENDPOINTS.USERS.INVITE, dto)
    return data
  }

  async activate(id: string): Promise<ApiResponse<User>> {
    const { data } = await apiClient.patch<ApiResponse<User>>(ENDPOINTS.USERS.ACTIVATE(id), {})
    return data
  }

  async deactivate(id: string): Promise<ApiResponse<User>> {
    const { data } = await apiClient.patch<ApiResponse<User>>(ENDPOINTS.USERS.DEACTIVATE(id), {})
    return data
  }
}

export const userService = new UserService()
export default userService