import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useTaxIn, useTaxOut, useTaxSummary } from '@/api/hooks/useTax';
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
  SectionHeader,
  SegmentedControl,
} from '@/components/ui';
import type { TaxDetailData } from '@/api/adapters/tax';

type TaxTab = 'summary' | 'tax_in' | 'tax_out';

function TaxSlabList({ data }: { data: TaxDetailData }) {
  if (!data.slabs.length) {
    return <EmptyState title="No GST slab entries" />;
  }

  return (
    <div className="space-y-2.5">
      <Card className="flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-500">Taxable Value</p>
          <p className="text-base font-bold">
            <AmountText value={data.totalTaxable} compact />
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-500">Total Tax</p>
          <p className="text-base font-bold text-olive-700 dark:text-olive-400">
            <AmountText value={data.totalTax} />
          </p>
        </div>
      </Card>

      {data.slabs.map((slab) => (
        <Card key={slab.id} className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <p className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                {slab.slabName}
              </p>
              <Badge variant="olive">{slab.ratePercent}%</Badge>
            </div>
            <AmountText value={slab.totalTax} className="shrink-0 text-sm font-bold" />
          </div>

          <div className="grid grid-cols-4 gap-1 rounded-xl bg-slate-50 px-2.5 py-2 text-[11px] dark:bg-slate-800/60">
            <div>
              <p className="text-slate-400">Taxable</p>
              <AmountText value={slab.taxableAmount} compact className="font-semibold" />
            </div>
            <div>
              <p className="text-slate-400">CGST</p>
              <AmountText value={slab.cgst} compact className="font-semibold" />
            </div>
            <div>
              <p className="text-slate-400">SGST</p>
              <AmountText value={slab.sgst} compact className="font-semibold" />
            </div>
            <div className="text-right">
              <p className="text-slate-400">IGST</p>
              <AmountText value={slab.igst} compact className="font-semibold" />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

export function TaxPage() {
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<TaxTab>('summary');

  const summaryQ = useTaxSummary();
  const taxInQ = useTaxIn();
  const taxOutQ = useTaxOut();

  const handleRefresh = () => queryClient.invalidateQueries({ queryKey: queryKeys.tax.all });

  const net = summaryQ.data
    ? summaryQ.data.outputTax - summaryQ.data.inputTax
    : 0;
  const isCreditSurplus = net <= 0;

  return (
    <PullToRefresh onRefresh={handleRefresh}>
      <div className="space-y-4">
        <SegmentedControl
          options={[
            { id: 'summary', label: 'Summary' },
            { id: 'tax_in', label: 'Input Tax' },
            { id: 'tax_out', label: 'Output Tax' },
          ]}
          value={tab}
          onChange={setTab}
        />

        {tab === 'summary' && (
          <div className="space-y-4">
            {summaryQ.isLoading ? (
              <KpiGridSkeleton count={3} />
            ) : summaryQ.isError ? (
              <ErrorState error={summaryQ.error} onRetry={() => void summaryQ.refetch()} />
            ) : (
              <>
                <Card
                  className={
                    isCreditSurplus
                      ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-900/50 dark:bg-emerald-950/30'
                      : 'border-amber-200 bg-amber-50/70 dark:border-amber-900/50 dark:bg-amber-950/30'
                  }
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300">
                      Net Tax Liability (Out − In)
                    </p>
                    <Badge variant={isCreditSurplus ? 'emerald' : 'amber'}>
                      {isCreditSurplus ? 'ITC Credit Surplus' : 'Payable'}
                    </Badge>
                  </div>
                  <div className="mt-1.5 text-3xl font-bold">
                    <AmountText value={summaryQ.data?.netLiability ?? net} />
                  </div>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Output GST minus Input GST credit
                  </p>
                </Card>

                <div className="grid grid-cols-2 gap-3">
                  <KpiCard
                    label="Output Tax (Sales)"
                    value={summaryQ.data?.outputTax ?? 0}
                  />
                  <KpiCard
                    label="Input Tax (Purchases)"
                    value={summaryQ.data?.inputTax ?? 0}
                  />
                </div>

                {(summaryQ.data?.cgst !== undefined ||
                  summaryQ.data?.sgst !== undefined ||
                  summaryQ.data?.igst !== undefined) && (
                  <Card>
                    <SectionHeader title="Net GST Component Split" />
                    <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
                      <div className="rounded-xl bg-slate-50 p-2.5 dark:bg-slate-800/60">
                        <p className="text-slate-400">CGST</p>
                        <p className="mt-1 font-bold">
                          <AmountText value={summaryQ.data?.cgst ?? 0} />
                        </p>
                      </div>
                      <div className="rounded-xl bg-slate-50 p-2.5 dark:bg-slate-800/60">
                        <p className="text-slate-400">SGST</p>
                        <p className="mt-1 font-bold">
                          <AmountText value={summaryQ.data?.sgst ?? 0} />
                        </p>
                      </div>
                      <div className="rounded-xl bg-slate-50 p-2.5 dark:bg-slate-800/60">
                        <p className="text-slate-400">IGST</p>
                        <p className="mt-1 font-bold">
                          <AmountText value={summaryQ.data?.igst ?? 0} />
                        </p>
                      </div>
                    </div>
                  </Card>
                )}
              </>
            )}
          </div>
        )}

        {tab === 'tax_in' && (
          <div>
            {taxInQ.isLoading ? (
              <ListSkeleton rows={4} />
            ) : taxInQ.isError ? (
              <ErrorState error={taxInQ.error} onRetry={() => void taxInQ.refetch()} />
            ) : (
              taxInQ.data && <TaxSlabList data={taxInQ.data} />
            )}
          </div>
        )}

        {tab === 'tax_out' && (
          <div>
            {taxOutQ.isLoading ? (
              <ListSkeleton rows={4} />
            ) : taxOutQ.isError ? (
              <ErrorState error={taxOutQ.error} onRetry={() => void taxOutQ.refetch()} />
            ) : (
              taxOutQ.data && <TaxSlabList data={taxOutQ.data} />
            )}
          </div>
        )}
      </div>
    </PullToRefresh>
  );
}
