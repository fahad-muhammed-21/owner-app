import { z } from 'zod';
import {
  asRecord,
  extractArray,
  pickNumber,
  pickOptionalNumber,
  pickString,
  toNumber,
} from './common';

export interface KpiMetric {
  value: number;
  changePercent?: number;
  subtitle?: string;
  previousValue?: number;
}

export interface SaleOverviewPoint {
  label: string;
  date?: string;
  sales: number;
  purchases?: number;
  orders?: number;
}

export interface BestSellingProduct {
  id: string;
  name: string;
  authorOrCategory?: string;
  quantity: number;
  revenue: number;
}

export interface RecentTransaction {
  id: string;
  invoiceNo: string;
  partyName: string;
  date: string;
  amount: number;
  paymentMode?: string;
  status?: string;
}

const KpiSchema = z
  .object({
    amount: z.union([z.number(), z.string()]).optional(),
    total: z.union([z.number(), z.string()]).optional(),
    value: z.union([z.number(), z.string()]).optional(),
    count: z.union([z.number(), z.string()]).optional(),
  })
  .passthrough();

export function normalizeKpiMetric(raw: unknown, valueKeys: string[]): KpiMetric {
  if (typeof raw === 'number' || typeof raw === 'string') {
    return { value: toNumber(raw) };
  }
  const rec = asRecord(raw);
  KpiSchema.safeParse(rec);

  const value = pickNumber(rec, [
    ...valueKeys,
    'amount',
    'total',
    'value',
    'count',
    'totalAmount',
    'netAmount',
  ]);
  const changePercent = pickOptionalNumber(rec, [
    'changePercent',
    'growthPercent',
    'percentageChange',
    'deltaPercent',
    'trend',
    'growth',
  ]);
  const previousValue = pickOptionalNumber(rec, [
    'previousValue',
    'previousAmount',
    'prevTotal',
    'previousCount',
  ]);
  const subtitle = pickString(rec, ['subtitle', 'periodLabel', 'note'], '') || undefined;

  return { value, changePercent, previousValue, subtitle };
}

export function normalizeSaleOverview(raw: unknown): SaleOverviewPoint[] {
  const rows = extractArray(raw, ['points', 'series', 'chartData', 'overview', 'sales']);
  return rows.map((row, idx) => ({
    label: pickString(row, ['label', 'dateLabel', 'period', 'day', 'month', 'date'], `P${idx + 1}`),
    date: pickString(row, ['date', 'entryDate', 'createdAt'], '') || undefined,
    sales: pickNumber(row, ['sales', 'totalSales', 'saleAmount', 'revenue', 'amount', 'value']),
    purchases: pickOptionalNumber(row, ['purchases', 'totalPurchases', 'purchaseAmount']),
    orders: pickOptionalNumber(row, ['orders', 'billCount', 'invoiceCount', 'count']),
  }));
}

export function normalizeBestSellingProducts(raw: unknown): BestSellingProduct[] {
  const rows = extractArray(raw, ['products', 'bestSellers', 'topProducts']);
  return rows.map((row, idx) => ({
    id: pickString(row, ['id', 'productId', 'itemId', 'sku'], `prod-${idx}`),
    name: pickString(row, ['name', 'productName', 'title', 'bookTitle', 'itemName'], 'Untitled Book'),
    authorOrCategory:
      pickString(row, ['author', 'authorName', 'category', 'groupName', 'isbn'], '') || undefined,
    quantity: pickNumber(row, ['quantity', 'qty', 'soldQty', 'unitsSold', 'count']),
    revenue: pickNumber(row, ['revenue', 'totalRevenue', 'salesAmount', 'amount', 'total']),
  }));
}

export function normalizeRecentTransactions(
  raw: unknown,
  kind: 'sale' | 'purchase'
): RecentTransaction[] {
  const rows = extractArray(raw, [
    kind === 'sale' ? 'sales' : 'purchases',
    'transactions',
    'invoices',
    'bills',
  ]);

  return rows.map((row, idx) => ({
    id: pickString(row, ['id', 'invoiceId', 'billId', 'purchaseId'], `${kind}-${idx}`),
    invoiceNo: pickString(
      row,
      ['invoiceNo', 'billNo', 'voucherNo', 'referenceNo', 'number'],
      kind === 'sale' ? `INV-${100 + idx}` : `PUR-${100 + idx}`
    ),
    partyName: pickString(
      row,
      kind === 'sale'
        ? ['customerName', 'partyName', 'ledgerName', 'buyerName', 'clientName']
        : ['supplierName', 'vendorName', 'partyName', 'ledgerName'],
      kind === 'sale' ? 'Walk-in Customer' : 'Vendor'
    ),
    date: pickString(row, ['date', 'invoiceDate', 'billDate', 'voucherDate', 'createdAt'], ''),
    amount: pickNumber(row, ['amount', 'netAmount', 'grandTotal', 'totalAmount', 'total']),
    paymentMode: pickString(row, ['paymentMode', 'settlementMode', 'payMode', 'mode'], '') || undefined,
    status: pickString(row, ['status', 'paymentStatus'], '') || undefined,
  }));
}
