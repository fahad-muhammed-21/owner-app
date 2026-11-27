import { useQueryClient } from '@tanstack/react-query';
import { Star } from 'lucide-react';
import { useProductFeedbacks } from '@/api/hooks/useStaff';
import { queryKeys } from '@/api/queryKeys';
import { Badge, Card, EmptyState, ErrorState, ListSkeleton, PullToRefresh } from '@/components/ui';

export function FeedbackPage() {
  const queryClient = useQueryClient();
  const feedbackQ = useProductFeedbacks();

  const handleRefresh = () =>
    queryClient.invalidateQueries({ queryKey: queryKeys.feedback.all });

  return (
    <PullToRefresh onRefresh={handleRefresh}>
      <div className="space-y-3">
        {feedbackQ.isLoading ? (
          <ListSkeleton rows={4} />
        ) : feedbackQ.isError ? (
          <ErrorState error={feedbackQ.error} onRetry={() => void feedbackQ.refetch()} />
        ) : !feedbackQ.data?.length ? (
          <EmptyState title="No customer reviews yet" />
        ) : (
          feedbackQ.data.map((fb, idx) => (
            <Card key={`${fb.productId}-${idx}`} className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                    {fb.productAlias}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    By {fb.customerName}
                  </p>
                </div>
                <Badge variant="olive">
                  <Star className="mr-1 h-3 w-3 fill-current" />
                  {fb.rating.toFixed(1)}
                </Badge>
              </div>
              {fb.comment && (
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  &ldquo;{fb.comment}&rdquo;
                </p>
              )}
            </Card>
          ))
        )}
      </div>
    </PullToRefresh>
  );
}
