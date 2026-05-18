export type UserRole = "LANDLORD" | "TENANT" | "ADMIN";
export type PropertyStatus = "AVAILABLE" | "RENTED" | "SOLD" | "DRAFT";
export type ApplicationStatus = "PENDING" | "REVIEWING" | "APPROVED" | "REJECTED" | "WITHDRAWN";
export type PaymentStatus = "PENDING" | "COMPLETED" | "FAILED" | "REFUNDED";
export type ScheduleStatus = "UPCOMING" | "PAID" | "OVERDUE" | "WAIVED";
export type MaintenancePriority = "LOW" | "MEDIUM" | "HIGH" | "EMERGENCY";
export type MaintenanceStatus = "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";

export interface PropertySearchFilters {
  city?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  type?: string;
  status?: PropertyStatus;
}

export interface DashboardStats {
  totalProperties?: number;
  activeTenancies?: number;
  pendingApplications?: number;
  openMaintenanceRequests?: number;
  monthlyIncome?: number;
  monthlyExpenses?: number;
  netProfitLoss?: number;
}
