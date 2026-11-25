import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/api/queryKeys';
import { useGlobalDateRange } from '@/hooks/useGlobalDateRange';
import {
  fetchBalanceSheet,
  fetchBankFlow,
  fetchCashFlow,
  fetchLedgerPostings,
  fetchSundryDebtors,
  fetchTradingPnL,
  fetchTrialBalance,
} from '@/api/modules/financials';

const REPORT_STALE_MS = 5 * 60 * 1000;

export function useTradingPnL(enabled = true) {
  const range = useGlobalDateRange();
  return useQuery({
    queryKey: queryKeys.financials.tradingPnL(range),
    queryFn: () => fetchTradingPnL(range),
    staleTime: REPORT_STALE_MS,
    refetchOnWindowFocus: true,
    enabled,
  });
}

export function useBalanceSheet(enabled = true) {
  const range = useGlobalDateRange();
  return useQuery({
    queryKey: queryKeys.financials.balanceSheet(range),
    queryFn: () => fetchBalanceSheet(range),
    staleTime: REPORT_STALE_MS,
    refetchOnWindowFocus: true,
    enabled,
  });
}

export function useTrialBalance(enabled = true) {
  const range = useGlobalDateRange();
  return useQuery({
    queryKey: queryKeys.financials.trialBalance(range),
    queryFn: () => fetchTrialBalance(range),
    staleTime: REPORT_STALE_MS,
    refetchOnWindowFocus: true,
    enabled,
  });
}

export function useCashFlow(enabled = true) {
  const range = useGlobalDateRange();
  return useQuery({
    queryKey: queryKeys.financials.cashFlow(range),
    queryFn: () => fetchCashFlow(range),
    staleTime: REPORT_STALE_MS,
    refetchOnWindowFocus: true,
    enabled,
  });
}

export function useBankFlow(enabled = true) {
  const range = useGlobalDateRange();
  return useQuery({
    queryKey: queryKeys.financials.bankFlow(range),
    queryFn: () => fetchBankFlow(range),
    staleTime: REPORT_STALE_MS,
    refetchOnWindowFocus: true,
    enabled,
  });
}

export function useSundryDebtors(search?: string, enabled = true) {
  const range = useGlobalDateRange();
  return useQuery({
    queryKey: queryKeys.financials.sundryDebtors(range, search),
    queryFn: () => fetchSundryDebtors(range, search),
    staleTime: REPORT_STALE_MS,
    refetchOnWindowFocus: true,
    enabled,
  });
}

export function useLedgerPostings(search?: string, enabled = true) {
  const range = useGlobalDateRange();
  return useQuery({
    queryKey: queryKeys.financials.ledgerPostings(range, search),
    queryFn: () => fetchLedgerPostings(range, search),
    staleTime: REPORT_STALE_MS,
    refetchOnWindowFocus: true,
    enabled,
  });
}
