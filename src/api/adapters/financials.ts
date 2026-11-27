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
  capitalEquity: number;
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
  customerId: number;
  customerName: string;
  phone?: string;
  outstandingBalance: number;
  creditLimit?: number;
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
  const incomeGroups = mapLineItems(rec.incomeGroups ?? rec.income ?? rec.incomes);
  const expenseGroups = mapLineItems(rec.expenseGroups ?? rec.expenses ?? rec.expense);

  const calcIncome = incomeGroups.reduce((s, x) => s + x.amount, 0);
  const calcExpense = expenseGroups.reduce((s, x) => s + x.amount, 0);

  const totalIncome = pickNumber(
    rec,
    ['total_income', 'totalIncome', 'grossIncome', 'totalRevenue'],
    calcIncome
  );
  const totalExpense = pickNumber(
    rec,
    ['total_expense', 'totalExpense', 'totalExpenses'],
    calcExpense
  );
  const grossProfit = pickNumber(
    rec,
    ['gross_profit', 'grossProfit', 'grossMargin'],
    totalIncome - totalExpense
  );
  const netProfit = pickNumber(
    rec,
    ['net_profit', 'netProfit', 'netProfitLoss', 'netIncome'],
    grossProfit
  );

  return { totalIncome, totalExpense, grossProfit, netProfit, incomeGroups, expenseGroups };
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
    ['total_assets', 'totalAssets', 'assetsTotal'],
    assets.reduce((s, g) => s + g.total, 0)
  );
  const totalLiabilities = pickNumber(
    rec,
    ['total_liabilities', 'totalLiabilities', 'liabilitiesTotal'],
    liabilities.reduce((s, g) => s + g.total, 0)
  );
  const capitalEquity = pickNumber(
    rec,
    ['capital_equity', 'capitalEquity', 'netWorth', 'net_worth', 'equity'],
    totalAssets - totalLiabilities
  );

  return { totalAssets, totalLiabilities, capitalEquity, assets, liabilities };
}

export function normalizeTrialBalance(raw: unknown): TrialBalanceData {
  const rec = asRecord(raw);
  const rowsRaw = extractArray(raw, ['accounts', 'entries', 'trialBalance', 'rows']);
  const rows: TrialBalanceRow[] = rowsRaw.map((row, idx) => ({
    id: pickString(row, ['id', 'account_id', 'accountId', 'ledger_id', 'ledgerId'], `tb-${idx}`),
    accountName: pickString(
      row,
      ['account_name', 'accountName', 'ledger_name', 'ledgerName', 'name', 'particulars'],
      'Account'
    ),
    groupName: pickString(row, ['group_name', 'groupName', 'parentGroup', 'category'], '') || undefined,
    debit: pickNumber(row, ['debit', 'debit_amount', 'debitAmount', 'dr', 'closing_debit']),
    credit: pickNumber(row, ['credit', 'credit_amount', 'creditAmount', 'cr', 'closing_credit']),
  }));

  const sumDr = rows.reduce((s, r) => s + r.debit, 0);
  const sumCr = rows.reduce((s, r) => s + r.credit, 0);
  const totalDebit = pickNumber(rec, ['total_debit', 'totalDebit', 'debitTotal'], sumDr);
  const totalCredit = pickNumber(rec, ['total_credit', 'totalCredit', 'creditTotal'], sumCr);

  return { rows, totalDebit, totalCredit, isBalanced: Math.abs(totalDebit - totalCredit) < 0.5 };
}

