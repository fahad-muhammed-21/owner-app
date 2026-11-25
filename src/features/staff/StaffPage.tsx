import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import {
  useActiveCashiers,
  useCashierReport,
  usePaidSalary,
  usePendingSalary,
} from '@/api/hooks/useStaff';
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
  SectionHeader,
  SegmentedControl,
} from '@/components/ui';
import { formatShortDate } from '@/lib/dates';

type StaffTab = 'cashiers' | 'salaries';

export function StaffPage() {
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<StaffTab>('cashiers');

  const activeCashiersQ = useActiveCashiers();
  const cashierReportQ = useCashierReport();
  const pendingSalaryQ = usePendingSalary();
  const paidSalaryQ = usePaidSalary();

  const handleRefresh = () =>
    queryClient.invalidateQueries({ queryKey: queryKeys.staff.all });

  return (
    <PullToRefresh onRefresh={handleRefresh}>
      <div className="space-y-4">
        <SegmentedControl
          options={[
            { id: 'cashiers', label: 'Cashiers & Counters' },
            { id: 'salaries', label: 'Staff Salaries' },
          ]}
          value={tab}
          onChange={setTab}
        />

        {tab === 'cashiers' && (
          <div className="space-y-5">
            {/* Active Cashiers */}
            <section className="space-y-2.5">
              <SectionHeader
                title="Active Cashiers Now"
                subtitle={`${activeCashiersQ.data?.length ?? 0} counters live`}
              />
              {activeCashiersQ.isLoading ? (
                <ListSkeleton rows={3} />
              ) : activeCashiersQ.isError ? (
                <ErrorState
                  error={activeCashiersQ.error}
                  onRetry={() => void activeCashiersQ.refetch()}
                />
              ) : !activeCashiersQ.data?.length ? (
                <EmptyState title="No active cashiers logged in" />
              ) : (
                <Card padded={false} className="divide-y divide-slate-100 dark:divide-slate-800">
                  {activeCashiersQ.data.map((c) => (
                    <ListRow
                      key={c.id}
                      leading={
                        <span className="relative flex h-3 w-3">
                          {c.isOnline && (
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                          )}
                          <span
                            className={`relative inline-flex h-3 w-3 rounded-full ${
                              c.isOnline ? 'bg-emerald-500' : 'bg-slate-400'
                            }`}
                          />
                        </span>
                      }
                      title={c.name}
                      subtitle={`${c.counterName ?? 'POS Counter'} · Since ${c.shiftStart || '—'}`}
                      rightTop={
                        c.currentDrawerAmount !== undefined ? (
                          <AmountText value={c.currentDrawerAmount} />
                        ) : undefined
                      }
                      rightBottom={
                        c.billsCount !== undefined ? `${c.billsCount} bills` : undefined
                      }
                    />
                  ))}
                </Card>
              )}
            </section>

            {/* Cashier Daily Report */}
            <section className="space-y-2.5">
              <SectionHeader title="Cashier Shift Report" />
              {cashierReportQ.isLoading ? (
                <ListSkeleton rows={3} />
              ) : cashierReportQ.isError ? (
                <ErrorState
                  error={cashierReportQ.error}
                  onRetry={() => void cashierReportQ.refetch()}
                />
              ) : !cashierReportQ.data?.length ? (
                <EmptyState title="No cashier shift reports" />
              ) : (
                <div className="space-y-2.5">
                  {cashierReportQ.data.map((r) => (
                    <Card key={r.id} className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                              {r.cashierName}
                            </h3>
                            {r.variance !== undefined && r.variance !== 0 && (
                              <Badge variant={r.variance > 0 ? 'emerald' : 'red'}>
                                Var: <AmountText value={r.variance} showSign />
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs text-slate-500">
                            {formatShortDate(r.date)} · {r.billsCount} bills
                          </p>
                        </div>
                        <p className="text-base font-bold text-slate-900 dark:text-slate-100">
                          <AmountText value={r.totalCollection} />
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs dark:bg-slate-800/60">
                        <div>
                          <span className="text-slate-500">Cash: </span>
                          <AmountText value={r.cashAmount} className="font-semibold" />
                        </div>
                        <div className="text-right">
                          <span className="text-slate-500">UPI/Card: </span>
                          <AmountText value={r.upiAndCardAmount} className="font-semibold" />
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        {tab === 'salaries' && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-3">
              <KpiCard
                label="Pending Salaries"
                value={pendingSalaryQ.data?.totalAmount ?? 0}
                subtitle={`${pendingSalaryQ.data?.items.length ?? 0} staff`}
                loading={pendingSalaryQ.isLoading}
              />
              <KpiCard
                label="Paid Salaries"
                value={paidSalaryQ.data?.totalAmount ?? 0}
                subtitle={`${paidSalaryQ.data?.items.length ?? 0} payouts`}
                loading={paidSalaryQ.isLoading}
                highlight
              />
            </div>

            <section className="space-y-2.5">
              <SectionHeader title="Pending Salaries" />
              {pendingSalaryQ.isLoading ? (
                <ListSkeleton rows={4} />
              ) : pendingSalaryQ.isError ? (
                <ErrorState
                  error={pendingSalaryQ.error}
                  onRetry={() => void pendingSalaryQ.refetch()}
                />
              ) : !pendingSalaryQ.data?.items.length ? (
                <EmptyState title="No pending salaries" />
              ) : (
                <Card padded={false} className="divide-y divide-slate-100 dark:divide-slate-800">
                  {pendingSalaryQ.data.items.map((emp) => (
                    <ListRow
                      key={emp.id}
                      title={emp.employeeName}
                      subtitle={[emp.designation, emp.monthLabel].filter(Boolean).join(' · ')}
                      badge={<Badge variant="amber">Pending</Badge>}
                      rightTop={<AmountText value={emp.amount} />}
                    />
                  ))}
                </Card>
              )}
            </section>

            <section className="space-y-2.5">
              <SectionHeader title="Paid Salaries" />
              {paidSalaryQ.isLoading ? (
                <ListSkeleton rows={3} />
              ) : paidSalaryQ.isError ? (
                <ErrorState
                  error={paidSalaryQ.error}
                  onRetry={() => void paidSalaryQ.refetch()}
                />
              ) : !paidSalaryQ.data?.items.length ? (
                <EmptyState title="No paid salary records" />
              ) : (
                <Card padded={false} className="divide-y divide-slate-100 dark:divide-slate-800">
                  {paidSalaryQ.data.items.map((emp) => (
                    <ListRow
                      key={emp.id}
                      title={emp.employeeName}
                      subtitle={[
                        emp.designation,
                        emp.paidDate ? `Paid ${formatShortDate(emp.paidDate)}` : null,
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                      badge={<Badge variant="emerald">Paid</Badge>}
                      rightTop={<AmountText value={emp.amount} />}
                      rightBottom={emp.paymentMode}
                    />
                  ))}
                </Card>
              )}
            </section>
          </div>
        )}
      </div>
    </PullToRefresh>
  );
}
