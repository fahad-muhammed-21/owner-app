import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/api/queryKeys';
import { useGlobalDateRange } from '@/hooks/useGlobalDateRange';
import {
  fetchBatchExpired,
  fetchCurrentStocks,
  fetchProductRankings,
  fetchProductRevenueRankings,
  fetchStockValues,
} from '@/api/modules/inventory';

const REPORT_STALE_MS = 5 * 60 * 1000;
const PAGE_SIZE = 8;

export function useCurrentStocksInfinite(search: string, sort: string) {
  return useInfiniteQuery({
    queryKey: ['inventory', 'current-stocks-infinite', { search, sort }] as const,
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      fetchCurrentStocks({
        page: pageParam,
        pageSize: PAGE_SIZE,
        search,
        sort,
      }),
    getNextPageParam: (lastPage, allPages) =>
      lastPage.hasMore ? allPages.length + 1 : undefined,
    staleTime: REPORT_STALE_MS,
    refetchOnWindowFocus: true,
  });
}

export function useStockValues() {
  const range = useGlobalDateRange();
  return useQuery({
    queryKey: queryKeys.inventory.stockValues(range),
    queryFn: () => fetchStockValues(range),
    staleTime: REPORT_STALE_MS,
    refetchOnWindowFocus: true,
  });
}

export function useProductRankings(enabled = true) {
  const range = useGlobalDateRange();
  return useQuery({
    queryKey: queryKeys.inventory.productRankings(range),
    queryFn: () => fetchProductRankings(range),
    staleTime: REPORT_STALE_MS,
    refetchOnWindowFocus: true,
    enabled,
  });
}

export function useProductRevenueRankings(enabled = true) {
  const range = useGlobalDateRange();
  return useQuery({
    queryKey: queryKeys.inventory.productRevenueRankings(range),
    queryFn: () => fetchProductRevenueRankings(range),
    staleTime: REPORT_STALE_MS,
    refetchOnWindowFocus: true,
    enabled,
  });
}

export function useBatchExpired(enabled = true) {
  const range = useGlobalDateRange();
  return useQuery({
    queryKey: queryKeys.inventory.batchExpired(range),
    queryFn: () => fetchBatchExpired(range),
    staleTime: REPORT_STALE_MS,
    refetchOnWindowFocus: true,
    enabled,
  });
}
