import { API_ENDPOINTS } from '@/api/endpoints';

export const mockPayloads: Record<string, unknown> = {
  [API_ENDPOINTS.DASHBOARD_REVENUE]: {
    revenue: 4865200,
    changePercent: 14.2,
    previousValue: 4260200,
    subtitle: 'Gross receipts incl. retail & wholesale',
  },
  [API_ENDPOINTS.DASHBOARD_TOTAL_SALES]: {
    totalSales: 4528400,
    changePercent: 11.8,
    previousValue: 4050440,
    subtitle: '1,842 invoices',
  },
  [API_ENDPOINTS.DASHBOARD_TOTAL_PURCHASES]: {
    totalPurchases: 2415000,
    changePercent: -4.6,
    previousValue: 2531400,
    subtitle: 'Paper, print & third-party books',
  },
  [API_ENDPOINTS.DASHBOARD_CUSTOMER_COUNT]: {
    count: 12480,
    changePercent: 6.4,
    subtitle: 'Active retail & institutional',
  },
  [API_ENDPOINTS.DASHBOARD_NEW_CUSTOMER_COUNT]: {
    count: 418,
    changePercent: 19.5,
    subtitle: 'First-time buyers in period',
  },
  [API_ENDPOINTS.DASHBOARD_SALE_OVERVIEW]: {
    daily: [
      { label: '01 Nov', sales: 142000, purchases: 72000, orders: 64 },
      { label: '03 Nov', sales: 168500, purchases: 89000, orders: 72 },
      { label: '05 Nov', sales: 131000, purchases: 54000, orders: 58 },
      { label: '07 Nov', sales: 194000, purchases: 112000, orders: 84 },
      { label: '09 Nov', sales: 221000, purchases: 96000, orders: 95 },
      { label: '11 Nov', sales: 176500, purchases: 82000, orders: 79 },
      { label: '13 Nov', sales: 248000, purchases: 135000, orders: 108 },
      { label: '15 Nov', sales: 215400, purchases: 91000, orders: 92 },
      { label: '17 Nov', sales: 263000, purchases: 118000, orders: 114 },
      { label: '19 Nov', sales: 239000, purchases: 105000, orders: 101 },
      { label: '21 Nov', sales: 287500, purchases: 142000, orders: 126 },
      { label: '23 Nov', sales: 271000, purchases: 98000, orders: 119 },
    ],
    weekly: [
      { label: 'Wk 1', sales: 985000, purchases: 540000, orders: 412 },
      { label: 'Wk 2', sales: 1142000, purchases: 615000, orders: 478 },
      { label: 'Wk 3', sales: 1284000, purchases: 690000, orders: 531 },
      { label: 'Wk 4', sales: 1117400, purchases: 570000, orders: 421 },
    ],
    monthly: [
      { label: 'Jun', sales: 3620000, purchases: 1980000, orders: 1490 },
      { label: 'Jul', sales: 3910000, purchases: 2120000, orders: 1610 },
      { label: 'Aug', sales: 4180000, purchases: 2240000, orders: 1705 },
      { label: 'Sep', sales: 3890000, purchases: 2050000, orders: 1588 },
      { label: 'Oct', sales: 4320000, purchases: 2360000, orders: 1790 },
      { label: 'Nov', sales: 4528400, purchases: 2415000, orders: 1842 },
    ],
  },
  [API_ENDPOINTS.DASHBOARD_BEST_SELLING_PRODUCTS]: [
    { id: 'b1', name: 'Malabar Chronicles (Hardcover)', author: 'M. Mukundan', quantity: 642, revenue: 385200 },
    { id: 'b2', name: 'Aadujeevitham – Collector Ed.', author: 'Benyamin', quantity: 530, revenue: 265000 },
    { id: 'b3', name: 'Kerala Architecture Heritage', author: 'Dr. Ashalatha Thampuran', quantity: 294, revenue: 249900 },
    { id: 'b4', name: 'Complete PSC Rank File 2026', author: 'Olive Editorial', quantity: 488, revenue: 234240 },
    { id: 'b5', name: 'Monsoon Letters & Essays', author: 'K.R. Meera', quantity: 415, revenue: 186750 },
  ],
  [API_ENDPOINTS.DASHBOARD_RECENT_SALES]: [
    { id: 'rs1', invoiceNo: 'OLV-26-8412', customerName: 'Kozhikode Public Library', date: '2026-11-25', amount: 84500, paymentMode: 'NEFT', status: 'Paid' },
    { id: 'rs2', invoiceNo: 'OLV-26-8411', customerName: 'St. Teresa College Bookstall', date: '2026-11-25', amount: 46200, paymentMode: 'UPI', status: 'Paid' },
    { id: 'rs3', invoiceNo: 'OLV-26-8410', customerName: 'Walk-in Retail #418', date: '2026-11-24', amount: 3450, paymentMode: 'Cash', status: 'Paid' },
    { id: 'rs4', invoiceNo: 'OLV-26-8409', customerName: 'Ernakulam Book Centre', date: '2026-11-24', amount: 112800, paymentMode: 'Credit', status: 'Credit' },
    { id: 'rs5', invoiceNo: 'OLV-26-8408', customerName: 'Dr. Krishnan Nair', date: '2026-11-23', amount: 6890, paymentMode: 'Card', status: 'Paid' },
  ],
  [API_ENDPOINTS.DASHBOARD_RECENT_PURCHASES]: [
    { id: 'rp1', invoiceNo: 'PUR-26-1194', supplierName: 'Malayala Offset Press', date: '2026-11-24', amount: 325000, paymentMode: 'Bank', status: 'Settled' },
    { id: 'rp2', invoiceNo: 'PUR-26-1193', supplierName: 'BILT Paper Distributors', date: '2026-11-23', amount: 218400, paymentMode: 'Credit', status: 'Pending' },
    { id: 'rp3', invoiceNo: 'PUR-26-1192', supplierName: 'Penguin Random House India', date: '2026-11-22', amount: 164500, paymentMode: 'NEFT', status: 'Settled' },
    { id: 'rp4', invoiceNo: 'PUR-26-1191', supplierName: 'DC Books Wholesale', date: '2026-11-21', amount: 98200, paymentMode: 'UPI', status: 'Settled' },
    { id: 'rp5', invoiceNo: 'PUR-26-1190', supplierName: 'Sree Rama Binding Works', date: '2026-11-20', amount: 54000, paymentMode: 'Cash', status: 'Settled' },
  ],

  // Financials
  [API_ENDPOINTS.REPORT_TRADING_PNL]: {
    totalIncome: 4865200,
    totalExpense: 3948100,
    grossProfit: 1842600,
    netProfit: 917100,
    incomeGroups: [
      {
        id: 'inc-1',
        name: 'Book Sales & Publishing',
        amount: 4528400,
        children: [
          { id: 'inc-1a', name: 'Retail Store Sales', amount: 2684000 },
          { id: 'inc-1b', name: 'Wholesale & Institutional', amount: 1524400 },
          { id: 'inc-1c', name: 'Online & Book Fair Sales', amount: 320000 },
        ],
      },
      {
        id: 'inc-2',
        name: 'Other Direct & Indirect Income',
        amount: 336800,
        children: [
          { id: 'inc-2a', name: 'Subsidiary & Translation Rights', amount: 215000 },
          { id: 'inc-2b', name: 'Stationery & Merchandise', amount: 121800 },
        ],
      },
    ],
    expenseGroups: [
      {
        id: 'exp-1',
        name: 'Cost of Goods & Printing',
        amount: 2685800,
        children: [
          { id: 'exp-1a', name: 'Paper & Offset Printing', amount: 1420000 },
          { id: 'exp-1b', name: 'Third-Party Book Purchases', amount: 995000 },
          { id: 'exp-1c', name: 'Author Royalties Accrued', amount: 270800 },
        ],
      },
      {
        id: 'exp-2',
        name: 'Operating & Admin Expenses',
        amount: 1262300,
        children: [
          { id: 'exp-2a', name: 'Staff Salaries & Benefits', amount: 685000 },
          { id: 'exp-2b', name: 'Showroom Rent & Utilities', amount: 312000 },
          { id: 'exp-2c', name: 'Freight, Courier & Packaging', amount: 165300 },
          { id: 'exp-2d', name: 'Marketing & Book Launch Events', amount: 100000 },
        ],
      },
    ],
  },
  [API_ENDPOINTS.REPORT_BALANCE_SHEET]: {
    totalAssets: 34280000,
    totalLiabilities: 34280000,
    netWorth: 24860000,
    assets: [
      {
        id: 'bs-a1',
        name: 'Fixed Assets',
        total: 12850000,
        items: [
          { id: 'a1a', name: 'Showroom Buildings & Interiors', amount: 9400000 },
          { id: 'a1b', name: 'Printing & Binding Machinery', amount: 2450000 },
          { id: 'a1c', name: 'IT, POS & Office Equipment', amount: 1000000 },
        ],
      },
      {
        id: 'bs-a2',
        name: 'Current Assets',
        total: 21430000,
        items: [
          { id: 'a2a', name: 'Closing Book Inventory', amount: 11840000 },
          { id: 'a2b', name: 'Sundry Debtors (Receivables)', amount: 4285000 },
          { id: 'a2c', name: 'Bank Balances (SBI / Federal)', amount: 4620000 },
          { id: 'a2d', name: 'Cash in Hand (Counters)', amount: 685000 },
        ],
      },
    ],
    liabilities: [
      {
        id: 'bs-l1',
        name: 'Capital & Reserves',
        total: 24860000,
        items: [
          { id: 'l1a', name: 'Owner Capital Account', amount: 18500000 },
          { id: 'l1b', name: 'Retained Earnings & Reserves', amount: 5442900 },
          { id: 'l1c', name: 'Current Period Net Profit', amount: 917100 },
        ],
      },
      {
        id: 'bs-l2',
        name: 'Current & Long-Term Liabilities',
        total: 9420000,
        items: [
          { id: 'l2a', name: 'Sundry Creditors (Press & Vendors)', amount: 4120000 },
          { id: 'l2b', name: 'Author Royalties Payable', amount: 1685000 },
          { id: 'l2c', name: 'Term Loan – Printing Press', amount: 3150000 },
          { id: 'l2d', name: 'Duties, GST & Salary Payable', amount: 465000 },
        ],
      },
    ],
  },
  [API_ENDPOINTS.REPORT_TRIAL_BALANCE]: {
    totalDebit: 41295000,
    totalCredit: 41295000,
    rows: [
      { id: 'tb1', accountName: 'Owner Capital Account', groupName: 'Capital', debit: 0, credit: 18500000 },
      { id: 'tb2', accountName: 'Retained Reserves', groupName: 'Capital', debit: 0, credit: 5442900 },
      { id: 'tb3', accountName: 'Showroom & Press Fixed Assets', groupName: 'Fixed Assets', debit: 12850000, credit: 0 },
      { id: 'tb4', accountName: 'Opening & Closing Stock', groupName: 'Inventory', debit: 11840000, credit: 0 },
      { id: 'tb5', accountName: 'Sales – Olive Publications', groupName: 'Income', debit: 0, credit: 4528400 },
      { id: 'tb6', accountName: 'Rights & Other Income', groupName: 'Income', debit: 0, credit: 336800 },
      { id: 'tb7', accountName: 'Purchases & Printing Cost', groupName: 'Expense', debit: 2685800, credit: 0 },
      { id: 'tb8', accountName: 'Operating & Salary Expenses', groupName: 'Expense', debit: 1262300, credit: 0 },
      { id: 'tb9', accountName: 'Sundry Debtors', groupName: 'Current Assets', debit: 4285000, credit: 0 },
      { id: 'tb10', accountName: 'SBI & Federal Bank Accounts', groupName: 'Bank', debit: 4620000, credit: 0 },
      { id: 'tb11', accountName: 'Cash in Hand', groupName: 'Cash', debit: 685000, credit: 0 },
      { id: 'tb12', accountName: 'Sundry Creditors & Payables', groupName: 'Liabilities', debit: 0, credit: 9420000 },
      { id: 'tb13', accountName: 'Loans & Advances Given', groupName: 'Current Assets', debit: 3066900, credit: 3066900 },
    ],
  },
  [API_ENDPOINTS.REPORT_CASH_FLOW]: {
    openingBalance: 412000,
    totalInflow: 1485000,
    totalOutflow: 1212000,
    closingBalance: 685000,
    series: [
      { label: 'Wk 1', inflow: 342000, outflow: 280000 },
      { label: 'Wk 2', inflow: 388000, outflow: 315000 },
      { label: 'Wk 3', inflow: 415000, outflow: 348000 },
      { label: 'Wk 4', inflow: 340000, outflow: 269000 },
    ],
    transactions: [
      { id: 'cf1', date: '2026-11-25', particulars: 'Counter 1 Daily Cash Sales', voucherNo: 'CSH-881', type: 'inflow', amount: 64200, balance: 685000 },
      { id: 'cf2', date: '2026-11-24', particulars: 'Cash Deposit to Federal Bank', voucherNo: 'CNT-209', type: 'outflow', amount: 150000, balance: 620800 },
      { id: 'cf3', date: '2026-11-24', particulars: 'Counter 2 Book Fair Receipts', voucherNo: 'CSH-879', type: 'inflow', amount: 92400, balance: 770800 },
      { id: 'cf4', date: '2026-11-23', particulars: 'Courier & Local Freight Petty Cash', voucherNo: 'PAY-412', type: 'outflow', amount: 14800, balance: 678400 },
    ],
  },
  [API_ENDPOINTS.REPORT_BANK_FLOW]: {
    openingBalance: 3680000,
    totalInflow: 3180000,
    totalOutflow: 2240000,
    closingBalance: 4620000,
    series: [
      { label: 'Wk 1', inflow: 740000, outflow: 520000 },
      { label: 'Wk 2', inflow: 820000, outflow: 610000 },
      { label: 'Wk 3', inflow: 890000, outflow: 585000 },
      { label: 'Wk 4', inflow: 730000, outflow: 525000 },
    ],
    transactions: [
      { id: 'bf1', date: '2026-11-25', particulars: 'UPI / Razorpay Settlement – Federal Bank', voucherNo: 'BNK-904', type: 'inflow', amount: 248500, balance: 4620000 },
      { id: 'bf2', date: '2026-11-24', particulars: 'NEFT to Malayala Offset Press', voucherNo: 'NEFT-331', type: 'outflow', amount: 325000, balance: 4371500 },
      { id: 'bf3', date: '2026-11-23', particulars: 'Kozhikode Public Library NEFT', voucherNo: 'BNK-901', type: 'inflow', amount: 184000, balance: 4696500 },
      { id: 'bf4', date: '2026-11-22', particulars: 'Staff Salary Batch Payout (SBI)', voucherNo: 'SAL-112', type: 'outflow', amount: 412000, balance: 4512500 },
    ],
  },
  [API_ENDPOINTS.REPORT_SUNDRY_DEBTORS]: {
    totalReceivable: 4285000,
    debtors: [
      { id: 'd1', name: 'Ernakulam Book Centre', phone: '+91 98470 11223', amountDue: 845000, overdueDays: 42, agingBucket: '31–60 days', lastPaymentDate: '2026-10-14' },
      { id: 'd2', name: 'Thrissur Current Books', phone: '+91 94471 88412', amountDue: 692000, overdueDays: 18, agingBucket: '0–30 days', lastPaymentDate: '2026-11-05' },
      { id: 'd3', name: 'Kerala State Library Council', phone: '+91 471 2324100', amountDue: 615000, overdueDays: 68, agingBucket: '60+ days', lastPaymentDate: '2026-09-18' },
      { id: 'd4', name: 'Calicut University Co-op Store', phone: '+91 98952 44109', amountDue: 488000, overdueDays: 12, agingBucket: '0–30 days', lastPaymentDate: '2026-11-12' },
      { id: 'd5', name: 'Kottayam Academic Distributors', phone: '+91 94460 77210', amountDue: 394000, overdueDays: 35, agingBucket: '31–60 days', lastPaymentDate: '2026-10-20' },
      { id: 'd6', name: 'Malappuram Book House', phone: '+91 97450 31900', amountDue: 276000, overdueDays: 9, agingBucket: '0–30 days', lastPaymentDate: '2026-11-15' },
    ],
  },
  [API_ENDPOINTS.REPORT_LEDGER_POSTINGS]: [
    { id: 'lp1', date: '2026-11-25', voucherNo: 'INV-8412', voucherType: 'Sales', ledgerName: 'Kozhikode Public Library', particulars: '420 assorted Malayalam literary titles', debit: 84500, credit: 0 },
    { id: 'lp2', date: '2026-11-25', voucherNo: 'RCP-3041', voucherType: 'Receipt', ledgerName: 'Federal Bank Current A/c', particulars: 'UPI batch settlement 24 Nov', debit: 248500, credit: 0 },
    { id: 'lp3', date: '2026-11-24', voucherNo: 'PUR-1194', voucherType: 'Purchase', ledgerName: 'Malayala Offset Press', particulars: 'Print run 5,000 copies Malabar Chronicles', debit: 0, credit: 325000 },
    { id: 'lp4', date: '2026-11-24', voucherNo: 'JRN-512', voucherType: 'Journal', ledgerName: 'Author Royalty Provision', particulars: 'Monthly royalty accrual Nov Wk3', debit: 68400, credit: 68400 },
    { id: 'lp5', date: '2026-11-23', voucherNo: 'PAY-412', voucherType: 'Payment', ledgerName: 'Petty Cash Counter', particulars: 'DTDC & India Post book parcels', debit: 0, credit: 14800 },
  ],

  // Sales & Purchases
  [API_ENDPOINTS.REPORT_SALES_SUMMARY]: {
    totalAmount: 4528400,
    count: 1842,
    averageValue: 2458,
    taxAmount: 142800,
    discountAmount: 218400,
    netAmount: 4310000,
  },
  [API_ENDPOINTS.REPORT_SALES_SETTLEMENT]: [
    { id: 's1', mode: 'UPI / QR', amount: 1842000, count: 940, percentage: 40.7 },
    { id: 's2', mode: 'Cash', amount: 1125000, count: 582, percentage: 24.8 },
    { id: 's3', mode: 'Credit / Invoice', amount: 894400, count: 112, percentage: 19.8 },
    { id: 's4', mode: 'Card / POS', amount: 482000, count: 184, percentage: 10.6 },
    { id: 's5', mode: 'NEFT / Bank', amount: 185000, count: 24, percentage: 4.1 },
  ],
  [API_ENDPOINTS.REPORT_PURCHASES_SUMMARY]: {
    totalAmount: 2415000,
    count: 86,
    averageValue: 28081,
    taxAmount: 198400,
    discountAmount: 74200,
    netAmount: 2340800,
  },
  [API_ENDPOINTS.REPORT_PURCHASES_SETTLEMENT]: [
    { id: 'p1', mode: 'NEFT / RTGS', amount: 1280000, count: 32, percentage: 53.0 },
    { id: 'p2', mode: 'Vendor Credit', amount: 742000, count: 28, percentage: 30.7 },
    { id: 'p3', mode: 'UPI / Bank', amount: 285000, count: 18, percentage: 11.8 },
    { id: 'p4', mode: 'Cash', amount: 108000, count: 8, percentage: 4.5 },
  ],
  [API_ENDPOINTS.REPORT_SALE_RETURNS_SUMMARY]: {
    totalAmount: 96400,
    count: 27,
    items: [
      { id: 'sr1', referenceNo: 'CN-26-104', partyName: 'Thrissur Current Books', date: '2026-11-22', reason: 'Unsold fair consignment return', amount: 42800 },
      { id: 'sr2', referenceNo: 'CN-26-103', partyName: 'Malappuram Book House', date: '2026-11-19', reason: 'Transit spine damage (18 copies)', amount: 18600 },
      { id: 'sr3', referenceNo: 'CN-26-102', partyName: 'Walk-in Retail #391', date: '2026-11-16', reason: 'Duplicate edition exchange', amount: 2400 },
    ],
  },
  [API_ENDPOINTS.REPORT_PURCHASE_RETURNS_SUMMARY]: {
    totalAmount: 54200,
    count: 6,
    items: [
      { id: 'pr1', referenceNo: 'DN-26-041', partyName: 'Malayala Offset Press', date: '2026-11-20', reason: 'Misprinted signature pages (batch 4B)', amount: 38200 },
      { id: 'pr2', referenceNo: 'DN-26-040', partyName: 'Penguin Random House India', date: '2026-11-14', reason: 'Damaged carton on arrival', amount: 16000 },
    ],
  },
  [API_ENDPOINTS.REPORT_GROUP_WISE_SALE]: [
    { id: 'gs1', groupName: 'Malayalam Fiction & Novels', amount: 1642000, quantity: 4120 },
    { id: 'gs2', groupName: 'Academic & PSC Guides', amount: 1128000, quantity: 2640 },
    { id: 'gs3', groupName: 'History, Culture & Memoirs', amount: 748400, quantity: 1410 },
    { id: 'gs4', groupName: 'Children & Illustrated Books', amount: 562000, quantity: 2180 },
    { id: 'gs5', groupName: 'English Literature & Imports', amount: 326200, quantity: 690 },
    { id: 'gs6', groupName: 'Stationery & Bookmarks', amount: 121800, quantity: 1850 },
  ],
  [API_ENDPOINTS.REPORT_GROUP_WISE_PURCHASE]: [
    { id: 'gp1', groupName: 'Paper & Offset Printing', amount: 1085000, quantity: 18 },
    { id: 'gp2', groupName: 'Third-Party Malayalam Titles', amount: 612000, quantity: 3120 },
    { id: 'gp3', groupName: 'English Trade Paperbacks', amount: 448000, quantity: 1420 },
    { id: 'gp4', groupName: 'Binding & Lamination', amount: 164000, quantity: 12 },
    { id: 'gp5', groupName: 'Stationery Stock', amount: 106000, quantity: 1400 },
  ],
  [API_ENDPOINTS.REPORT_DISCOUNTS]: [
    { id: 'dc1', invoiceNo: 'OLV-26-8412', customerName: 'Kozhikode Public Library', date: '2026-11-25', billAmount: 105625, discountAmount: 21125, discountPercent: 20, approvedBy: 'Branch Mgr (CLT)' },
    { id: 'dc2', invoiceNo: 'OLV-26-8409', customerName: 'Ernakulam Book Centre', date: '2026-11-24', billAmount: 150400, discountAmount: 37600, discountPercent: 25, approvedBy: 'Wholesale Desk' },
    { id: 'dc3', invoiceNo: 'OLV-26-8398', customerName: 'St. Teresa College Bookstall', date: '2026-11-22', billAmount: 57750, discountAmount: 11550, discountPercent: 20, approvedBy: 'Branch Mgr (EKM)' },
    { id: 'dc4', invoiceNo: 'OLV-26-8385', customerName: 'Book Fair Combo Offer', date: '2026-11-20', billAmount: 18200, discountAmount: 2730, discountPercent: 15, approvedBy: 'POS Auto' },
  ],

  // Inventory
  [API_ENDPOINTS.REPORT_STOCK_VALUES]: {
    totalValue: 11840000,
    totalUnits: 48620,
    skuCount: 3412,
    lowStockCount: 38,
  },
  [API_ENDPOINTS.REPORT_CURRENT_STOCKS]: {
    totalCount: 12,
    items: [
      { id: 'st1', name: 'Malabar Chronicles (Hardcover)', sku: 'OLV-97881', category: 'Malayalam Fiction', quantity: 840, unitPrice: 420, stockValue: 352800, reorderLevel: 150 },
      { id: 'st2', name: 'Aadujeevitham – Collector Ed.', sku: 'OLV-97882', category: 'Malayalam Fiction', quantity: 620, unitPrice: 350, stockValue: 217000, reorderLevel: 200 },
      { id: 'st3', name: 'Complete PSC Rank File 2026', sku: 'OLV-97910', category: 'Academic & PSC', quantity: 1150, unitPrice: 310, stockValue: 356500, reorderLevel: 300 },
      { id: 'st4', name: 'Kerala Architecture Heritage', sku: 'OLV-97855', category: 'History & Culture', quantity: 145, unitPrice: 680, stockValue: 98600, reorderLevel: 80 },
      { id: 'st5', name: 'Monsoon Letters & Essays', sku: 'OLV-97864', category: 'Malayalam Fiction', quantity: 42, unitPrice: 295, stockValue: 12390, reorderLevel: 100 },
      { id: 'st6', name: 'O.V. Vijayan Selected Works', sku: 'OLV-97821', category: 'Classics', quantity: 318, unitPrice: 490, stockValue: 155820, reorderLevel: 75 },
      { id: 'st7', name: 'Kunjan Nambiar Thullal Kathakal', sku: 'OLV-97804', category: 'Poetry & Folklore', quantity: 274, unitPrice: 240, stockValue: 65760, reorderLevel: 60 },
      { id: 'st8', name: 'Olive Illustrated Panchatantra', sku: 'OLV-97942', category: 'Children', quantity: 540, unitPrice: 210, stockValue: 113400, reorderLevel: 120 },
      { id: 'st9', name: 'UPSC Current Affairs Annual', sku: 'OLV-97988', category: 'Academic & PSC', quantity: 28, unitPrice: 410, stockValue: 11480, reorderLevel: 80 },
      { id: 'st10', name: 'Spices of Kozhikode (Coffee Table)', sku: 'OLV-97899', category: 'History & Culture', quantity: 192, unitPrice: 850, stockValue: 163200, reorderLevel: 40 },
      { id: 'st11', name: 'Basheer Sampoorna Krithikal (Vol 1)', sku: 'OLV-97811', category: 'Classics', quantity: 410, unitPrice: 620, stockValue: 254200, reorderLevel: 100 },
      { id: 'st12', name: 'Olive Premium Kraft Journal A5', sku: 'STN-102', category: 'Stationery', quantity: 960, unitPrice: 120, stockValue: 115200, reorderLevel: 250 },
    ],
  },
  [API_ENDPOINTS.REPORT_PRODUCT_RANKINGS]: [
    { id: 'prk1', name: 'Malabar Chronicles (Hardcover)', category: 'M. Mukundan', quantity: 642, revenue: 385200 },
    { id: 'prk2', name: 'Aadujeevitham – Collector Ed.', category: 'Benyamin', quantity: 530, revenue: 265000 },
    { id: 'prk3', name: 'Complete PSC Rank File 2026', category: 'Olive Editorial', quantity: 488, revenue: 234240 },
    { id: 'prk4', name: 'Monsoon Letters & Essays', category: 'K.R. Meera', quantity: 415, revenue: 186750 },
    { id: 'prk5', name: 'Olive Illustrated Panchatantra', category: 'Children', quantity: 392, revenue: 117600 },
  ],
  [API_ENDPOINTS.REPORT_PRODUCT_REVENUE_RANKINGS]: [
    { id: 'prv1', name: 'Malabar Chronicles (Hardcover)', category: 'M. Mukundan', quantity: 642, revenue: 385200 },
    { id: 'prv2', name: 'Basheer Sampoorna Krithikal (Vol 1)', category: 'Classics', quantity: 295, revenue: 280250 },
    { id: 'prv3', name: 'Aadujeevitham – Collector Ed.', category: 'Benyamin', quantity: 530, revenue: 265000 },
    { id: 'prv4', name: 'Kerala Architecture Heritage', category: 'Dr. Ashalatha', quantity: 294, revenue: 249900 },
    { id: 'prv5', name: 'Complete PSC Rank File 2026', category: 'Olive Editorial', quantity: 488, revenue: 234240 },
  ],
  [API_ENDPOINTS.REPORT_BATCH_EXPIRED]: [
    { id: 'bx1', productName: 'PSC Rank File 2025 Edition', batchNo: 'B-25-JAN', expiryDate: '2026-11-10', daysLeft: -15, quantity: 64, stockValue: 19840 },
    { id: 'bx2', productName: 'Olive Desk Wall Planner 2026', batchNo: 'B-26-PLN', expiryDate: '2026-12-15', daysLeft: 20, quantity: 140, stockValue: 25200 },
    { id: 'bx3', productName: 'UPSC Prelims Quarterly Digest Q3', batchNo: 'B-26-Q3', expiryDate: '2026-11-20', daysLeft: -5, quantity: 35, stockValue: 8750 },
    { id: 'bx4', productName: 'NEET Quick Revision Cards 2026', batchNo: 'B-26-NT2', expiryDate: '2026-12-08', daysLeft: 13, quantity: 82, stockValue: 16400 },
  ],

  // Royalties, Staff & Cashiers
  [API_ENDPOINTS.PRODUCT_AUTHOR_ROYALTY_SUMMARY]: {
    totalPayable: 1685000,
    totalEarned: 3420000,
    authors: [
      { id: 'au1', authorName: 'M. Mukundan', booksCount: 6, totalSalesAmount: 1840000, royaltyEarned: 276000, royaltyPaid: 140000, payableAmount: 136000, royaltyRate: 15 },
      { id: 'au2', authorName: 'K.R. Meera', booksCount: 4, totalSalesAmount: 1420000, royaltyEarned: 213000, royaltyPaid: 95000, payableAmount: 118000, royaltyRate: 15 },
      { id: 'au3', authorName: 'Benyamin', booksCount: 3, totalSalesAmount: 1290000, royaltyEarned: 193500, royaltyPaid: 100000, payableAmount: 93500, royaltyRate: 15 },
      { id: 'au4', authorName: 'Dr. Ashalatha Thampuran', booksCount: 2, totalSalesAmount: 685000, royaltyEarned: 82200, royaltyPaid: 25000, payableAmount: 57200, royaltyRate: 12 },
      { id: 'au5', authorName: 'Subhash Chandran', booksCount: 3, totalSalesAmount: 590000, royaltyEarned: 88500, royaltyPaid: 45000, payableAmount: 43500, royaltyRate: 15 },
    ],
  },
  [API_ENDPOINTS.REPORT_CASHIER_LOGS_ACTIVE]: [
    { id: 'c1', cashierName: 'Ananya Menon', counterName: 'Kozhikode Main – Counter 1', shiftStart: '09:30 AM', isActive: true, drawerAmount: 38450, billsCount: 47 },
    { id: 'c2', cashierName: 'Rahul Varghese', counterName: 'Kozhikode Main – Counter 2', shiftStart: '09:45 AM', isActive: true, drawerAmount: 24120, billsCount: 31 },
    { id: 'c3', cashierName: 'Fathima Beevi', counterName: 'Ernakulam Showroom', shiftStart: '10:00 AM', isActive: true, drawerAmount: 51900, billsCount: 54 },
  ],
  [API_ENDPOINTS.REPORT_CASHIER_REPORT]: [
    { id: 'cr1', cashierName: 'Ananya Menon', date: '2026-11-25', billsCount: 47, cashAmount: 38450, upiAndCardAmount: 68200, totalCollection: 106650, variance: 0 },
    { id: 'cr2', cashierName: 'Fathima Beevi', date: '2026-11-25', billsCount: 54, cashAmount: 51900, upiAndCardAmount: 94300, totalCollection: 146200, variance: 120 },
    { id: 'cr3', cashierName: 'Rahul Varghese', date: '2026-11-25', billsCount: 31, cashAmount: 24120, upiAndCardAmount: 41800, totalCollection: 65920, variance: -50 },
  ],
  [API_ENDPOINTS.REPORT_EMPLOYEES_PENDING_SALARY]: {
    totalAmount: 273000,
    employees: [
      { id: 'ep1', employeeName: 'Suresh Babu P.', designation: 'Senior Press Operator', month: 'Nov 2026', amount: 42000 },
      { id: 'ep2', employeeName: 'Meera Krishnan', designation: 'Managing Editor', month: 'Nov 2026', amount: 68000 },
      { id: 'ep3', employeeName: 'Nithin Raj', designation: 'Wholesale Executive', month: 'Nov 2026', amount: 36000 },
      { id: 'ep4', employeeName: 'Lakshmi Devi', designation: 'Accounts Officer', month: 'Nov 2026', amount: 45000 },
      { id: 'ep5', employeeName: 'Arjun Nambiar', designation: 'Showroom Supervisor', month: 'Nov 2026', amount: 38000 },
      { id: 'ep6', employeeName: 'Jaseela K.', designation: 'DTP & Layout Designer', month: 'Nov 2026', amount: 44000 },
    ],
  },
  [API_ENDPOINTS.REPORT_EMPLOYEES_PAY_SALARY]: {
    totalAmount: 412000,
    employees: [
      { id: 'pd1', employeeName: 'Ananya Menon', designation: 'Lead Cashier', month: 'Oct 2026', amount: 32000, paidDate: '2026-11-02', paymentMode: 'Bank' },
      { id: 'pd2', employeeName: 'Fathima Beevi', designation: 'Showroom Cashier', month: 'Oct 2026', amount: 30000, paidDate: '2026-11-02', paymentMode: 'Bank' },
      { id: 'pd3', employeeName: 'Meera Krishnan', designation: 'Managing Editor', month: 'Oct 2026', amount: 68000, paidDate: '2026-11-02', paymentMode: 'Bank' },
      { id: 'pd4', employeeName: 'Press & Logistics Team (8)', designation: 'Operations', month: 'Oct 2026', amount: 282000, paidDate: '2026-11-03', paymentMode: 'Bank' },
    ],
  },

  // Tax
  [API_ENDPOINTS.REPORT_TAX_SUMMARY]: {
    outputTax: 142800,
    inputTax: 198400,
    netLiability: -55600,
    cgst: -22400,
    sgst: -22400,
    igst: -10800,
  },
  [API_ENDPOINTS.REPORT_TAX_IN]: {
    totalTaxable: 1620000,
    totalTax: 198400,
    slabs: [
      { id: 'ti1', slabName: 'Printed Books (Exempt)', ratePercent: 0, taxableAmount: 612000, cgst: 0, sgst: 0, igst: 0, totalTax: 0 },
      { id: 'ti2', slabName: 'Printing Paper & Ink 12%', ratePercent: 12, taxableAmount: 640000, cgst: 38400, sgst: 38400, igst: 0, totalTax: 76800 },
      { id: 'ti3', slabName: 'Stationery & Binding 18%', ratePercent: 18, taxableAmount: 368000, cgst: 22320, sgst: 22320, igst: 21600, totalTax: 66240 },
      { id: 'ti4', slabName: 'Machinery & Freight Services', ratePercent: 18, taxableAmount: 307556, cgst: 18200, sgst: 18200, igst: 18960, totalTax: 55360 },
    ],
  },
  [API_ENDPOINTS.REPORT_TAX_OUT]: {
    totalTaxable: 4385600,
    totalTax: 142800,
    slabs: [
      { id: 'to1', slabName: 'Printed Books (GST 0%)', ratePercent: 0, taxableAmount: 3560000, cgst: 0, sgst: 0, igst: 0, totalTax: 0 },
      { id: 'to2', slabName: 'Academic Kits & Guides 12%', ratePercent: 12, taxableAmount: 540000, cgst: 32400, sgst: 32400, igst: 0, totalTax: 64800 },
      { id: 'to3', slabName: 'Stationery & Gift Sets 18%', ratePercent: 18, taxableAmount: 285600, cgst: 20500, sgst: 20500, igst: 10408, totalTax: 51408 },
      { id: 'to4', slabName: 'Rights & Licensing 18%', ratePercent: 18, taxableAmount: 147733, cgst: 13296, sgst: 13296, igst: 0, totalTax: 26592 },
    ],
  },
};
