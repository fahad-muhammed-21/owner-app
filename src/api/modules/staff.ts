import { apiGet } from '@/api/client';
import { API_ENDPOINTS } from '@/api/endpoints';
import { buildDateQueryParams, DateRangeParams } from '@/api/params';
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
import {
  CodOrderItem,
  DeliveryBoyItem,
  EmployeeItem,
  EmployeeLeaveItem,
  normalizeCodOrders,
  normalizeDeliveryBoys,
  normalizeEmployeeLeaves,
  normalizeEmployees,
  normalizeProductFeedbacks,
  ProductFeedbackItem,
} from '@/api/adapters/extras';

export async function fetchAuthorRoyaltySummary(
  range: DateRangeParams
): Promise<AuthorRoyaltySummary> {
  const raw = await apiGet(
    API_ENDPOINTS.PRODUCT_AUTHOR_ROYALTY_SUMMARY,
    buildDateQueryParams(range)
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

export async function fetchEmployees(): Promise<EmployeeItem[]> {
  const raw = await apiGet(API_ENDPOINTS.HR_EMPLOYEES);
  return normalizeEmployees(raw);
}

export async function fetchEmployeeLeaves(): Promise<EmployeeLeaveItem[]> {
  const raw = await apiGet(API_ENDPOINTS.HR_EMPLOYEE_LEAVES);
  return normalizeEmployeeLeaves(raw);
}

export async function fetchDeliveryBoys(): Promise<DeliveryBoyItem[]> {
  const raw = await apiGet(API_ENDPOINTS.DELIVERY_BOYS);
  return normalizeDeliveryBoys(raw);
}

export async function fetchCodOrders(): Promise<CodOrderItem[]> {
  const raw = await apiGet(API_ENDPOINTS.DELIVERY_COD_ORDER);
  return normalizeCodOrders(raw);
}

export async function fetchProductFeedbacks(): Promise<ProductFeedbackItem[]> {
  const raw = await apiGet(API_ENDPOINTS.PRODUCT_FEEDBACKS);
  return normalizeProductFeedbacks(raw);
}
