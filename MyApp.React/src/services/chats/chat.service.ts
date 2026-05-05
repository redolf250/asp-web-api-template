// src/services/chats/chat.service.ts
// Calls BizBoard.WebApi ChatsController

import apiClient, { type ApiResponse, type PagedResult } from '../api/client'
import { ENDPOINTS } from '../api/endpoints'
import type {
  Chat,
  ChatMessage,
  SendMessageDto,
  CreateChatDto,
} from './chat.types'

class ChatService {

  async getAll(): Promise<ApiResponse<Chat[]>> {
    const { data } = await apiClient.get<ApiResponse<Chat[]>>(ENDPOINTS.CHATS.BASE)
    return data
  }

  async getById(id: string): Promise<ApiResponse<Chat>> {
    const { data } = await apiClient.get<ApiResponse<Chat>>(ENDPOINTS.CHATS.BY_ID(id))
    return data
  }

  async create(dto: CreateChatDto): Promise<ApiResponse<Chat>> {
    const { data } = await apiClient.post<ApiResponse<Chat>>(ENDPOINTS.CHATS.BASE, dto)
    return data
  }

  async getMessages(
    chatId: string,
    params?: { page?: number; pageSize?: number }
  ): Promise<ApiResponse<PagedResult<ChatMessage>>> {
    const { data } = await apiClient.get<ApiResponse<PagedResult<ChatMessage>>>(
      ENDPOINTS.CHATS.MESSAGES(chatId),
      { params }
    )
    return data
  }

  async sendMessage(chatId: string, dto: SendMessageDto): Promise<ApiResponse<ChatMessage>> {
    const { data } = await apiClient.post<ApiResponse<ChatMessage>>(
      ENDPOINTS.CHATS.MESSAGES(chatId),
      dto
    )
    return data
  }

  async delete(id: string): Promise<ApiResponse<void>> {
    const { data } = await apiClient.delete<ApiResponse<void>>(ENDPOINTS.CHATS.BY_ID(id))
    return data
  }
}

export const chatService = new ChatService()
export default chatService