import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/api/queryKeys';
import { useGlobalDateRange } from '@/hooks/useGlobalDateRange';
import {
  fetchActiveCashiers,
  fetchAuthorRoyaltySummary,
  fetchCashierReport,
  fetchPaidSalary,
  fetchPendingSalary,
} from '@/api/modules/staff';

const REPORT_STALE_MS = 5 * 60 * 1000;

export function useAuthorRoyaltySummary(search?: string) {
  const range = useGlobalDateRange();
  return useQuery({
    queryKey: queryKeys.staff.authorRoyaltySummary(range, search),
    queryFn: () => fetchAuthorRoyaltySummary(range, search),
    staleTime: REPORT_STALE_MS,
    refetchOnWindowFocus: true,
  });
}

export function useActiveCashiers() {
  return useQuery({
    queryKey: queryKeys.staff.activeCashiers(),
    queryFn: fetchActiveCashiers,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: true,
  });
}

export function useCashierReport() {
  const range = useGlobalDateRange();
  return useQuery({
    queryKey: queryKeys.staff.cashierReport(range),
    queryFn: () => fetchCashierReport(range),
    staleTime: REPORT_STALE_MS,
    refetchOnWindowFocus: true,
  });
}

export function usePendingSalary() {
  const range = useGlobalDateRange();
  return useQuery({
    queryKey: queryKeys.staff.pendingSalary(range),
    queryFn: () => fetchPendingSalary(range),
    staleTime: REPORT_STALE_MS,
    refetchOnWindowFocus: true,
  });
}

export function usePaidSalary() {
  const range = useGlobalDateRange();
  return useQuery({
    queryKey: queryKeys.staff.paySalary(range),
    queryFn: () => fetchPaidSalary(range),
    staleTime: REPORT_STALE_MS,
    refetchOnWindowFocus: true,
  });
}
