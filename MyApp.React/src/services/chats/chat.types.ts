// src/services/chats/chat.types.ts

import type { AuditFields } from '../api/types'

export interface ChatMessage extends AuditFields {
  id:         string
  chatId:     string
  senderId:   string
  senderName: string
  content:    string
  isRead:     boolean
}

export interface Chat extends AuditFields {
  id:           string
  participants: string[]
  lastMessage?: string
  lastMessageAt?: string
  unreadCount:  number
}

export interface SendMessageDto {
  content: string
}

export interface CreateChatDto {
  participantIds: string[]
}
