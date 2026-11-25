import {
  asRecord,
  extractArray,
  isRecord,
  pickNumber,
  pickOptionalNumber,
  pickString,
  UnknownRecord,
} from './common';

export interface PnLLineItem {
  id: string;
  name: string;
  amount: number;
  children?: PnLLineItem[];
}

export interface TradingPnLData {
  totalIncome: number;
  totalExpense: number;
  grossProfit: number;
  netProfit: number;
  incomeGroups: PnLLineItem[];
  expenseGroups: PnLLineItem[];
}

export interface BalanceSheetGroup {
  id: string;
  name: string;
  total: number;
  items: Array<{ id: string; name: string; amount: number }>;
}

export interface BalanceSheetData {
  totalAssets: number;
  totalLiabilities: number;
  netWorth: number;
  assets: BalanceSheetGroup[];
  liabilities: BalanceSheetGroup[];
}

export interface TrialBalanceRow {
  id: string;
  accountName: string;
  groupName?: string;
  debit: number;
  credit: number;
}

export interface TrialBalanceData {
  rows: TrialBalanceRow[];
  totalDebit: number;
  totalCredit: number;
  isBalanced: boolean;
}

export interface FlowPoint {
  label: string;
  inflow: number;
  outflow: number;
}

export interface FlowTransaction {
  id: string;
  date: string;
  particulars: string;
  voucherNo?: string;
  type: 'inflow' | 'outflow';
  amount: number;
  balance?: number;
}

export interface CashBankFlowData {
  openingBalance: number;
  totalInflow: number;
  totalOutflow: number;
  closingBalance: number;
  series: FlowPoint[];
  transactions: FlowTransaction[];
}

export interface SundryDebtor {
  id: string;
  name: string;
  phone?: string;
  amountDue: number;
  overdueDays?: number;
  agingBucket?: string;
  lastPaymentDate?: string;
}

export interface SundryDebtorsData {
  totalReceivable: number;
  debtors: SundryDebtor[];
}

export interface LedgerPosting {
  id: string;
  date: string;
  voucherNo: string;
  voucherType: string;
  ledgerName: string;
  particulars: string;
  debit: number;
  credit: number;
}

function mapLineItems(arr: unknown): PnLLineItem[] {
  if (!Array.isArray(arr)) return [];
  return arr.filter(isRecord).map((row, idx) => {
    const nested = row.children ?? row.items ?? row.subGroups ?? row.accounts;
    return {
      id: pickString(row, ['id', 'groupId', 'ledgerId'], `line-${idx}`),
      name: pickString(row, ['name', 'groupName', 'ledgerName', 'accountName', 'title'], 'Item'),
      amount: pickNumber(row, ['amount', 'balance', 'total', 'value']),
      children: Array.isArray(nested) ? mapLineItems(nested) : undefined,
    };
  });
}

export function normalizeTradingPnL(raw: unknown): TradingPnLData {
  const rec = asRecord(raw);
  const incomeRaw =
    rec.incomeGroups ?? rec.income ?? rec.incomes ?? rec.credits ?? rec.directAndIndirectIncome;
  const expenseRaw =
    rec.expenseGroups ?? rec.expenses ?? rec.expense ?? rec.debits ?? rec.directAndIndirectExpenses;

  const incomeGroups = mapLineItems(incomeRaw);
  const expenseGroups = mapLineItems(expenseRaw);

  const calcIncome = incomeGroups.reduce((s, x) => s + x.amount, 0);
  const calcExpense = expenseGroups.reduce((s, x) => s + x.amount, 0);

  const totalIncome = pickNumber(rec, ['totalIncome', 'grossIncome', 'totalRevenue', 'incomeTotal'], calcIncome);
  const totalExpense = pickNumber(rec, ['totalExpense', 'totalExpenses', 'expenseTotal'], calcExpense);
  const grossProfit = pickNumber(rec, ['grossProfit', 'grossMargin'], totalIncome - totalExpense);
  const netProfit = pickNumber(rec, ['netProfit', 'netProfitLoss', 'netIncome', 'profitOrLoss'], totalIncome - totalExpense);

  return {
    totalIncome,
    totalExpense,
    grossProfit,
    netProfit,
    incomeGroups,
    expenseGroups,
  };
}

