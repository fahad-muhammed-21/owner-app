import { useQueryClient } from '@tanstack/react-query';
import { Phone } from 'lucide-react';
import { useState } from 'react';
import { useCodOrders, useDeliveryBoys } from '@/api/hooks/useStaff';
import { queryKeys } from '@/api/queryKeys';
import {
  AmountText,
  Badge,
  Card,
  EmptyState,
  ErrorState,
  KpiCard,
  ListRow,
  ListSkeleton,
  PullToRefresh,
  SegmentedControl,
} from '@/components/ui';

type LogisticsTab = 'cod' | 'riders';

export function LogisticsPage() {
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<LogisticsTab>('cod');

  const codQ = useCodOrders();
  const ridersQ = useDeliveryBoys();

  const handleRefresh = () =>
    queryClient.invalidateQueries({ queryKey: queryKeys.logistics.all });

  const pendingDeposit = (codQ.data ?? [])
    .filter((o) => o.isCollected && !o.isDepositedToStation)
    .reduce((s, o) => s + o.codAmount, 0);

  return (
    <PullToRefresh onRefresh={handleRefresh}>
      <div className="space-y-4">
        <KpiCard
          label="COD Cash Held by Riders (Not Deposited)"
          value={pendingDeposit}
          subtitle={`${(codQ.data ?? []).filter((o) => o.isCollected && !o.isDepositedToStation).length} order(s) pending station deposit`}
          highlight
          loading={codQ.isLoading}
        />

        <SegmentedControl
          options={[
            { id: 'cod', label: 'COD In-Transit' },
            { id: 'riders', label: 'Delivery Boys' },
          ]}
          value={tab}
          onChange={setTab}
        />

        {tab === 'cod' && (
          <div>
            {codQ.isLoading ? (
              <ListSkeleton rows={4} />
            ) : codQ.isError ? (
              <ErrorState error={codQ.error} onRetry={() => void codQ.refetch()} />
            ) : !codQ.data?.length ? (
              <EmptyState title="No COD orders in transit" />
            ) : (
              <Card padded={false} className="divide-y divide-slate-100 dark:divide-slate-800">
                {codQ.data.map((ord) => (
                  <ListRow
                    key={ord.orderId}
                    title={`${ord.customerName} · Order #${ord.orderId}`}
                    subtitle={`Rider: ${ord.deliveryBoy}`}
                    badge={
                      ord.isDepositedToStation ? (
                        <Badge variant="emerald">Deposited</Badge>
                      ) : ord.isCollected ? (
                        <Badge variant="amber">With Rider</Badge>
                      ) : (
                        <Badge variant="slate">Uncollected</Badge>
                      )
                    }
                    rightTop={<AmountText value={ord.codAmount} />}
                  />
                ))}
              </Card>
            )}
          </div>
        )}

        {tab === 'riders' && (
          <div>
            {ridersQ.isLoading ? (
              <ListSkeleton rows={4} />
            ) : ridersQ.isError ? (
              <ErrorState error={ridersQ.error} onRetry={() => void ridersQ.refetch()} />
            ) : !ridersQ.data?.length ? (
              <EmptyState title="No delivery personnel found" />
            ) : (
              <Card padded={false} className="divide-y divide-slate-100 dark:divide-slate-800">
                {ridersQ.data.map((r) => (
                  <ListRow
                    key={r.id}
                    title={r.name}
                    subtitle={`${r.activeOrdersCount} active order(s)`}
                    badge={
                      <Badge variant={r.status.toLowerCase().includes('delivery') ? 'olive' : 'slate'}>
                        {r.status}
                      </Badge>
                    }
                    rightTop={
                      r.mobile ? (
                        <a
                          href={`tel:${r.mobile}`}
                          className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-olive-50 px-2.5 text-xs font-semibold text-olive-700 dark:bg-olive-950/60 dark:text-olive-300"
                        >
                          <Phone className="h-3.5 w-3.5" />
                          Call
                        </a>
                      ) : undefined
                    }
                  />
                ))}
              </Card>
            )}
          </div>
        )}
      </div>
    </PullToRefresh>
  );
}
