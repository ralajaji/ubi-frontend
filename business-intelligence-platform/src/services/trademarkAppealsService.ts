import { api } from '../lib/api';
import type { TrademarkAppealsStats, FilterParams, TrademarkAppealsResponse, AppealsQueryParams } from '../types/trademarkAppeals';

export const trademarkAppealsService = {
  getStats: async (params?: FilterParams): Promise<TrademarkAppealsStats> => {
    const queryParams = new URLSearchParams();
    if (params?.year) queryParams.append('year', params.year.toString());
    if (params?.quarter) queryParams.append('quarter', params.quarter.toString());
    
    const endpoint = `/trademark-appeals/stats${queryParams.toString() ? `?${queryParams}` : ''}`;
    return api.get<TrademarkAppealsStats>(endpoint);
  },

  getAppeals: async (params?: AppealsQueryParams): Promise<TrademarkAppealsResponse> => {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.dateFrom) queryParams.append('dateFrom', params.dateFrom);
    if (params?.dateTo) queryParams.append('dateTo', params.dateTo);
    if (params?.applicationNumber) queryParams.append('applicationNumber', params.applicationNumber);
    if (params?.status) queryParams.append('status', params.status);
    
    const endpoint = `/trademark-appeals${queryParams.toString() ? `?${queryParams}` : ''}`;
    return api.get<TrademarkAppealsResponse>(endpoint);
  },
};
