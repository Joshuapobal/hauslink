"use client";

import { useState } from "react";
import Link from "next/link";

// ─── Types ────────────────────────────────────────────────────────────────────

type TenancyStatus = "Active" | "Ending Soon" | "Expired" | "Terminated";

interface Tenancy {
  id: string;
  property: string;
  location: string;
  tenant: string;
  tenantInitials: string;
  avatarBg: string;
  avatarText: string;
  status: TenancyStatus;
  leaseStart: string;
  leaseEnd: string;
  monthsCompleted: number;
  monthsTotal: number;
  rent: number;
  rentDisplay: string;
  collected: number;
  collectedDisplay: string;
  outstanding: number;
  nextPayment?: string;
  endedDate?: string;
  warningMsg?: string;
}

// ─── Sample Data ──────────────────────────────────────────────────────────────

const INIT_TENANCIES: Tenancy[] = [
  {
    id: "t1",
    property: "Modern 3 Bed Apartment - Kacyiru",
    location: "Kacyiru, Kigali",
    tenant: "Joshua Heri",
    tenantInitials: "JH",
    avatarBg: "bg-green-100",
    avatarText: "text-green-700",
    status: "Active",
    leaseStart: "1 Jan 2026",
    leaseEnd: "31 Dec 2026",
    monthsCompleted: 4,
    monthsTotal: 12,
    rent: 450000,
    rentDisplay: "RWF 450,000",
    collected: 1800000,
    collectedDisplay: "RWF 1,800,000",
    outstanding: 0,
    nextPayment: "1 Jun 2026",
  },
  {
    id: "t2",
    property: "Office Space - CBD Kigali",
    location: "CBD, Kigali",
    tenant: "ABC Company Ltd",
    tenantInitials: "AB",
    avatarBg: "bg-blue-100",
    avatarText: "text-blue-700",
    status: "Ending Soon",
    leaseStart: "1 Jul 2025",
    leaseEnd: "30 Jun 2026",
    monthsCompleted: 11,
    monthsTotal: 12,
    rent: 1200000,
    rentDisplay: "RWF 1,200,000",
    collected: 13200000,
    collectedDisplay: "RWF 13,200,000",
    outstanding: 0,
    nextPayment: "1 Jun 2026",
    warningMsg: "Lease ends in 47 days — Contact tenant about renewal",
  },
  {
    id: "t3",
    property: "Studio - Kimihurura",
    location: "Kimihurura, Kigali",
    tenant: "Grace Uwimana",
    tenantInitials: "GU",
    avatarBg: "bg-purple-100",
    avatarText: "text-purple-700",
    status: "Expired",
    leaseStart: "1 Jan 2025",
    leaseEnd: "31 Dec 2025",
    monthsCompleted: 12,
    monthsTotal: 12,
    rent: 280000,
    rentDisplay: "RWF 280,000",
    collected: 3360000,
    collectedDisplay: "RWF 3,360,000",
    outstanding: 0,
    endedDate: "31 Dec 2025",
  },
  {
    id: "t4",
    property: "2 Bed Apartment - Remera",
    location: "Remera, Kigali",
    tenant: "David Mugisha",
    tenantInitials: "DM",
    avatarBg: "bg-green-100",
    avatarText: "text-green-700",
    status: "Expired",
    leaseStart: "1 Jun 2024",
    leaseEnd: "31 May 2025",
    monthsCompleted: 12,
    monthsTotal: 12,
    rent: 320000,
    rentDisplay: "RWF 320,000",
    collected: 3840000,
    collectedDisplay: "RWF 3,840,000",
    outstanding: 0,
    endedDate: "31 May 2025",
  },
  {
    id: "t5",
    property: "4 Bed House - Gisozi",
    location: "Gisozi, Kigali",
    tenant: "Alice Uwase",
    tenantInitials: "AU",
    avatarBg: "bg-purple-100",
    avatarText: "text-purple-700",
    status: "Expired",
    leaseStart: "1 Mar 2023",
    leaseEnd: "28 Feb 2024",
    monthsCompleted: 12,
    monthsTotal: 12,
    rent: 850000,
    rentDisplay: "RWF 850,000",
    collected: 10200000,
    collectedDisplay: "RWF 10,200,000",
    outstanding: 0,
    endedDate: "28 Feb 2024",
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

const BORDER: Record<TenancyStatus, string> = {
  Active: "border-l-green-500",
  "Ending Soon": "border-l-amber-400",
  Expired: "border-l-gray-400",
  Terminated: "border-l-red-500",
};

const BADGE: Record<TenancyStatus, string> = {
  Active: "bg-green-100 text-green-700",
  "Ending Soon": "bg-amber-100 text-amber-700",
  Expired: "bg-gray-100 text-gray-600",
  Terminated: "bg-red-100 text-red-700",
};

// ─── Tenancy Card ─────────────────────────────────────────────────────────────

function TenancyCard({ t }: { t: Tenancy }) {
  const pct = Math.round((t.monthsCompleted / t.monthsTotal) * 100);
  const barColor =
    t.status === "Active"
      ? "bg-indigo-600"
      : t.status === "Ending Soon"
      ? "bg-amber-400"
      : "bg-gray-400";

  return (
    <div
      className={`bg-white rounded-xl border border-gray-200 border-l-4 ${BORDER[t.status]} shadow-sm hover:shadow-md transition-shadow`}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-3 p-4 pb-3">
        <div className="min-w-0">
          <p className="text-base font-bold text-gray-900 truncate">{t.property}</p>
          <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
            <svg className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {t.location}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${BADGE[t.status]}`}>
            {t.status}
          </span>
          <Link
            href={`/landlord/tenancies/${t.id}`}
            className="px-3 py-1.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors"
          >
            View Details
          </Link>
        </div>
      </div>

      <div className="px-4 pb-4 space-y-3">
        {/* Tenant + lease row */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <div className="flex items-center gap-2">
            <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${t.avatarBg} ${t.avatarText}`}>
              {t.tenantInitials}
            </div>
            <span className="text-sm font-semibold text-gray-800">{t.tenant}</span>
          </div>
          <span className="text-xs text-gray-500">
            Lease: <span className="font-medium text-gray-700">{t.leaseStart} — {t.leaseEnd}</span>
          </span>
        </div>

        {/* Progress bar */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-gray-500">
              {t.monthsCompleted} of {t.monthsTotal} months completed ({pct}%)
            </span>
            <span className="text-xs font-medium text-gray-500">{pct}%</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${barColor}`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Warning */}
        {t.warningMsg && (
          <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
            <span className="text-amber-500 shrink-0">⚠️</span>
            <p className="text-xs font-medium text-amber-800">{t.warningMsg}</p>
          </div>
        )}

        {/* Financial row */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-500 mb-0.5">Monthly Rent</p>
            <p className="text-sm font-bold text-green-600">{t.rentDisplay}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-500 mb-0.5">Total Collected</p>
            <p className="text-sm font-bold text-gray-800">{t.collectedDisplay}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-500 mb-0.5">Outstanding</p>
            <p className={`text-sm font-bold ${t.outstanding > 0 ? "text-red-600" : "text-green-600"}`}>
              {t.outstanding > 0 ? `RWF ${t.outstanding.toLocaleString()}` : "RWF 0"}
            </p>
          </div>
        </div>

        {/* Next payment / ended */}
        {t.nextPayment && (
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <svg className="h-4 w-4 text-green-500 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Next payment due: <span className="font-semibold text-green-600">{t.nextPayment}</span>
          </div>
        )}
        {t.endedDate && (
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            Tenancy ended: <span className="font-semibold">{t.endedDate}</span>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-gray-100">
          {[
            { icon: "💬", label: "Message" },
            { icon: "📋", label: "View Lease" },
            { icon: "💳", label: "Payments" },
            { icon: "🔧", label: "Maintenance" },
          ].map((btn) => (
            <button
              key={btn.label}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              {btn.icon} {btn.label}
            </button>
          ))}
          <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors ml-auto">
            ⋮ More
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function TenanciesPage() {
  const [activeTab, setActiveTab] = useState("all");

  const tabMap: Record<string, TenancyStatus[]> = {
    all: ["Active", "Ending Soon", "Expired", "Terminated"],
    active: ["Active"],
    "ending-soon": ["Ending Soon"],
    expired: ["Expired"],
    terminated: ["Terminated"],
  };

  const filtered = INIT_TENANCIES.filter((t) =>
    (tabMap[activeTab] ?? []).includes(t.status)
  );

  const counts = {
    all: INIT_TENANCIES.length,
    active: INIT_TENANCIES.filter((t) => t.status === "Active").length,
    "ending-soon": INIT_TENANCIES.filter((t) => t.status === "Ending Soon").length,
    expired: INIT_TENANCIES.filter((t) => t.status === "Expired").length,
    terminated: INIT_TENANCIES.filter((t) => t.status === "Terminated").length,
  };

  return (
    <div className="p-6 min-h-screen bg-gray-50 space-y-5">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-gray-900">My Tenancies</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage all active and past leases</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors shadow-sm">
          <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Create New Tenancy
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        {[
          {
            label: "Active Tenancies",
            value: "2",
            sub: "Currently occupied",
            iconBg: "bg-green-100",
            iconColor: "text-green-600",
            icon: (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
            ),
          },
          {
            label: "Ending Soon",
            value: "1",
            sub: "Within 60 days",
            iconBg: "bg-amber-100",
            iconColor: "text-amber-600",
            icon: (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ),
          },
          {
            label: "Expired",
            value: "3",
            sub: "Past tenancies",
            iconBg: "bg-gray-100",
            iconColor: "text-gray-500",
            icon: (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
              </svg>
            ),
          },
          {
            label: "Total Rent Collected",
            value: "RWF 5.4M",
            sub: "All time",
            iconBg: "bg-purple-100",
            iconColor: "text-purple-600",
            icon: (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            ),
          },
        ].map((card) => (
          <div key={card.label} className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-3">
            <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${card.iconBg} ${card.iconColor}`}>
              {card.icon}
            </div>
            <div className="min-w-0">
              <p className="text-xs text-gray-500 font-medium truncate">{card.label}</p>
              <p className="text-xl font-extrabold text-gray-900 leading-tight">{card.value}</p>
              <p className="text-xs text-gray-400 truncate">{card.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1 border-b border-gray-200 overflow-x-auto">
        {[
          { key: "all", label: "All", count: counts.all },
          { key: "active", label: "Active", count: counts.active },
          { key: "ending-soon", label: "Ending Soon", count: counts["ending-soon"] },
          { key: "expired", label: "Expired", count: counts.expired },
          { key: "terminated", label: "Terminated", count: counts.terminated },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2.5 text-xs font-semibold whitespace-nowrap border-b-2 transition-colors ${
              activeTab === tab.key
                ? "border-indigo-600 text-indigo-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab.label}
            <span
              className={`ml-1.5 px-1.5 py-0.5 rounded-full text-xs ${
                activeTab === tab.key ? "bg-indigo-100 text-indigo-700" : "bg-gray-100 text-gray-500"
              }`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Cards */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 py-16 text-center">
          <p className="text-gray-400 text-sm">No tenancies found for this filter.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((t) => (
            <TenancyCard key={t.id} t={t} />
          ))}
        </div>
      )}
    </div>
  );
}
