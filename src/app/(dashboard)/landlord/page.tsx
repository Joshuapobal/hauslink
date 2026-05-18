"use client";
import { useState } from "react";
import Link from "next/link";
import VerificationBanner from "@/components/ui/VerificationBanner";

function PendingApprovalBanner({ onDismiss }: { onDismiss: () => void }) {
  return (
    <div className="w-full bg-amber-50 border-b border-amber-200 px-5 py-3 flex items-center gap-3">
      <span className="text-lg shrink-0">⏳</span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-amber-800">
          Your account is pending admin approval
        </p>
        <p className="text-xs text-amber-700">
          You can explore your dashboard but you cannot list properties until your account is approved. Estimated: Under 24 hours
        </p>
      </div>
      <Link
        href="/onboarding/pending"
        className="shrink-0 text-xs font-semibold text-amber-700 border border-amber-400 rounded-lg px-3 py-1.5 hover:bg-amber-100 transition-colors"
      >
        Check Status →
      </Link>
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

// ─── Dummy data ───────────────────────────────────────────────────────────────

const STATS = [
  {
    label: "Total Properties",
    value: "4",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    label: "Active Tenancies",
    value: "2",
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
      </svg>
    ),
  },
  {
    label: "Pending Applications",
    value: "3",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
  },
  {
    label: "Monthly Income",
    value: "RWF 1,800,000",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
];

const PROPERTIES = [
  {
    name: "3 Bed Apartment - Kacyiru",
    location: "Kacyiru, Kigali",
    price: "RWF 450,000",
    status: "Available" as const,
    beds: 3,
    baths: 2,
    sqm: 120,
  },
  {
    name: "2 Bed House - Kimihurura",
    location: "Kimihurura, Kigali",
    price: "RWF 600,000",
    status: "Rented" as const,
    beds: 2,
    baths: 2,
    sqm: 95,
  },
  {
    name: "Studio Apartment - Nyamirambo",
    location: "Nyamirambo, Kigali",
    price: "RWF 250,000",
    status: "Available" as const,
    beds: 1,
    baths: 1,
    sqm: 45,
  },
];

const APPLICATIONS = [
  { initials: "GW", name: "Grace Wanjiku", property: "3 Bed Apartment - Kacyiru", date: "12 May 2026", status: "Pending" as const },
  { initials: "DM", name: "David Mugisha", property: "Studio Apartment - Nyamirambo", date: "10 May 2026", status: "Approved" as const },
  { initials: "AN", name: "Alice Nkurunziza", property: "3 Bed Apartment - Kacyiru", date: "9 May 2026", status: "Reviewing" as const },
];

const PAYMENTS = [
  { tenant: "David Mugisha", property: "2 Bed House - Kimihurura", amount: "RWF 600,000", status: "Paid" as const, date: "1 May 2026" },
  { tenant: "John Kayitesi", property: "3 Bed Apartment - Kacyiru", amount: "RWF 450,000", status: "Pending" as const, date: "5 May 2026" },
  { tenant: "Sarah Mukamana", property: "Studio Apartment - Nyamirambo", amount: "RWF 250,000", status: "Paid" as const, date: "3 May 2026" },
];

const MAINTENANCE = [
  { issue: "Broken pipe in bathroom", property: "2 Bed House - Kimihurura", priority: "High" as const, status: "Open" },
  { issue: "Leaking roof section", property: "3 Bed Apartment - Kacyiru", priority: "Medium" as const, status: "In Progress" },
  { issue: "Faulty electrical socket", property: "Studio Apartment - Nyamirambo", priority: "Low" as const, status: "Open" },
];

// ─── Badge helpers ─────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: "Available" | "Rented" }) {
  return status === "Available" ? (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
      Available
    </span>
  ) : (
    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
      Rented
    </span>
  );
}

function AppBadge({ status }: { status: "Pending" | "Approved" | "Reviewing" }) {
  const map = {
    Pending: "bg-amber-100 text-amber-700",
    Approved: "bg-green-100 text-green-700",
    Reviewing: "bg-blue-100 text-blue-700",
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${map[status]}`}>
      {status}
    </span>
  );
}

function PriorityBadge({ priority }: { priority: "High" | "Medium" | "Low" }) {
  const map = {
    High: "bg-red-100 text-red-700",
    Medium: "bg-amber-100 text-amber-700",
    Low: "bg-green-100 text-green-700",
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${map[priority]}`}>
      {priority}
    </span>
  );
}

