import {
  asRecord,
  extractArray,
  pickBoolean,
  pickNumber,
  pickOptionalNumber,
  pickString,
} from './common';

export interface AuthorRoyaltyItem {
  id: string;
  authorName: string;
  booksCount?: number;
  totalSalesAmount: number;
  royaltyEarned: number;
  royaltyPaid: number;
  payableAmount: number;
  royaltyRatePercent?: number;
}

export interface AuthorRoyaltySummary {
  totalPayable: number;
  totalEarned: number;
  authors: AuthorRoyaltyItem[];
}

export interface ActiveCashier {
  id: string;
  name: string;
  counterName?: string;
  shiftStart: string;
  isOnline: boolean;
  currentDrawerAmount?: number;
  billsCount?: number;
}

export interface CashierReportItem {
  id: string;
  cashierName: string;
  date: string;
  billsCount: number;
  cashAmount: number;
  upiAndCardAmount: number;
  totalCollection: number;
  variance?: number;
}

export interface SalaryItem {
  id: string;
  employeeName: string;
  designation?: string;
  monthLabel?: string;
  amount: number;
  paidDate?: string;
  paymentMode?: string;
  status: 'pending' | 'paid';
}

export interface SalarySummary {
  totalAmount: number;
  items: SalaryItem[];
}

export function normalizeAuthorRoyaltySummary(raw: unknown): AuthorRoyaltySummary {
  const rec = asRecord(raw);
  const rows = extractArray(raw, ['authors', 'royalties', 'items']);
  const authors: AuthorRoyaltyItem[] = rows
    .map((row, idx) => {
      const earned = pickNumber(row, ['royaltyEarned', 'totalRoyalty', 'earned', 'royaltyAmount']);
      const paid = pickNumber(row, ['royaltyPaid', 'paidAmount', 'paid']);
      const payable = pickNumber(
        row,
        ['payableAmount', 'balancePayable', 'pendingRoyalty', 'payable', 'dueAmount'],
        Math.max(0, earned - paid)
      );
      return {
        id: pickString(row, ['id', 'authorId'], `auth-${idx}`),
        authorName: pickString(row, ['authorName', 'name', 'author'], 'Author'),
        booksCount: pickOptionalNumber(row, ['booksCount', 'titlesCount', 'bookCount']),
        totalSalesAmount: pickNumber(row, ['totalSalesAmount', 'salesAmount', 'netSales', 'sales']),
        royaltyEarned: earned,
        royaltyPaid: paid,
        payableAmount: payable,
        royaltyRatePercent: pickOptionalNumber(row, ['royaltyRate', 'ratePercent', 'percentage']),
      };
    })
    .sort((a, b) => b.payableAmount - a.payableAmount);

  const calcPayable = authors.reduce((s, a) => s + a.payableAmount, 0);
  const calcEarned = authors.reduce((s, a) => s + a.royaltyEarned, 0);

  return {
    totalPayable: pickNumber(rec, ['totalPayable', 'totalPending', 'payableTotal'], calcPayable),
    totalEarned: pickNumber(rec, ['totalEarned', 'totalRoyalty'], calcEarned),
    authors,
  };
}

export function normalizeActiveCashiers(raw: unknown): ActiveCashier[] {
  const rows = extractArray(raw, ['cashiers', 'activeCashiers', 'logs']);
  return rows.map((row, idx) => ({
    id: pickString(row, ['id', 'cashierId', 'userId'], `cash-${idx}`),
    name: pickString(row, ['cashierName', 'name', 'userName', 'employeeName'], 'Cashier'),
    counterName: pickString(row, ['counterName', 'terminal', 'branch', 'counter'], '') || undefined,
    shiftStart: pickString(row, ['shiftStart', 'loginTime', 'startedAt', 'createdAt'], ''),
    isOnline: pickBoolean(row, ['isActive', 'isOnline', 'active'], true),
    currentDrawerAmount: pickOptionalNumber(row, ['drawerAmount', 'cashInHand', 'collection']),
    billsCount: pickOptionalNumber(row, ['billsCount', 'invoiceCount', 'transactions']),
  }));
}

export function normalizeCashierReport(raw: unknown): CashierReportItem[] {
  const rows = extractArray(raw, ['reports', 'cashiers', 'items']);
  return rows.map((row, idx) => {
    const cashAmount = pickNumber(row, ['cashAmount', 'cashCollection', 'cash']);
    const digital = pickNumber(row, ['upiAndCardAmount', 'digitalAmount', 'cardAndUpi', 'bankAmount']);
    return {
      id: pickString(row, ['id', 'cashierId'], `crep-${idx}`),
      cashierName: pickString(row, ['cashierName', 'name', 'userName'], 'Cashier'),
      date: pickString(row, ['date', 'shiftDate', 'reportDate'], ''),
      billsCount: pickNumber(row, ['billsCount', 'invoiceCount', 'totalBills', 'count']),
      cashAmount,
      upiAndCardAmount: digital,
      totalCollection: pickNumber(row, ['totalCollection', 'totalAmount', 'totalSales'], cashAmount + digital),
      variance: pickOptionalNumber(row, ['variance', 'cashDifference', 'shortOrExcess']),
    };
  });
}

export function normalizeSalarySummary(raw: unknown, status: 'pending' | 'paid'): SalarySummary {
  const rec = asRecord(raw);
  const rows = extractArray(raw, ['employees', 'salaries', 'items']);
  const items: SalaryItem[] = rows.map((row, idx) => ({
    id: pickString(row, ['id', 'employeeId', 'salaryId'], `sal-${status}-${idx}`),
    employeeName: pickString(row, ['employeeName', 'name', 'staffName'], 'Staff Member'),
    designation: pickString(row, ['designation', 'role', 'department'], '') || undefined,
    monthLabel: pickString(row, ['month', 'salaryMonth', 'period'], '') || undefined,
    amount: pickNumber(row, ['amount', 'netSalary', 'pendingAmount', 'paidAmount', 'salary']),
    paidDate: pickString(row, ['paidDate', 'paymentDate', 'date'], '') || undefined,
    paymentMode: pickString(row, ['paymentMode', 'mode'], '') || undefined,
    status,
  }));

  const calcTotal = items.reduce((s, it) => s + it.amount, 0);
  return {
    totalAmount: pickNumber(rec, ['totalAmount', 'totalSalary', 'totalPending', 'totalPaid'], calcTotal),
    items,
  };
}
