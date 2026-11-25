import { apiGet } from '@/api/client';
import { API_ENDPOINTS } from '@/api/endpoints';
import { buildDateQueryParams, buildReportQueryParams, DateRangeParams } from '@/api/params';
import {
  BatchExpiryAlert,
  CurrentStocksResponse,
  normalizeBatchExpired,
  normalizeCurrentStocks,
  normalizeProductRankings,
  normalizeStockValues,
  ProductRankingItem,
  StockValuation,
} from '@/api/adapters/inventory';

export async function fetchCurrentStocks(params: {
  page: number;
  pageSize: number;
  search?: string;
  sort?: string;
}): Promise<CurrentStocksResponse> {
  const raw = await apiGet(
    API_ENDPOINTS.REPORT_CURRENT_STOCKS,
    buildReportQueryParams(undefined, {
      page: params.page,
      pageSize: params.pageSize,
      search: params.search,
    }, { sort: params.sort })
  );
  return normalizeCurrentStocks(raw, params.page, params.pageSize);
}

export async function fetchStockValues(range: DateRangeParams): Promise<StockValuation> {
  const raw = await apiGet(API_ENDPOINTS.REPORT_STOCK_VALUES, buildDateQueryParams(range));
  return normalizeStockValues(raw);
}

export async function fetchProductRankings(range: DateRangeParams): Promise<ProductRankingItem[]> {
  const raw = await apiGet(API_ENDPOINTS.REPORT_PRODUCT_RANKINGS, buildDateQueryParams(range));
  return normalizeProductRankings(raw);
}

export async function fetchProductRevenueRankings(
  range: DateRangeParams
): Promise<ProductRankingItem[]> {
  const raw = await apiGet(
    API_ENDPOINTS.REPORT_PRODUCT_REVENUE_RANKINGS,
    buildDateQueryParams(range)
  );
  return normalizeProductRankings(raw);
}

export async function fetchBatchExpired(range: DateRangeParams): Promise<BatchExpiryAlert[]> {
  const raw = await apiGet(API_ENDPOINTS.REPORT_BATCH_EXPIRED, buildDateQueryParams(range));
  return normalizeBatchExpired(raw);
}
