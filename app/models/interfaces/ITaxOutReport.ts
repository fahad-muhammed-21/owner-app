export interface ITaxOutFilters {
  from_date: string | null;
  to_date: string | null;
  customer_id: number | null;
}

export interface ICustomer {
  id: number;
  name: string;
}

export interface ITaxOutTransaction {
  id: number;
  date: string;
  voucher_number: number;
  invoice: number;
  customer: ICustomer;
  taxable_amount: number;
  tax_amount: number;
  total_amount: number;
  tax_details: any[];
}

export interface ITaxOutSummary {
  total_taxable_amount: number;
  total_tax_out: number;
  total_amount: number;
  total_transactions: number;
  tax_breakdown: any[];
}

export interface ITaxOutReport {
  report: string;
  filters: ITaxOutFilters;
  summary: ITaxOutSummary;
  transactions: ITaxOutTransaction[];
}

