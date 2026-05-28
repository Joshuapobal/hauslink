/* eslint-disable react-hooks/purity */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { supabaseClient } from "@/lib/supabase/client";

// ─── Types ────────────────────────────────────────────────────────────────────
type AppStatus = "approved" | "reviewing" | "pending" | "rejected" | "withdrawn";

interface Application {
  id: string;
  property_name: string;
  property_location: string;
  rent_amount: number;
  status: AppStatus;
  created_at: string;
  move_in_date?: string;
  lease_term?: string;
  landlord_name: string;
  landlord_avatar?: string;
  unit_number?: string;
}

// ─── Helper Functions ─────────────────────────────────────────────────────────
function getStatusDisplay(status: AppStatus) {
  const config = {
    approved: { label: "Approved", icon: "✅", border: "border-green-500", badgeBg: "bg-green-100", badgeText: "text-green-700" },
    reviewing: { label: "Under Review", icon: "👁", border: "border-blue-500", badgeBg: "bg-blue-100", badgeText: "text-blue-700" },
    pending: { label: "Pending", icon: "⏳", border: "border-amber-500", badgeBg: "bg-amber-100", badgeText: "text-amber-700" },
    rejected: { label: "Rejected", icon: "❌", border: "border-red-500", badgeBg: "bg-red-100", badgeText: "text-red-700" },
    withdrawn: { label: "Withdrawn", icon: "🚫", border: "border-gray-300", badgeBg: "bg-gray-100", badgeText: "text-gray-500" },
  };
  return config[status] || config.pending;
}

function getInitials(name: string) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

function getRandomColor(name: string) {
  const colors = ["#7c3aed", "#ec4899", "#0d9488", "#f97316", "#2563eb", "#dc2626", "#059669"];
  const index = name.length % colors.length;
  return colors[index];
}

// ─── Loading Spinner ─────────────────────────────────────────────────────────
function LoadingSpinner() {
  return (
    <div className="flex justify-center py-20">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
    </div>
  );
}

