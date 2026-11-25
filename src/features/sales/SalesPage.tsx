import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import type { SettlementSlice } from '@/api/adapters/sales';
import {
  useDiscountsReport,
  useGroupWisePurchase,
  useGroupWiseSale,
  usePurchaseReturnsSummary,
  usePurchasesSettlement,
  usePurchasesSummary,
  useSaleReturnsSummary,
  useSalesSettlement,
  useSalesSummary,
} from '@/api/hooks/useSales';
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
  SectionHeader,
  SegmentedControl,
} from '@/components/ui';
import { formatShortDate } from '@/lib/dates';
import { formatINR, formatNumber } from '@/lib/format';

type SalesTab = 'sales' | 'purchases' | 'returns' | 'discounts';

const TAB_OPTIONS: ReadonlyArray<{ id: SalesTab; label: string }> = [
  { id: 'sales', label: 'Sales' },
  { id: 'purchases', label: 'Purchases' },
  { id: 'returns', label: 'Returns' },
  { id: 'discounts', label: 'Discounts' },
];

const DONUT_COLORS = ['#5B7F2B', '#0EA5E9', '#F59E0B', '#6366F1', '#14B8A6', '#64748B'];

function SettlementDonut({ data }: { data: SettlementSlice[] }) {
  return (
    <Card>
      <div className="flex flex-col items-center gap-4 xs:flex-row">
        <div className="h-40 w-40 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="amount"
                nameKey="mode"
                innerRadius={44}
                outerRadius={68}
                paddingAngle={2}
              >
                {data.map((entry, idx) => (
                  <Cell key={entry.id} fill={DONUT_COLORS[idx % DONUT_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  border: 'none',
                  backgroundColor: 'rgba(15, 23, 42, 0.94)',
                  color: '#fff',
                  fontSize: 12,
                }}
                formatter={(val: number) => formatINR(val)}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="w-full min-w-0 flex-1 space-y-2">
          {data.map((slice, idx) => (
            <div key={slice.id} className="flex items-center justify-between gap-2 text-xs">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: DONUT_COLORS[idx % DONUT_COLORS.length] }}
                />
                <span className="truncate font-medium text-slate-700 dark:text-slate-200">
                  {slice.mode}
                </span>
              </div>
              <div className="shrink-0 text-right">
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  <AmountText value={slice.amount} compact />
                </span>
                {slice.percentage !== undefined && (
                  <span className="ml-1.5 text-[11px] text-slate-500 tabular-nums">
                    {slice.percentage.toFixed(0)}%
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

export function SalesPage() {
  const queryClient = useQueryClient();
  const [searchParams, setSearchParams] = useSearchParams();
  const paramTab = searchParams.get('tab') as SalesTab | null;

  const [tab, setTab] = useState<SalesTab>(
    paramTab && ['sales', 'purchases', 'returns', 'discounts'].includes(paramTab)
      ? paramTab
      : 'sales'
  );

  useEffect(() => {
    if (paramTab && ['sales', 'purchases', 'returns', 'discounts'].includes(paramTab)) {
      setTab(paramTab);
    }
  }, [paramTab]);

  const handleTabChange = (next: SalesTab) => {
    setTab(next);
    setSearchParams(next === 'sales' ? {} : { tab: next }, { replace: true });
  };

  const salesSummaryQ = useSalesSummary(tab === 'sales');
  const salesSettleQ = useSalesSettlement(tab === 'sales');
  const groupSaleQ = useGroupWiseSale(tab === 'sales');

  const purchSummaryQ = usePurchasesSummary(tab === 'purchases');
  const purchSettleQ = usePurchasesSettlement(tab === 'purchases');
  const groupPurchQ = useGroupWisePurchase(tab === 'purchases');

  const saleReturnsQ = useSaleReturnsSummary(tab === 'returns');
  const purchReturnsQ = usePurchaseReturnsSummary(tab === 'returns');

  const discountsQ = useDiscountsReport(tab === 'discounts');

  const handleRefresh = () => queryClient.invalidateQueries({ queryKey: queryKeys.sales.all });

  return (
    <PullToRefresh onRefresh={handleRefresh}>
      <div className="space-y-4">
        <SegmentedControl options={TAB_OPTIONS} value={tab} onChange={handleTabChange} />

        {tab === 'sales' && (
          <div className="space-y-5">
            {salesSummaryQ.isLoading ? (
              <KpiGridSkeleton count={4} />
            ) : salesSummaryQ.isError ? (
              <ErrorState error={salesSummaryQ.error} onRetry={() => void salesSummaryQ.refetch()} />
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <KpiCard
                  label="Total Sales"
                  value={salesSummaryQ.data?.totalAmount ?? 0}
                  highlight
                  className="col-span-2"
                  subtitle={`${formatNumber(salesSummaryQ.data?.count ?? 0)} invoices`}
                />
                <KpiCard
                  label="Avg. Invoice"
                  value={salesSummaryQ.data?.averageValue ?? 0}
                  compact={false}
                />
                <KpiCard
                  label="Discounts Given"
                  value={salesSummaryQ.data?.discountAmount ?? 0}
                />
              </div>
            )}

            <section className="space-y-2.5">
              <SectionHeader title="Settlement Breakdown" subtitle="By payment mode" />
              {salesSettleQ.isLoading ? (
                <ListSkeleton rows={3} />
              ) : salesSettleQ.isError ? (
                <ErrorState error={salesSettleQ.error} onRetry={() => void salesSettleQ.refetch()} />
              ) : !salesSettleQ.data?.length ? (
                <EmptyState title="No settlement data" />
              ) : (
                <SettlementDonut data={salesSettleQ.data} />
              )}
            </section>

            <section className="space-y-2.5">
              <SectionHeader title="Category-Wise Sales" subtitle="Ranked by revenue" />
              {groupSaleQ.isLoading ? (
                <ListSkeleton rows={4} />
              ) : groupSaleQ.isError ? (
                <ErrorState error={groupSaleQ.error} onRetry={() => void groupSaleQ.refetch()} />
              ) : !groupSaleQ.data?.length ? (
                <EmptyState title="No category sales" />
              ) : (
                <RankedBarList
                  items={groupSaleQ.data.map((g) => ({
                    id: g.id,
                    label: g.groupName,
                    value: g.amount,
                    secondaryCount: g.quantity,
                    secondaryUnit: 'items',
                  }))}
                />
              )}
            </section>
          </div>
        )}

        {tab === 'purchases' && (
          <div className="space-y-5">
            {purchSummaryQ.isLoading ? (
              <KpiGridSkeleton count={3} />
            ) : purchSummaryQ.isError ? (
              <ErrorState error={purchSummaryQ.error} onRetry={() => void purchSummaryQ.refetch()} />
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <KpiCard
                  label="Total Purchases"
                  value={purchSummaryQ.data?.totalAmount ?? 0}
                  highlight
                  className="col-span-2"
                  subtitle={`${formatNumber(purchSummaryQ.data?.count ?? 0)} purchase bills`}
                />
                <KpiCard label="Avg. Bill Value" value={purchSummaryQ.data?.averageValue ?? 0} />
                <KpiCard label="Input GST" value={purchSummaryQ.data?.taxAmount ?? 0} />
              </div>
            )}

            <section className="space-y-2.5">
              <SectionHeader title="Purchase Settlements" subtitle="Payment split" />
              {purchSettleQ.isLoading ? (
                <ListSkeleton rows={3} />
              ) : purchSettleQ.isError ? (
                <ErrorState error={purchSettleQ.error} onRetry={() => void purchSettleQ.refetch()} />
              ) : !purchSettleQ.data?.length ? (
                <EmptyState title="No purchase settlement data" />
              ) : (
                <SettlementDonut data={purchSettleQ.data} />
              )}
            </section>

            <section className="space-y-2.5">
              <SectionHeader title="Category-Wise Purchases" />
              {groupPurchQ.isLoading ? (
                <ListSkeleton rows={4} />
              ) : groupPurchQ.isError ? (
                <ErrorState error={groupPurchQ.error} onRetry={() => void groupPurchQ.refetch()} />
              ) : !groupPurchQ.data?.length ? (
                <EmptyState title="No category purchases" />
              ) : (
                <RankedBarList
                  items={groupPurchQ.data.map((g) => ({
                    id: g.id,
                    label: g.groupName,
                    value: g.amount,
                    secondaryCount: g.quantity,
                    secondaryUnit: 'units',
                  }))}
                />
              )}
            </section>
          </div>
        )}

        {tab === 'returns' && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-3">
              <KpiCard
                label="Sale Returns"
                value={saleReturnsQ.data?.totalAmount ?? 0}
                subtitle={`${saleReturnsQ.data?.count ?? 0} credit notes`}
                loading={saleReturnsQ.isLoading}
              />
              <KpiCard
                label="Purchase Returns"
                value={purchReturnsQ.data?.totalAmount ?? 0}
                subtitle={`${purchReturnsQ.data?.count ?? 0} debit notes`}
                loading={purchReturnsQ.isLoading}
              />
            </div>

            <section className="space-y-2.5">
              <SectionHeader title="Sale Return Entries" />
              {saleReturnsQ.isLoading ? (
                <ListSkeleton rows={3} />
              ) : saleReturnsQ.isError ? (
                <ErrorState error={saleReturnsQ.error} onRetry={() => void saleReturnsQ.refetch()} />
              ) : !saleReturnsQ.data?.items.length ? (
                <EmptyState title="No sale returns in this period" />
              ) : (
                <Card padded={false} className="divide-y divide-slate-100 dark:divide-slate-800">
                  {saleReturnsQ.data.items.map((item) => (
                    <ListRow
                      key={item.id}
                      title={item.partyName}
                      subtitle={`${item.referenceNo} · ${formatShortDate(item.date)}${
                        item.reason ? ` · ${item.reason}` : ''
                      }`}
                      rightTop={<AmountText value={item.amount} />}
                    />
                  ))}
                </Card>
              )}
            </section>

            <section className="space-y-2.5">
              <SectionHeader title="Purchase Return Entries" />
              {purchReturnsQ.isLoading ? (
                <ListSkeleton rows={3} />
              ) : purchReturnsQ.isError ? (
                <ErrorState
                  error={purchReturnsQ.error}
                  onRetry={() => void purchReturnsQ.refetch()}
                />
              ) : !purchReturnsQ.data?.items.length ? (
                <EmptyState title="No purchase returns in this period" />
              ) : (
                <Card padded={false} className="divide-y divide-slate-100 dark:divide-slate-800">
                  {purchReturnsQ.data.items.map((item) => (
                    <ListRow
                      key={item.id}
                      title={item.partyName}
                      subtitle={`${item.referenceNo} · ${formatShortDate(item.date)}${
                        item.reason ? ` · ${item.reason}` : ''
                      }`}
                      rightTop={<AmountText value={item.amount} />}
                    />
                  ))}
                </Card>
              )}
            </section>
          </div>
        )}

        {tab === 'discounts' && (
          <div className="space-y-4">
            {discountsQ.isLoading ? (
              <ListSkeleton rows={4} />
            ) : discountsQ.isError ? (
              <ErrorState error={discountsQ.error} onRetry={() => void discountsQ.refetch()} />
            ) : !discountsQ.data?.length ? (
              <EmptyState title="No discounted invoices" />
            ) : (
              <>
                <KpiCard
                  label="Total Discounts Reported"
                  value={discountsQ.data.reduce((s, d) => s + d.discountAmount, 0)}
                  subtitle={`${discountsQ.data.length} discounted bills`}
                  highlight
                />
                <Card padded={false} className="divide-y divide-slate-100 dark:divide-slate-800">
                  {discountsQ.data.map((d) => (
                    <ListRow
                      key={d.id}
                      title={d.customerName}
                      subtitle={`${d.invoiceNo} · ${formatShortDate(d.date)}${
                        d.approvedBy ? ` · ${d.approvedBy}` : ''
                      }`}
                      badge={
                        d.discountPercent !== undefined ? (
                          <Badge variant="amber">{d.discountPercent}% off</Badge>
                        ) : undefined
                      }
                      rightTop={<AmountText value={-d.discountAmount} />}
                      rightBottom={
                        <span>
                          Bill <AmountText value={d.billAmount} />
                        </span>
                      }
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
