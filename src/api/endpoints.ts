export interface EndpointDescriptor {
  id: string;
  group: 'Auth' | 'Dashboard' | 'Financials' | 'Sales & Purchases' | 'Inventory' | 'Royalties & Staff' | 'Tax';
  method: 'GET' | 'POST';
  path: string;
  label: string;
  usesDateRange: boolean;
}

export const API_ENDPOINTS = {
  // Auth
  AUTH_LOGIN: '/Auth/login',
  AUTH_REFRESH: '/Auth/refresh',
  AUTH_LOGOUT: '/Auth/logout',

  // Dashboard
  DASHBOARD_REVENUE: '/Dashboard/revenue',
  DASHBOARD_SALE_OVERVIEW: '/Dashboard/sale-overview',
  DASHBOARD_TOTAL_SALES: '/Dashboard/total-sales',
  DASHBOARD_TOTAL_PURCHASES: '/Dashboard/total-purchases',
  DASHBOARD_CUSTOMER_COUNT: '/Dashboard/customer-count',
  DASHBOARD_NEW_CUSTOMER_COUNT: '/Dashboard/new-customer-count',
  DASHBOARD_BEST_SELLING_PRODUCTS: '/Dashboard/best-selling-products',
  DASHBOARD_RECENT_SALES: '/Dashboard/recent-sales',
  DASHBOARD_RECENT_PURCHASES: '/Dashboard/recent-purchases',

  // Financials
  REPORT_TRADING_PNL: '/Reports/trading-profit-losses',
  REPORT_BALANCE_SHEET: '/Reports/balance-sheets',
  REPORT_TRIAL_BALANCE: '/Reports/accounts/trial-balance',
  REPORT_CASH_FLOW: '/Reports/ledger-postings/cash-flow',
  REPORT_BANK_FLOW: '/Reports/ledger-postings/bank-flow',
  REPORT_SUNDRY_DEBTORS: '/Reports/sundry-debtors',
  REPORT_LEDGER_POSTINGS: '/Reports/ledger-postings/by-date-range',

  // Sales, Purchases & Returns
  REPORT_SALES_SUMMARY: '/Reports/sales/summary',
  REPORT_SALES_SETTLEMENT: '/Reports/sales/summary/settlement',
  REPORT_PURCHASES_SUMMARY: '/Reports/purchases/summary',
  REPORT_PURCHASES_SETTLEMENT: '/Reports/purchases/summary/settlement',
  REPORT_SALE_RETURNS_SUMMARY: '/Reports/sale-returns/summary',
  REPORT_PURCHASE_RETURNS_SUMMARY: '/Reports/purchase-returns/summary',
  REPORT_GROUP_WISE_SALE: '/Reports/group-wise-sale',
  REPORT_GROUP_WISE_PURCHASE: '/Reports/group-wise-purchase',
  REPORT_DISCOUNTS: '/Reports/discounts',

  // Inventory & Stock
  REPORT_CURRENT_STOCKS: '/Reports/stocks/current-stocks',
  REPORT_STOCK_VALUES: '/Reports/stocks/stock-values',
  REPORT_PRODUCT_RANKINGS: '/Reports/stocks/product-rankings',
  REPORT_PRODUCT_REVENUE_RANKINGS: '/Reports/stocks/product-revenue-rankings',
  REPORT_BATCH_EXPIRED: '/Reports/stocks/batch-expired',

  // Royalties, Staff & Cashiers
  PRODUCT_AUTHOR_ROYALTY_SUMMARY: '/Product/author-royalty-summary',
  REPORT_CASHIER_LOGS_ACTIVE: '/Reports/cashier-logs/active',
  REPORT_CASHIER_REPORT: '/Reports/cashier-report',
  REPORT_EMPLOYEES_PENDING_SALARY: '/Reports/employees/pending-salary',
  REPORT_EMPLOYEES_PAY_SALARY: '/Reports/employees/pay-salary',

  // Tax
  REPORT_TAX_SUMMARY: '/Reports/tax-summary-reports',
  REPORT_TAX_IN: '/Reports/tax-in',
  REPORT_TAX_OUT: '/Reports/tax-out',
} as const;

