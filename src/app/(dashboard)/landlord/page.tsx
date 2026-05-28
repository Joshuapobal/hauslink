/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable react/no-unescaped-entities */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import VerificationBanner from "@/components/ui/VerificationBanner";

// ============================================
// TYPES
// ============================================

interface Property {
  id: string;
  name: string;
  description: string;
  property_type: string;
  city: string;
  district: string;
  rent_amount: number;
  is_available: boolean;
  images: string[];
  created_at: string;
}

interface Application {
  id: string;
  tenant_id: string;
  status: string;
  created_at: string;
  tenant: {
    full_name: string;
    email: string;
  };
  unit: {
    unit_number: string;
    rent_amount: number;
  };
}

interface Payment {
  id: string;
  amount_paid: number;
  status: string;
  paid_at: string;
  created_at: string;
  payment_method: string;
  tenant: {
    full_name: string;
  };
  schedule: {
    due_date: string;
  };
}

interface MaintenanceRequest {
  id: string;
  title: string;
  description: string;
  priority: string;
  status: string;
  created_at: string;
  unit: {
    unit_number: string;
    property: {
      name: string;
    };
  };
}

interface DashboardStats {
  totalProperties: number;
  totalUnits: number;
  occupiedUnits: number;
  pendingApplications: number;
  monthlyIncome: number;
  totalTenants: number;
}

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  role: string;
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

const formatCurrency = (amount: number): string => {
  return `RWF ${amount.toLocaleString()}`;
};

const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString();
};

const capitalize = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

// ============================================
// COMPONENTS
// ============================================

function PendingApprovalBanner({ onDismiss }: { onDismiss: () => void }) {
  return (
    <div className="w-full bg-amber-50 border-b border-amber-200 px-5 py-3 flex items-center gap-3">
      <span className="text-lg shrink-0">⏳</span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-amber-800">
          Your account is pending admin approval
        </p>
        <p className="text-xs text-amber-700">
          You can explore your dashboard but you cannot list properties until
          your account is approved.
        </p>
      </div>
      <button
        onClick={onDismiss}
        className="shrink-0 text-amber-500 hover:text-amber-700 text-lg leading-none ml-1"
        aria-label="Dismiss"
      >
        ×
      </button>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const isAvailable = status === "available" || status === "true";
  return isAvailable ? (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
      Available
    </span>
  ) : (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
      Rented
    </span>
  );
}

function AppBadge({ status }: { status: string }) {
  const variants: Record<string, string> = {
    pending: "bg-amber-100 text-amber-700",
    approved: "bg-green-100 text-green-700",
    reviewing: "bg-blue-100 text-blue-700",
    rejected: "bg-red-100 text-red-700",
  };
  const variant = variants[status] || variants.pending;

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${variant}`}
    >
      {capitalize(status)}
    </span>
  );
}

function PriorityBadge({ priority }: { priority: string }) {
  const variants: Record<string, string> = {
    high: "bg-red-100 text-red-700",
    medium: "bg-amber-100 text-amber-700",
    low: "bg-green-100 text-green-700",
    emergency: "bg-purple-100 text-purple-700",
  };
  const variant = variants[priority.toLowerCase()] || variants.medium;

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${variant}`}
    >
      {capitalize(priority)}
    </span>
  );
}

function Section({
  title,
  children,
  action,
}: {
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <h2 className="text-sm font-semibold text-gray-800">{title}</h2>
        {action}
      </div>
      <div className="divide-y divide-gray-50">{children}</div>
    </div>
  );
}

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
    </div>
  );
}

function EmptyState({ message }: { message: string }) {
  return <div className="px-5 py-8 text-center text-gray-500">{message}</div>;
}

