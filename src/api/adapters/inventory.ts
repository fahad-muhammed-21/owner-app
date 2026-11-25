import { asRecord, extractArray, pickNumber, pickOptionalNumber, pickString } from './common';

export interface StockItem {
  id: string;
  name: string;
  sku?: string;
  isbn?: string;
  category?: string;
  quantity: number;
  unitPrice: number;
  stockValue: number;
  reorderLevel?: number;
}

export interface CurrentStocksResponse {
  items: StockItem[];
  totalCount: number;
  hasMore: boolean;
}

export interface StockValuation {
  totalValue: number;
  totalUnits: number;
  skuCount: number;
  lowStockCount?: number;
}

export interface ProductRankingItem {
  id: string;
  name: string;
  category?: string;
  quantity: number;
  revenue: number;
}

export interface BatchExpiryAlert {
  id: string;
  productName: string;
  batchNo: string;
  expiryDate: string;
  daysLeft: number;
  quantity: number;
  stockValue: number;
  status: 'expired' | 'expiring_soon';
}

export function normalizeCurrentStocks(
  raw: unknown,
  page: number,
  pageSize: number
): CurrentStocksResponse {
  const rec = asRecord(raw);
  const rows = extractArray(raw, ['stocks', 'products', 'items']);
  const items: StockItem[] = rows.map((row, idx) => {
    const quantity = pickNumber(row, ['quantity', 'currentStock', 'stockQty', 'qty', 'availableQty']);
    const unitPrice = pickNumber(row, ['unitPrice', 'costPrice', 'rate', 'mrp', 'price']);
    const stockValue = pickNumber(row, ['stockValue', 'totalValue', 'value'], quantity * unitPrice);
    return {
      id: pickString(row, ['id', 'productId', 'itemId'], `stk-${page}-${idx}`),
      name: pickString(row, ['name', 'productName', 'title', 'bookTitle', 'itemName'], 'Book Item'),
      sku: pickString(row, ['sku', 'productCode', 'code'], '') || undefined,
      isbn: pickString(row, ['isbn', 'barcode'], '') || undefined,
      category: pickString(row, ['category', 'groupName', 'department'], '') || undefined,
      quantity,
      unitPrice,
      stockValue,
      reorderLevel: pickOptionalNumber(row, ['reorderLevel', 'minStock', 'minQty']),
    };
  });

  const totalCount = pickNumber(rec, ['totalCount', 'totalRecords', 'total'], items.length);
  const hasMore = items.length >= pageSize && page * pageSize < totalCount;
  return { items, totalCount, hasMore };
}

export function normalizeStockValues(raw: unknown): StockValuation {
  const rec = asRecord(raw);
  return {
    totalValue: pickNumber(rec, ['totalValue', 'totalStockValue', 'stockValue', 'valuation', 'amount']),
    totalUnits: pickNumber(rec, ['totalUnits', 'totalQuantity', 'totalQty', 'units']),
    skuCount: pickNumber(rec, ['skuCount', 'productCount', 'totalProducts', 'itemCount']),
    lowStockCount: pickOptionalNumber(rec, ['lowStockCount', 'lowStock', 'belowReorder']),
  };
}

export function normalizeProductRankings(raw: unknown): ProductRankingItem[] {
  const rows = extractArray(raw, ['rankings', 'products', 'items']);
  return rows.map((row, idx) => ({
    id: pickString(row, ['id', 'productId'], `rank-${idx}`),
    name: pickString(row, ['name', 'productName', 'title', 'bookTitle'], 'Product'),
    category: pickString(row, ['category', 'groupName', 'author'], '') || undefined,
    quantity: pickNumber(row, ['quantity', 'soldQty', 'qty', 'units']),
    revenue: pickNumber(row, ['revenue', 'totalRevenue', 'salesAmount', 'amount']),
  }));
}

export function normalizeBatchExpired(raw: unknown): BatchExpiryAlert[] {
  const rows = extractArray(raw, ['batches', 'expiredBatches', 'items', 'alerts']);
  return rows.map((row, idx) => {
    const expiryDate = pickString(row, ['expiryDate', 'expDate', 'validUntil'], '');
    let daysLeft = pickOptionalNumber(row, ['daysLeft', 'daysToExpiry', 'remainingDays']);
    if (daysLeft === undefined && expiryDate) {
      const diffMs = new Date(expiryDate).getTime() - Date.now();
      daysLeft = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    }
    const resolvedDays = daysLeft ?? 0;
    return {
      id: pickString(row, ['id', 'batchId'], `batch-${idx}`),
      productName: pickString(row, ['productName', 'name', 'title', 'itemName'], 'Item'),
      batchNo: pickString(row, ['batchNo', 'batchCode', 'lotNo'], `B-${idx + 1}`),
      expiryDate,
      daysLeft: resolvedDays,
      quantity: pickNumber(row, ['quantity', 'qty', 'stockQty']),
      stockValue: pickNumber(row, ['stockValue', 'value', 'amount']),
      status: resolvedDays <= 0 ? 'expired' : 'expiring_soon',
    };
  });
}
