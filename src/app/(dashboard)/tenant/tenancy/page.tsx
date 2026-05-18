"use client";

import { useState } from "react";
import Link from "next/link";

// ─── Data ─────────────────────────────────────────────────────────────────────
const PAYMENT_ROWS = [
  { month: "January 2026",   due: "1 Jan 2026", method: "MTN MoMo", methodIcon: "🟡", status: "paid",      paidOn: "31 Dec 2025", ref: "MTN-2025-12-31-001" },
  { month: "February 2026",  due: "1 Feb 2026", method: "MTN MoMo", methodIcon: "🟡", status: "paid",      paidOn: "31 Jan 2026", ref: "MTN-2026-01-31-002" },
  { month: "March 2026",     due: "1 Mar 2026", method: "Card",     methodIcon: "💳", status: "paid",      paidOn: "28 Feb 2026", ref: "CARD-2026-02-28-003" },
  { month: "April 2026",     due: "1 Apr 2026", method: "MTN MoMo", methodIcon: "🟡", status: "paid",      paidOn: "31 Mar 2026", ref: "MTN-2026-03-31-004" },
  { month: "May 2026",       due: "1 May 2026", method: "Airtel",   methodIcon: "🔴", status: "paid",      paidOn: "30 Apr 2026", ref: "AIR-2026-04-30-005" },
  { month: "June 2026",      due: "1 Jun 2026", method: "",         methodIcon: "",   status: "upcoming",  paidOn: "",            ref: "" },
  { month: "July 2026",      due: "1 Jul 2026", method: "",         methodIcon: "",   status: "scheduled", paidOn: "",            ref: "" },
  { month: "August 2026",    due: "1 Aug 2026", method: "",         methodIcon: "",   status: "scheduled", paidOn: "",            ref: "" },
  { month: "September 2026", due: "1 Sep 2026", method: "",         methodIcon: "",   status: "scheduled", paidOn: "",            ref: "" },
  { month: "October 2026",   due: "1 Oct 2026", method: "",         methodIcon: "",   status: "scheduled", paidOn: "",            ref: "" },
  { month: "November 2026",  due: "1 Nov 2026", method: "",         methodIcon: "",   status: "scheduled", paidOn: "",            ref: "" },
  { month: "December 2026",  due: "1 Dec 2026", method: "",         methodIcon: "",   status: "scheduled", paidOn: "",            ref: "" },
];

const MY_DOCS = [
  { type: "National ID",        file: "Joshua_ID.pdf",           date: "Jan 2026" },
  { type: "Payslips",           file: "Payslips_3months.pdf",    date: "Jan 2026" },
  { type: "Bank Statement",     file: "BankStatement.pdf",       date: "Jan 2026" },
  { type: "Employment Letter",  file: "EmploymentLetter.pdf",    date: "Jan 2026" },
];

const MAINT_REQUESTS = [
  {
    id: 1,
    title: "Leaking tap in kitchen",
    category: "Plumbing", categoryIcon: "🔧",
    priority: "High", priorityColor: "text-orange-600", priorityBg: "bg-orange-100", priorityDot: "🟠",
    status: "In Progress", statusBg: "bg-blue-100", statusText: "text-blue-700",
    borderColor: "border-l-blue-500",
    submitted: "12 May 2026",
    update: "Team visiting tomorrow 10am–12pm",
    steps: 2,
  },
  {
    id: 2,
    title: "Power outage in bedroom",
    category: "Electrical", categoryIcon: "⚡",
    priority: "Emergency", priorityColor: "text-red-600", priorityBg: "bg-red-100", priorityDot: "🔴",
    status: "Open", statusBg: "bg-gray-100", statusText: "text-gray-700",
    borderColor: "border-l-amber-500",
    submitted: "13 May 2026",
    update: "Awaiting assignment",
    steps: 1,
  },
  {
    id: 3,
    title: "Cracked bathroom tiles",
    category: "Structural", categoryIcon: "🏗️",
    priority: "Low", priorityColor: "text-green-600", priorityBg: "bg-green-100", priorityDot: "🟢",
    status: "Resolved", statusBg: "bg-green-100", statusText: "text-green-700",
    borderColor: "border-l-green-500",
    submitted: "1 Mar 2026", resolved: "15 Mar 2026",
    update: "Issue fully resolved",
    steps: 3,
  },
];