export const ENDPOINT_REGISTRY: EndpointDescriptor[] = [
  { id: 'dash-rev', group: 'Dashboard', method: 'GET', path: API_ENDPOINTS.DASHBOARD_REVENUE, label: 'Revenue KPI', usesDateRange: true },
  { id: 'dash-overview', group: 'Dashboard', method: 'GET', path: API_ENDPOINTS.DASHBOARD_SALE_OVERVIEW, label: 'Sale Overview Chart', usesDateRange: true },
  { id: 'dash-sales', group: 'Dashboard', method: 'GET', path: API_ENDPOINTS.DASHBOARD_TOTAL_SALES, label: 'Total Sales KPI', usesDateRange: true },
  { id: 'dash-purch', group: 'Dashboard', method: 'GET', path: API_ENDPOINTS.DASHBOARD_TOTAL_PURCHASES, label: 'Total Purchases KPI', usesDateRange: true },
  { id: 'dash-cust', group: 'Dashboard', method: 'GET', path: API_ENDPOINTS.DASHBOARD_CUSTOMER_COUNT, label: 'Customer Count', usesDateRange: true },
  { id: 'dash-new-cust', group: 'Dashboard', method: 'GET', path: API_ENDPOINTS.DASHBOARD_NEW_CUSTOMER_COUNT, label: 'New Customer Count', usesDateRange: true },
  { id: 'dash-best', group: 'Dashboard', method: 'GET', path: API_ENDPOINTS.DASHBOARD_BEST_SELLING_PRODUCTS, label: 'Best-Selling Products', usesDateRange: true },
  { id: 'dash-rec-sale', group: 'Dashboard', method: 'GET', path: API_ENDPOINTS.DASHBOARD_RECENT_SALES, label: 'Recent Sales', usesDateRange: true },
  { id: 'dash-rec-purch', group: 'Dashboard', method: 'GET', path: API_ENDPOINTS.DASHBOARD_RECENT_PURCHASES, label: 'Recent Purchases', usesDateRange: true },

  { id: 'fin-pnl', group: 'Financials', method: 'GET', path: API_ENDPOINTS.REPORT_TRADING_PNL, label: 'Trading P&L', usesDateRange: true },
  { id: 'fin-bs', group: 'Financials', method: 'GET', path: API_ENDPOINTS.REPORT_BALANCE_SHEET, label: 'Balance Sheet', usesDateRange: true },
  { id: 'fin-tb', group: 'Financials', method: 'GET', path: API_ENDPOINTS.REPORT_TRIAL_BALANCE, label: 'Trial Balance', usesDateRange: true },
  { id: 'fin-cf', group: 'Financials', method: 'GET', path: API_ENDPOINTS.REPORT_CASH_FLOW, label: 'Cash Flow', usesDateRange: true },
  { id: 'fin-bf', group: 'Financials', method: 'GET', path: API_ENDPOINTS.REPORT_BANK_FLOW, label: 'Bank Flow', usesDateRange: true },
  { id: 'fin-debtors', group: 'Financials', method: 'GET', path: API_ENDPOINTS.REPORT_SUNDRY_DEBTORS, label: 'Sundry Debtors', usesDateRange: true },
  { id: 'fin-ledger', group: 'Financials', method: 'GET', path: API_ENDPOINTS.REPORT_LEDGER_POSTINGS, label: 'Ledger Postings', usesDateRange: true },

  { id: 'sales-sum', group: 'Sales & Purchases', method: 'GET', path: API_ENDPOINTS.REPORT_SALES_SUMMARY, label: 'Sales Summary', usesDateRange: true },
  { id: 'sales-settle', group: 'Sales & Purchases', method: 'GET', path: API_ENDPOINTS.REPORT_SALES_SETTLEMENT, label: 'Sales Settlement', usesDateRange: true },
  { id: 'purch-sum', group: 'Sales & Purchases', method: 'GET', path: API_ENDPOINTS.REPORT_PURCHASES_SUMMARY, label: 'Purchases Summary', usesDateRange: true },
  { id: 'purch-settle', group: 'Sales & Purchases', method: 'GET', path: API_ENDPOINTS.REPORT_PURCHASES_SETTLEMENT, label: 'Purchases Settlement', usesDateRange: true },
  { id: 'sale-ret', group: 'Sales & Purchases', method: 'GET', path: API_ENDPOINTS.REPORT_SALE_RETURNS_SUMMARY, label: 'Sale Returns Summary', usesDateRange: true },
  { id: 'purch-ret', group: 'Sales & Purchases', method: 'GET', path: API_ENDPOINTS.REPORT_PURCHASE_RETURNS_SUMMARY, label: 'Purchase Returns Summary', usesDateRange: true },
  { id: 'grp-sale', group: 'Sales & Purchases', method: 'GET', path: API_ENDPOINTS.REPORT_GROUP_WISE_SALE, label: 'Group-wise Sale', usesDateRange: true },
  { id: 'grp-purch', group: 'Sales & Purchases', method: 'GET', path: API_ENDPOINTS.REPORT_GROUP_WISE_PURCHASE, label: 'Group-wise Purchase', usesDateRange: true },
  { id: 'discounts', group: 'Sales & Purchases', method: 'GET', path: API_ENDPOINTS.REPORT_DISCOUNTS, label: 'Discounts Report', usesDateRange: true },

  { id: 'stk-cur', group: 'Inventory', method: 'GET', path: API_ENDPOINTS.REPORT_CURRENT_STOCKS, label: 'Current Stocks', usesDateRange: false },
  { id: 'stk-val', group: 'Inventory', method: 'GET', path: API_ENDPOINTS.REPORT_STOCK_VALUES, label: 'Stock Values', usesDateRange: true },
  { id: 'stk-rank', group: 'Inventory', method: 'GET', path: API_ENDPOINTS.REPORT_PRODUCT_RANKINGS, label: 'Product Qty Rankings', usesDateRange: true },
  { id: 'stk-rev', group: 'Inventory', method: 'GET', path: API_ENDPOINTS.REPORT_PRODUCT_REVENUE_RANKINGS, label: 'Product Revenue Rankings', usesDateRange: true },
  { id: 'stk-exp', group: 'Inventory', method: 'GET', path: API_ENDPOINTS.REPORT_BATCH_EXPIRED, label: 'Batch Expiry Alerts', usesDateRange: true },

  { id: 'royalty', group: 'Royalties & Staff', method: 'GET', path: API_ENDPOINTS.PRODUCT_AUTHOR_ROYALTY_SUMMARY, label: 'Author Royalty Summary', usesDateRange: true },
  { id: 'cash-act', group: 'Royalties & Staff', method: 'GET', path: API_ENDPOINTS.REPORT_CASHIER_LOGS_ACTIVE, label: 'Active Cashiers', usesDateRange: false },
  { id: 'cash-rep', group: 'Royalties & Staff', method: 'GET', path: API_ENDPOINTS.REPORT_CASHIER_REPORT, label: 'Cashier Daily Report', usesDateRange: true },
  { id: 'emp-pend', group: 'Royalties & Staff', method: 'GET', path: API_ENDPOINTS.REPORT_EMPLOYEES_PENDING_SALARY, label: 'Pending Salaries', usesDateRange: true },
  { id: 'emp-paid', group: 'Royalties & Staff', method: 'GET', path: API_ENDPOINTS.REPORT_EMPLOYEES_PAY_SALARY, label: 'Paid Salaries', usesDateRange: true },

  { id: 'tax-sum', group: 'Tax', method: 'GET', path: API_ENDPOINTS.REPORT_TAX_SUMMARY, label: 'Tax Summary', usesDateRange: true },
  { id: 'tax-in', group: 'Tax', method: 'GET', path: API_ENDPOINTS.REPORT_TAX_IN, label: 'Input Tax (Purchase)', usesDateRange: true },
  { id: 'tax-out', group: 'Tax', method: 'GET', path: API_ENDPOINTS.REPORT_TAX_OUT, label: 'Output Tax (Sale)', usesDateRange: true },
];
