/**
 * Centralized query parameter names for all backend API requests.
 * Adjust these constants in ONE place if the backend expects different parameter names
 * (e.g., startDate/endDate instead of fromDate/toDate, or pageNumber/limit).
 */
export const API_PARAM_NAMES = {
  fromDate: 'fromDate',
  toDate: 'toDate',
  page: 'page',
  pageSize: 'pageSize',
  search: 'search',
  granularity: 'granularity',
} as const;

export interface DateRangeParams {
  fromDate: string;
  toDate: string;
}

export interface PaginationParams {
  page?: number;
  pageSize?: number;
  search?: string;
}

export function buildDateQueryParams(range?: DateRangeParams): Record<string, string> {
  if (!range) return {};
  return {
    [API_PARAM_NAMES.fromDate]: range.fromDate,
    [API_PARAM_NAMES.toDate]: range.toDate,
  };
}

export function buildReportQueryParams(
  range?: DateRangeParams,
  pagination?: PaginationParams,
  extra?: Record<string, string | number | boolean | undefined>
): Record<string, string | number | boolean> {
  const params: Record<string, string | number | boolean> = {
    ...buildDateQueryParams(range),
  };

  if (pagination?.page !== undefined) {
    params[API_PARAM_NAMES.page] = pagination.page;
  }
  if (pagination?.pageSize !== undefined) {
    params[API_PARAM_NAMES.pageSize] = pagination.pageSize;
  }
  if (pagination?.search) {
    params[API_PARAM_NAMES.search] = pagination.search;
  }
  if (extra) {
    for (const [k, v] of Object.entries(extra)) {
      if (v !== undefined) {
        params[k] = v;
      }
    }
  }
  return params;
}
