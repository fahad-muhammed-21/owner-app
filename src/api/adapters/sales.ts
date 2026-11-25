import { asRecord, extractArray, pickNumber, pickOptionalNumber, pickString } from './common';

export interface TradeSummary {
  totalAmount: number;
  count: number;
  averageValue: number;
  taxAmount?: number;
  discountAmount?: number;
  netAmount?: number;
}

export interface SettlementSlice {
  id: string;
  mode: string;
  amount: number;
  count?: number;
  percentage?: number;
}

export interface GroupWiseItem {
  id: string;
  groupName: string;
  amount: number;
  quantity?: number;
  sharePercent?: number;
}

export interface ReturnSummary {
  totalAmount: number;
  count: number;
  items: Array<{
    id: string;
    referenceNo: string;
    partyName: string;
    date: string;
    reason?: string;
    amount: number;
  }>;
}

export interface DiscountReportItem {
  id: string;
  invoiceNo: string;
  customerName: string;
  date: string;
  billAmount: number;
  discountAmount: number;
  discountPercent?: number;
  approvedBy?: string;
}

export function normalizeTradeSummary(raw: unknown): TradeSummary {
  const rec = asRecord(raw);
  const totalAmount = pickNumber(rec, [
    'totalAmount',
    'totalSales',
    'totalPurchases',
    'grossAmount',
    'netTotal',
    'amount',
    'total',
  ]);
  const count = pickNumber(rec, ['count', 'invoiceCount', 'billCount', 'totalCount', 'orders']);
  const averageValue = pickNumber(
    rec,
    ['averageValue', 'avgBillValue', 'averageOrderValue', 'average'],
    count > 0 ? totalAmount / count : 0
  );

  return {
    totalAmount,
    count,
    averageValue,
    taxAmount: pickOptionalNumber(rec, ['taxAmount', 'totalTax', 'gstAmount']),
    discountAmount: pickOptionalNumber(rec, ['discountAmount', 'totalDiscount']),
    netAmount: pickOptionalNumber(rec, ['netAmount', 'netSales', 'netPurchases']),
  };
}

export function normalizeSettlements(raw: unknown): SettlementSlice[] {
  const rows = extractArray(raw, ['settlements', 'modes', 'breakdown', 'payments']);
  const total = rows.reduce(
    (s, r) => s + pickNumber(r, ['amount', 'totalAmount', 'total', 'value']),
    0
  );

  return rows.map((row, idx) => {
    const amount = pickNumber(row, ['amount', 'totalAmount', 'total', 'value']);
    return {
      id: pickString(row, ['id', 'modeId'], `settle-${idx}`),
      mode: pickString(row, ['mode', 'paymentMode', 'settlementMode', 'name', 'type'], 'Other'),
      amount,
      count: pickOptionalNumber(row, ['count', 'billCount', 'transactions']),
      percentage:
        pickOptionalNumber(row, ['percentage', 'share', 'percent']) ??
        (total > 0 ? (amount / total) * 100 : 0),
    };
  });
}

export function normalizeGroupWise(raw: unknown): GroupWiseItem[] {
  const rows = extractArray(raw, ['groups', 'categories', 'items']);
  const total = rows.reduce((s, r) => s + pickNumber(r, ['amount', 'totalAmount', 'sales', 'value']), 0);

  return rows
    .map((row, idx) => {
      const amount = pickNumber(row, ['amount', 'totalAmount', 'sales', 'purchases', 'value']);
      return {
        id: pickString(row, ['id', 'groupId', 'categoryId'], `grp-${idx}`),
        groupName: pickString(row, ['groupName', 'categoryName', 'name', 'group'], 'Uncategorized'),
        amount,
        quantity: pickOptionalNumber(row, ['quantity', 'qty', 'units']),
        sharePercent:
          pickOptionalNumber(row, ['sharePercent', 'percentage']) ??
          (total > 0 ? (amount / total) * 100 : 0),
      };
    })
    .sort((a, b) => b.amount - a.amount);
}

export function normalizeReturnsSummary(raw: unknown): ReturnSummary {
  const rec = asRecord(raw);
  const rows = extractArray(raw, ['returns', 'items', 'records']);
  const items = rows.map((row, idx) => ({
    id: pickString(row, ['id', 'returnId'], `ret-${idx}`),
    referenceNo: pickString(row, ['returnNo', 'voucherNo', 'invoiceNo', 'creditNoteNo'], `RET-${idx + 1}`),
    partyName: pickString(row, ['partyName', 'customerName', 'supplierName', 'ledgerName'], 'Party'),
    date: pickString(row, ['date', 'returnDate', 'voucherDate'], ''),
    reason: pickString(row, ['reason', 'remarks', 'narration'], '') || undefined,
    amount: pickNumber(row, ['amount', 'totalAmount', 'netAmount']),
  }));

  const calcTotal = items.reduce((s, it) => s + it.amount, 0);
  return {
    totalAmount: pickNumber(rec, ['totalAmount', 'totalReturnAmount', 'amount'], calcTotal),
    count: pickNumber(rec, ['count', 'totalCount', 'returnCount'], items.length),
    items,
  };
}

export function normalizeDiscountReport(raw: unknown): DiscountReportItem[] {
  const rows = extractArray(raw, ['discounts', 'items', 'bills']);
  return rows.map((row, idx) => ({
    id: pickString(row, ['id', 'discountId', 'invoiceId'], `disc-${idx}`),
    invoiceNo: pickString(row, ['invoiceNo', 'billNo', 'voucherNo'], `INV-${idx + 1}`),
    customerName: pickString(row, ['customerName', 'partyName', 'ledgerName'], 'Walk-in Customer'),
    date: pickString(row, ['date', 'invoiceDate', 'billDate'], ''),
    billAmount: pickNumber(row, ['billAmount', 'grossAmount', 'totalAmount', 'invoiceAmount']),
    discountAmount: pickNumber(row, ['discountAmount', 'discount', 'amount']),
    discountPercent: pickOptionalNumber(row, ['discountPercent', 'discountPct', 'percentage']),
    approvedBy: pickString(row, ['approvedBy', 'cashierName', 'userName'], '') || undefined,
  }));
}
