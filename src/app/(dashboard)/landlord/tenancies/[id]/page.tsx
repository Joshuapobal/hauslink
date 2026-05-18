"use client";

import { useState } from "react";
import Link from "next/link";

// ─── Types ────────────────────────────────────────────────────────────────────

type MainTab = "payments" | "documents" | "maintenance" | "messages" | "notes" | "history";

interface Note {
  id: string;
  text: string;
  date: string;
}

// ─── Static Tenancy Data (id = t1 — Joshua Heri) ────────────────────────────

const TENANCY = {
  id: "t1",
  property: "Modern 3 Bed Apartment - Kacyiru",
  location: "Kacyiru, Kigali, Rwanda",
  beds: 3,
  baths: 2,
  sqm: 85,
  leaseStart: "1 January 2026",
  leaseEnd: "31 December 2026",
  leaseStartShort: "1 Jan 2026",
  leaseEndShort: "31 Dec 2026",
  monthsCompleted: 4,
  monthsTotal: 12,
  monthsRemaining: 8,
  rent: 450000,
  rentDisplay: "RWF 450,000",
  deposit: 450000,
  depositDisplay: "RWF 450,000",
  rentDueDay: "1st of every month",
  paymentMethod: "MTN Mobile Money",
  reference: "#HL-TEN-2026-0041",
  status: "Active" as const,
  // tenant
  tenantName: "Joshua Heri",
  tenantInitials: "JH",
  tenantEmail: "joshua@email.com",
  tenantPhone: "+250 781 234 567",
  tenantId: "1 1990 8 0012345 6 78",
  tenantEmployment: "Employed",
  tenantIncome: "RWF 850,000",
  tenantEmergency: "Mary Heri (+250 722 xxx xxx)",
  memberSince: "February 2026",
};

// ─── Payment schedule ─────────────────────────────────────────────────────────

const PAYMENTS = [
  { month: "Jan 2026", due: "1 Jan 2026", method: "MTN MoMo", methodIcon: "🟡", status: "Paid", datePaid: "1 Jan 2026" },
  { month: "Feb 2026", due: "1 Feb 2026", method: "MTN MoMo", methodIcon: "🟡", status: "Paid", datePaid: "31 Jan 2026" },
  { month: "Mar 2026", due: "1 Mar 2026", method: "Card", methodIcon: "💳", status: "Paid", datePaid: "1 Mar 2026" },
  { month: "Apr 2026", due: "1 Apr 2026", method: "MTN MoMo", methodIcon: "🟡", status: "Paid", datePaid: "1 Apr 2026" },
  { month: "May 2026", due: "1 May 2026", method: "Airtel", methodIcon: "🔴", status: "Paid", datePaid: "30 Apr 2026" },
  { month: "Jun 2026", due: "1 Jun 2026", method: "—", methodIcon: "", status: "Upcoming", datePaid: "—" },
  { month: "Jul 2026", due: "1 Jul 2026", method: "—", methodIcon: "", status: "Scheduled", datePaid: "—" },
  { month: "Aug 2026", due: "1 Aug 2026", method: "—", methodIcon: "", status: "Scheduled", datePaid: "—" },
  { month: "Sep 2026", due: "1 Sep 2026", method: "—", methodIcon: "", status: "Scheduled", datePaid: "—" },
  { month: "Oct 2026", due: "1 Oct 2026", method: "—", methodIcon: "", status: "Scheduled", datePaid: "—" },
  { month: "Nov 2026", due: "1 Nov 2026", method: "—", methodIcon: "", status: "Scheduled", datePaid: "—" },
  { month: "Dec 2026", due: "1 Dec 2026", method: "—", methodIcon: "", status: "Scheduled", datePaid: "—" },
];

// ─── Maintenance ─────────────────────────────────────────────────────────────

const MAINTENANCE = [
  { id: "m1", title: "Leaking tap in kitchen", priority: "High", status: "In Progress", date: "12 May 2026", priorityColor: "text-orange-600 bg-orange-100", statusColor: "text-blue-700 bg-blue-100" },
  { id: "m2", title: "Power outage in living room", priority: "Emergency", status: "Open", date: "13 May 2026", priorityColor: "text-red-700 bg-red-100", statusColor: "text-amber-700 bg-amber-100" },
  { id: "m3", title: "Cracked bathroom tiles", priority: "Low", status: "Resolved", date: "2 Apr 2026", priorityColor: "text-gray-600 bg-gray-100", statusColor: "text-green-700 bg-green-100" },
];

