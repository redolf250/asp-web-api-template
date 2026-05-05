// src/services/dashboard/dashboard.service.ts
// Calls BizBoard.WebApi DashboardController

import apiClient, { type ApiResponse } from '../api/client'
import { ENDPOINTS } from '../api/endpoints'
import type {
  DashboardSummary,
  OverviewDataPoint,
  RecentSale,
  AnalyticsParams,
} from './dashboard.types'

class DashboardService {

  async getSummary(): Promise<ApiResponse<DashboardSummary>> {
    const { data } = await apiClient.get<ApiResponse<DashboardSummary>>(
      ENDPOINTS.DASHBOARD.SUMMARY
    )
    return data
  }

  async getOverview(params?: AnalyticsParams): Promise<ApiResponse<OverviewDataPoint[]>> {
    const { data } = await apiClient.get<ApiResponse<OverviewDataPoint[]>>(
      ENDPOINTS.DASHBOARD.OVERVIEW,
      { params }
    )
    return data
  }

  async getRecentSales(): Promise<ApiResponse<RecentSale[]>> {
    const { data } = await apiClient.get<ApiResponse<RecentSale[]>>(
      ENDPOINTS.DASHBOARD.RECENT_SALES
    )
    return data
  }

  async getAnalytics(params?: AnalyticsParams): Promise<ApiResponse<unknown>> {
    const { data } = await apiClient.get<ApiResponse<unknown>>(
      ENDPOINTS.DASHBOARD.ANALYTICS,
      { params }
    )
    return data
  }
}

export const dashboardService = new DashboardService()
export default dashboardService