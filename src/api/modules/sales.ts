import { apiGet } from '@/api/client';
import { API_ENDPOINTS } from '@/api/endpoints';
import { buildDateQueryParams, DateRangeParams } from '@/api/params';
import {
  DiscountReportItem,
  GroupWiseItem,
  normalizeDiscountReport,
  normalizeGroupWise,
  normalizeReturnsSummary,
  normalizeSettlements,
  normalizeTradeSummary,
  ReturnSummary,
  SettlementSlice,
  TradeSummary,
} from '@/api/adapters/sales';

export async function fetchSalesSummary(range: DateRangeParams): Promise<TradeSummary> {
  const raw = await apiGet(API_ENDPOINTS.REPORT_SALES_SUMMARY, buildDateQueryParams(range));
  return normalizeTradeSummary(raw);
}

export async function fetchSalesSettlement(range: DateRangeParams): Promise<SettlementSlice[]> {
  const raw = await apiGet(API_ENDPOINTS.REPORT_SALES_SETTLEMENT, buildDateQueryParams(range));
  return normalizeSettlements(raw);
}

export async function fetchPurchasesSummary(range: DateRangeParams): Promise<TradeSummary> {
  const raw = await apiGet(API_ENDPOINTS.REPORT_PURCHASES_SUMMARY, buildDateQueryParams(range));
  return normalizeTradeSummary(raw);
}

export async function fetchPurchasesSettlement(
  range: DateRangeParams
): Promise<SettlementSlice[]> {
  const raw = await apiGet(API_ENDPOINTS.REPORT_PURCHASES_SETTLEMENT, buildDateQueryParams(range));
  return normalizeSettlements(raw);
}

export async function fetchSaleReturnsSummary(range: DateRangeParams): Promise<ReturnSummary> {
  const raw = await apiGet(API_ENDPOINTS.REPORT_SALE_RETURNS_SUMMARY, buildDateQueryParams(range));
  return normalizeReturnsSummary(raw);
}

export async function fetchPurchaseReturnsSummary(
  range: DateRangeParams
): Promise<ReturnSummary> {
  const raw = await apiGet(
    API_ENDPOINTS.REPORT_PURCHASE_RETURNS_SUMMARY,
    buildDateQueryParams(range)
  );
  return normalizeReturnsSummary(raw);
}

export async function fetchGroupWiseSale(range: DateRangeParams): Promise<GroupWiseItem[]> {
  const raw = await apiGet(API_ENDPOINTS.REPORT_GROUP_WISE_SALE, buildDateQueryParams(range));
  return normalizeGroupWise(raw);
}

export async function fetchGroupWisePurchase(range: DateRangeParams): Promise<GroupWiseItem[]> {
  const raw = await apiGet(API_ENDPOINTS.REPORT_GROUP_WISE_PURCHASE, buildDateQueryParams(range));
  return normalizeGroupWise(raw);
}

export async function fetchDiscountsReport(range: DateRangeParams): Promise<DiscountReportItem[]> {
  const raw = await apiGet(API_ENDPOINTS.REPORT_DISCOUNTS, buildDateQueryParams(range));
  return normalizeDiscountReport(raw);
}