// ─── Application Card ─────────────────────────────────────────────────────────
function ApplicationCard({ app, onWithdraw }: { app: Application; onWithdraw: (id: string) => void }) {
  const statusConfig = getStatusDisplay(app.status);
  const landlordInitials = getInitials(app.landlord_name);
  const landlordColor = getRandomColor(app.landlord_name);
  const appliedDate = new Date(app.created_at).toLocaleDateString();
  const daysAgo = Math.floor((Date.now() - new Date(app.created_at).getTime()) / (1000 * 60 * 60 * 24));

  return (
    <div className={`bg-white rounded-xl shadow-sm border-l-4 ${statusConfig.border} border border-gray-100 overflow-hidden`}>
      <div className="p-5 space-y-4">
        {/* Top row */}
        <div className="flex gap-4">
          <div className="w-20 h-[70px] rounded-lg shrink-0 bg-indigo-100 flex items-center justify-center">
            <svg className="h-8 w-8 text-gray-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
            </svg>
          </div>

          <div className="flex-1 min-w-0">
            <p className="font-bold text-gray-900 text-sm leading-snug">{app.property_name}</p>
            <p className="text-xs text-gray-500 mt-0.5">📍 {app.property_location}</p>
            <p className="text-sm font-bold text-green-600 mt-1">RWF {app.rent_amount.toLocaleString()}/month</p>
            {app.unit_number && <p className="text-xs text-gray-400">Unit {app.unit_number}</p>}
          </div>

          <div className="shrink-0 text-right space-y-1.5">
            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${statusConfig.badgeBg} ${statusConfig.badgeText}`}>
              {statusConfig.icon} {statusConfig.label}
            </span>
            <p className="text-xs text-gray-400">Applied {daysAgo === 0 ? "today" : `${daysAgo} day${daysAgo === 1 ? "" : "s"} ago`}</p>
            <p className="text-xs text-gray-400">{appliedDate}</p>
          </div>
        </div>

        {/* Landlord row */}
        <div className="flex items-center justify-between gap-3 bg-gray-50 rounded-lg px-3 py-2.5">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0" style={{ backgroundColor: landlordColor }}>
              {landlordInitials}
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">{app.landlord_name}</p>
              <p className="text-xs text-green-600 font-medium">Verified Landlord ✅</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="border-t border-gray-100 pt-3">
          <div className="flex flex-wrap gap-2">
            <Link href={`/applications/${app.id}`} className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <span>👁</span> View Details
            </Link>
            <Link href={`/messages?landlord=${app.landlord_name}`} className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <span>💬</span> Message Landlord
            </Link>
            {app.status === "pending" && (
              <button onClick={() => onWithdraw(app.id)} className="px-3 py-2 text-xs font-semibold text-red-500 hover:text-red-700 transition-colors">
                🚫 Withdraw
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Empty State ─────────────────────────────────────────────────────────────
function EmptyState() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col items-center justify-center py-20 px-6 text-center">
      <div className="h-20 w-20 rounded-full bg-gray-100 flex items-center justify-center mb-5">
        <svg className="h-10 w-10 text-gray-300" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      </div>
      <h3 className="text-lg font-bold text-gray-900">No applications found</h3>
      <p className="text-sm text-gray-500 mt-2 max-w-sm">Start browsing properties and submit your first application.</p>
      <Link href="/properties" className="mt-6 inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors">
        Browse Properties
      </Link>
    </div>
  );
}

// ─── Main Page Component ─────────────────────────────────────────────────────
export default function TenantApplicationsPage() {
  const [loading, setLoading] = useState(true);
  const [applications, setApplications] = useState<Application[]>([]);
  const [activeTab, setActiveTab] = useState<"All" | AppStatus>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState<string | null>(null);
  const supabase = supabaseClient();
  useEffect(() => {
    fetchApplications();
  }, []);

  async function fetchApplications() {
    try {
      setLoading(true);
      setError(null);

      // Get current user
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) {
        throw new Error("Not authenticated");
      }

      // Fetch applications with related data
      const { data, error } = await supabase
        .from("applications")
        .select(`
          id,
          status,
          created_at,
          preferred_move_in_date,
          preferred_lease_term,
          unit:units(
            id,
            unit_number,
            rent_amount,
            property:properties(
              id,
              name,
              city,
              district,
              landlord:profiles!properties_landlord_id_fkey(
                full_name,
                email
              )
            )
          )
        `)
        .eq("tenant_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;

      // Transform data for display
      const transformedApps: Application[] = (data || []).map((app: any) => {
        const unit = app.unit;
        const property = unit?.property;
        const landlord = property?.landlord;
        
        return {
          id: app.id,
          property_name: property?.name || "Unknown Property",
          property_location: [property?.city, property?.district].filter(Boolean).join(", ") || "Location not specified",
          rent_amount: unit?.rent_amount || 0,
          status: app.status as AppStatus,
          created_at: app.created_at,
          move_in_date: app.preferred_move_in_date,
          lease_term: app.preferred_lease_term ? `${app.preferred_lease_term} months` : undefined,
          landlord_name: landlord?.[0]?.full_name || "Property Manager",
          unit_number: unit?.unit_number,
        };
      });

      setApplications(transformedApps);
    } catch (err: any) {
      console.error("Error fetching applications:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleWithdraw(applicationId: string) {
    if (!confirm("Are you sure you want to withdraw this application?")) return;

    try {
      const { error } = await supabase
        .from("applications")
        .update({ status: "withdrawn" })
        .eq("id", applicationId);

      if (error) throw error;
      
      // Refresh applications
      await fetchApplications();
    } catch (err: any) {
      console.error("Error withdrawing application:", err);
      alert("Failed to withdraw application. Please try again.");
    }
  }

  // Tab counts
  const tabCounts = useMemo(() => {
    const counts: Record<string, number> = { All: applications.length };
    applications.forEach((a) => {
      counts[a.status] = (counts[a.status] || 0) + 1;
    });
    return counts;
  }, [applications]);

  // Filtered applications
  const filtered = useMemo(() => {
    let list = applications;
    if (activeTab !== "All") {
      list = list.filter((a) => a.status === activeTab);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter((a) => 
        a.property_name.toLowerCase().includes(q) ||
        a.property_location.toLowerCase().includes(q)
      );
    }
    return list;
  }, [applications, activeTab, searchQuery]);

  // Stats
  const stats = {
    total: applications.length,
    pending: applications.filter(a => a.status === "pending").length,
    approved: applications.filter(a => a.status === "approved").length,
    rejected: applications.filter(a => a.status === "rejected").length,
  };

  const STATS_CARDS = [
    { label: "Total Applications", value: stats.total, sub: "All time", icon: "📋", bg: "bg-blue-50", iconBg: "bg-blue-100" },
    { label: "Pending Review", value: stats.pending, sub: "Awaiting response", icon: "⏳", bg: "bg-amber-50", iconBg: "bg-amber-100" },
    { label: "Approved", value: stats.approved, sub: "Successful", icon: "✅", bg: "bg-green-50", iconBg: "bg-green-100" },
    { label: "Rejected", value: stats.rejected, sub: "Unsuccessful", icon: "❌", bg: "bg-red-50", iconBg: "bg-red-100" },
  ];

  const TABS: AppStatus[] = ["approved", "reviewing", "pending", "rejected", "withdrawn"];

  if (loading) return <LoadingSpinner />;

  if (error) {
    return (
      <div className="p-6 text-center">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-600">Error loading applications: {error}</p>
          <button onClick={fetchApplications} className="mt-2 text-indigo-600 hover:text-indigo-700">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Applications</h1>
          <p className="text-sm text-gray-500 mt-0.5">Track all your rental applications</p>
        </div>
        <Link href="/properties" className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors shrink-0">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
          </svg>
          Find Properties
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS_CARDS.map((s) => (
          <div key={s.label} className={`rounded-xl p-4 ${s.bg} border border-white`}>
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-2xl font-bold text-gray-900">{s.value}</p>
                <p className="text-xs font-semibold text-gray-700 mt-0.5">{s.label}</p>
                <p className="text-xs text-gray-500 mt-0.5">{s.sub}</p>
              </div>
              <div className={`h-9 w-9 rounded-lg ${s.iconBg} flex items-center justify-center shrink-0`}>
                <span className="text-lg">{s.icon}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
        <div className="flex overflow-x-auto">
          <button
            onClick={() => setActiveTab("All")}
            className={`flex items-center gap-1.5 px-4 py-3.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
              activeTab === "All" ? "border-indigo-600 text-indigo-600" : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            All
            <span className={`text-xs px-1.5 py-0.5 rounded-full font-semibold ${
              activeTab === "All" ? "bg-indigo-100 text-indigo-700" : "bg-gray-100 text-gray-500"
            }`}>
              {tabCounts.All}
            </span>
          </button>
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center gap-1.5 px-4 py-3.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab ? "border-indigo-600 text-indigo-600" : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
              <span className={`text-xs px-1.5 py-0.5 rounded-full font-semibold ${
                activeTab === tab ? "bg-indigo-100 text-indigo-700" : "bg-gray-100 text-gray-500"
              }`}>
                {tabCounts[tab] || 0}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
        <div className="relative">
          <span className="absolute inset-y-0 left-3 flex items-center text-gray-400 pointer-events-none">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
            </svg>
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by property name or location..."
            className="w-full pl-9 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
      </div>

      {/* Applications List */}
      {filtered.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="space-y-4">
          {filtered.map((app) => (
            <ApplicationCard key={app.id} app={app} onWithdraw={handleWithdraw} />
          ))}
        </div>
      )}

      {/* Tips Banner */}
      <div className="bg-indigo-50 border border-indigo-100 rounded-xl px-5 py-4 flex items-center gap-4">
        <span className="text-2xl shrink-0">💡</span>
        <p className="text-sm text-indigo-800">
          <span className="font-semibold">Tip:</span> Complete applications with all documents get approved faster.{" "}
          <Link href="/settings" className="font-semibold text-indigo-600 hover:text-indigo-700 underline">
            Upload your documents →
          </Link>
        </p>
      </div>
    </div>
  );
}