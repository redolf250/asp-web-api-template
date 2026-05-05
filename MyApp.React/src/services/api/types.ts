// src/services/api/types.ts
// Shared primitive types used across all service files.
// Domain-specific types live in each service's own *.types.ts file.

// ── Common query params ───────────────────────────────────────────────────────
export interface PaginationParams {
  page?:     number
  pageSize?: number
}

export interface SortParams {
  sortBy?:    string
  sortOrder?: 'asc' | 'desc'
}

export interface SearchParams {
  search?: string
}

export type ListParams = PaginationParams & SortParams & SearchParams

// ── Generic select option (used in dropdowns across the app) ─────────────────
export interface SelectOption {
  label: string
  value: string | number
}

// ── Audit fields every entity from BizBoard.EntityModels carries ─────────────
export interface AuditFields {
  createdAt:  string   // ISO 8601
  updatedAt:  string
  createdBy?: string
  updatedBy?: string
}