// ─── Section shell ────────────────────────────────────────────────────────────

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

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function LandlordDashboard() {
  const [showPendingBanner, setShowPendingBanner] = useState(true);
  return (
    <div className="min-h-screen bg-gray-50">
      {showPendingBanner && <PendingApprovalBanner onDismiss={() => setShowPendingBanner(false)} />}
      <VerificationBanner email="joshua@email.com" />
      <div className="p-6 space-y-6">

      {/* ── Top bar ── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Good morning, Joshua 👋</h1>
          <p className="text-sm text-gray-500 mt-0.5">Here&apos;s what&apos;s happening with your properties today.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-500 hover:bg-indigo-600 rounded-lg transition-colors">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Add New Property
        </button>
      </div>

      {/* ── Stats row ── */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {STATS.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-center gap-4">
            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${stat.iconBg} ${stat.iconColor}`}>
              {stat.icon}
            </div>
            <div className="min-w-0">
              <p className="text-xs text-gray-500 font-medium truncate">{stat.label}</p>
              <p className="text-lg font-bold text-gray-900 leading-tight mt-0.5 truncate">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Row 2: Properties + Applications ── */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">

        {/* My Properties (60%) */}
        <div className="xl:col-span-3">
          <Section
            title="My Properties"
            action={
              <a href="#" className="text-xs font-semibold text-indigo-600 hover:text-indigo-500">
                View All
              </a>
            }
          >
            {PROPERTIES.map((p) => (
              <div key={p.name} className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition-colors">
                {/* Placeholder image */}
                <div className="h-20 w-20 shrink-0 rounded-lg bg-gray-200 flex items-center justify-center text-gray-400">
                  <svg className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth={1} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 9.75L12 3l9 6.75V21H3V9.75z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 21V12h6v9" />
                  </svg>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-gray-900 truncate">{p.name}</p>
                    <StatusBadge status={p.status} />
                  </div>

                  <div className="flex items-center gap-1 mt-1 text-xs text-gray-400">
                    <svg className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {p.location}
                  </div>

                  <p className="text-sm font-bold mt-1" style={{ color: "#16a34a" }}>
                    {p.price}<span className="text-xs font-normal text-gray-400">/month</span>
                  </p>

                  <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <svg className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12v6h18v-6M3 12V8a2 2 0 012-2h4m8 0h2a2 2 0 012 2v4M7 6v2" />
                      </svg>
                      {p.beds} bed
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16h16M4 16a2 2 0 01-2-2V6a2 2 0 012-2h4v6h8V4h4a2 2 0 012 2v8a2 2 0 01-2 2" />
                      </svg>
                      {p.baths} bath
                    </span>
                    <span>{p.sqm} m²</span>
                  </div>
                </div>
              </div>
            ))}
          </Section>
        </div>

        {/* Recent Applications (40%) */}
        <div className="xl:col-span-2">
          <Section
            title="Recent Applications"
            action={
              <a href="#" className="text-xs font-semibold text-indigo-600 hover:text-indigo-500">
                View All
              </a>
            }
          >
            {APPLICATIONS.map((app) => (
              <div key={app.name} className="flex items-start gap-3 px-5 py-4 hover:bg-gray-50 transition-colors">
                <div className="h-9 w-9 shrink-0 rounded-full bg-indigo-500 flex items-center justify-center text-white text-xs font-bold">
                  {app.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-gray-800 truncate">{app.name}</p>
                    <AppBadge status={app.status} />
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5 truncate">{app.property}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{app.date}</p>
                </div>
              </div>
            ))}
          </Section>
        </div>
      </div>

      {/* ── Row 3: Payments + Maintenance ── */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">

        {/* Payment Overview (60%) */}
        <div className="xl:col-span-3">
          <Section
            title="Payment Overview"
            action={
              <div className="flex items-center gap-2">
                <button className="text-gray-400 hover:text-gray-600">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <span className="text-xs font-semibold text-gray-700">May 2026</span>
                <button className="text-gray-400 hover:text-gray-600">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            }
          >
            {PAYMENTS.map((pay) => (
              <div key={pay.tenant + pay.property} className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition-colors">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate">{pay.tenant}</p>
                  <p className="text-xs text-gray-400 mt-0.5 truncate">{pay.property}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-bold text-green-600">{pay.amount}</p>
                  <div className="flex items-center justify-end gap-1 mt-0.5">
                    {pay.status === "Paid" ? (
                      <span className="text-xs text-green-600 font-medium">Paid ✓</span>
                    ) : (
                      <span className="text-xs text-amber-600 font-medium">Pending</span>
                    )}
                    <span className="text-xs text-gray-400">· {pay.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </Section>
        </div>

        {/* Maintenance Requests (40%) */}
        <div className="xl:col-span-2">
          <Section
            title="Maintenance Requests"
            action={
              <a href="#" className="text-xs font-semibold text-indigo-600 hover:text-indigo-500">
                View All
              </a>
            }
          >
            {MAINTENANCE.map((req) => (
              <div key={req.issue} className="px-5 py-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-gray-800 leading-snug">{req.issue}</p>
                  <PriorityBadge priority={req.priority} />
                </div>
                <p className="text-xs text-gray-400 mt-1 truncate">{req.property}</p>
                <div className="mt-2">
                  <span
                    className={`text-xs font-medium ${
                      req.status === "In Progress" ? "text-blue-600" : "text-gray-500"
                    }`}
                  >
                    ● {req.status}
                  </span>
                </div>
              </div>
            ))}
          </Section>
        </div>
      </div>
      </div>
    </div>
  );
}