// ─── Messages ─────────────────────────────────────────────────────────────────

const MESSAGES = [
  { from: "tenant", text: "Good morning! Just wanted to confirm the rent payment for May was sent.", time: "30 Apr · 8:02 AM" },
  { from: "landlord", text: "Received, thank you Joshua! Payment confirmed for May 2026.", time: "30 Apr · 9:14 AM" },
  { from: "tenant", text: "Quick question — is it okay to hang some shelves on the living room wall?", time: "5 May · 11:30 AM" },
  { from: "landlord", text: "Sure, no problem as long as the holes are filled when you leave!", time: "5 May · 1:45 PM" },
  { from: "tenant", text: "The kitchen tap seems to be leaking. I've submitted a maintenance request.", time: "12 May · 9:10 AM" },
];

// ─── History events ───────────────────────────────────────────────────────────

const HISTORY = [
  { dot: "bg-green-500", text: "Tenancy created", time: "28 Dec 2025", detail: "Lease signed digitally by both parties." },
  { dot: "bg-green-500", text: "Deposit received — RWF 450,000", time: "28 Dec 2025", detail: "Via MTN Mobile Money." },
  { dot: "bg-green-500", text: "Rent paid — January 2026 — RWF 450,000", time: "1 Jan 2026", detail: "MTN Mobile Money." },
  { dot: "bg-green-500", text: "Rent paid — February 2026 — RWF 450,000", time: "31 Jan 2026", detail: "MTN Mobile Money." },
  { dot: "bg-green-500", text: "Rent paid — March 2026 — RWF 450,000", time: "1 Mar 2026", detail: "Card Payment." },
  { dot: "bg-green-500", text: "Rent paid — April 2026 — RWF 450,000", time: "1 Apr 2026", detail: "MTN Mobile Money." },
  { dot: "bg-green-500", text: "Rent paid — May 2026 — RWF 450,000", time: "30 Apr 2026", detail: "Airtel Money." },
  { dot: "bg-red-500", text: "Maintenance request submitted", time: "12 May 2026", detail: "Leaking tap in kitchen." },
  { dot: "bg-yellow-400", text: "Maintenance assigned to repair team", time: "13 May 2026", detail: "Jean — Maintenance Team." },
];

// ─── Payment status badge ─────────────────────────────────────────────────────

