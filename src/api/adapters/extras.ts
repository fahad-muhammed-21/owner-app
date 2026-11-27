import { extractArray, pickBoolean, pickNumber, pickString } from './common';

export interface EmployeeItem {
  id: string;
  name: string;
  designation: string;
  department: string;
  mobile: string;
}

export interface EmployeeLeaveItem {
  employeeName: string;
  leaveType: string;
  date: string;
}

export interface DeliveryBoyItem {
  id: string;
  name: string;
  mobile: string;
  activeOrdersCount: number;
  status: string;
}

export interface CodOrderItem {
  orderId: string;
  customerName: string;
  deliveryBoy: string;
  codAmount: number;
  isCollected: boolean;
  isDepositedToStation: boolean;
}

export interface ProductFeedbackItem {
  productId: string;
  productAlias: string;
  rating: number;
  comment: string;
  customerName: string;
}

export function normalizeEmployees(raw: unknown): EmployeeItem[] {
  const rows = extractArray(raw, ['employees', 'items']);
  return rows.map((row, idx) => ({
    id: pickString(row, ['id'], `emp-${idx}`),
    name: pickString(row, ['name', 'employee_name'], 'Staff Member'),
    designation: pickString(row, ['designation', 'role'], 'Staff'),
    department: pickString(row, ['department'], 'General'),
    mobile: pickString(row, ['mobile', 'phone'], ''),
  }));
}

export function normalizeEmployeeLeaves(raw: unknown): EmployeeLeaveItem[] {
  const rows = extractArray(raw, ['leaves', 'items']);
  return rows.map((row) => ({
    employeeName: pickString(row, ['employee_name', 'name'], 'Staff Member'),
    leaveType: pickString(row, ['leave_type', 'type'], 'Leave'),
    date: pickString(row, ['date'], ''),
  }));
}

export function normalizeDeliveryBoys(raw: unknown): DeliveryBoyItem[] {
  const rows = extractArray(raw, ['delivery_boys', 'riders', 'items']);
  return rows.map((row, idx) => ({
    id: pickString(row, ['id'], `db-${idx}`),
    name: pickString(row, ['name'], 'Rider'),
    mobile: pickString(row, ['mobile', 'phone'], ''),
    activeOrdersCount: pickNumber(row, ['active_orders_count', 'orders_count']),
    status: pickString(row, ['status'], 'Available'),
  }));
}

export function normalizeCodOrders(raw: unknown): CodOrderItem[] {
  const rows = extractArray(raw, ['orders', 'items']);
  return rows.map((row, idx) => ({
    orderId: pickString(row, ['order_id', 'id'], `ord-${idx}`),
    customerName: pickString(row, ['customer_name', 'customer'], 'Customer'),
    deliveryBoy: pickString(row, ['delivery_boy', 'rider_name'], 'Rider'),
    codAmount: pickNumber(row, ['cod_amount', 'amount']),
    isCollected: pickBoolean(row, ['is_collected'], false),
    isDepositedToStation: pickBoolean(row, ['is_deposited_to_station'], false),
  }));
}

export function normalizeProductFeedbacks(raw: unknown): ProductFeedbackItem[] {
  const rows = extractArray(raw, ['feedbacks', 'reviews', 'items']);
  return rows.map((row, idx) => ({
    productId: pickString(row, ['product_id', 'id'], `fb-${idx}`),
    productAlias: pickString(row, ['product_alias', 'alias', 'product_name'], 'Book'),
    rating: pickNumber(row, ['rating'], 5),
    comment: pickString(row, ['comment', 'review'], ''),
    customerName: pickString(row, ['customer_name', 'customer'], 'Reader'),
  }));
}
