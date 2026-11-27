import { asRecord, extractArray, isRecord, pickNumber, pickOptionalNumber, pickString } from './common';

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

export interface SalesOrderItem {
  id: number;
  orderNumber: string;
  date: string;
  customerId: number;
  amount: number;
  status: string;
  details: Array<{ productId: string; quantity: number; price: number; total: number }>;
}

export interface CustomerSalesHistory {
  customerId: number;
  customerName: string;
  totalSalesCount: number;
  totalPurchasedAmount: number;
  invoices: Array<{ invoice: string; date: string; amount: number }>;
}

export interface SaleReturnRequest {
  id: number;
  saleId: number;
  customerName: string;
  returnDate: string;
  refundAmount: number;
  reason: string;
  status: string;
}

export function normalizeTradeSummary(raw: unknown): TradeSummary {
  const rec = asRecord(raw);
  const totalAmount = pickNumber(rec, [
    'total_amount',
    'totalAmount',
    'total_sales',
    'totalSales',
    'total_purchases',
    'totalPurchases',
    'gross_amount',
    'net_total',
    'amount',
    'total',
  ]);
  const count = pickNumber(rec, [
    'count',
    'total_count',
    'invoice_count',
    'invoiceCount',
    'bill_count',
    'billCount',
    'orders',
  ]);
  const averageValue = pickNumber(
    rec,
    ['average_value', 'averageValue', 'avg_bill_value', 'average'],
    count > 0 ? totalAmount / count : 0
  );

  return {
    totalAmount,
    count,
    averageValue,
    taxAmount: pickOptionalNumber(rec, ['tax_amount', 'taxAmount', 'total_tax', 'gst_amount']),
    discountAmount: pickOptionalNumber(rec, ['discount_amount', 'discountAmount', 'total_discount']),
    netAmount: pickOptionalNumber(rec, ['net_amount', 'netAmount', 'net_sales']),
  };
}

export function normalizeSettlements(raw: unknown): SettlementSlice[] {
  const rows = extractArray(raw, ['settlements', 'modes', 'breakdown', 'payments']);
  const total = rows.reduce(
    (s, r) => s + pickNumber(r, ['amount', 'total_amount', 'totalAmount', 'total', 'value']),
    0
  );

  return rows.map((row, idx) => {
    const amount = pickNumber(row, ['amount', 'total_amount', 'totalAmount', 'total', 'value']);
    return {
      id: pickString(row, ['id', 'mode_id', 'modeId'], `settle-${idx}`),
      mode: pickString(
        row,
        ['mode', 'payment_mode', 'paymentMode', 'settlement_mode', 'name', 'type'],
        'Other'
      ),
      amount,
      count: pickOptionalNumber(row, ['count', 'bill_count', 'billCount', 'transactions']),
      percentage:
        pickOptionalNumber(row, ['percentage', 'share', 'percent']) ??
        (total > 0 ? (amount / total) * 100 : 0),
    };
  });
}

export function normalizeGroupWise(raw: unknown): GroupWiseItem[] {
  const rows = extractArray(raw, ['groups', 'categories', 'items']);
  const total = rows.reduce(
    (s, r) => s + pickNumber(r, ['amount', 'total_amount', 'totalAmount', 'sales', 'value']),
    0
  );

  return rows
    .map((row, idx) => {
      const amount = pickNumber(row, [
        'amount',
        'total_amount',
        'totalAmount',
        'sales',
        'purchases',
        'value',
      ]);
      return {
        id: pickString(row, ['id', 'group_id', 'groupId', 'category_id'], `grp-${idx}`),
        groupName: pickString(
          row,
          ['group_name', 'groupName', 'category_name', 'categoryName', 'name', 'group'],
          'Uncategorized'
        ),
        amount,
        quantity: pickOptionalNumber(row, ['quantity', 'qty', 'units']),
        sharePercent:
          pickOptionalNumber(row, ['share_percent', 'sharePercent', 'percentage']) ??
          (total > 0 ? (amount / total) * 100 : 0),
      };
    })
    .sort((a, b) => b.amount - a.amount);
}