function PaymentBadge({ status }: { status: string }) {
  if (status === "Paid") return <span className="inline-flex items-center gap-1 text-xs font-bold text-green-700 bg-green-100 px-2.5 py-0.5 rounded-full">✅ Paid</span>;
  if (status === "Upcoming") return <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-full">⏳ Upcoming</span>;
  return <span className="inline-flex items-center gap-1 text-xs font-bold text-gray-600 bg-gray-100 px-2.5 py-0.5 rounded-full">📅 Scheduled</span>;
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function TenancyDetailPage() {
  const [tab, setTab] = useState<MainTab>("payments");
  const [notes, setNotes] = useState<Note[]>([
    { id: "n1", text: "Joshua is an excellent tenant. Always pays on time and keeps the apartment very clean.", date: "15 Feb 2026" },
    { id: "n2", text: "Received request for kitchen maintenance. Team scheduled for this week.", date: "13 May 2026" },
  ]);
  const [newNote, setNewNote] = useState("");
  const [endModal, setEndModal] = useState(false);
  const [renewModal, setRenewModal] = useState(false);
  const [endForm, setEndForm] = useState({ reason: "", date: "", notes: "" });
  const [renewForm, setRenewForm] = useState({ endDate: "", rent: "450000", deposit: "same", depositAmt: "", message: "" });

  const pct = Math.round((TENANCY.monthsCompleted / TENANCY.monthsTotal) * 100);

  function saveNote() {
    if (!newNote.trim()) return;
    setNotes((prev) => [...prev, { id: `n${Date.now()}`, text: newNote.trim(), date: "14 May 2026" }]);
    setNewNote("");
  }

  const TABS: { key: MainTab; icon: string; label: string }[] = [
    { key: "payments", icon: "💳", label: "Payments" },
    { key: "documents", icon: "📄", label: "Documents" },
    { key: "maintenance", icon: "🔧", label: "Maintenance" },
    { key: "messages", icon: "💬", label: "Messages" },
    { key: "notes", icon: "📋", label: "Notes" },
    { key: "history", icon: "📊", label: "History" },
  ];

  return (
    <div className="p-6 min-h-screen bg-gray-50 space-y-5 pb-10">

      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-gray-500">
        <Link href="/landlord" className="hover:text-indigo-600 transition-colors">Dashboard</Link>
        <span>›</span>
        <Link href="/landlord/tenancies" className="hover:text-indigo-600 transition-colors">Tenancies</Link>
        <span>›</span>
        <span className="text-gray-800 font-medium">Kacyiru Apartment — Joshua Heri</span>
      </nav>

      {/* Top bar */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-xl font-bold text-gray-900">{TENANCY.property}</h1>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-green-700 bg-green-100 px-3 py-1 rounded-full">
              <span className="h-2 w-2 rounded-full bg-green-500 inline-block" />
              Active Tenancy
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-0.5">{TENANCY.tenantName} · {TENANCY.reference}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setEndModal(true)}
            className="px-4 py-2 text-sm font-bold text-red-600 border border-red-300 hover:bg-red-50 rounded-xl transition-colors"
          >
            End Tenancy
          </button>
          <button
            onClick={() => setRenewModal(true)}
            className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors shadow-sm"
          >
            Renew Lease
          </button>
        </div>
      </div>

      {/* Tenancy Overview Card */}
      <div className="bg-white rounded-xl border border-gray-200 border-l-4 border-l-green-500 shadow-sm overflow-hidden">
        <div className="p-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left: Property */}
            <div>
              <div className="flex gap-4">
                <div className="h-[90px] w-[120px] bg-gray-200 rounded-xl shrink-0 flex items-center justify-center">
                  <svg className="h-10 w-10 text-gray-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-gray-900">{TENANCY.property}</p>
                  <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                    📍 {TENANCY.location}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    🛏 {TENANCY.beds} beds &nbsp;·&nbsp; 🚿 {TENANCY.baths} baths &nbsp;·&nbsp; 📐 {TENANCY.sqm}sqm
                  </p>
                  <Link href="/landlord/properties" className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 mt-2 inline-block">
                    View Property →
                  </Link>
                </div>
              </div>
            </div>

            {/* Right: Lease summary */}
            <div className="grid grid-cols-2 gap-3">
              {[
                ["Lease Start", TENANCY.leaseStart],
                ["Lease End", TENANCY.leaseEnd],
                ["Monthly Rent", TENANCY.rentDisplay],
                ["Security Deposit", TENANCY.depositDisplay],
                ["Rent Due Day", TENANCY.rentDueDay],
                ["Payment Method", TENANCY.paymentMethod],
                ["Lease Duration", "12 months"],
                ["Reference", TENANCY.reference],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-xs text-gray-400 font-medium">{label}</p>
                  <p className="text-xs font-semibold text-gray-800 mt-0.5">{value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-5 pt-4 border-t border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-gray-700">
                Lease Progress: {TENANCY.monthsCompleted} of {TENANCY.monthsTotal} months completed
              </span>
              <span className="text-xs font-bold text-indigo-600">{pct}%</span>
            </div>
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-600 rounded-full transition-all duration-700" style={{ width: `${pct}%` }} />
            </div>
            <div className="flex items-center justify-between mt-1.5">
              <span className="text-xs text-gray-400">Started {TENANCY.leaseStartShort}</span>
              <span className="text-xs font-semibold text-indigo-600">{TENANCY.monthsRemaining} months remaining</span>
              <span className="text-xs text-gray-400">Ends {TENANCY.leaseEndShort}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tenant Profile Card */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
        <h2 className="text-sm font-bold text-gray-800 mb-4">Tenant Information</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Avatar */}
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-4">
              <div className="h-20 w-20 rounded-full bg-green-100 flex items-center justify-center text-xl font-bold text-green-700 shrink-0">
                {TENANCY.tenantInitials}
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">{TENANCY.tenantName}</p>
                <p className="text-xs font-semibold text-green-600 mt-0.5">Verified Tenant ✅</p>
                <p className="text-xs text-gray-500 mt-0.5">Member since {TENANCY.memberSince}</p>
                <p className="text-xs text-gray-600 mt-1">Rating: ⭐⭐⭐⭐⭐ <span className="text-gray-500">Excellent tenant</span></p>
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              <button className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors">
                💬 Send Message
              </button>
              <button className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                📞 Request Call
              </button>
              <button className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                📁 View Documents
              </button>
            </div>
          </div>

          {/* Right: Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              ["Full Name", TENANCY.tenantName],
              ["Email", TENANCY.tenantEmail],
              ["Phone", TENANCY.tenantPhone],
              ["WhatsApp", TENANCY.tenantPhone],
              ["National ID", TENANCY.tenantId],
              ["Employment", TENANCY.tenantEmployment],
              ["Monthly Income", TENANCY.tenantIncome],
              ["Emergency Contact", TENANCY.tenantEmergency],
            ].map(([label, value]) => (
              <div key={label} className="bg-gray-50 rounded-lg p-2.5">
                <p className="text-xs text-gray-400 font-medium">{label}</p>
                <p className="text-xs font-semibold text-gray-800 mt-0.5 break-words">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tab bar */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="flex border-b border-gray-100 overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center gap-2 px-5 py-3.5 text-xs font-semibold whitespace-nowrap border-b-2 transition-colors ${
                tab === t.key
                  ? "border-indigo-600 text-indigo-600 bg-indigo-50/50"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
              }`}
            >
              <span>{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>

        <div className="p-5">

          {/* ── PAYMENTS TAB ─────────────────────────────────────────────────── */}
          {tab === "payments" && (
            <div className="space-y-4">
              {/* Summary */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: "Total Rent", value: "RWF 5,400,000", color: "text-gray-900" },
                  { label: "Collected", value: "RWF 1,800,000", color: "text-green-600" },
                  { label: "Remaining", value: "RWF 3,600,000", color: "text-gray-700" },
                  { label: "Outstanding", value: "RWF 0", color: "text-green-600" },
                ].map((s) => (
                  <div key={s.label} className="bg-gray-50 rounded-xl p-3 text-center">
                    <p className="text-xs text-gray-500 mb-1">{s.label}</p>
                    <p className={`text-sm font-extrabold ${s.color}`}>{s.value}</p>
                  </div>
                ))}
              </div>

              {/* Send reminder */}
              <div className="flex justify-end">
                <button className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-amber-700 bg-amber-100 hover:bg-amber-200 rounded-lg transition-colors">
                  🔔 Send Payment Reminder
                </button>
              </div>

              {/* Table */}
              <div className="overflow-x-auto rounded-xl border border-gray-100">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 text-left">
                      {["Month", "Due Date", "Amount", "Method", "Status", "Date Paid", "Receipt"].map((h) => (
                        <th key={h} className="px-4 py-3 text-xs font-semibold text-gray-500 whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {PAYMENTS.map((p, i) => (
                      <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-4 py-3 text-xs font-semibold text-gray-800 whitespace-nowrap">{p.month}</td>
                        <td className="px-4 py-3 text-xs text-gray-600 whitespace-nowrap">{p.due}</td>
                        <td className="px-4 py-3 text-xs font-bold text-gray-800 whitespace-nowrap">RWF 450,000</td>
                        <td className="px-4 py-3 text-xs text-gray-600 whitespace-nowrap">
                          {p.methodIcon} {p.method}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <PaymentBadge status={p.status} />
                        </td>
                        <td className="px-4 py-3 text-xs text-gray-600 whitespace-nowrap">{p.datePaid}</td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          {p.status === "Paid" ? (
                            <button className="text-xs font-semibold text-indigo-600 hover:text-indigo-700">Receipt</button>
                          ) : p.status === "Upcoming" ? (
                            <button className="text-xs font-semibold text-amber-600 hover:text-amber-700">Pay Reminder</button>
                          ) : (
                            <span className="text-xs text-gray-400">—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── DOCUMENTS TAB ────────────────────────────────────────────────── */}
          {tab === "documents" && (
            <div className="space-y-6">
              {/* Lease Agreement */}
              <div>
                <h3 className="text-sm font-bold text-gray-800 mb-3">Lease Agreement</h3>
                <div className="flex items-center justify-between bg-indigo-50 border border-indigo-100 rounded-xl p-4 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-xl bg-indigo-100 flex items-center justify-center shrink-0">
                      <svg className="h-6 w-6 text-indigo-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Hauslink_Lease_Agreement_JoshuaHeri_2026.pdf</p>
                      <p className="text-xs text-gray-500 mt-0.5">Signed: 28 Dec 2025 · 1.8 MB</p>
                    </div>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button className="px-3 py-1.5 text-xs font-semibold text-blue-600 bg-white border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors">👁 View</button>
                    <button className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">⬇️ Download</button>
                  </div>
                </div>
              </div>

              {/* Tenant Documents */}
              <div>
                <h3 className="text-sm font-bold text-gray-800 mb-3">Tenant Documents</h3>
                <div className="space-y-2">
                  {[
                    { name: "National ID", file: "Joshua_ID.pdf", date: "Jan 2026", icon: "🪪" },
                    { name: "Payslips (3 files)", file: "Payslip_Jan_Feb_Mar_2026.zip", date: "Jan 2026", icon: "📄" },
                    { name: "Bank Statement", file: "Bank_Stmt_3mo_2026.pdf", date: "Jan 2026", icon: "🏦" },
                    { name: "Employment Letter", file: "Employment_Letter_MTN.pdf", date: "Jan 2026", icon: "📋" },
                  ].map((doc) => (
                    <div key={doc.name} className="flex items-center justify-between bg-green-50 border border-green-100 rounded-xl p-3 gap-3">
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{doc.icon}</span>
                        <div>
                          <p className="text-sm font-semibold text-gray-900">✅ {doc.name}</p>
                          <p className="text-xs text-gray-500">{doc.file} · Uploaded {doc.date}</p>
                        </div>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <button className="px-3 py-1.5 text-xs font-semibold text-blue-600 bg-white border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors">👁 View</button>
                        <button className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">⬇️ Download</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Property Documents Upload */}
              <div>
                <h3 className="text-sm font-bold text-gray-800 mb-3">Property Documents</h3>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center">
                  <div className="h-12 w-12 mx-auto mb-3 rounded-full bg-gray-100 flex items-center justify-center">
                    <svg className="h-6 w-6 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                  </div>
                  <p className="text-sm font-medium text-gray-700 mb-1">Add property inspection reports, certificates or other documents</p>
                  <p className="text-xs text-gray-400 mb-4">PDF, JPG, PNG up to 10MB each</p>
                  <button className="px-4 py-2 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                    Upload Document
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ── MAINTENANCE TAB ───────────────────────────────────────────────── */}
          {tab === "maintenance" && (
            <div className="space-y-4">
              {/* Summary */}
              <div className="flex flex-wrap gap-3">
                {[
                  { label: "Total", value: 3, color: "text-gray-800 bg-gray-100" },
                  { label: "Open", value: 1, color: "text-amber-700 bg-amber-100" },
                  { label: "In Progress", value: 1, color: "text-blue-700 bg-blue-100" },
                  { label: "Resolved", value: 1, color: "text-green-700 bg-green-100" },
                ].map((s) => (
                  <div key={s.label} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold ${s.color}`}>
                    {s.label}: <span className="font-extrabold">{s.value}</span>
                  </div>
                ))}
              </div>

              {/* Cards */}
              <div className="space-y-3">
                {MAINTENANCE.map((m) => (
                  <div key={m.id} className="bg-gray-50 rounded-xl border border-gray-200 p-4 flex items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="h-9 w-9 rounded-xl bg-white border border-gray-200 flex items-center justify-center shrink-0">
                        <svg className="h-5 w-5 text-gray-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{m.title}</p>
                        <p className="text-xs text-gray-500 mt-0.5">Reported {m.date}</p>
                        <div className="flex items-center gap-2 mt-1.5">
                          <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${m.priorityColor}`}>{m.priority}</span>
                          <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${m.statusColor}`}>{m.status}</span>
                        </div>
                      </div>
                    </div>
                    <button className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 shrink-0">View →</button>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3 pt-2">
                <Link href="/landlord/maintenance" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">
                  View All Maintenance →
                </Link>
                <button className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors ml-auto">
                  Report New Issue
                </button>
              </div>
            </div>
          )}

          {/* ── MESSAGES TAB ─────────────────────────────────────────────────── */}
          {tab === "messages" && (
            <div className="space-y-4">
              <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                {MESSAGES.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex gap-3 ${msg.from === "landlord" ? "flex-row-reverse" : ""}`}
                  >
                    <div
                      className={`h-8 w-8 rounded-full shrink-0 flex items-center justify-center text-xs font-bold ${
                        msg.from === "landlord" ? "bg-indigo-100 text-indigo-700" : "bg-green-100 text-green-700"
                      }`}
                    >
                      {msg.from === "landlord" ? "JK" : "JH"}
                    </div>
                    <div className={`max-w-[75%] ${msg.from === "landlord" ? "items-end" : "items-start"} flex flex-col`}>
                      <div
                        className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                          msg.from === "landlord"
                            ? "bg-indigo-600 text-white rounded-tr-sm"
                            : "bg-gray-100 text-gray-800 rounded-tl-sm"
                        }`}
                      >
                        {msg.text}
                      </div>
                      <p className="text-xs text-gray-400 mt-1 px-1">{msg.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="pt-3 border-t border-gray-100">
                <Link
                  href="/landlord/messages"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 hover:text-indigo-700"
                >
                  Open Full Conversation →
                </Link>
              </div>
            </div>
          )}

          {/* ── NOTES TAB ────────────────────────────────────────────────────── */}
          {tab === "notes" && (
            <div className="space-y-4">
              {/* Privacy notice */}
              <div className="flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-lg px-4 py-2.5">
                <span className="text-blue-500 shrink-0">🔒</span>
                <p className="text-xs text-blue-700 font-medium">These notes are private and only visible to you.</p>
              </div>

              {/* Existing notes */}
              <div className="space-y-3">
                {notes.map((note) => (
                  <div key={note.id} className="bg-yellow-50 border border-yellow-100 rounded-xl p-4">
                    <p className="text-sm text-gray-800 leading-relaxed">{note.text}</p>
                    <p className="text-xs text-gray-400 mt-2">{note.date}</p>
                  </div>
                ))}
              </div>

              {/* Add note */}
              <div className="border-t border-gray-100 pt-4 space-y-2">
                <label className="block text-sm font-semibold text-gray-700">Add a private note</label>
                <textarea
                  rows={3}
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Add a private note..."
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
                />
                <button
                  onClick={saveNote}
                  className="px-4 py-2 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors"
                >
                  Save Note
                </button>
              </div>
            </div>
          )}

          {/* ── HISTORY TAB ──────────────────────────────────────────────────── */}
          {tab === "history" && (
            <div className="space-y-0">
              {HISTORY.map((ev, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex flex-col items-center shrink-0">
                    <span className={`h-3 w-3 rounded-full mt-1.5 shrink-0 ${ev.dot}`} />
                    {i < HISTORY.length - 1 && <span className="w-px flex-1 bg-gray-200 mt-1 mb-1" />}
                  </div>
                  <div className="pb-4 min-w-0">
                    <p className="text-sm font-semibold text-gray-900">{ev.text}</p>
                    <p className="text-xs text-gray-400">{ev.time}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{ev.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>

      {/* ── END TENANCY MODAL ────────────────────────────────────────────────── */}
      {endModal && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setEndModal(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex flex-col items-center text-center mb-5">
              <div className="h-14 w-14 rounded-full bg-red-100 flex items-center justify-center mb-3">
                <svg className="h-7 w-7 text-red-600" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900">End this Tenancy Early?</h3>
              <div className="mt-3 bg-gray-50 rounded-lg px-4 py-3 w-full text-left">
                <p className="text-sm font-bold text-gray-900">{TENANCY.property}</p>
                <p className="text-xs text-gray-500">{TENANCY.tenantName}</p>
              </div>
            </div>

            {/* Warning */}
            <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 mb-4 flex gap-2">
              <span className="text-red-500 shrink-0 text-sm">⚠️</span>
              <p className="text-xs text-red-700">
                Ending a tenancy early may have legal implications. Make sure you have reviewed your lease agreement terms before proceeding.
              </p>
            </div>

            <div className="space-y-3 mb-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Reason <span className="text-red-500">*</span></label>
                <select
                  value={endForm.reason}
                  onChange={(e) => setEndForm((p) => ({ ...p, reason: e.target.value }))}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-red-400"
                >
                  <option className="text-black" value="">Select reason</option>
                  {["Tenant request", "Lease violation", "Property sold", "Non-payment", "Mutual agreement", "Other"].map((r) => (
                    <option key={r} className="text-black" value={r}>{r}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                <input
                  type="date"
                  value={endForm.date}
                  onChange={(e) => setEndForm((p) => ({ ...p, date: e.target.value }))}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Additional Notes</label>
                <textarea
                  rows={3}
                  value={endForm.notes}
                  onChange={(e) => setEndForm((p) => ({ ...p, notes: e.target.value }))}
                  placeholder="Any additional notes..."
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-red-400 resize-none"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={() => setEndModal(false)} className="flex-1 px-4 py-2.5 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors">
                Cancel
              </button>
              <button onClick={() => setEndModal(false)} className="flex-1 px-4 py-2.5 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors">
                End Tenancy
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── RENEW LEASE MODAL ────────────────────────────────────────────────── */}
      {renewModal && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setRenewModal(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex flex-col items-center text-center mb-5">
              <div className="h-14 w-14 rounded-full bg-green-100 flex items-center justify-center mb-3">
                <svg className="h-7 w-7 text-green-600" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900">Renew Lease Agreement</h3>
              <div className="mt-3 bg-gray-50 rounded-lg px-4 py-3 w-full text-left">
                <p className="text-sm font-bold text-gray-900">{TENANCY.property}</p>
                <p className="text-xs text-gray-500">{TENANCY.tenantName}</p>
                <p className="text-xs text-amber-600 font-medium mt-0.5">Current lease ends: 31 December 2026</p>
              </div>
            </div>

            <div className="space-y-3 mb-5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">New Start Date</label>
                  <input
                    type="text"
                    value="1 January 2027"
                    readOnly
                    className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-black"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">New End Date</label>
                  <input
                    type="date"
                    value={renewForm.endDate}
                    onChange={(e) => setRenewForm((p) => ({ ...p, endDate: e.target.value }))}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">New Monthly Rent (RWF)</label>
                <input
                  type="text"
                  value={renewForm.rent}
                  onChange={(e) => setRenewForm((p) => ({ ...p, rent: e.target.value }))}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
                <p className="text-xs text-gray-400 mt-1">Leave same to keep current rent</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Deposit</label>
                <div className="space-y-2">
                  {[
                    { value: "same", label: "Keep same (RWF 450,000)" },
                    { value: "update", label: "Update deposit amount" },
                  ].map((opt) => (
                    <label key={opt.value} className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${renewForm.deposit === opt.value ? "border-indigo-400 bg-indigo-50" : "border-gray-200 hover:border-gray-300"}`}>
                      <input
                        type="radio"
                        name="deposit-option"
                        value={opt.value}
                        checked={renewForm.deposit === opt.value}
                        onChange={() => setRenewForm((p) => ({ ...p, deposit: opt.value }))}
                        className="accent-indigo-600"
                      />
                      <span className="text-sm text-gray-800">{opt.label}</span>
                    </label>
                  ))}
                  {renewForm.deposit === "update" && (
                    <input
                      type="text"
                      value={renewForm.depositAmt}
                      onChange={(e) => setRenewForm((p) => ({ ...p, depositAmt: e.target.value }))}
                      placeholder="New deposit amount (RWF)"
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message to tenant</label>
                <textarea
                  rows={3}
                  value={renewForm.message}
                  onChange={(e) => setRenewForm((p) => ({ ...p, message: e.target.value }))}
                  placeholder="Invite tenant to renew their lease..."
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={() => setRenewModal(false)} className="flex-1 px-4 py-2.5 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors">
                Cancel
              </button>
              <button onClick={() => setRenewModal(false)} className="flex-1 px-4 py-2.5 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors">
                Send Renewal Offer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
