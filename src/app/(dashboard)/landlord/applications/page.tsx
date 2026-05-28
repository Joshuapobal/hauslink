/* eslint-disable react-hooks/immutability */
"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";

// ─── Types ────────────────────────────────────────────────────────────────────

type AppStatus = "pending" | "reviewing" | "approved" | "rejected" | "withdrawn";

interface Document {
  label: string;
  verified: boolean;
  file?: string;
}

interface Application {
  id: string;
  initials: string;
  name: string;
  avatarBg: string;
  avatarText: string;
  property: string;
  propertyKey: string;
  price: string;
  status: AppStatus;
  appliedDate: string;
  appliedAgo: string;
  employment: string;
  income: string;
  incomeRaw: number;
  location: string;
  age: number;
  moveIn: string;
  leaseDuration: string;
  matchScore: number;
  verifiedId: boolean;
  documents: Document[];
  coverLetterPreview: string;
  rejectionReason?: string;
  approvedDate?: string;
  rejectedDate?: string;
  email?: string;
  phone?: string;
  gender?: string;
  employer?: string;
  jobTitle?: string;
  emergencyContact?: string;
  emergencyPhone?: string;
}

interface Profile {
  id: string;
  email: string;
  full_name: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  date_of_birth: string;
  gender: string;
}

interface UnitProperty {
  id: string;
  name: string;
  city: string;
  district: string;
}

interface Unit {
  id: string;
  unit_number: string;
  rent_amount: number;
  bedrooms: number;
  bathrooms: number;
  property: UnitProperty | null;
}

