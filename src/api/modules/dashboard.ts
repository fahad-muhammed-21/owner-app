import { apiGet } from '@/api/client';
import { API_ENDPOINTS } from '@/api/endpoints';
import { API_PARAM_NAMES, buildDateQueryParams, buildReportQueryParams, DateRangeParams } from '@/api/params';
import {
  BestSellingProduct,
  KpiMetric,
  normalizeBestSellingProducts,
  normalizeKpiMetric,
  normalizeRecentTransactions,
  normalizeSaleOverview,
  RecentTransaction,
  SaleOverviewPoint,
} from '@/api/adapters/dashboard';

export type OverviewGranularity = 'daily' | 'weekly' | 'monthly';

export async function fetchDashboardRevenue(range: DateRangeParams): Promise<KpiMetric> {
  const raw = await apiGet(API_ENDPOINTS.DASHBOARD_REVENUE, buildDateQueryParams(range));
  return normalizeKpiMetric(raw, ['revenue', 'totalRevenue']);
}

export async function fetchDashboardSaleOverview(
  range: DateRangeParams,
  granularity: OverviewGranularity
): Promise<SaleOverviewPoint[]> {
  const raw = await apiGet(
    API_ENDPOINTS.DASHBOARD_SALE_OVERVIEW,
    buildReportQueryParams(range, undefined, { [API_PARAM_NAMES.granularity]: granularity })
  );
  return normalizeSaleOverview(raw);
}

export async function fetchDashboardTotalSales(range: DateRangeParams): Promise<KpiMetric> {
  const raw = await apiGet(API_ENDPOINTS.DASHBOARD_TOTAL_SALES, buildDateQueryParams(range));
  return normalizeKpiMetric(raw, ['totalSales', 'sales']);
}

export async function fetchDashboardTotalPurchases(range: DateRangeParams): Promise<KpiMetric> {
  const raw = await apiGet(API_ENDPOINTS.DASHBOARD_TOTAL_PURCHASES, buildDateQueryParams(range));
  return normalizeKpiMetric(raw, ['totalPurchases', 'purchases']);
}

export async function fetchDashboardCustomerCount(range: DateRangeParams): Promise<KpiMetric> {
  const raw = await apiGet(API_ENDPOINTS.DASHBOARD_CUSTOMER_COUNT, buildDateQueryParams(range));
  return normalizeKpiMetric(raw, ['customerCount', 'totalCustomers', 'count']);
}

export async function fetchDashboardNewCustomerCount(range: DateRangeParams): Promise<KpiMetric> {
  const raw = await apiGet(API_ENDPOINTS.DASHBOARD_NEW_CUSTOMER_COUNT, buildDateQueryParams(range));
  return normalizeKpiMetric(raw, ['newCustomerCount', 'newCustomers', 'count']);
}

export async function fetchBestSellingProducts(
  range: DateRangeParams
): Promise<BestSellingProduct[]> {
  const raw = await apiGet(
    API_ENDPOINTS.DASHBOARD_BEST_SELLING_PRODUCTS,
    buildDateQueryParams(range)
  );
  return normalizeBestSellingProducts(raw);
}

export async function fetchRecentSales(range: DateRangeParams): Promise<RecentTransaction[]> {
  const raw = await apiGet(API_ENDPOINTS.DASHBOARD_RECENT_SALES, buildDateQueryParams(range));
  return normalizeRecentTransactions(raw, 'sale');
}

export async function fetchRecentPurchases(range: DateRangeParams): Promise<RecentTransaction[]> {
  const raw = await apiGet(API_ENDPOINTS.DASHBOARD_RECENT_PURCHASES, buildDateQueryParams(range));
  return normalizeRecentTransactions(raw, 'purchase');
}