export function normalizeCashBankFlow(raw: unknown): CashBankFlowData {
  const rec = asRecord(raw);
  const seriesRaw = Array.isArray(rec.series ?? rec.chart ?? rec.daily)
    ? ((rec.series ?? rec.chart ?? rec.daily) as UnknownRecord[]).filter(isRecord)
    : [];
  const txRaw = extractArray(raw, ['transactions', 'postings', 'entries', 'movements']);

  const openingBalance = pickNumber(rec, ['opening_balance', 'openingBalance', 'opening']);
  const totalInflow = pickNumber(rec, ['total_inflow', 'totalInflow', 'inflow', 'total_receipts', 'receipts']);
  const totalOutflow = pickNumber(rec, ['total_outflow', 'totalOutflow', 'outflow', 'total_payments', 'payments']);
  const closingBalance = pickNumber(
    rec,
    ['closing_balance', 'closingBalance', 'closing'],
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
      id: pickString(row, ['id', 'posting_id', 'postingId', 'voucher_id'], `flow-${idx}`),
      date: pickString(row, ['date', 'posting_date', 'postingDate', 'voucher_date'], ''),
      particulars: pickString(
        row,
        ['particulars', 'narration', 'ledger_name', 'ledgerName', 'description', 'party_name'],
        'Ledger Entry'
      ),
      voucherNo: pickString(row, ['voucher_no', 'voucherNo', 'reference_no'], '') || undefined,
      type: isOut ? 'outflow' : 'inflow',
      amount,
      balance: pickOptionalNumber(row, ['balance', 'running_balance', 'runningBalance']),
    };
  });

  return { openingBalance, totalInflow, totalOutflow, closingBalance, series, transactions };
}

export function normalizeSundryDebtors(raw: unknown): SundryDebtorsData {
  const rec = asRecord(raw);
  const rows = extractArray(raw, ['debtors', 'customers', 'receivables']);
  const debtors: SundryDebtor[] = rows
    .map((row, idx) => ({
      customerId: pickNumber(row, ['customer_id', 'id', 'ledger_id'], idx + 1),
      customerName: pickString(row, ['customer_name', 'name', 'ledger_name', 'party_name'], 'Customer'),
      phone: pickString(row, ['phone', 'mobile', 'contact_no'], '') || undefined,
      outstandingBalance: pickNumber(row, [
        'outstanding_balance',
        'amount_due',
        'amountDue',
        'balance',
        'closing_balance',
      ]),
      creditLimit: pickOptionalNumber(row, ['credit_limit', 'creditLimit']),
      overdueDays: pickOptionalNumber(row, ['overdue_days', 'overdueDays', 'days_overdue']),
      agingBucket: pickString(row, ['aging_bucket', 'agingBucket', 'aging'], '') || undefined,
      lastPaymentDate: pickString(row, ['last_payment_date', 'lastPaymentDate'], '') || undefined,
    }))
    .sort((a, b) => b.outstandingBalance - a.outstandingBalance);

  const calcTotal = debtors.reduce((s, d) => s + d.outstandingBalance, 0);
  const totalReceivable = pickNumber(rec, ['total_receivable', 'totalReceivable', 'totalDue'], calcTotal);
  return { totalReceivable, debtors };
}

export function normalizeLedgerPostings(raw: unknown): LedgerPosting[] {
  const rows = extractArray(raw, ['postings', 'entries', 'transactions', 'ledgerPostings']);
  return rows.map((row, idx) => ({
    id: pickString(row, ['id', 'posting_id', 'postingId', 'voucher_id'], `led-${idx}`),
    date: pickString(row, ['date', 'posting_date', 'postingDate', 'voucher_date', 'entry_date'], ''),
    voucherNo: pickString(row, ['voucher_no', 'voucherNo', 'voucher_number', 'reference_no'], `VCH-${idx + 1}`),
    voucherType: pickString(row, ['voucher_type', 'voucherType', 'type'], 'Journal'),
    ledgerName: pickString(row, ['ledger_name', 'ledgerName', 'account_name', 'accountName'], 'Ledger'),
    particulars: pickString(row, ['particulars', 'narration', 'description', 'remarks'], '—'),
    debit: pickNumber(row, ['debit', 'debit_amount', 'debitAmount', 'dr']),
    credit: pickNumber(row, ['credit', 'credit_amount', 'creditAmount', 'cr']),
  }));
}