function mapBSGroups(raw: unknown): BalanceSheetGroup[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(isRecord).map((row, idx) => {
    const rawItems = row.items ?? row.accounts ?? row.ledgers ?? row.children;
    const items = Array.isArray(rawItems)
      ? rawItems.filter(isRecord).map((item, j) => ({
          id: pickString(item, ['id', 'ledgerId'], `bs-${idx}-${j}`),
          name: pickString(item, ['name', 'ledgerName', 'accountName'], 'Account'),
          amount: pickNumber(item, ['amount', 'balance', 'closingBalance', 'value']),
        }))
      : [];
    const itemsSum = items.reduce((s, it) => s + it.amount, 0);
    return {
      id: pickString(row, ['id', 'groupId'], `bs-grp-${idx}`),
      name: pickString(row, ['name', 'groupName', 'category'], 'Group'),
      total: pickNumber(row, ['total', 'amount', 'balance'], itemsSum),
      items,
    };
  });
}

export function normalizeBalanceSheet(raw: unknown): BalanceSheetData {
  const rec = asRecord(raw);
  const assets = mapBSGroups(rec.assets ?? rec.Assets ?? rec.assetGroups);
  const liabilities = mapBSGroups(
    rec.liabilities ?? rec.Liabilities ?? rec.liabilitiesAndEquity ?? rec.liabilityGroups
  );

  const totalAssets = pickNumber(
    rec,
    ['totalAssets', 'assetsTotal'],
    assets.reduce((s, g) => s + g.total, 0)
  );
  const totalLiabilities = pickNumber(
    rec,
    ['totalLiabilities', 'liabilitiesTotal', 'totalLiabilitiesAndEquity'],
    liabilities.reduce((s, g) => s + g.total, 0)
  );
  const netWorth = pickNumber(rec, ['netWorth', 'equity', 'capital'], totalAssets - totalLiabilities);

  return { totalAssets, totalLiabilities, netWorth, assets, liabilities };
}

export function normalizeTrialBalance(raw: unknown): TrialBalanceData {
  const rec = asRecord(raw);
  const rowsRaw = extractArray(raw, ['accounts', 'entries', 'trialBalance', 'rows']);
  const rows: TrialBalanceRow[] = rowsRaw.map((row, idx) => ({
    id: pickString(row, ['id', 'accountId', 'ledgerId'], `tb-${idx}`),
    accountName: pickString(row, ['accountName', 'ledgerName', 'name', 'particulars'], 'Account'),
    groupName: pickString(row, ['groupName', 'parentGroup', 'category'], '') || undefined,
    debit: pickNumber(row, ['debit', 'debitAmount', 'dr', 'closingDebit']),
    credit: pickNumber(row, ['credit', 'creditAmount', 'cr', 'closingCredit']),
  }));

  const sumDr = rows.reduce((s, r) => s + r.debit, 0);
  const sumCr = rows.reduce((s, r) => s + r.credit, 0);
  const totalDebit = pickNumber(rec, ['totalDebit', 'debitTotal'], sumDr);
  const totalCredit = pickNumber(rec, ['totalCredit', 'creditTotal'], sumCr);

  return {
    rows,
    totalDebit,
    totalCredit,
    isBalanced: Math.abs(totalDebit - totalCredit) < 0.5,
  };
}

