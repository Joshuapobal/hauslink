/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-hooks/immutability */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react/no-unescaped-entities */
"use client";

import { useState, useEffect } from "react";
import { supabaseClient } from '@/lib/supabase/client';
import Link from "next/link";
import { useRouter } from "next/navigation";

// ─── Supabase Client ──────────────────────────────────────────────────────────



// ─────────────────────────────────────────────────────────────────────────────
// HELPER COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

function PaymentBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    paid: "bg-green-100 text-green-700",
    pending: "bg-yellow-100 text-yellow-700",
    overdue: "bg-red-100 text-red-700",
  };
  const labels: Record<string, string> = {
    paid: "Paid ✓",
    pending: "Pending",
    overdue: "Overdue",
  };
  const style = styles[status] || styles.pending;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${style}`}
    >
      {labels[status] || status}
    </span>
  );
}

function AppBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    pending: "bg-gray-100 text-gray-600",
    reviewing: "bg-amber-100 text-amber-700",
    approved: "bg-green-100 text-green-700",
    rejected: "bg-red-100 text-red-700",
  };
  const labels: Record<string, string> = {
    pending: "Pending",
    reviewing: "Under Review",
    approved: "Approved ✓",
    rejected: "Rejected",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${styles[status]}`}
    >
      {labels[status] || status}
    </span>
  );
}