const HOUSE_RULES = [
  { icon: "🚭", title: "No Smoking",    desc: "Smoking is strictly prohibited inside the apartment and on the balcony." },
  { icon: "🐾", title: "No Pets",       desc: "Pets are not allowed in the property." },
  { icon: "🔊", title: "Quiet Hours",   desc: "Quiet hours are 10pm to 7am daily. Please be considerate of neighbours." },
  { icon: "👥", title: "Guests",        desc: "Guests are welcome but overnight stays longer than 7 days require landlord approval." },
  { icon: "🔧", title: "Maintenance",   desc: "Report any maintenance issues within 24 hours of noticing them." },
  { icon: "🚮", title: "Waste",         desc: "Use designated waste areas. Recycling bins are in the basement." },
  { icon: "🚗", title: "Parking",       desc: "One parking space allocated: Space B-12. No parking in unassigned spaces." },
  { icon: "🔑", title: "Keys",          desc: "Do not duplicate keys without written permission from landlord." },
  { icon: "💧", title: "Water",         desc: "Report any water leaks immediately to avoid damage charges." },
  { icon: "📦", title: "Alterations",   desc: "No permanent alterations to the property without written approval." },
];

const TIMELINE_EVENTS = [
  { type: "past", icon: "📝", title: "Application submitted",              date: "5 Dec 2025",  detail: "Kacyiru Apartment" },
  { type: "past", icon: "✅", title: "Application approved by landlord",   date: "10 Dec 2025", detail: "Mr. Jean Baptiste" },
  { type: "past", icon: "✍️", title: "Lease agreement signed",             date: "28 Dec 2025", detail: "Digital signature" },
  { type: "past", icon: "💰", title: "Security deposit paid — RWF 450,000",date: "28 Dec 2025", detail: "MTN Mobile Money" },
  { type: "past", icon: "🔑", title: "Keys handed over — Move-in day",     date: "1 Jan 2026",  detail: "" },
  { type: "past", icon: "💳", title: "First rent payment — RWF 450,000",   date: "1 Jan 2026",  detail: "MTN Mobile Money" },
  { type: "past", icon: "📋", title: "Move-in inspection completed",        date: "1 Jan 2026",  detail: "No issues found" },
  { type: "past", icon: "💳", title: "Rent paid — February",               date: "31 Jan 2026", detail: "" },
  { type: "past", icon: "💳", title: "Rent paid — March",                  date: "1 Mar 2026",  detail: "" },
  { type: "past", icon: "💳", title: "Rent paid — April",                  date: "1 Apr 2026",  detail: "" },
  { type: "past", icon: "💳", title: "Rent paid — May",                    date: "30 Apr 2026", detail: "" },
  { type: "past", icon: "🔧", title: "Maintenance request — Leaking tap",  date: "12 May 2026", detail: "" },
  { type: "now",  icon: "📍", title: "TODAY — 15 May 2026",                date: "",            detail: "Day 135 of your tenancy" },
  { type: "future", icon: "💳", title: "Next rent due — June 2026",         date: "1 Jun 2026",  detail: "RWF 450,000" },
  { type: "future", icon: "🏁", title: "Lease midpoint",                    date: "1 Jul 2026",  detail: "6 months completed" },
  { type: "future", icon: "🔔", title: "Lease renewal reminder",            date: "1 Oct 2026",  detail: "3 months before end" },
  { type: "future", icon: "📅", title: "Lease expiry",                      date: "31 Dec 2026", detail: "" },
];