function StatCard({
  label,
  value,
  icon,
  iconBg,
  iconColor,
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-center gap-4">
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconBg} ${iconColor}`}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs text-gray-500 font-medium truncate">{label}</p>
        <p className="text-lg font-bold text-gray-900 leading-tight mt-0.5 truncate">
          {value}
        </p>
      </div>
    </div>
  );
}

// ============================================
// ICONS
// ============================================

const Icons = {
  Property: () => (
    <svg
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
      />
    </svg>
  ),
  Tenancy: () => (
    <svg
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
      />
    </svg>
  ),
  Application: () => (
    <svg
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
      />
    </svg>
  ),
  Income: () => (
    <svg
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
      />
    </svg>
  ),
  Location: () => (
    <svg
      className="h-3 w-3 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
      />
    </svg>
  ),
  Bed: () => (
    <svg
      className="h-3 w-3"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 12v6h18v-6M3 12V8a2 2 0 012-2h4m8 0h2a2 2 0 012 2v4M7 6v2"
      />
    </svg>
  ),
  Add: () => (
    <svg
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
    </svg>
  ),
  ImagePlaceholder: () => (
    <svg
      className="h-8 w-8"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 9.75L12 3l9 6.75V21H3V9.75z"
      />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 21V12h6v9" />
    </svg>
  ),
};

// ============================================
// MAIN COMPONENT
// ============================================

export default function LandlordDashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [showPendingBanner, setShowPendingBanner] = useState(true);

  // Data states
  const [properties, setProperties] = useState<Property[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [maintenance, setMaintenance] = useState<MaintenanceRequest[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    totalProperties: 0,
    totalUnits: 0,
    occupiedUnits: 0,
    pendingApplications: 0,
    monthlyIncome: 0,
    totalTenants: 0,
  });

  // Fetch user
  const fetchUser = useCallback(async () => {
    const response = await fetch("/api/user");
    if (!response.ok) {
      router.push("/login");
      return null;
    }
    const data = await response.json();
    return data.user;
  }, [router]);

  // Fetch properties
const fetchProperties = useCallback(async () => {
  const response = await fetch("/api/properties?my_properties=true");
  const data = await response.json();
  if (data.success) {
    // Fix: Extract the properties array from the nested structure
    const propertiesArray = data.data?.properties || data.data || [];
    setProperties(propertiesArray);
  }
  return data.data;
}, []);

  // Fetch applications
  const fetchApplications = useCallback(async () => {
    const response = await fetch("/api/applications");
    const data = await response.json();
    if (data.success) {
      setApplications(data.data);
    }
    return data.data;
  }, []);

  // Fetch payments
  const fetchPayments = useCallback(async () => {
    const response = await fetch("/api/payments");
    const data = await response.json();
    if (data.success) {
      setPayments(data.data);
    }
    return data.data;
  }, []);

  // Fetch maintenance
  const fetchMaintenance = useCallback(async () => {
    const response = await fetch("/api/maintenance");
    const data = await response.json();
    if (data.success) {
      setMaintenance(data.data);
    }
    return data.data;
  }, []);

  // Fetch dashboard stats
  const fetchStats = useCallback(async () => {
    const response = await fetch("/api/dashboard");
    const data = await response.json();
    if (data.success) {
      setStats(data.data);
    }
    return data.data;
  }, []);

  // Fetch all data
  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    try {
      const [userData] = await Promise.all([
        fetchUser(),
        fetchProperties(),
        fetchApplications(),
        fetchPayments(),
        fetchMaintenance(),
        fetchStats(),
      ]);
      setUser(userData);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  }, [
    fetchUser,
    fetchProperties,
    fetchApplications,
    fetchPayments,
    fetchMaintenance,
    fetchStats,
  ]);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  // Derived calculations
  const totalProperties = properties.length;
  const pendingApplications = applications.filter(
    (a) => a.status === "pending",
  ).length;
  const monthlyIncome = payments
    .filter(
      (p) =>
        p.status === "paid" &&
        new Date(p.paid_at).getMonth() === new Date().getMonth(),
    )
    .reduce((sum, p) => sum + p.amount_paid, 0);

  const statsCards = [
    {
      label: "Total Properties",
      value: stats.totalProperties || totalProperties,
      icon: <Icons.Property />,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      label: "Active Tenancies",
      value: stats.occupiedUnits || 0,
      icon: <Icons.Tenancy />,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
    },
    {
      label: "Pending Applications",
      value: stats.pendingApplications || pendingApplications,
      icon: <Icons.Application />,
      iconBg: "bg-amber-100",
      iconColor: "text-amber-600",
    },
    {
      label: "Monthly Income",
      value: formatCurrency(stats.monthlyIncome || monthlyIncome),
      icon: <Icons.Income />,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
    },
  ];

  const getUserGreeting = (): string => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  const getUserName = (): string => {
    if (user?.firstName) return user.firstName;
    if (user?.fullName) return user.fullName.split(" ")[0];
    return "Landlord";
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {showPendingBanner && (
        <PendingApprovalBanner onDismiss={() => setShowPendingBanner(false)} />
      )}
      <VerificationBanner email={user?.email || ""} />

      <div className="p-6 space-y-6">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">
              {getUserGreeting()}, {getUserName()} 👋
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">
              Here's what's happening with your properties today.
            </p>
          </div>
          <Link
            href="/landlord/properties/add"
            className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-500 hover:bg-indigo-600 rounded-lg transition-colors"
          >
            <Icons.Add />
            Add New Property
          </Link>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          {statsCards.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>

        {/* Row 2: Properties + Applications */}
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
          {/* My Properties */}
          <div className="xl:col-span-3">
            <Section
              title="My Properties"
              action={
                <Link
                  href="/landlord/properties"
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-500"
                >
                  View All
                </Link>
              }
            >
              {properties.length === 0 ? (
                <EmptyState message="No properties yet. Click 'Add New Property' to get started." />
              ) : (
                properties.slice(0, 5).map((property) => (
                  <div
                    key={property.id}
                    className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="h-20 w-20 shrink-0 rounded-lg bg-gray-200 flex items-center justify-center text-gray-400">
                      {property.images?.[0] ? (
                        <img
                          src={property.images[0]}
                          alt={property.name}
                          className="h-full w-full object-cover rounded-lg"
                        />
                      ) : (
                        <Icons.ImagePlaceholder />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-gray-900 truncate">
                          {property.name}
                        </p>
                        <StatusBadge
                          status={
                            property.is_available ? "Available" : "Rented"
                          }
                        />
                      </div>
                      <div className="flex items-center gap-1 mt-1 text-xs text-gray-400">
                        <Icons.Location />
                        {property.city}, {property.district || property.city}
                      </div>
                      <p
                        className="text-sm font-bold mt-1"
                        style={{ color: "#16a34a" }}
                      >
                        {formatCurrency(property.rent_amount || 0)}
                        <span className="text-xs font-normal text-gray-400">
                          /month
                        </span>
                      </p>
                      <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-400">
                        <span className="flex items-center gap-1">
                          <Icons.Bed />
                          {capitalize(property.property_type)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </Section>
          </div>

          {/* Recent Applications */}
          <div className="xl:col-span-2">
            <Section
              title="Recent Applications"
              action={
                <Link
                  href="/landloard/properties"
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-500"
                >
                  View All
                </Link>
              }
            >
              {applications.length === 0 ? (
                <EmptyState message="No applications yet." />
              ) : (
                applications.slice(0, 5).map((app) => (
                  <div
                    key={app.id}
                    className="flex items-start gap-3 px-5 py-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="h-9 w-9 shrink-0 rounded-full bg-indigo-500 flex items-center justify-center text-white text-xs font-bold">
                      {app.tenant?.full_name?.charAt(0) || "?"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-gray-800 truncate">
                          {app.tenant?.full_name || "Unknown"}
                        </p>
                        <AppBadge status={app.status} />
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5">
                        Unit {app.unit?.unit_number}
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {formatDate(app.created_at)}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </Section>
          </div>
        </div>

        {/* Row 3: Payments + Maintenance */}
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
          {/* Payment Overview */}
          <div className="xl:col-span-3">
            <Section title="Recent Payments">
              {payments.length === 0 ? (
                <EmptyState message="No payments recorded yet." />
              ) : (
                payments.slice(0, 5).map((payment) => (
                  <div
                    key={payment.id}
                    className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800 truncate">
                        {payment.tenant?.full_name || "Unknown"}
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        Due: {formatDate(payment.schedule?.due_date)}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-bold text-green-600">
                        {formatCurrency(payment.amount_paid)}
                      </p>
                      <div className="flex items-center justify-end gap-1 mt-0.5">
                        {payment.status === "paid" ? (
                          <span className="text-xs text-green-600 font-medium">
                            Paid ✓
                          </span>
                        ) : (
                          <span className="text-xs text-amber-600 font-medium">
                            Pending
                          </span>
                        )}
                        <span className="text-xs text-gray-400">
                          · {formatDate(payment.paid_at || payment.created_at)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </Section>
          </div>

          {/* Maintenance Requests */}
          <div className="xl:col-span-2">
            <Section
              title="Maintenance Requests"
              action={
                <Link
                  href="/maintenance"
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-500"
                >
                  View All
                </Link>
              }
            >
              {maintenance.length === 0 ? (
                <EmptyState message="No maintenance requests." />
              ) : (
                maintenance.slice(0, 5).map((req) => (
                  <div
                    key={req.id}
                    className="px-5 py-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-semibold text-gray-800 leading-snug">
                        {req.title}
                      </p>
                      <PriorityBadge priority={req.priority} />
                    </div>
                    <p className="text-xs text-gray-400 mt-1 truncate">
                      {req.unit?.property?.name} - Unit {req.unit?.unit_number}
                    </p>
                    <div className="mt-2">
                      <span
                        className={`text-xs font-medium ${req.status === "in_progress" ? "text-blue-600" : "text-gray-500"}`}
                      >
                        ● {capitalize(req.status?.replace("_", " "))}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </Section>
          </div>
        </div>
      </div>
    </div>
  );
}
