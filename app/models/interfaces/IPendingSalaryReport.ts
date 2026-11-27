export interface IPendingSalaryMonth {
  month: number;
  year: number;
}

export interface IPendingSalaryReport {
  employee: number;
  employee_name: string;
  total_payable: number;
  total_paid: number;
  balance: number;
  month: IPendingSalaryMonth[];
}