export function normalizeCashBankFlow(raw: unknown): CashBankFlowData {
  const rec = asRecord(raw);
  const seriesRaw = Array.isArray(rec.series ?? rec.chart ?? rec.daily)
    ? ((rec.series ?? rec.chart ?? rec.daily) as UnknownRecord[]).filter(isRecord)
    : [];
  const txRaw = extractArray(raw, ['transactions', 'postings', 'entries', 'movements']);

  const openingBalance = pickNumber(rec, ['openingBalance', 'opening', 'openingCash', 'openingBank']);
  const totalInflow = pickNumber(rec, ['totalInflow', 'inflow', 'totalReceipts', 'totalDebit', 'receipts']);
  const totalOutflow = pickNumber(rec, ['totalOutflow', 'outflow', 'totalPayments', 'totalCredit', 'payments']);
  const closingBalance = pickNumber(
    rec,
    ['closingBalance', 'closing', 'closingCash', 'closingBank'],
    openingBalance + totalInflow - totalOutflow
  );

  const series: FlowPoint[] = seriesRaw.map((p, idx) => ({
    label: pickString(p, ['label', 'date', 'period'], `D${idx + 1}`),
    inflow: pickNumber(p, ['inflow', 'receipts', 'debit', 'in']),
    outflow: pickNumber(p, ['outflow', 'payments', 'credit', 'out']),
  }));

  const transactions: FlowTransaction[] = txRaw.map((row, idx) => {
    const debit = pickNumber(row, ['debit', 'inflow', 'receipt']);
    const credit = pickNumber(row, ['credit', 'outflow', 'payment']);
    const rawType = pickString(row, ['type', 'direction', 'flowType'], '').toLowerCase();
    const isOut = rawType.includes('out') || rawType.includes('pay') || rawType === 'cr' || credit > debit;
    const amount = pickNumber(row, ['amount', 'value'], isOut ? credit : debit);
    return {
      id: pickString(row, ['id', 'postingId', 'voucherId'], `flow-${idx}`),
      date: pickString(row, ['date', 'postingDate', 'voucherDate'], ''),
      particulars: pickString(
        row,
        ['particulars', 'narration', 'ledgerName', 'description', 'partyName'],
        'Ledger Entry'
      ),
      voucherNo: pickString(row, ['voucherNo', 'referenceNo', 'billNo'], '') || undefined,
      type: isOut ? 'outflow' : 'inflow',
      amount,
      balance: pickOptionalNumber(row, ['balance', 'runningBalance']),
    };
  });

  return { openingBalance, totalInflow, totalOutflow, closingBalance, series, transactions };
}

export function normalizeSundryDebtors(raw: unknown): SundryDebtorsData {
  const rec = asRecord(raw);
  const rows = extractArray(raw, ['debtors', 'customers', 'receivables']);
  const debtors: SundryDebtor[] = rows
    .map((row, idx) => ({
      id: pickString(row, ['id', 'customerId', 'ledgerId'], `deb-${idx}`),
      name: pickString(row, ['name', 'customerName', 'ledgerName', 'partyName'], 'Customer'),
      phone: pickString(row, ['phone', 'mobile', 'contactNo'], '') || undefined,
      amountDue: pickNumber(row, ['amountDue', 'balance', 'receivable', 'closingBalance', 'dueAmount']),
      overdueDays: pickOptionalNumber(row, ['overdueDays', 'daysOverdue', 'ageDays']),
      agingBucket: pickString(row, ['agingBucket', 'aging', 'bucket'], '') || undefined,
      lastPaymentDate: pickString(row, ['lastPaymentDate', 'lastReceiptDate'], '') || undefined,
    }))
    .sort((a, b) => b.amountDue - a.amountDue);

  const calcTotal = debtors.reduce((s, d) => s + d.amountDue, 0);
  const totalReceivable = pickNumber(rec, ['totalReceivable', 'totalDue', 'totalBalance'], calcTotal);
  return { totalReceivable, debtors };
}

export function normalizeLedgerPostings(raw: unknown): LedgerPosting[] {
  const rows = extractArray(raw, ['postings', 'entries', 'transactions', 'ledgerPostings']);
  return rows.map((row, idx) => ({
    id: pickString(row, ['id', 'postingId', 'voucherId'], `led-${idx}`),
    date: pickString(row, ['date', 'postingDate', 'voucherDate', 'entryDate'], ''),
    voucherNo: pickString(row, ['voucherNo', 'referenceNo', 'billNo'], `VCH-${idx + 1}`),
    voucherType: pickString(row, ['voucherType', 'type', 'entryType'], 'Journal'),
    ledgerName: pickString(row, ['ledgerName', 'accountName', 'partyName'], 'General Account'),
    particulars: pickString(row, ['particulars', 'narration', 'description', 'remarks'], '—'),
    debit: pickNumber(row, ['debit', 'debitAmount', 'dr']),
    credit: pickNumber(row, ['credit', 'creditAmount', 'cr']),
  }));
}
