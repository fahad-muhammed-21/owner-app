export interface ICashierReportFilters {
  from_date: string;
  to_date: string;
}

export interface ICashierReportItem {
  cashier_id: number;
  cashier_name: string;
  in_time: string; // ISO datetime
  out_time: string; // ISO datetime
  total_sale: number;
  total_purchase: number;
  total_credit_sale: number;
  total_credit_purchase: number;
  cash_in: number;
  cash_out: number;
  bank_in: number;
  bank_out: number;
  drawings: number;
  total_income: number;
  total_expense: number;
}

export interface ICashierReport {
  from_date: string;
  to_date: string;
  cashier_reports: ICashierReportItem[];
}

