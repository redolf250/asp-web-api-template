// src/services/dashboard/dashboard.types.ts
// Mirrors BizBoard.Services dashboard output models

export interface DashboardSummary {
  totalRevenue:       number
  revenueChange:      number   // % vs last period
  totalSubscriptions: number
  subscriptionChange: number
  totalSales:         number
  salesChange:        number
  activeNow:          number
  activeNowChange:    number
}

export interface OverviewDataPoint {
  month:   string   // e.g. "Jan", "Feb"
  revenue: number
}

export interface RecentSale {
  id:        string
  name:      string
  email:     string
  amount:    number
  avatarUrl?: string
}

export interface AnalyticsParams {
  from?: string   // ISO date
  to?:   string
}