interface ApplicationRaw {
  id: string;
  status: AppStatus;
  cover_letter: string | null;
  preferred_move_in_date: string | null;
  preferred_lease_term: number | null;
  monthly_income: number | null;
  employment_status: string | null;
  employer_name: string | null;
  job_title: string | null;
  previous_landlord_name: string | null;
  personal_reference_name: string | null;
  personal_reference_phone: string | null;
  rejection_reason: string | null;
  approved_at: string | null;
  rejected_at: string | null;
  created_at: string;
  unit_id: string | null;
  profiles: Profile | null;
  units: Unit | null;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const BORDER_CLS: Record<AppStatus, string> = {
  pending: "border-l-amber-400",
  reviewing: "border-l-blue-500",
  approved: "border-l-green-500",
  rejected: "border-l-red-500",
  withdrawn: "border-l-gray-400",
};

const BADGE_CLS: Record<AppStatus, string> = {
  pending: "bg-amber-100 text-amber-700",
  reviewing: "bg-blue-100 text-blue-700",
  approved: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
  withdrawn: "bg-gray-100 text-gray-600",
};

const BADGE_LABEL: Record<AppStatus, string> = {
  pending: "Pending",
  reviewing: "Under Review",
  approved: "Approved ✓",
  rejected: "Rejected ✗",
  withdrawn: "Withdrawn",
};

function matchColor(score: number): { bar: string; text: string } {
  if (score >= 80) return { bar: "bg-green-500", text: "text-green-600" };
  if (score >= 60) return { bar: "bg-amber-400", text: "text-amber-600" };
  return { bar: "bg-red-500", text: "text-red-600" };
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function getRandomAvatarColor(name: string): { bg: string; text: string } {
  const colors = [
    { bg: "bg-green-100", text: "text-green-700" },
    { bg: "bg-purple-100", text: "text-purple-700" },
    { bg: "bg-blue-100", text: "text-blue-700" },
    { bg: "bg-amber-100", text: "text-amber-700" },
    { bg: "bg-red-100", text: "text-red-700" },
    { bg: "bg-indigo-100", text: "text-indigo-700" },
  ];
  const index = name.length % colors.length;
  return colors[index];
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return "N/A";
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function getTimeAgo(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  return `${Math.floor(diffDays / 30)} months ago`;
}

function calculateMatchScore(app: ApplicationRaw): number {
  let score = 70;
  if (app.cover_letter) score += 10;
  if (app.employment_status) score += 5;
  if (app.monthly_income && app.monthly_income > 500000) score += 10;
  if (app.monthly_income && app.monthly_income > 1000000) score += 5;
  if (app.previous_landlord_name) score += 5;
  return Math.min(score, 100);
}

function formatApplication(app: ApplicationRaw): Application {
  const profile = app.profiles;
  const unit = app.units;
  const property = unit?.property;
  const fullName = profile?.full_name || `${profile?.first_name || ""} ${profile?.last_name || ""}`.trim() || "Unknown";
  const colors = getRandomAvatarColor(fullName);
  const rentAmount = unit?.rent_amount || 0;
  const monthlyIncome = app.monthly_income || 0;

  return {
    id: app.id,
    initials: getInitials(fullName),
    name: fullName,
    avatarBg: colors.bg,
    avatarText: colors.text,
    property: property?.name || "Unknown Property",
    propertyKey: property?.id || "",
    price: `RWF ${rentAmount.toLocaleString()}/month`,
    status: app.status,
    appliedDate: formatDate(app.created_at),
    appliedAgo: getTimeAgo(app.created_at),
    employment: app.employment_status || "Not specified",
    income: `RWF ${monthlyIncome.toLocaleString()}/mo`,
    incomeRaw: monthlyIncome,
    location: property?.city || "Unknown",
    age: profile?.date_of_birth ? new Date().getFullYear() - new Date(profile.date_of_birth).getFullYear() : 0,
    moveIn: formatDate(app.preferred_move_in_date),
    leaseDuration: app.preferred_lease_term ? `${app.preferred_lease_term} months` : "12 months",
    matchScore: calculateMatchScore(app),
    verifiedId: false,
    documents: [
      { label: "Application Form", verified: true },
      { label: "Income Proof", verified: !!monthlyIncome },
    ],
    coverLetterPreview: app.cover_letter?.slice(0, 150) || "No cover letter provided.",
    rejectionReason: app.rejection_reason || undefined,
    approvedDate: app.approved_at ? formatDate(app.approved_at) : undefined,
    rejectedDate: app.rejected_at ? formatDate(app.rejected_at) : undefined,
    email: profile?.email,
    phone: profile?.phone_number,
    gender: profile?.gender,
    employer: app.employer_name || undefined,
    jobTitle: app.job_title || undefined,
    emergencyContact: app.personal_reference_name || undefined,
    emergencyPhone: app.personal_reference_phone || undefined,
  };
}

// ─── Application Card Component ───────────────────────────────────────────────

function AppCard({
  app,
  selected,
  onSelect,
  menuOpen,
  onMenuToggle,
  onView,
  onApprove,
  onReject,
  onSchedule,
}: {
  app: Application;
  selected: boolean;
  onSelect: (id: string) => void;
  menuOpen: boolean;
  onMenuToggle: () => void;
  onView: () => void;
  onApprove: () => void;
  onReject: () => void;
  onSchedule: () => void;
}) {
  const mc = matchColor(app.matchScore);
  const rentNum = parseInt(app.price.replace(/[^\d]/g, ""), 10) || 0;
  const ratio = rentNum ? Math.round((rentNum / (app.incomeRaw || 1)) * 100) : 0;

  return (
    <div className={`bg-white rounded-xl border border-gray-200 border-l-4 ${BORDER_CLS[app.status]} shadow-sm hover:shadow-md transition-shadow`}>
      <div className="flex items-start gap-3 p-4 pb-0">
        <input
          type="checkbox"
          checked={selected}
          onChange={() => onSelect(app.id)}
          className="mt-1.5 h-4 w-4 accent-indigo-600 shrink-0 cursor-pointer"
        />
        <div className={`h-11 w-11 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${app.avatarBg} ${app.avatarText}`}>
          {app.initials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <p className="text-base font-bold text-gray-900">{app.name}</p>
            {app.verifiedId ? (
              <span className="text-xs font-semibold text-green-600">Verified ID ✅</span>
            ) : (
              <span className="text-xs font-semibold text-amber-600">⚠️ Documents Pending</span>
            )}
          </div>
          <p className="text-xs text-gray-400 mt-0.5">Applied {app.appliedAgo} · {app.appliedDate}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${BADGE_CLS[app.status]}`}>
            {BADGE_LABEL[app.status]}
          </span>
          <div className="relative">
            <button
              onClick={(e) => { e.stopPropagation(); onMenuToggle(); }}
              className="h-7 w-7 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
            >
              <span className="text-lg leading-none">⋮</span>
            </button>
            {menuOpen && (
              <div className="absolute right-0 top-8 w-48 bg-white rounded-xl shadow-xl border border-gray-100 z-20 py-1 overflow-hidden">
                <button onClick={onView} className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 text-left">
                  <span>👁</span> View Full Application
                </button>
                <button className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 text-left">
                  <span>💬</span> Message Tenant
                </button>
                <button onClick={onSchedule} className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 text-left">
                  <span>📞</span> Schedule Interview
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="px-4 pb-4 pt-3 space-y-3 ml-7">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <div className="flex items-center gap-1.5">
            <svg className="h-4 w-4 text-gray-400 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            <span className="text-sm font-semibold text-gray-800">{app.property}</span>
          </div>
          <span className="text-sm font-bold text-green-600">{app.price}</span>
          <span className="text-xs text-gray-500">Move-in: <span className="font-medium text-gray-700">{app.moveIn}</span></span>
          <span className="text-xs text-gray-500">Lease: <span className="font-medium text-gray-700">{app.leaseDuration}</span></span>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { icon: "💼", label: app.employment },
            { icon: "💰", label: `${app.income} income` },
            { icon: "📍", label: app.location },
            { icon: "🎂", label: `${app.age} years old` },
          ].map((pill) => (
            <span key={pill.label} className="flex items-center gap-1 bg-gray-50 border border-gray-100 rounded-full px-3 py-1 text-xs text-gray-700">
              <span>{pill.icon}</span>{pill.label}
            </span>
          ))}
        </div>

        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-xs text-gray-600 italic leading-relaxed line-clamp-2">&ldquo;{app.coverLetterPreview}&rdquo;</p>
          <button onClick={onView} className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 mt-1">
            Read full application →
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-gray-500 shrink-0">Documents:</span>
          {app.documents.map((doc) => (
            <span key={doc.label} className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${doc.verified ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"}`}>
              {doc.verified ? "✅" : "⚠️"} {doc.label}{!doc.verified && " (pending)"}
            </span>
          ))}
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-medium text-gray-500">Match Score:</span>
            <span className={`text-xs font-bold ${mc.text}`}>{app.matchScore}% Match</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className={`h-full rounded-full ${mc.bar} transition-all duration-500`} style={{ width: `${app.matchScore}%` }} />
          </div>
          <p className="text-xs text-gray-400 mt-1">Based on income ({ratio}% of monthly income), employment and document completeness</p>
        </div>

        {app.status === "rejected" && app.rejectionReason && (
          <div className="text-xs space-y-0.5">
            <p className="text-red-600 font-semibold">Reason: {app.rejectionReason}</p>
            <p className="text-red-400">Rejected on {app.rejectedDate}</p>
          </div>
        )}

        {app.status === "approved" && (
          <p className="text-xs text-green-600 font-semibold">Approved on {app.approvedDate}</p>
        )}

        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-gray-100">
          <button onClick={onView} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
            👁 View Full Application
          </button>

          {app.status === "pending" && (
            <button onClick={onSchedule} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
              📞 Schedule Interview
            </button>
          )}

          {(app.status === "reviewing" || app.status === "approved") && (
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
              💬 Message Tenant
            </button>
          )}

          {app.status === "approved" && (
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors ml-auto">
              🔑 Create Tenancy
            </button>
          )}

          {(app.status === "pending" || app.status === "reviewing") && (
            <div className="ml-auto flex gap-2">
              <button onClick={onApprove} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors">
                ✓ Approve
              </button>
              <button onClick={onReject} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors">
                ✗ Reject
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Main Page Component ─────────────────────────────────────────────────────

export default function LandlordApplicationsPage() {
  const supabase = createClient();
  const [apps, setApps] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [propertyFilter, setPropertyFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [viewId, setViewId] = useState<string | null>(null);

  useEffect(() => {
    fetchApplications();
  }, []);

  async function fetchApplications(): Promise<void> {
    setLoading(true);
    try {
      const { data: applications, error } = await supabase
        .from("applications")
        .select(`
          id,
          status,
          cover_letter,
          preferred_move_in_date,
          preferred_lease_term,
          monthly_income,
          employment_status,
          employer_name,
          job_title,
          previous_landlord_name,
          personal_reference_name,
          personal_reference_phone,
          rejection_reason,
          approved_at,
          rejected_at,
          created_at,
          unit_id,
          profiles:tenant_id (
            id,
            email,
            full_name,
            first_name,
            last_name,
            phone_number,
            date_of_birth,
            gender
          ),
          units:unit_id (
            id,
            unit_number,
            rent_amount,
            bedrooms,
            bathrooms,
            property:property_id (
              id,
              name,
              city,
              district
            )
          )
        `)
        .order("created_at", { ascending: false });

      if (error) throw error;

      const formattedApps = (applications as unknown as ApplicationRaw[]).map(formatApplication);
      setApps(formattedApps);
    } catch (error) {
      console.error("Error fetching applications:", error);
    } finally {
      setLoading(false);
    }
  }

  async function updateApplicationStatus(id: string, status: AppStatus, reason?: string): Promise<void> {
    const updateData = {
      status,
      reviewed_at: new Date().toISOString(),
      ...(status === "approved" && { approved_at: new Date().toISOString() }),
      ...(status === "rejected" && { 
        rejected_at: new Date().toISOString(),
        ...(reason && { rejection_reason: reason })
      }),
    };

    const { error } = await supabase
      .from("applications")
      .update(updateData as never)
      .eq("id", id);

    if (error) {
      console.error("Error updating application:", error);
    } else {
      await fetchApplications();
    }
  }

  function toggleSelect(id: string): void {
    setSelectedIds((prev) => 
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  async function handleApprove(id: string): Promise<void> {
    await updateApplicationStatus(id, "approved");
  }

  async function handleReject(id: string, reason?: string): Promise<void> {
    await updateApplicationStatus(id, "rejected", reason);
  }

  async function bulkApprove(): Promise<void> {
    for (const id of selectedIds) {
      await updateApplicationStatus(id, "approved");
    }
    setSelectedIds([]);
  }

  async function bulkReject(): Promise<void> {
    for (const id of selectedIds) {
      await updateApplicationStatus(id, "rejected", "Bulk rejected by landlord");
    }
    setSelectedIds([]);
  }

  const statusMap: Record<string, AppStatus[]> = {
    all: ["pending", "reviewing", "approved", "rejected", "withdrawn"],
    pending: ["pending"],
    "under-review": ["reviewing"],
    approved: ["approved"],
    rejected: ["rejected"],
  };

  const filtered = apps.filter((a) => {
    const tabMatch = (statusMap[activeTab] ?? []).includes(a.status);
    const searchMatch = !searchQuery || a.name.toLowerCase().includes(searchQuery.toLowerCase()) || a.property.toLowerCase().includes(searchQuery.toLowerCase());
    const statusMatch = statusFilter === "all" || a.status === statusFilter;
    const propMatch = propertyFilter === "all" || a.propertyKey === propertyFilter;
    return tabMatch && searchMatch && statusMatch && propMatch;
  }).sort((a, b) => {
    if (sortBy === "newest") return b.appliedDate.localeCompare(a.appliedDate);
    if (sortBy === "oldest") return a.appliedDate.localeCompare(b.appliedDate);
    if (sortBy === "name") return a.name.localeCompare(b.name);
    if (sortBy === "income") return b.incomeRaw - a.incomeRaw;
    return 0;
  });

  const counts = {
    all: apps.length,
    pending: apps.filter((a) => a.status === "pending").length,
    "under-review": apps.filter((a) => a.status === "reviewing").length,
    approved: apps.filter((a) => a.status === "approved").length,
    rejected: apps.filter((a) => a.status === "rejected").length,
  };

  const uniqueProperties = Array.from(new Map(apps.map(a => [a.propertyKey, a.property])).entries())
    .filter(([key]) => key)
    .map(([key, name]) => ({ key, name }));

  const viewApp = viewId ? apps.find((a) => a.id === viewId) : null;

  if (loading) {
    return (
      <div className="p-6 min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
        <p className="ml-2 text-gray-600">Loading applications...</p>
      </div>
    );
  }

  return (
    <div className="p-6 min-h-screen bg-gray-50 space-y-5 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Rental Applications</h1>
          <p className="text-sm text-gray-500 mt-0.5">Review and manage tenant applications for your properties</p>
        </div>
        <button className="relative p-2.5 rounded-xl bg-white border border-gray-200 text-gray-500 hover:bg-gray-50 shadow-sm transition-colors">
          <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <span className="absolute top-1 right-1 h-4 w-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
            {apps.filter(a => a.status === "pending").length}
          </span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-5 gap-3">
        {[
          { label: "Total Applications", value: counts.all, iconBg: "bg-blue-100", iconColor: "text-blue-600" },
          { label: "Pending Review", value: counts.pending, iconBg: "bg-amber-100", iconColor: "text-amber-600" },
          { label: "Under Review", value: counts["under-review"], iconBg: "bg-blue-100", iconColor: "text-blue-600" },
          { label: "Approved", value: counts.approved, iconBg: "bg-green-100", iconColor: "text-green-600" },
          { label: "Rejected", value: counts.rejected, iconBg: "bg-red-100", iconColor: "text-red-600" },
        ].map((card) => (
          <div key={card.label} className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-3">
            <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${card.iconBg} ${card.iconColor}`}>
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">{card.label}</p>
              <p className="text-xl font-extrabold text-gray-900">{card.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search by tenant name or property..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm text-black placeholder-gray-400 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 text-sm text-black bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400">
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="reviewing">Under Review</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
        <select value={propertyFilter} onChange={(e) => setPropertyFilter(e.target.value)} className="px-3 py-2 text-sm text-black bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400">
          <option value="all">All Properties</option>
          {uniqueProperties.map((p) => (
            <option key={p.key} value={p.key}>{p.name}</option>
          ))}
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-3 py-2 text-sm text-black bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400">
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="name">Name A–Z</option>
          <option value="income">Income High to Low</option>
        </select>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-gray-200 overflow-x-auto">
        {[
          { key: "all", label: "All", count: counts.all },
          { key: "pending", label: "Pending", count: counts.pending },
          { key: "under-review", label: "Under Review", count: counts["under-review"] },
          { key: "approved", label: "Approved", count: counts.approved },
          { key: "rejected", label: "Rejected", count: counts.rejected },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2.5 text-xs font-semibold whitespace-nowrap border-b-2 transition-colors ${
              activeTab === tab.key ? "border-indigo-600 text-indigo-600" : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab.label}
            <span className={`ml-1.5 px-1.5 py-0.5 rounded-full text-xs ${activeTab === tab.key ? "bg-indigo-100 text-indigo-700" : "bg-gray-100 text-gray-500"}`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Applications List */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 py-16 text-center">
          <p className="text-gray-400 text-sm">No applications match your filters.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((app) => (
            <AppCard
              key={app.id}
              app={app}
              selected={selectedIds.includes(app.id)}
              onSelect={toggleSelect}
              menuOpen={openMenuId === app.id}
              onMenuToggle={() => setOpenMenuId((prev) => (prev === app.id ? null : app.id))}
              onView={() => setViewId(app.id)}
              onApprove={() => handleApprove(app.id)}
              onReject={() => handleReject(app.id, "Application declined")}
              onSchedule={() => alert("Schedule interview feature coming soon")}
            />
          ))}
        </div>
      )}

      {/* Bulk Actions */}
      {selectedIds.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 bg-gray-900 text-white px-5 py-3 rounded-2xl shadow-2xl">
          <span className="text-sm font-semibold">{selectedIds.length} application{selectedIds.length > 1 ? "s" : ""} selected</span>
          <div className="w-px h-5 bg-white/20" />
          <button onClick={bulkApprove} className="px-3 py-1.5 text-xs font-bold text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors">
            ✓ Approve All
          </button>
          <button onClick={bulkReject} className="px-3 py-1.5 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors">
            ✗ Reject All
          </button>
          <button onClick={() => setSelectedIds([])} className="px-3 py-1.5 text-xs font-semibold text-gray-300 hover:text-white transition-colors">
            Cancel
          </button>
        </div>
      )}

      {/* View Modal */}
      {viewApp && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setViewId(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex justify-between items-center">
              <div>
                <h2 className="text-lg font-bold text-gray-900">{viewApp.name}</h2>
                <p className="text-sm text-gray-500">Application for {viewApp.property}</p>
              </div>
              <button onClick={() => setViewId(null)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500">Email</p>
                  <p className="text-sm font-medium">{viewApp.email || "—"}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500">Phone</p>
                  <p className="text-sm font-medium">{viewApp.phone || "—"}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500">Monthly Income</p>
                  <p className="text-sm font-medium">{viewApp.income}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500">Employment</p>
                  <p className="text-sm font-medium">{viewApp.employment}</p>
                </div>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs text-gray-500">Cover Letter</p>
                <p className="text-sm mt-1">{viewApp.coverLetterPreview}</p>
              </div>
            </div>
            <div className="sticky bottom-0 bg-white border-t border-gray-100 px-6 py-4 flex justify-end gap-3">
              <button onClick={() => setViewId(null)} className="px-4 py-2 text-gray-600 bg-gray-100 rounded-lg">Close</button>
              <button onClick={() => { handleApprove(viewApp.id); setViewId(null); }} className="px-4 py-2 text-white bg-green-600 rounded-lg">Approve</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}