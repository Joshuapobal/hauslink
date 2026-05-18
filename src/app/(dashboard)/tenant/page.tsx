"use client";

import { useState } from "react";
import Link from "next/link";
import VerificationBanner from "@/components/ui/VerificationBanner";

// ─── Data ─────────────────────────────────────────────────────────────────────

const STATS = [
  {
    label: "Active Applications",
    value: "2",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
  },
  {
    label: "Saved Properties",
    value: "7",
    iconBg: "bg-red-100",
    iconColor: "text-red-500",
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    label: "Next Payment Due",
    value: "15 Jun",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: "Unread Messages",
    value: "3",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
];

const PAYMENT_ROWS = [
  { date: "1 May 2026", description: "Monthly Rent", amount: "RWF 450,000", status: "paid" as const },
  { date: "1 Jun 2026", description: "Monthly Rent", amount: "RWF 450,000", status: "upcoming" as const },
  { date: "1 Jul 2026", description: "Monthly Rent", amount: "RWF 450,000", status: "scheduled" as const },
];

const APPLICATIONS = [
  { property: "Studio Apartment", location: "Kimihurura, Kigali", date: "10 May 2026", status: "reviewing" as const },
  { property: "2 Bed House", location: "Remera, Kigali", date: "5 May 2026", status: "approved" as const },
  { property: "Office Space", location: "Nyarugenge, Kigali", date: "1 May 2026", status: "pending" as const },
];

const MAINTENANCE = [
  { title: "Leaking tap in kitchen", date: "3 days ago", priority: "high" as const, status: "inprogress" as const, step: 1 },
  { title: "Broken window latch", date: "1 week ago", priority: "medium" as const, status: "open" as const, step: 0 },
  { title: "Power socket not working", date: "2 weeks ago", priority: "medium" as const, status: "open" as const, step: 0 },
];

const SAVED_PROPERTIES = [
  { name: "2 Bed Apartment - Gisozi", location: "Gisozi, Kigali", price: "RWF 350,000/mo" },
  { name: "Studio - Kimironko", location: "Kimironko, Kigali", price: "RWF 150,000/mo" },
  { name: "3 Bed House - Nyamirambo", location: "Nyamirambo, Kigali", price: "RWF 520,000/mo" },
];

const MESSAGES = [
  { initials: "JB", sender: "Jean Baptiste", sub: "Modern 3 Bed Apt - Kacyiru", preview: "Your maintenance request has been reviewed and we've assigned a plumber...", time: "2 hours ago", unread: true },
  { initials: "MK", sender: "Marie Kayitesi", sub: "Studio - Kimironko", preview: "Please confirm your viewing appointment for tomorrow at 10am...", time: "Yesterday", unread: false },
  { initials: "PO", sender: "Property Office", sub: "General", preview: "Monthly statement for May 2026 is now available in your account...", time: "2 days ago", unread: true },
];

const QUICK_ACTIONS = [
  { emoji: "🔍", label: "Search Properties", href: "/properties", bg: "bg-indigo-500 hover:bg-indigo-600" },
  { emoji: "💳", label: "Make Payment", href: "#", bg: "bg-green-500 hover:bg-green-600" },
  { emoji: "🔧", label: "Report Issue", href: "#", bg: "bg-amber-500 hover:bg-amber-600" },
  { emoji: "💬", label: "Message Landlord", href: "#", bg: "bg-[#1e2a4a] hover:bg-[#253460]" },
];

const PAYMENT_TABS = ["Apr", "May", "Jun"];

// ─── Badge helpers ────────────────────────────────────────────────────────────

function PaymentBadge({ status }: { status: "paid" | "upcoming" | "scheduled" }) {
  const map = {
    paid: "bg-green-100 text-green-700",
    upcoming: "bg-amber-100 text-amber-700",
    scheduled: "bg-gray-100 text-gray-500",
  };
  const labels = { paid: "Paid ✓", upcoming: "Upcoming", scheduled: "Scheduled" };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${map[status]}`}>
      {labels[status]}
    </span>
  );
}

function AppBadge({ status }: { status: "reviewing" | "approved" | "pending" }) {
  const map = {
    reviewing: "bg-amber-100 text-amber-700",
    approved: "bg-green-100 text-green-700",
    pending: "bg-gray-100 text-gray-500",
  };
  const labels = { reviewing: "Under Review", approved: "Approved ✓", pending: "Pending" };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${map[status]}`}>
      {labels[status]}
    </span>
  );
}

