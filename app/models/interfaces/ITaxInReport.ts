export interface ITaxInFilters {
  from_date: string | null;
  to_date: string | null;
  vendor_id: number | null;
}

export interface IVendor {
  id: number;
  name: string;
}

export interface ITaxInTransaction {
  id: number;
  date: string;
  voucher_number: number;
  invoice: number;
  vendor: IVendor;
  taxable_amount: number;
  tax_amount: number;
  total_amount: number;
  tax_details: any[];
}

export interface ITaxInSummary {
  total_taxable_amount: number;
  total_tax_in: number;
  total_amount: number;
  total_transactions: number;
  tax_breakdown: any[];
}

export interface ITaxInReport {
  report: string;
  filters: ITaxInFilters;
  summary: ITaxInSummary;
  transactions: ITaxInTransaction[];
}

