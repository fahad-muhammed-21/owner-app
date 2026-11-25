import { useQueryClient } from '@tanstack/react-query';
import { AlertTriangle, ArrowUpDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  useBatchExpired,
  useCurrentStocksInfinite,
  useProductRankings,
  useProductRevenueRankings,
  useStockValues,
} from '@/api/hooks/useInventory';
import { queryKeys } from '@/api/queryKeys';
import {
  AmountText,
  Badge,
  Card,
  EmptyState,
  ErrorState,
  KpiCard,
  KpiGridSkeleton,
  ListRow,
  ListSkeleton,
  PullToRefresh,
  RankedBarList,
  SearchInput,
  SegmentedControl,
} from '@/components/ui';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { formatShortDate } from '@/lib/dates';
import { formatNumber } from '@/lib/format';

type StockTab = 'current' | 'qty' | 'revenue' | 'expiry';

const STOCK_TABS: ReadonlyArray<{ id: StockTab; label: string }> = [
  { id: 'current', label: 'Current' },
  { id: 'qty', label: 'Top Qty' },
  { id: 'revenue', label: 'Top Revenue' },
  { id: 'expiry', label: 'Expiry' },
];

export function StockPage() {
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<StockTab>('current');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('value_desc');
  const debouncedSearch = useDebouncedValue(search, 300);

  const valuationQ = useStockValues();
  const stocksQ = useCurrentStocksInfinite(debouncedSearch, sort);
  const qtyRankQ = useProductRankings(tab === 'qty');
  const revRankQ = useProductRevenueRankings(tab === 'revenue');
  const expiryQ = useBatchExpired(tab === 'expiry');

  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const { hasNextPage, isFetchingNextPage, fetchNextPage } = stocksQ;

  useEffect(() => {
    if (tab !== 'current' || !hasNextPage || isFetchingNextPage) return;
    const node = sentinelRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          void fetchNextPage();
        }
      },
      { rootMargin: '120px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [tab, hasNextPage, isFetchingNextPage, fetchNextPage]);

  const handleRefresh = () =>
    queryClient.invalidateQueries({ queryKey: queryKeys.inventory.all });

  const allStockItems = stocksQ.data?.pages.flatMap((p) => p.items) ?? [];

  return (
    <PullToRefresh onRefresh={handleRefresh}>
      <div className="space-y-4">
        {/* Hero Valuation Card */}
        {valuationQ.isLoading ? (
          <KpiGridSkeleton count={2} />
        ) : valuationQ.isError ? (
          <ErrorState
            title="Stock valuation unavailable"
            error={valuationQ.error}
            onRetry={() => void valuationQ.refetch()}
          />
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <KpiCard
              label="Total Stock Valuation"
              value={valuationQ.data?.totalValue ?? 0}
              highlight
              className="col-span-2"
              subtitle={`${formatNumber(valuationQ.data?.skuCount ?? 0)} titles · ${formatNumber(
                valuationQ.data?.totalUnits ?? 0
              )} total units`}
            />
            <KpiCard
              label="Total Units on Hand"
              value={valuationQ.data?.totalUnits ?? 0}
              isCurrency={false}
            />
            <KpiCard
              label="Low Stock Alerts"
              value={valuationQ.data?.lowStockCount ?? 0}
              isCurrency={false}
              subtitle="Below reorder level"
            />
          </div>
        )}

        <SegmentedControl options={STOCK_TABS} value={tab} onChange={setTab} />

        {/* Current Stock */}
        {tab === 'current' && (
          <div className="space-y-3">
            <div className="flex gap-2">
              <SearchInput
                value={search}
                onChange={setSearch}
                placeholder="Search title, SKU, category…"
                ariaLabel="Search stock items"
                className="flex-1"
              />
              <div className="relative shrink-0">
                <ArrowUpDown className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                <select
                  aria-label="Sort stock items"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="min-h-[44px] appearance-none rounded-xl border border-slate-200 bg-white pl-8 pr-6 text-xs font-semibold text-slate-700 focus:border-olive-600 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                >
                  <option value="value_desc">Value ↓</option>
                  <option value="qty_asc">Low Qty</option>
                  <option value="qty_desc">Qty ↓</option>
                  <option value="name_asc">Name A–Z</option>
                </select>
              </div>
            </div>

            {stocksQ.isLoading ? (
              <ListSkeleton rows={6} />
            ) : stocksQ.isError ? (
              <ErrorState error={stocksQ.error} onRetry={() => void stocksQ.refetch()} />
            ) : !allStockItems.length ? (
              <EmptyState title="No matching stock items" />
            ) : (
              <>
                <Card padded={false} className="divide-y divide-slate-100 dark:divide-slate-800">
                  {allStockItems.map((item) => {
                    const isLow =
                      item.reorderLevel !== undefined && item.quantity <= item.reorderLevel;
                    return (
                      <ListRow
                        key={item.id}
                        title={item.name}
                        subtitle={[item.sku, item.category].filter(Boolean).join(' · ') || 'Book'}
                        badge={isLow ? <Badge variant="amber">Low stock</Badge> : undefined}
                        rightTop={<AmountText value={item.stockValue} compact />}
                        rightBottom={
                          <span>
                            {formatNumber(item.quantity)} qty · <AmountText value={item.unitPrice} />
                          </span>
                        }
                      />
                    );
                  })}
                </Card>

                <div ref={sentinelRef} className="py-2 text-center">
                  {stocksQ.hasNextPage ? (
                    <button
                      type="button"
                      onClick={() => void stocksQ.fetchNextPage()}
                      disabled={stocksQ.isFetchingNextPage}
                      className="tap-press min-h-[44px] rounded-xl border border-slate-200 bg-white px-5 text-xs font-semibold text-olive-700 shadow-soft dark:border-slate-800 dark:bg-slate-900 dark:text-olive-400"
                    >
                      {stocksQ.isFetchingNextPage ? 'Loading more…' : 'Load more items'}
                    </button>
                  ) : (
                    <p className="text-[11px] text-slate-400">
                      Showing all {allStockItems.length} items
                    </p>
                  )}
                </div>
              </>
            )}
          </div>
        )}

        {/* Top by Qty */}
        {tab === 'qty' && (
          <div>
            {qtyRankQ.isLoading ? (
              <ListSkeleton rows={5} />
            ) : qtyRankQ.isError ? (
              <ErrorState error={qtyRankQ.error} onRetry={() => void qtyRankQ.refetch()} />
            ) : !qtyRankQ.data?.length ? (
              <EmptyState title="No product quantity rankings" />
            ) : (
              <RankedBarList
                isCurrency={false}
                items={qtyRankQ.data.map((p) => ({
                  id: p.id,
                  label: p.name,
                  sublabel: p.category,
                  value: p.quantity,
                }))}
              />
            )}
          </div>
        )}

        {/* Top by Revenue */}
        {tab === 'revenue' && (
          <div>
            {revRankQ.isLoading ? (
              <ListSkeleton rows={5} />
            ) : revRankQ.isError ? (
              <ErrorState error={revRankQ.error} onRetry={() => void revRankQ.refetch()} />
            ) : !revRankQ.data?.length ? (
              <EmptyState title="No product revenue rankings" />
            ) : (
              <RankedBarList
                items={revRankQ.data.map((p) => ({
                  id: p.id,
                  label: p.name,
                  sublabel: p.category,
                  value: p.revenue,
                  secondaryCount: p.quantity,
                  secondaryUnit: 'copies',
                }))}
              />
            )}
          </div>
        )}

        {/* Batch Expiry Alerts */}
        {tab === 'expiry' && (
          <div className="space-y-3">
            {expiryQ.isLoading ? (
              <ListSkeleton rows={4} />
            ) : expiryQ.isError ? (
              <ErrorState error={expiryQ.error} onRetry={() => void expiryQ.refetch()} />
            ) : !expiryQ.data?.length ? (
              <EmptyState title="No expired or near-expiry batches" />
            ) : (
              <>
                <Card className="flex items-center gap-3 border-amber-200 bg-amber-50/70 dark:border-amber-900/50 dark:bg-amber-950/30">
                  <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
                  <p className="text-xs font-medium text-amber-900 dark:text-amber-200">
                    {expiryQ.data.filter((b) => b.status === 'expired').length} expired ·{' '}
                    {expiryQ.data.filter((b) => b.status === 'expiring_soon').length} expiring soon
                  </p>
                </Card>

                <Card padded={false} className="divide-y divide-slate-100 dark:divide-slate-800">
                  {expiryQ.data.map((b) => (
                    <ListRow
                      key={b.id}
                      title={b.productName}
                      subtitle={`Batch ${b.batchNo} · Exp ${formatShortDate(b.expiryDate)} · ${formatNumber(
                        b.quantity
                      )} units`}
                      badge={
                        <Badge variant={b.status === 'expired' ? 'red' : 'amber'}>
                          {b.status === 'expired'
                            ? `Expired ${Math.abs(b.daysLeft)}d ago`
                            : `${b.daysLeft}d left`}
                        </Badge>
                      }
                      rightTop={<AmountText value={b.stockValue} />}
                    />
                  ))}
                </Card>
              </>
            )}
          </div>
        )}
      </div>
    </PullToRefresh>
  );
}