function PriorityBadge({ priority }: { priority: string }) {
  const styles: Record<string, string> = {
    low: "bg-green-100 text-green-700",
    medium: "bg-amber-100 text-amber-700",
    high: "bg-red-100 text-red-700",
    emergency: "bg-purple-100 text-purple-700",
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${styles[priority] || styles.medium}`}
    >
      {priority.charAt(0).toUpperCase() + priority.slice(1)}
    </span>
  );
}

function LoadingSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading your dashboard...</p>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

export default function TenantDashboard() {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<any>(null);
  const [activeAgreement, setActiveAgreement] = useState<any>(null);
  const [maintenance, setMaintenance] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [savedProperties, setSavedProperties] = useState<any[]>([]);
 const supabase = supabaseClient();
  const router = useRouter();

  useEffect(() => {
    fetchAllData();
  }, []);

  async function fetchAllData() {
    setLoading(true);

    try {
      // Get current user
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        console.error("No user found, redirecting to login");
        router.push("/login");
        return;
      }

      console.log("User found:", user.email);

      // Fetch profile
      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();

      if (!profileError && profileData) {
        setProfile(profileData);
        
        // Check if user is tenant, if not redirect
        if (profileData.role !== 'tenant') {
          console.log("User is not a tenant, redirecting to appropriate dashboard");
          if (profileData.role === 'landlord') {
            router.push("/landlord/dashboard");
          } else if (profileData.role === 'admin') {
            router.push("/admin/dashboard");
          }
          return;
        }
      } else {
        setProfile({
          full_name: user.user_metadata?.full_name || user.email?.split("@")[0],
          email: user.email,
          first_name: user.user_metadata?.first_name || "",
          last_name: user.user_metadata?.last_name || "",
          role: 'tenant',
        });
      }

      // Fetch active tenant agreement with unit and property details
      const { data: agreementData, error: agreementError } = await supabase
        .from("tenant_agreements")
        .select(`
          id,
          start_date,
          end_date,
          status,
          rent_amount,
          deposit_amount,
          payment_due_day,
          unit:units(
            id,
            unit_number,
            bedrooms,
            bathrooms,
            square_meters,
            property:properties(
              id,
              name,
              city,
              district,
              landlord:profiles!properties_landlord_id_fkey(
                full_name,
                email,
                phone_number
              )
            )
          )
        `)
        .eq("tenant_id", user.id)
        .eq("status", "active")
        .maybeSingle();

      if (!agreementError && agreementData) {
        // Handle the nested structure properly
        const unit = agreementData.unit as any;
        const property = unit?.property as any;
        const landlord = property?.landlord as any[];
        
        setActiveAgreement({
          ...agreementData,
          unit: {
            ...unit,
            property: {
              ...property,
              landlord: landlord && landlord[0] ? landlord[0] : null
            }
          }
        });

        // Fetch maintenance requests for this unit
        const { data: maintenanceData } = await supabase
          .from("maintenance_requests")
          .select("*")
          .eq("unit_id", unit?.id)
          .eq("tenant_id", user.id)
          .order("created_at", { ascending: false });
        setMaintenance(maintenanceData || []);

        // Fetch payment schedules and payments
        const { data: paymentSchedules } = await supabase
          .from("payment_schedules")
          .select(`
            id,
            due_date,
            amount_due,
            status,
            payments(
              id,
              amount_paid,
              status,
              paid_at,
              payment_method
            )
          `)
          .eq("agreement_id", agreementData.id)
          .order("due_date", { ascending: true });
        
        if (paymentSchedules) {
          setPayments(paymentSchedules);
        }
      }

      // Fetch applications
      const { data: applicationsData } = await supabase
        .from("applications")
        .select(`
          *,
          unit:units(
            unit_number,
            property:properties(
              name, 
              city
            )
          )
        `)
        .eq("tenant_id", user.id)
        .order("created_at", { ascending: false })
        .limit(5);

      if (applicationsData) {
        setApplications(applicationsData);
      }

      // Fetch messages (conversations)
      const { data: conversationsData } = await supabase
        .from("conversations")
        .select(`
          id,
          subject,
          last_message,
          last_message_at,
          unread_count_tenant,
          property:properties(name),
          landlord:profiles!conversations_landlord_id_fkey(
            full_name
          )
        `)
        .eq("tenant_id", user.id)
        .order("last_message_at", { ascending: false })
        .limit(5);

      if (conversationsData) {
        const formattedMessages = conversationsData.map((conv: any) => {
          const landlord = conv.landlord as any[];
          return {
            id: conv.id,
            sender_name: landlord && landlord[0]?.full_name || "Landlord",
            subject: conv.subject || "New message",
            body: conv.last_message,
            created_at: conv.last_message_at,
            is_read: conv.unread_count_tenant === 0
          };
        });
        setMessages(formattedMessages);
      }

      // Fetch saved properties (saved listings)
      const { data: savedData } = await supabase
        .from("saved_listings")
        .select(`
          id,
          notes,
          created_at,
          unit:units(
            id,
            unit_number,
            rent_amount,
            property:properties(
              id,
              name,
              city
            )
          )
        `)
        .eq("tenant_id", user.id)
        .limit(3);

      if (savedData) {
        setSavedProperties(savedData);
      }
      
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <LoadingSpinner />;

  // Calculate lease progress
  const leaseStart = activeAgreement?.start_date ? new Date(activeAgreement.start_date) : null;
  const leaseEnd = activeAgreement?.end_date ? new Date(activeAgreement.end_date) : null;
  const today = new Date();

  let monthsCompleted = 0;
  let totalMonths = 0;
  let progressPercent = 0;

  if (leaseStart && leaseEnd && today >= leaseStart) {
    monthsCompleted = (today.getFullYear() - leaseStart.getFullYear()) * 12 +
      (today.getMonth() - leaseStart.getMonth());
    totalMonths = (leaseEnd.getFullYear() - leaseStart.getFullYear()) * 12 +
      (leaseEnd.getMonth() - leaseStart.getMonth());
    progressPercent = totalMonths > 0 ? (monthsCompleted / totalMonths) * 100 : 0;
    progressPercent = Math.min(100, Math.max(0, progressPercent));
  }

  // Calculate stats
  const activeMaintenance = maintenance.filter(m => m.status !== "completed").length;
  const pendingPayments = payments.filter(p => p.status !== "paid").length;
  const pendingApplications = applications.filter(a => a.status === "pending" || a.status === "reviewing").length;
  const unreadMessages = messages.filter(m => !m.is_read).length;
  const nextPayment = payments.find(p => p.status !== "paid");

  const stats = [
    {
      label: "Applications",
      value: pendingApplications.toString(),
      iconBg: "bg-amber-100",
      iconColor: "text-amber-600",
      icon: (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
    },
    {
      label: "Maintenance",
      value: activeMaintenance.toString(),
      iconBg: "bg-red-100",
      iconColor: "text-red-500",
      icon: (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        </svg>
      ),
    },
    {
      label: "Pending Payments",
      value: pendingPayments.toString(),
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      icon: (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      label: "Messages",
      value: unreadMessages.toString(),
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      icon: (
        <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
    },
  ];

  const quickActions = [
    { emoji: "🔍", label: "Search Properties", href: "/properties", bg: "bg-indigo-500" },
    { emoji: "💳", label: "Make Payment", href: "/payments", bg: "bg-green-500" },
    { emoji: "🔧", label: "Report Issue", href: "/maintenance/new", bg: "bg-amber-500" },
    { emoji: "💬", label: "Messages", href: "/messages", bg: "bg-[#1e2a4a]" },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f8fafc" }}>
      <div className="p-6 space-y-5 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Welcome back,{" "}
              {profile?.full_name?.split(" ")[0] ||
                profile?.first_name ||
                "Tenant"}{" "}
              👋
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">
              Here's your rental activity summary.
            </p>
          </div>
          <Link
            href="/properties"
            className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-500 hover:bg-indigo-600 rounded-lg transition-colors shadow-sm"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
            </svg>
            Find a Property
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-center gap-4">
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${stat.iconBg} ${stat.iconColor}`}>
                {stat.icon}
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-0.5">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Current Tenancy Card */}
        {activeAgreement ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-green-500 p-6">
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-semibold text-gray-700">Current Tenancy</h2>
                  <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                    {activeAgreement.status === "active" ? "Active" : activeAgreement.status}
                  </span>
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-900">
                    {activeAgreement.unit?.property?.name || "Property"}
                  </p>
                  <div className="flex items-center gap-1 text-xs text-gray-400 mt-1">
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {activeAgreement.unit?.property?.city || "Location not set"}
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Link href={`/lease/${activeAgreement.id}`} className="px-4 py-2 text-sm font-semibold text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  View Lease
                </Link>
                <Link href="/messages" className="px-4 py-2 text-sm font-semibold text-white bg-indigo-500 hover:bg-indigo-600 rounded-lg transition-colors">
                  Message Landlord
                </Link>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-gray-100">
              <div>
                <p className="text-xs text-gray-400">Unit Number</p>
                <p className="text-sm font-semibold text-gray-800 mt-0.5">
                  {activeAgreement.unit?.unit_number || "N/A"}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Rent Amount</p>
                <p className="text-sm font-semibold text-gray-800 mt-0.5">
                  RWF {activeAgreement.rent_amount?.toLocaleString() || "0"}/mo
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Lease Period</p>
                <p className="text-sm font-semibold text-gray-800 mt-0.5">
                  {activeAgreement.start_date ? new Date(activeAgreement.start_date).toLocaleDateString() : "N/A"} -{" "}
                  {activeAgreement.end_date ? new Date(activeAgreement.end_date).toLocaleDateString() : "N/A"}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Landlord</p>
                <p className="text-sm font-semibold text-gray-800 mt-0.5">
                  {activeAgreement.unit?.property?.landlord?.full_name || "Property Manager"}
                </p>
              </div>
            </div>

            {totalMonths > 0 && (
              <div className="mt-4">
                <p className="text-xs text-gray-400 mb-1.5">{monthsCompleted} of {totalMonths} months completed</p>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 rounded-full transition-all duration-500" style={{ width: `${progressPercent}%` }} />
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
            <p className="text-gray-500">You don't have an active tenancy yet.</p>
            <Link href="/properties" className="mt-3 inline-block text-indigo-600 hover:text-indigo-700 font-semibold">
              Browse Properties →
            </Link>
          </div>
        )}

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Maintenance Requests */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <h2 className="text-sm font-semibold text-gray-800">Maintenance Requests</h2>
              <Link href="/maintenance/new" className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-indigo-500 hover:bg-indigo-600 rounded-lg transition-colors">
                <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                New Request
              </Link>
            </div>
            <div className="divide-y divide-gray-50 max-h-96 overflow-y-auto">
              {maintenance.length === 0 ? (
                <div className="px-5 py-12 text-center text-gray-400 text-sm">
                  No maintenance requests yet.
                  <Link href="/maintenance/new" className="block text-indigo-600 mt-2">Submit your first request →</Link>
                </div>
              ) : (
                maintenance.slice(0, 4).map((req) => (
                  <div key={req.id} className="flex items-start gap-3 px-5 py-4 hover:bg-gray-50 transition-colors">
                    <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${req.priority === "high" || req.priority === "emergency" ? "bg-red-100 text-red-600" : "bg-amber-100 text-amber-600"}`}>
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-gray-800 truncate">{req.title}</p>
                        <PriorityBadge priority={req.priority} />
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5">{new Date(req.created_at).toLocaleDateString()}</p>
                      <div className="mt-2">
                        <span className={`text-xs font-medium ${req.status === "pending" ? "text-amber-600" : req.status === "in_progress" ? "text-blue-600" : req.status === "completed" ? "text-green-600" : "text-gray-400"}`}>
                          ● {req.status?.replace("_", " ").toUpperCase() || "PENDING"}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Payments */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <h2 className="text-sm font-semibold text-gray-800">Payment Schedule</h2>
              <Link href="/payments" className="text-xs font-semibold text-indigo-600 hover:text-indigo-500">View All</Link>
            </div>
            <div className="divide-y divide-gray-50">
              {payments.length === 0 ? (
                <div className="px-5 py-12 text-center text-gray-400 text-sm">No payment records found.</div>
              ) : (
                payments.slice(0, 4).map((payment) => (
                  <div key={payment.id} className="flex items-center justify-between px-5 py-4 hover:bg-gray-50">
                    <div>
                      <p className="text-sm font-semibold text-gray-800">
                        {new Date(payment.due_date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">Monthly Rent</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-gray-900">RWF {payment.amount_due?.toLocaleString() || "0"}</p>
                      <div className="mt-1"><PaymentBadge status={payment.status || "pending"} /></div>
                    </div>
                  </div>
                ))
              )}
            </div>
            {nextPayment && nextPayment.status !== "paid" && (
              <div className="px-5 py-4 border-t border-gray-100 bg-gray-50 rounded-b-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500">Next payment due</p>
                    <p className="text-sm font-bold text-gray-900">{new Date(nextPayment.due_date).toLocaleDateString()}</p>
                  </div>
                  <Link href="/payments" className="px-4 py-2 text-sm font-semibold text-white bg-green-500 hover:bg-green-600 rounded-lg transition-colors">Pay Now</Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Applications & Saved Properties */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Applications */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <h2 className="text-sm font-semibold text-gray-800">My Applications</h2>
              <Link href="/applications" className="text-xs font-semibold text-indigo-600 hover:text-indigo-500">View All</Link>
            </div>
            <div className="divide-y divide-gray-50">
              {applications.length === 0 ? (
                <div className="px-5 py-12 text-center text-gray-400 text-sm">
                  No applications yet.
                  <Link href="/properties" className="block text-indigo-600 mt-2">Start browsing →</Link>
                </div>
              ) : (
                applications.slice(0, 3).map((app: any) => {
                  const unit = app.unit as any;
                  const property = unit?.property as any;
                  return (
                    <div key={app.id} className="px-5 py-4 hover:bg-gray-50">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <p className="text-sm font-semibold text-gray-800">
                          {property?.name || "Property"} {unit?.unit_number ? `- Unit ${unit.unit_number}` : ""}
                        </p>
                        <AppBadge status={app.status || "pending"} />
                      </div>
                      <p className="text-xs text-gray-400 mt-2">Applied {new Date(app.created_at).toLocaleDateString()}</p>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Saved Properties */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <h2 className="text-sm font-semibold text-gray-800">Saved Properties</h2>
              <Link href="/properties?tab=saved" className="text-xs font-semibold text-indigo-600 hover:text-indigo-500">Browse More</Link>
            </div>
            <div className="divide-y divide-gray-50">
              {savedProperties.length === 0 ? (
                <div className="px-5 py-12 text-center text-gray-400 text-sm">
                  No saved properties.
                  <Link href="/properties" className="block text-indigo-600 mt-2">Find properties to save →</Link>
                </div>
              ) : (
                savedProperties.map((prop: any) => {
                  const unit = prop.unit as any;
                  const property = unit?.property as any;
                  return (
                    <div key={prop.id} className="flex items-center gap-3 px-5 py-4 hover:bg-gray-50">
                      <div className="h-12 w-12 shrink-0 rounded-lg bg-gray-100 flex items-center justify-center">
                        <svg className="h-6 w-6 text-gray-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 9.75L12 3l9 6.75V21H3V9.75z" />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-800 truncate">{property?.name || "Property"}</p>
                        <p className="text-xs text-gray-400">{property?.city || ""} {unit?.unit_number ? `• Unit ${unit.unit_number}` : ""}</p>
                        <p className="text-xs text-gray-400">Saved on {new Date(prop.created_at).toLocaleDateString()}</p>
                      </div>
                      <Link href={`/properties/${unit?.id}`} className="px-3 py-1.5 text-xs font-semibold text-white bg-indigo-500 hover:bg-indigo-600 rounded-lg">View</Link>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <h2 className="text-sm font-semibold text-gray-800 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {quickActions.map((action) => (
              <Link key={action.label} href={action.href} className={`flex flex-col items-center gap-3 py-5 px-3 rounded-xl text-white transition-all hover:opacity-90 hover:scale-105 ${action.bg}`}>
                <span className="text-3xl">{action.emoji}</span>
                <span className="text-sm font-semibold text-center">{action.label}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Messages */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h2 className="text-sm font-semibold text-gray-800">Recent Messages</h2>
            <Link href="/messages" className="text-xs font-semibold text-indigo-600 hover:text-indigo-500">View All</Link>
          </div>
          <div className="divide-y divide-gray-50">
            {messages.length === 0 ? (
              <div className="px-5 py-12 text-center text-gray-400 text-sm">No messages yet.</div>
            ) : (
              messages.slice(0, 3).map((msg) => (
                <div key={msg.id} className="flex items-start gap-4 px-5 py-4 hover:bg-gray-50">
                  <div className="h-9 w-9 shrink-0 rounded-full bg-indigo-500 flex items-center justify-center text-white text-xs font-bold">
                    {msg.sender_name?.charAt(0) || "?"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-semibold text-gray-800">{msg.sender_name || "System"}</p>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-xs text-gray-400">{new Date(msg.created_at).toLocaleDateString()}</span>
                        {!msg.is_read && <span className="h-2 w-2 rounded-full bg-indigo-500" />}
                      </div>
                    </div>
                    <p className="text-xs font-medium text-gray-600 mt-0.5">{msg.subject || "New message"}</p>
                    <p className="text-xs text-gray-400 mt-1 truncate">{msg.body?.substring(0, 80) || "No content"}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}