function PriorityBadge({ priority }: { priority: "high" | "medium" | "low" }) {
  const map = { high: "bg-red-100 text-red-700", medium: "bg-amber-100 text-amber-700", low: "bg-green-100 text-green-700" };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${map[priority]}`}>
      {priority.charAt(0).toUpperCase() + priority.slice(1)}
    </span>
  );
}

function StatusDot({ status }: { status: "inprogress" | "open" }) {
  return status === "inprogress" ? (
    <span className="text-xs font-medium text-blue-600">● In Progress</span>
  ) : (
    <span className="text-xs font-medium text-gray-400">● Open</span>
  );
}

// ─── Section shell ────────────────────────────────────────────────────────────

function Section({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 shrink-0">
        <h2 className="text-sm font-semibold text-gray-800">{title}</h2>
        {action}
      </div>
      {children}
    </div>
  );
}

// ─── Progress dots ────────────────────────────────────────────────────────────

function ProgressDots({ step }: { step: number }) {
  const steps = ["Submitted", "In Review", "Resolved"];
  return (
    <div className="flex items-center gap-0">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center">
          <div
            className={`h-2.5 w-2.5 rounded-full border-2 transition-colors ${
              i <= step ? "bg-indigo-500 border-indigo-500" : "bg-white border-gray-300"
            }`}
            title={s}
          />
          {i < steps.length - 1 && (
            <div className={`h-0.5 w-6 ${i < step ? "bg-indigo-500" : "bg-gray-200"}`} />
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function TenantDashboard() {
  const [activeTab, setActiveTab] = useState("May");
  const [savedSet, setSavedSet] = useState(new Set([0, 1, 2]));

  const toggleSaved = (i: number) => {
    setSavedSet((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i); else next.add(i);
      return next;
    });
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f8fafc" }}>
      <VerificationBanner email="joshua@email.com" />
      <div className="p-6 space-y-5">

      {/* ── Top bar ── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Welcome back, Joshua 👋</h1>
          <p className="text-sm text-gray-500 mt-0.5">Here&apos;s a summary of your rental activity.</p>
        </div>
        <Link
          href="/properties"
          className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-500 hover:bg-indigo-600 rounded-lg transition-colors"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
          </svg>
          Find a Property
        </Link>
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
              <p className="text-lg font-bold text-gray-900 leading-tight mt-0.5">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Current Tenancy card ── */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-green-500 p-6">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold text-gray-700">Current Tenancy</h2>
              <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-700">Active</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="h-4 w-4 text-gray-400 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5" />
              </svg>
              <p className="text-base font-bold text-gray-900">Modern 3 Bed Apartment – Kacyiru</p>
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Kacyiru, Kigali
            </div>
          </div>

          <div className="flex gap-2 shrink-0">
            <button className="px-4 py-2 text-sm font-semibold text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              View Lease
            </button>
            <button className="px-4 py-2 text-sm font-semibold text-white bg-indigo-500 hover:bg-indigo-600 rounded-lg transition-colors">
              Message Landlord
            </button>
          </div>
        </div>

        {/* Detail columns */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-gray-100">
          {[
            { label: "Rent Amount", value: "RWF 450,000/mo" },
            { label: "Lease Start", value: "1 Jan 2026" },
            { label: "Lease End", value: "31 Dec 2026" },
            { label: "Landlord", value: "Mr. Jean Baptiste" },
          ].map((d) => (
            <div key={d.label}>
              <p className="text-xs text-gray-400">{d.label}</p>
              <p className="text-sm font-semibold text-gray-800 mt-0.5">{d.value}</p>
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div className="mt-4">
          <p className="text-xs text-gray-400 mb-1.5">4 months of 12 completed</p>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-500 rounded-full" style={{ width: "33%" }} />
          </div>
        </div>
      </div>

      {/* ── Row 2: Payments + Applications ── */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">

        {/* Payment Schedule (60%) */}
        <div className="xl:col-span-3">
          <Section
            title="Payment Schedule"
            action={<a href="#" className="text-xs font-semibold text-indigo-600 hover:text-indigo-500">View All</a>}
          >
            {/* Month tabs */}
            <div className="flex border-b border-gray-100 px-5">
              {PAYMENT_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2.5 text-sm font-semibold transition-colors border-b-2 -mb-px ${
                    activeTab === tab
                      ? "border-indigo-500 text-indigo-600"
                      : "border-transparent text-gray-400 hover:text-gray-600"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-xs text-gray-400 font-medium border-b border-gray-50">
                    <th className="text-left px-5 py-3">Due Date</th>
                    <th className="text-left px-3 py-3">Description</th>
                    <th className="text-left px-3 py-3">Amount</th>
                    <th className="text-left px-3 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {PAYMENT_ROWS.map((row) => (
                    <tr key={row.date} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3.5 text-xs text-gray-600 font-medium whitespace-nowrap">{row.date}</td>
                      <td className="px-3 py-3.5 text-xs text-gray-600">{row.description}</td>
                      <td className="px-3 py-3.5 text-sm font-bold text-green-600 whitespace-nowrap">{row.amount}</td>
                      <td className="px-3 py-3.5"><PaymentBadge status={row.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Summary + Pay Now */}
            <div className="flex items-center justify-between px-5 py-4 border-t border-gray-100 mt-auto">
              <div className="flex gap-6 text-xs">
                <span className="text-gray-500">Total paid: <span className="font-semibold text-gray-800">RWF 450,000</span></span>
                <span className="text-gray-500">Outstanding: <span className="font-semibold text-gray-800">RWF 0</span></span>
              </div>
              <button className="px-4 py-2 text-xs font-semibold text-white bg-indigo-500 hover:bg-indigo-600 rounded-lg transition-colors">
                Pay Now
              </button>
            </div>
          </Section>
        </div>

        {/* My Applications (40%) */}
        <div className="xl:col-span-2">
          <Section
            title="My Applications"
            action={<a href="#" className="text-xs font-semibold text-indigo-600 hover:text-indigo-500">View All</a>}
          >
            <div className="divide-y divide-gray-50 flex-1">
              {APPLICATIONS.map((app) => (
                <div key={app.property} className="px-5 py-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <p className="text-sm font-semibold text-gray-800 truncate">{app.property}</p>
                    <AppBadge status={app.status} />
                  </div>
                  <p className="text-xs text-gray-400 truncate">{app.location}</p>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-xs text-gray-400">{app.date}</p>
                    <a href="#" className="text-xs font-semibold text-indigo-600 hover:text-indigo-500">View Details</a>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        </div>
      </div>

      {/* ── Row 3: Maintenance + Saved Properties ── */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">

        {/* Maintenance (60%) */}
        <div className="xl:col-span-3">
          <Section
            title="Maintenance Requests"
            action={
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-indigo-500 hover:bg-indigo-600 rounded-lg transition-colors">
                <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                New Request
              </button>
            }
          >
            <div className="divide-y divide-gray-50">
              {MAINTENANCE.map((req) => (
                <div key={req.title} className="flex items-start gap-4 px-5 py-4 hover:bg-gray-50 transition-colors">
                  {/* Icon box */}
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                      req.priority === "high" ? "bg-red-100 text-red-600" : "bg-amber-100 text-amber-600"
                    }`}
                  >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-semibold text-gray-800">{req.title}</p>
                      <PriorityBadge priority={req.priority} />
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5">Submitted {req.date}</p>
                    <div className="flex items-center justify-between mt-2.5">
                      <ProgressDots step={req.step} />
                      <StatusDot status={req.status} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        </div>

        {/* Saved Properties (40%) */}
        <div className="xl:col-span-2">
          <Section
            title="Saved Properties"
            action={
              <Link href="/properties" className="text-xs font-semibold text-indigo-600 hover:text-indigo-500">
                Browse More
              </Link>
            }
          >
            <div className="divide-y divide-gray-50">
              {SAVED_PROPERTIES.map((prop, i) => (
                <div key={prop.name} className="flex items-center gap-3 px-5 py-4 hover:bg-gray-50 transition-colors">
                  {/* Placeholder image */}
                  <div className="h-14 w-14 shrink-0 rounded-lg bg-gray-200 flex items-center justify-center text-gray-300">
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 9.75L12 3l9 6.75V21H3V9.75z" />
                    </svg>
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">{prop.name}</p>
                    <p className="text-xs text-gray-400 truncate mt-0.5">{prop.location}</p>
                    <p className="text-xs font-bold text-green-600 mt-0.5">{prop.price}</p>
                  </div>

                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleSaved(i)}
                      className="text-red-400 hover:text-gray-400 transition-colors"
                      aria-label="Remove from saved"
                    >
                      <svg
                        className="h-4 w-4"
                        fill={savedSet.has(i) ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeWidth={2}
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </button>
                    <button className="px-2.5 py-1 text-xs font-semibold text-white bg-indigo-500 hover:bg-indigo-600 rounded-lg transition-colors">
                      Apply Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        </div>
      </div>

      {/* ── Quick Actions ── */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <h2 className="text-sm font-semibold text-gray-800 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {QUICK_ACTIONS.map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className={`flex flex-col items-center gap-3 py-5 px-3 rounded-xl text-white transition-opacity hover:opacity-90 ${action.bg}`}
            >
              <span className="text-3xl leading-none">{action.emoji}</span>
              <span className="text-sm font-semibold text-center leading-tight">{action.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* ── Recent Messages ── */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="text-sm font-semibold text-gray-800">Recent Messages</h2>
          <a href="#" className="text-xs font-semibold text-indigo-600 hover:text-indigo-500">View All</a>
        </div>
        <div className="divide-y divide-gray-50">
          {MESSAGES.map((msg) => (
            <div key={msg.sender} className="flex items-start gap-4 px-5 py-4 hover:bg-gray-50 transition-colors">
              <div className="h-9 w-9 shrink-0 rounded-full bg-indigo-500 flex items-center justify-center text-white text-xs font-bold">
                {msg.initials}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-gray-800 truncate">{msg.sender}</p>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-xs text-gray-400">{msg.time}</span>
                    {msg.unread && <span className="h-2 w-2 rounded-full bg-indigo-500 shrink-0" />}
                  </div>
                </div>
                <p className="text-xs text-gray-400 truncate mt-0.5">{msg.sub}</p>
                <p className="text-xs text-gray-500 mt-1 truncate">{msg.preview}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      </div>
    </div>
  );
}
