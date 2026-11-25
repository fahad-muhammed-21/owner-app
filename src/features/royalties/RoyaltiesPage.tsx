import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useAuthorRoyaltySummary } from '@/api/hooks/useStaff';
import { queryKeys } from '@/api/queryKeys';
import {
  AmountText,
  Badge,
  Card,
  EmptyState,
  ErrorState,
  KpiCard,
  KpiGridSkeleton,
  ListSkeleton,
  PullToRefresh,
  SearchInput,
} from '@/components/ui';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';

export function RoyaltiesPage() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebouncedValue(search, 300);

  const royaltyQ = useAuthorRoyaltySummary(debouncedSearch);

  const handleRefresh = () =>
    queryClient.invalidateQueries({ queryKey: queryKeys.staff.all });

  const filteredAuthors = (royaltyQ.data?.authors ?? []).filter((a) =>
    debouncedSearch ? a.authorName.toLowerCase().includes(debouncedSearch.toLowerCase()) : true
  );

  return (
    <PullToRefresh onRefresh={handleRefresh}>
      <div className="space-y-4">
        {royaltyQ.isLoading ? (
          <KpiGridSkeleton count={2} />
        ) : royaltyQ.isError ? (
          <ErrorState error={royaltyQ.error} onRetry={() => void royaltyQ.refetch()} />
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <KpiCard
              label="Total Royalty Payable"
              value={royaltyQ.data?.totalPayable ?? 0}
              highlight
              className="col-span-2"
              subtitle={`${royaltyQ.data?.authors.length ?? 0} authors`}
            />
            <KpiCard label="Total Earned" value={royaltyQ.data?.totalEarned ?? 0} />
            <KpiCard
              label="Total Paid"
              value={Math.max(
                0,
                (royaltyQ.data?.totalEarned ?? 0) - (royaltyQ.data?.totalPayable ?? 0)
              )}
            />
          </div>
        )}

        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search author name…"
          ariaLabel="Search authors"
        />

        {royaltyQ.isLoading ? (
          <ListSkeleton rows={5} />
        ) : royaltyQ.isError ? null : !filteredAuthors.length ? (
          <EmptyState title="No matching authors" />
        ) : (
          <div className="space-y-2.5">
            {filteredAuthors.map((author) => (
              <Card key={author.id} className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                        {author.authorName}
                      </h3>
                      {author.royaltyRatePercent !== undefined && (
                        <Badge variant="olive">{author.royaltyRatePercent}%</Badge>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {author.booksCount !== undefined ? `${author.booksCount} titles · ` : ''}
                      Book Sales <AmountText value={author.totalSalesAmount} compact />
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-[11px] font-medium text-slate-500">Payable</p>
                    <p className="text-base font-bold text-olive-700 dark:text-olive-400">
                      <AmountText value={author.payableAmount} />
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs dark:bg-slate-800/60">
                  <div>
                    <span className="text-slate-500 dark:text-slate-400">Earned: </span>
                    <AmountText value={author.royaltyEarned} className="font-semibold" />
                  </div>
                  <div className="text-right">
                    <span className="text-slate-500 dark:text-slate-400">Paid: </span>
                    <AmountText value={author.royaltyPaid} className="font-semibold" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </PullToRefresh>
  );
}
