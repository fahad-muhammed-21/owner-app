import { formatNumber } from '@/lib/format';
import { AmountText } from './AmountText';
import { Card } from './Card';
import { Skeleton } from './Skeleton';

interface KpiCardProps {
  label: string;
  value: number;
  isCurrency?: boolean;
  compact?: boolean;
  changePercent?: number;
  subtitle?: string;
  loading?: boolean;
  highlight?: boolean;
  className?: string;
}

export function KpiCard({
  label,
  value,
  isCurrency = true,
  compact = true,
  changePercent,
  subtitle,
  loading = false,
  highlight = false,
  className = '',
}: KpiCardProps) {
  if (loading) {
    return (
      <Card className={`min-h-[104px] ${className}`}>
        <Skeleton className="h-3.5 w-20" />
        <Skeleton className="mt-3 h-7 w-28" />
        <Skeleton className="mt-2.5 h-3 w-16" />
      </Card>
    );
  }

  const hasDelta = changePercent !== undefined && Number.isFinite(changePercent);
  const isPositive = (changePercent ?? 0) >= 0;

  return (
    <Card
      className={`min-h-[104px] ${
        highlight
          ? 'border-olive-300/70 bg-gradient-to-br from-olive-600 to-olive-700 text-white dark:border-olive-700'
          : ''
      } ${className}`}
    >
      <div className="flex items-start justify-between gap-2">
        <p
          className={`text-xs font-medium leading-tight ${
            highlight ? 'text-olive-100' : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          {label}
        </p>
        {hasDelta && (
          <span
            className={`inline-flex shrink-0 items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums ${
              highlight
                ? 'bg-white/20 text-white'
                : isPositive
                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300'
            }`}
          >
            <span aria-hidden="true">{isPositive ? '▲' : '▼'}</span>
            {Math.abs(changePercent!).toFixed(1)}%
          </span>
        )}
      </div>

      <div className="mt-2 text-2xl font-bold tracking-tight">
        {isCurrency ? (
          <AmountText
            value={value}
            compact={compact}
            className={highlight ? '!text-white' : ''}
          />
        ) : (
          <span className="tabular-nums">{formatNumber(value, false)}</span>
        )}
      </div>

      {subtitle && (
        <p
          className={`mt-1 truncate text-[11px] ${
            highlight ? 'text-olive-100/90' : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          {subtitle}
        </p>
      )}
    </Card>
  );
}
