import { apiGet } from '@/api/client';
import { API_ENDPOINTS } from '@/api/endpoints';
import { buildDateQueryParams, buildReportQueryParams, DateRangeParams } from '@/api/params';
import {
  ActiveCashier,
  AuthorRoyaltySummary,
  CashierReportItem,
  normalizeActiveCashiers,
  normalizeAuthorRoyaltySummary,
  normalizeCashierReport,
  normalizeSalarySummary,
  SalarySummary,
} from '@/api/adapters/staff';

export async function fetchAuthorRoyaltySummary(
  range: DateRangeParams,
  search?: string
): Promise<AuthorRoyaltySummary> {
  const raw = await apiGet(
    API_ENDPOINTS.PRODUCT_AUTHOR_ROYALTY_SUMMARY,
    buildReportQueryParams(range, { search })
  );
  return normalizeAuthorRoyaltySummary(raw);
}

export async function fetchActiveCashiers(): Promise<ActiveCashier[]> {
  const raw = await apiGet(API_ENDPOINTS.REPORT_CASHIER_LOGS_ACTIVE);
  return normalizeActiveCashiers(raw);
}

export async function fetchCashierReport(range: DateRangeParams): Promise<CashierReportItem[]> {
  const raw = await apiGet(API_ENDPOINTS.REPORT_CASHIER_REPORT, buildDateQueryParams(range));
  return normalizeCashierReport(raw);
}

export async function fetchPendingSalary(range: DateRangeParams): Promise<SalarySummary> {
  const raw = await apiGet(
    API_ENDPOINTS.REPORT_EMPLOYEES_PENDING_SALARY,
    buildDateQueryParams(range)
  );
  return normalizeSalarySummary(raw, 'pending');
}

export async function fetchPaidSalary(range: DateRangeParams): Promise<SalarySummary> {
  const raw = await apiGet(API_ENDPOINTS.REPORT_EMPLOYEES_PAY_SALARY, buildDateQueryParams(range));
  return normalizeSalarySummary(raw, 'paid');
}
