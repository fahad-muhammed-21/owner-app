import apiService from '@/app/services/API';
import { IEvergreens } from '@/app/models/interfaces/IEvergreen';
import { ITaxSummaryReport } from '@/app/models/interfaces/ITaxSummaryReport';
import { ITaxInReport } from '@/app/models/interfaces/ITaxInReport';
import { ITaxOutReport } from '@/app/models/interfaces/ITaxOutReport';
import { IPendingSalaryReport } from '@/app/models/interfaces/IPendingSalaryReport';
import { ICashierReport } from '@/app/models/interfaces/ICashierReport';
import { IProductRevenueRanking } from '@/app/models/interfaces/IProductRevenueRanking';

// Evergreen reports
export const getAllEvergreens = async () => {
  return await apiService.get<IEvergreens[]>('Product/evergreen');
};

// Tax summary report
export const getTaxSummaryReport = async () => {
  return await apiService.get<ITaxSummaryReport>('Reports/tax-summary-reports');
};

// Tax In report
export const getTaxInReport = async () => {
  return await apiService.get<ITaxInReport>('Reports/tax-in');
};

// Tax Out report
export const getTaxOutReport = async () => {
  return await apiService.get<ITaxOutReport>('Reports/tax-out');
};

// Pending Salary report
export const getPendingSalaryReport = async () => {
  return await apiService.get<IPendingSalaryReport[]>('Reports/employees/pending-salary');
};

// Cashier report
export const getCashierReport = async (fromDate: string, toDate: string) => {
  const params = `?from_date=${fromDate}&to_date=${toDate}`;
  return await apiService.get<ICashierReport>(`Reports/cashier-report${params}`);
};

// Product revenue rankings report
export const getProductRevenueRankings = async () => {
  return await apiService.get<IProductRevenueRanking[]>('Reports/stocks/product-revenue-rankings');
};