export function normalizeReturnsSummary(raw: unknown): ReturnSummary {
  const rec = asRecord(raw);
  const rows = extractArray(raw, ['returns', 'items', 'records']);
  const items = rows.map((row, idx) => ({
    id: pickString(row, ['id', 'return_id', 'returnId'], `ret-${idx}`),
    referenceNo: pickString(
      row,
      ['return_no', 'returnNo', 'voucher_no', 'voucherNo', 'invoice_no', 'credit_note_no'],
      `RET-${idx + 1}`
    ),
    partyName: pickString(
      row,
      ['party_name', 'partyName', 'customer_name', 'customerName', 'supplier_name', 'ledger_name'],
      'Party'
    ),
    date: pickString(row, ['date', 'return_date', 'returnDate', 'voucher_date'], ''),
    reason: pickString(row, ['reason', 'remarks', 'narration'], '') || undefined,
    amount: pickNumber(row, ['amount', 'total_amount', 'totalAmount', 'refund_amount', 'net_amount']),
  }));

  const calcTotal = items.reduce((s, it) => s + it.amount, 0);
  return {
    totalAmount: pickNumber(rec, ['total_amount', 'totalAmount', 'total_return_amount', 'amount'], calcTotal),
    count: pickNumber(rec, ['count', 'total_count', 'return_count'], items.length),
    items,
  };
}

export function normalizeDiscountReport(raw: unknown): DiscountReportItem[] {
  const rows = extractArray(raw, ['discounts', 'items', 'bills']);
  return rows.map((row, idx) => ({
    id: pickString(row, ['id', 'discount_id', 'discountId', 'invoice_id'], `disc-${idx}`),
    invoiceNo: pickString(row, ['invoice_no', 'invoiceNo', 'bill_no', 'voucher_no'], `INV-${idx + 1}`),
    customerName: pickString(row, ['customer_name', 'customerName', 'party_name', 'ledger_name'], 'Customer'),
    date: pickString(row, ['date', 'invoice_date', 'invoiceDate', 'bill_date'], ''),
    billAmount: pickNumber(row, ['bill_amount', 'billAmount', 'gross_amount', 'total_amount']),
    discountAmount: pickNumber(row, ['discount_amount', 'discountAmount', 'discount', 'amount']),
    discountPercent: pickOptionalNumber(row, ['discount_percent', 'discountPercent', 'percentage']),
    approvedBy: pickString(row, ['approved_by', 'approvedBy', 'cashier_name', 'user_name'], '') || undefined,
  }));
}

export function normalizeSalesOrders(raw: unknown): SalesOrderItem[] {
  const rows = extractArray(raw, ['results', 'orders', 'items']);
  return rows.map((row, idx) => {
    const rawDetails = Array.isArray(row.details) ? row.details : [];
    const details = rawDetails.filter(isRecord).map((d, j) => ({
      productId: pickString(d, ['product', 'product_id'], `p-${j}`),
      quantity: pickNumber(d, ['quantity', 'qty']),
      price: pickNumber(d, ['price', 'rate']),
      total: pickNumber(d, ['total', 'amount']),
    }));
    return {
      id: pickNumber(row, ['id'], idx + 1),
      orderNumber: pickString(row, ['order_number', 'orderNo'], `SO-${idx + 1}`),
      date: pickString(row, ['date', 'created_at'], ''),
      customerId: pickNumber(row, ['customer', 'customer_id']),
      amount: pickNumber(row, ['amount', 'total_amount']),
      status: pickString(row, ['status'], 'Pending'),
      details,
    };
  });
}

export function normalizeCustomerSalesHistory(raw: unknown): CustomerSalesHistory {
  const rec = asRecord(raw);
  const invRaw = Array.isArray(rec.invoices) ? rec.invoices : [];
  return {
    customerId: pickNumber(rec, ['customer_id', 'id']),
    customerName: pickString(rec, ['customer_name', 'name'], 'Customer'),
    totalSalesCount: pickNumber(rec, ['total_sales_count', 'sales_count']),
    totalPurchasedAmount: pickNumber(rec, ['total_purchased_amount', 'total_amount']),
    invoices: invRaw.filter(isRecord).map((inv, idx) => ({
      invoice: pickString(inv, ['invoice', 'id'], `INV-${idx + 1}`),
      date: pickString(inv, ['date'], ''),
      amount: pickNumber(inv, ['amount', 'total']),
    })),
  };
}

export function normalizeSaleReturns(raw: unknown): SaleReturnRequest[] {
  const rows = extractArray(raw, ['results', 'returns', 'items']);
  return rows.map((row, idx) => ({
    id: pickNumber(row, ['id'], idx + 1),
    saleId: pickNumber(row, ['sale_id', 'invoice_id']),
    customerName: pickString(row, ['customer_name', 'customer'], 'Customer'),
    returnDate: pickString(row, ['return_date', 'date'], ''),
    refundAmount: pickNumber(row, ['refund_amount', 'amount']),
    reason: pickString(row, ['reason', 'remarks'], '—'),
    status: pickString(row, ['status'], 'pending'),
  }));
}