// ─── PaymentsTab ──────────────────────────────────────────────────────────────
function PaymentsTab({ onReceipt }: { onReceipt: (row: typeof PAYMENT_ROWS[0]) => void }) {
  return (
    <div className="space-y-5">
      {/* Next payment alert */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-amber-900">⏰ Next Payment Due</p>
          <p className="text-base font-bold text-gray-900 mt-0.5">RWF 450,000 due on 1 June 2026</p>
          <p className="text-xs text-amber-700 mt-0.5">In 17 days</p>
        </div>
        <Link href="/tenant/payments" className="px-4 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors whitespace-nowrap shrink-0">
          Pay Now
        </Link>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Rent (12 months)", value: "RWF 5,400,000", color: "text-gray-900" },
          { label: "Amount Paid",            value: "RWF 1,800,000", color: "text-green-600" },
          { label: "Remaining",              value: "RWF 3,600,000", color: "text-gray-500" },
        ].map((s) => (
          <div key={s.label} className="bg-gray-50 rounded-xl p-4 text-center border border-gray-100">
            <p className={`text-base font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[640px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {["Month", "Due Date", "Amount", "Method", "Status", "Action"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PAYMENT_ROWS.map((row, i) => (
                <tr key={row.month} className={`border-b border-gray-50 ${i % 2 === 0 ? "bg-white" : "bg-gray-50/40"}`}>
                  <td className="px-4 py-3 font-medium text-gray-800">{row.month}</td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{row.due}</td>
                  <td className="px-4 py-3 font-semibold text-gray-900">RWF 450,000</td>
                  <td className="px-4 py-3 text-gray-600 text-xs">
                    {row.method ? <span>{row.methodIcon} {row.method}</span> : <span className="text-gray-300">—</span>}
                  </td>
                  <td className="px-4 py-3">
                    {row.status === "paid"      && <span className="px-2 py-0.5 text-xs font-semibold bg-green-100 text-green-700 rounded-full">✅ Paid</span>}
                    {row.status === "upcoming"  && <span className="px-2 py-0.5 text-xs font-semibold bg-amber-100 text-amber-700 rounded-full">⏳ Upcoming</span>}
                    {row.status === "scheduled" && <span className="px-2 py-0.5 text-xs font-semibold bg-gray-100 text-gray-500 rounded-full">📅 Scheduled</span>}
                  </td>
                  <td className="px-4 py-3">
                    {row.status === "paid" && (
                      <button onClick={() => onReceipt(row)} className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors">
                        Receipt
                      </button>
                    )}
                    {row.status === "upcoming" && (
                      <Link href="/tenant/payments" className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition-colors">
                        Pay Now
                      </Link>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-gray-50 border-t border-gray-200">
                <td colSpan={3} className="px-4 py-3 text-xs font-bold text-gray-600 uppercase tracking-wide">Totals</td>
                <td className="px-4 py-3" />
                <td className="px-4 py-3">
                  <p className="text-xs font-bold text-green-600">Paid: RWF 1,800,000</p>
                  <p className="text-xs text-gray-400">Remaining: RWF 3,600,000</p>
                </td>
                <td className="px-4 py-3 text-xs text-gray-500">Next: 1 Jun 2026</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── DocumentsTab ─────────────────────────────────────────────────────────────
function DocumentsTab() {
  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 flex gap-3">
        <span className="shrink-0">🔒</span>
        <p className="text-sm text-blue-700">All documents are securely stored and encrypted</p>
      </div>

      {/* Lease agreement */}
      <section>
        <h3 className="text-sm font-bold text-gray-900 mb-3">Lease Documents</h3>
        <div className="bg-white rounded-xl border border-gray-100 p-5 flex items-start gap-4">
          <div className="h-16 w-12 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center shrink-0">
            <p className="text-xs font-black text-red-600">PDF</p>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-gray-900">Hauslink_Lease_Agreement_2026.pdf</p>
            <p className="text-xs text-gray-500 mt-0.5">Signed digitally on 28 December 2025</p>
            <p className="text-xs text-gray-400 mt-0.5">Pages: 12 · Size: 2.4 MB</p>
            <div className="flex gap-2 mt-3">
              <button className="px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors border border-blue-100">👁 View Lease</button>
              <button className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">⬇️ Download</button>
            </div>
          </div>
        </div>
      </section>

      {/* Move-in inspection */}
      <section>
        <h3 className="text-sm font-bold text-gray-900 mb-3">Move-In Inspection</h3>
        <div className="bg-white rounded-xl border border-gray-100 p-5 flex items-start gap-4">
          <div className="h-16 w-12 rounded-lg bg-green-50 border border-green-100 flex items-center justify-center shrink-0">
            <p className="text-xs font-black text-green-600">PDF</p>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-gray-900">Move-In Inspection Report</p>
            <p className="text-xs text-gray-500 mt-0.5">Completed: 1 January 2026</p>
            <p className="text-xs text-green-600 font-medium mt-0.5">Condition: Good — No major issues noted</p>
            <div className="flex gap-2 mt-3">
              <button className="px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors border border-blue-100">👁 View Report</button>
              <button className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">⬇️ Download</button>
            </div>
          </div>
        </div>
      </section>

      {/* My docs */}
      <section>
        <h3 className="text-sm font-bold text-gray-900 mb-3">Documents You Submitted</h3>
        <div className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-50">
          {MY_DOCS.map((doc) => (
            <div key={doc.file} className="flex items-center justify-between gap-4 px-5 py-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-9 w-9 rounded-lg bg-gray-100 flex items-center justify-center shrink-0">
                  <span className="text-[10px] font-black text-gray-500">PDF</span>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-800">{doc.type}</p>
                  <p className="text-xs text-gray-400">{doc.file} · {doc.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">✅ Verified</span>
                <button className="text-xs font-medium text-gray-500 hover:text-gray-700 transition-colors">⬇️</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Upload */}
      <section>
        <h3 className="text-sm font-bold text-gray-900 mb-3">Upload Additional Documents</h3>
        <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center space-y-3">
          <div className="h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center mx-auto">
            <svg className="h-6 w-6 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
          </div>
          <p className="text-sm text-gray-500">Upload additional documents if requested by your landlord</p>
          <p className="text-xs text-gray-400">PDF, JPG, PNG — Max 10MB</p>
          <button className="px-4 py-2 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors border border-gray-200">
            Choose File
          </button>
        </div>
      </section>
    </div>
  );
}

// ─── MaintenanceTab ───────────────────────────────────────────────────────────
function MaintStep({ label, state }: { label: string; state: "done" | "active" | "pending" }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className={`h-5 w-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
        state === "done"   ? "bg-green-500 text-white" :
        state === "active" ? "bg-blue-500 text-white"  :
        "bg-gray-200 text-gray-400"
      }`}>
        {state === "done" ? "✓" : state === "active" ? "→" : "○"}
      </div>
      <span className={`text-[10px] ${state === "pending" ? "text-gray-400" : "text-gray-600"}`}>{label}</span>
    </div>
  );
}

function maintStepState(sNum: number, steps: number, status: string): "done" | "active" | "pending" {
  if (sNum < steps) return "done";
  if (sNum === steps) return status === "In Progress" ? "active" : "done";
  return "pending";
}

function MaintenanceTab() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3 flex-wrap">
          <h3 className="text-sm font-bold text-gray-900">My Maintenance Requests</h3>
          {[
            { label: "Total: 3", bg: "bg-gray-100",  text: "text-gray-600" },
            { label: "Open: 1",  bg: "bg-amber-100", text: "text-amber-700" },
            { label: "Resolved: 2", bg: "bg-green-100", text: "text-green-700" },
          ].map((p) => (
            <span key={p.label} className={`text-xs font-semibold px-2.5 py-1 rounded-full ${p.bg} ${p.text}`}>{p.label}</span>
          ))}
        </div>
        <Link href="/tenant/maintenance" className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors shrink-0">
          + Submit New Request
        </Link>
      </div>

      {MAINT_REQUESTS.map((req) => (
        <div key={req.id} className={`bg-white rounded-xl border border-gray-100 border-l-4 ${req.borderColor} p-5 space-y-3`}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-semibold text-gray-900">{req.title}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-gray-500">{req.categoryIcon} {req.category}</span>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${req.priorityBg} ${req.priorityColor}`}>
                  {req.priorityDot} {req.priority}
                </span>
              </div>
            </div>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${req.statusBg} ${req.statusText} shrink-0`}>
              {req.status}
            </span>
          </div>

          <div className="flex gap-4 text-xs text-gray-500">
            <span>Submitted: {req.submitted}</span>
            {"resolved" in req && req.resolved && <span>Resolved: {req.resolved as string}</span>}
          </div>

          {/* Mini progress */}
          <div className="flex items-center gap-3">
            <MaintStep label="Submitted"   state={maintStepState(1, req.steps, req.status)} />
            <div className={`flex-1 h-0.5 rounded-full ${req.steps > 1 ? "bg-green-400" : "bg-gray-200"}`} />
            <MaintStep label="Under Review" state={maintStepState(2, req.steps, req.status)} />
            <div className={`flex-1 h-0.5 rounded-full ${req.steps > 2 ? "bg-green-400" : "bg-gray-200"}`} />
            <MaintStep label="Resolved"    state={maintStepState(3, req.steps, req.status)} />
          </div>

          <p className="text-xs text-gray-400 italic">{req.update}</p>

          <div className="flex gap-2 pt-1">
            <button className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">💬 Add Comment</button>
            <button className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">👁 View Details</button>
          </div>
        </div>
      ))}

      <Link href="/tenant/maintenance" className="inline-flex text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors">
        View All Requests →
      </Link>
    </div>
  );
}

// ─── HouseRulesTab ────────────────────────────────────────────────────────────
function HouseRulesTab() {
  return (
    <div className="space-y-5">
      <div className="bg-white rounded-xl border border-gray-100 p-5 space-y-5">
        <div>
          <h3 className="text-base font-bold text-gray-900">Property Rules & Guidelines</h3>
          <p className="text-sm text-gray-500 mt-0.5">Set by Mr. Jean Baptiste — Please read and follow these rules</p>
        </div>
        <div className="grid grid-cols-1 gap-3">
          {HOUSE_RULES.map((rule) => (
            <div key={rule.title} className="flex gap-4 p-3 bg-gray-50 rounded-xl">
              <span className="text-2xl shrink-0 mt-0.5">{rule.icon}</span>
              <div>
                <p className="text-sm font-semibold text-gray-900">{rule.title}</p>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{rule.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 p-5 space-y-4">
        <h3 className="text-base font-bold text-gray-900">Emergency Numbers</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { icon: "📞", label: "Landlord",          value: "+250 781 234 567", color: "text-indigo-600" },
            { icon: "🚒", label: "Fire Emergency",     value: "112",              color: "text-red-600"    },
            { icon: "🚔", label: "Police",             value: "113",              color: "text-blue-600"   },
            { icon: "🔧", label: "Building Manager",   value: "+250 788 000 000", color: "text-green-600"  },
          ].map((c) => (
            <div key={c.label} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <span className="text-xl shrink-0">{c.icon}</span>
              <div>
                <p className="text-xs text-gray-400">{c.label}</p>
                <p className={`text-sm font-bold ${c.color}`}>{c.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── LeaseTimelineTab ─────────────────────────────────────────────────────────
function LeaseTimelineTab() {
  return (
    <div>
      <h3 className="text-base font-bold text-gray-900 mb-6">Your Tenancy Journey</h3>
      <div className="space-y-0">
        {TIMELINE_EVENTS.map((ev, i) => {
          const isLast = i === TIMELINE_EVENTS.length - 1;
          const nextIsPast = i < TIMELINE_EVENTS.length - 1 && TIMELINE_EVENTS[i + 1].type === "past";

          return (
            <div key={i} className="flex gap-4">
              {/* Left col: circle + line */}
              <div className="flex flex-col items-center">
                <div className="relative shrink-0">
                  {ev.type === "past" && (
                    <div className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center text-white text-xs font-bold ring-4 ring-white">✓</div>
                  )}
                  {ev.type === "now" && (
                    <>
                      <div className="h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center ring-4 ring-white">
                        <div className="h-2.5 w-2.5 rounded-full bg-white" />
                      </div>
                      <span className="absolute inset-0 rounded-full bg-indigo-400 animate-ping opacity-40" />
                    </>
                  )}
                  {ev.type === "future" && (
                    <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 text-xs font-bold ring-4 ring-white">○</div>
                  )}
                </div>
                {!isLast && (
                  <div className={`w-0.5 flex-1 my-1 min-h-4 ${nextIsPast || ev.type === "past" ? "bg-green-300" : "bg-gray-200"}`} />
                )}
              </div>

              {/* Content */}
              <div className="pb-5 flex-1 min-w-0">
                {ev.type === "now" ? (
                  <div className="bg-indigo-50 border border-indigo-100 rounded-xl px-4 py-3">
                    <p className="text-sm font-bold text-indigo-700">{ev.title}</p>
                    <p className="text-xs text-indigo-500 mt-0.5">{ev.detail}</p>
                  </div>
                ) : (
                  <div className="flex items-start gap-2 pt-0.5">
                    <span className="text-base shrink-0">{ev.icon}</span>
                    <div>
                      <p className={`text-sm font-semibold ${ev.type === "future" ? "text-gray-400" : "text-gray-800"}`}>{ev.title}</p>
                      <div className="flex gap-3 mt-0.5">
                        {ev.date && <p className={`text-xs ${ev.type === "future" ? "text-gray-300" : "text-gray-400"}`}>{ev.date}</p>}
                        {ev.detail && <p className={`text-xs ${ev.type === "future" ? "text-gray-300" : "text-gray-500"}`}>{ev.detail}</p>}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── ReceiptModal ─────────────────────────────────────────────────────────────
function ReceiptModal({ row, onClose }: { row: typeof PAYMENT_ROWS[0]; onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 space-y-5">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900">Payment Receipt</h3>
          <button onClick={onClose} className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors text-sm">✕</button>
        </div>

        <div className="flex justify-center">
          <div className="h-14 w-14 rounded-full bg-green-100 flex items-center justify-center">
            <svg className="h-7 w-7 text-green-600" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl p-4 space-y-3 text-sm">
          {[
            { label: "Tenancy Ref",  value: "#HL-TEN-2026-0041", color: "text-indigo-600 font-semibold" },
            { label: "Period",       value: row.month,            color: "font-semibold text-gray-900" },
            { label: "Amount",       value: "RWF 450,000",        color: "font-bold text-green-600" },
            { label: "Paid On",      value: row.paidOn,           color: "font-semibold text-gray-900" },
            { label: "Method",       value: `${row.methodIcon} ${row.method}`, color: "font-semibold text-gray-900" },
            { label: "Reference",    value: row.ref,              color: "font-mono text-xs text-gray-700" },
          ].map((item) => (
            <div key={item.label} className="flex justify-between gap-4">
              <span className="text-gray-400 shrink-0">{item.label}</span>
              <span className={item.color}>{item.value}</span>
            </div>
          ))}
          <div className="border-t border-gray-200 pt-3 flex justify-between">
            <span className="text-gray-400">Status</span>
            <span className="font-bold text-green-600">✅ Paid</span>
          </div>
        </div>

        <button onClick={onClose} className="w-full py-2.5 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
          Close
        </button>
      </div>
    </div>
  );
}

// ─── NoTenancyState ───────────────────────────────────────────────────────────
function NoTenancyState() {
  return (
    <div className="p-6 lg:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">My Tenancy</h1>
        <p className="text-sm text-gray-500 mt-0.5">Your current active lease details</p>
      </div>
      <div className="max-w-2xl mx-auto flex flex-col items-center text-center py-20">
        <div className="h-24 w-24 rounded-full bg-gray-100 flex items-center justify-center mb-6">
          <svg className="h-12 w-12 text-gray-300" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-gray-900">No Active Tenancy</h2>
        <p className="text-gray-500 mt-2 leading-relaxed max-w-sm">
          You do not have an active lease on HausLink at this time.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 w-full max-w-md">
          <div className="bg-white rounded-xl border border-gray-200 p-5 text-left space-y-3">
            <p className="font-semibold text-gray-900 text-sm">🏠 Looking for a property?</p>
            <p className="text-xs text-gray-500">Browse verified listings across Rwanda</p>
            <Link href="/properties" className="block text-center px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors">
              Find Properties →
            </Link>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-5 text-left space-y-3">
            <p className="font-semibold text-gray-900 text-sm">📋 Have a pending application?</p>
            <p className="text-xs text-gray-500">Check the status of your applications</p>
            <Link href="/tenant/applications" className="block text-center px-4 py-2 text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors border border-gray-200">
              View Applications →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
const TABS = [
  { id: "payments",    label: "💳 Payments"       },
  { id: "documents",   label: "📄 Documents"      },
  { id: "maintenance", label: "🔧 Maintenance"    },
  { id: "rules",       label: "📋 House Rules"    },
  { id: "timeline",    label: "📊 Lease Timeline" },
];

const HAS_ACTIVE_TENANCY = true;

export default function TenantTenancyPage() {
  const [activeTab, setActiveTab] = useState("payments");
  const [receiptRow, setReceiptRow] = useState<typeof PAYMENT_ROWS[0] | null>(null);
  const [renewalDismissed, setRenewalDismissed] = useState(false);

  if (!HAS_ACTIVE_TENANCY) return <NoTenancyState />;

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Renewal banner */}
      {!renewalDismissed && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-amber-900">⚠️ Your lease ends in 230 days — 31 December 2026</p>
            <p className="text-xs text-amber-700 mt-0.5">Would you like to renew your lease?</p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors whitespace-nowrap">
              Express Interest in Renewal
            </button>
            <button onClick={() => setRenewalDismissed(true)} className="text-amber-400 hover:text-amber-600 transition-colors text-lg leading-none">✕</button>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Tenancy</h1>
          <p className="text-sm text-gray-500 mt-0.5">Your current active lease details</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/tenant/maintenance" className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-amber-700 bg-amber-100 hover:bg-amber-200 rounded-lg transition-colors border border-amber-200">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Report Issue
          </Link>
          <Link href="/tenant/messages" className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            Message Landlord
          </Link>
        </div>
      </div>

      {/* Hero card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden" style={{ borderLeft: "6px solid #22c55e" }}>
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left */}
            <div className="space-y-3">
              <div className="w-full h-[150px] bg-indigo-50 rounded-xl flex items-center justify-center border border-indigo-100">
                <svg className="h-16 w-16 text-indigo-200" fill="none" stroke="currentColor" strokeWidth={1} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                </svg>
              </div>
              <h2 className="text-xl font-bold" style={{ color: "#1e2a4a" }}>Modern 3 Bed Apartment - Kacyiru</h2>
              <p className="text-sm text-gray-500">📍 Kacyiru, Kigali, Rwanda</p>
              <div className="flex items-center gap-5 text-sm text-gray-600">
                <span>🛏 3 beds</span>
                <span>🚿 2 baths</span>
                <span>📐 85sqm</span>
              </div>
              <Link href="/properties/1" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors">
                View Property Listing →
              </Link>
            </div>

            {/* Right: 2×3 grid */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
              {[
                { label: "Lease Start",         value: "1 January 2026",       color: "text-gray-900",    sub: null },
                { label: "Lease End",            value: "31 December 2026",     color: "text-gray-900",    sub: null },
                { label: "Monthly Rent",         value: "RWF 450,000",          color: "text-green-600",   sub: null },
                { label: "Security Deposit",     value: "RWF 450,000",          color: "text-gray-900",    sub: "Refundable at lease end" },
                { label: "Rent Due Day",         value: "1st of every month",   color: "text-gray-900",    sub: null },
                { label: "Tenancy Reference",    value: "#HL-TEN-2026-0041",    color: "text-indigo-600",  sub: null },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-xs text-gray-400 font-medium">{item.label}</p>
                  <p className={`text-sm font-bold mt-0.5 ${item.color}`}>{item.value}</p>
                  {item.sub && <p className="text-xs text-gray-400 mt-0.5">{item.sub}</p>}
                </div>
              ))}
            </div>
          </div>

          {/* Progress bar */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-semibold text-gray-700">Lease Progress</p>
              <p className="text-sm font-semibold text-amber-600">8 months remaining</p>
            </div>
            <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full rounded-full bg-indigo-600" style={{ width: "33%" }} />
            </div>
            <div className="flex items-center justify-between mt-2 text-xs text-gray-400">
              <span>📅 Started 1 Jan 2026</span>
              <span>🏁 Midpoint 1 Jul 2026</span>
              <span>📅 Ends 31 Dec 2026</span>
            </div>
          </div>
        </div>
      </div>

      {/* Landlord + stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Landlord card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 space-y-4">
          <h3 className="text-sm font-bold text-gray-900">Your Landlord</h3>
          <div className="flex flex-col items-center text-center gap-2">
            <div className="h-[70px] w-[70px] rounded-full bg-purple-500 flex items-center justify-center text-white text-2xl font-bold">JB</div>
            <div>
              <p className="font-bold text-gray-900">Mr. Jean Baptiste</p>
              <p className="text-xs text-green-600 font-medium mt-0.5">Verified Landlord ✅</p>
              <p className="text-xs text-gray-400 mt-0.5">Property Owner since 2021</p>
              <p className="text-sm text-amber-500 mt-1">⭐⭐⭐⭐⭐ 4.9 rating</p>
            </div>
          </div>
          <div className="space-y-2">
            <Link href="/tenant/messages" className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors">💬 Send Message</Link>
            <button className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">📞 Request Call Back</button>
            <a href="https://wa.me/250781234567" target="_blank" rel="noopener noreferrer" className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors">📱 WhatsApp</a>
            <a href="mailto:jeanbaptiste@hauslink.rw" className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">📧 Email Landlord</a>
          </div>
          <div className="border-t border-gray-100 pt-3 space-y-1">
            <p className="text-xs text-gray-500">⚡ Usually responds within 2 hours</p>
            <p className="text-xs text-gray-400">Business hours: Mon–Sat 8am–6pm</p>
          </div>
        </div>

        {/* Quick stats 2×2 */}
        <div className="lg:col-span-2 grid grid-cols-2 gap-4">
          {[
            { label: "Rent Paid This Year", value: "RWF 1,800,000", sub: "5 payments made",   icon: "💰", bg: "bg-green-50",  iconBg: "bg-green-100"  },
            { label: "Next Payment Due",    value: "1 June 2026",    sub: "In 17 days",        icon: "📅", bg: "bg-blue-50",   iconBg: "bg-blue-100"   },
            { label: "Open Maintenance",    value: "1 request",      sub: "In progress",       icon: "🔧", bg: "bg-amber-50",  iconBg: "bg-amber-100"  },
            { label: "Days in Home",        value: "135 days",       sub: "Since 1 Jan 2026",  icon: "🏠", bg: "bg-purple-50", iconBg: "bg-purple-100" },
          ].map((s) => (
            <div key={s.label} className={`${s.bg} rounded-xl p-4 border border-white`}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xl font-bold text-gray-900">{s.value}</p>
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
      </div>

      {/* Tab panel */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="flex overflow-x-auto border-b border-gray-100">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-5 py-3.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-indigo-600 text-indigo-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="p-5 lg:p-6">
          {activeTab === "payments"    && <PaymentsTab onReceipt={setReceiptRow} />}
          {activeTab === "documents"   && <DocumentsTab />}
          {activeTab === "maintenance" && <MaintenanceTab />}
          {activeTab === "rules"       && <HouseRulesTab />}
          {activeTab === "timeline"    && <LeaseTimelineTab />}
        </div>
      </div>

      {/* Receipt modal */}
      {receiptRow && <ReceiptModal row={receiptRow} onClose={() => setReceiptRow(null)} />}
    </div>
  );
}
