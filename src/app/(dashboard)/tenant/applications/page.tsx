"use client";

import { useState, useMemo } from "react";
import Link from "next/link";

// ─── Types ────────────────────────────────────────────────────────────────────
type AppStatus = "Approved" | "Under Review" | "Pending" | "Rejected" | "Withdrawn";

interface Application {
  id: number;
  property: string;
  location: string;
  price: string;
  imageBg: string;
  status: AppStatus;
  appliedDate: string;
  appliedDaysAgo: number;
  moveIn: string;
  leaseTerm: string;
  income: string;
  employment: string;
  landlord: string;
  landlordInitials: string;
  landlordColor: string;
  responseTime: string;
  rejectionReason?: string;
  progressSteps: number;
}

// ─── Sample data ──────────────────────────────────────────────────────────────
const BASE_APPLICATIONS: Application[] = [
  {
    id: 1,
    property: "Modern 3 Bed Apartment - Kacyiru",
    location: "Kacyiru, Kigali, Rwanda",
    price: "RWF 450,000/month",
    imageBg: "bg-indigo-100",
    status: "Approved",
    appliedDate: "10 May 2026",
    appliedDaysAgo: 5,
    moveIn: "1 Jun 2026",
    leaseTerm: "1 Year",
    income: "RWF 850,000/mo",
    employment: "Employed",
    landlord: "Mr. Jean Baptiste",
    landlordInitials: "JB",
    landlordColor: "#7c3aed",
    responseTime: "Usually responds in 2 hours",
    progressSteps: 4,
  },
  {
    id: 2,
    property: "Executive Studio - Kimihurura",
    location: "Kimihurura, Kigali, Rwanda",
    price: "RWF 320,000/month",
    imageBg: "bg-blue-100",
    status: "Under Review",
    appliedDate: "12 May 2026",
    appliedDaysAgo: 3,
    moveIn: "1 Jul 2026",
    leaseTerm: "6 Months",
    income: "RWF 720,000/mo",
    employment: "Employed",
    landlord: "Ms. Grace Wanjiku",
    landlordInitials: "GW",
    landlordColor: "#ec4899",
    responseTime: "Usually responds in 1 day",
    progressSteps: 2,
  },
  {
    id: 3,
    property: "4 Bed House - Gisozi",
    location: "Gisozi, Kigali, Rwanda",
    price: "RWF 600,000/month",
    imageBg: "bg-green-100",
    status: "Pending",
    appliedDate: "13 May 2026",
    appliedDaysAgo: 2,
    moveIn: "1 Jun 2026",
    leaseTerm: "2 Years",
    income: "RWF 1,200,000/mo",
    employment: "Self-Employed",
    landlord: "Mr. Patrick Habimana",
    landlordInitials: "PH",
    landlordColor: "#0d9488",
    responseTime: "Usually responds in 3 hours",
    progressSteps: 1,
  },
  {
    id: 4,
    property: "2 Bed Apartment - Remera",
    location: "Remera, Kigali, Rwanda",
    price: "RWF 280,000/month",
    imageBg: "bg-orange-100",
    status: "Rejected",
    appliedDate: "5 May 2026",
    appliedDaysAgo: 10,
    moveIn: "1 May 2026",
    leaseTerm: "1 Year",
    income: "RWF 650,000/mo",
    employment: "Employed",
    landlord: "Ms. Alice Uwase",
    landlordInitials: "AU",
    landlordColor: "#f97316",
    responseTime: "Usually responds in 4 hours",
    rejectionReason: "Another applicant was selected",
    progressSteps: 3,
  },
  {
    id: 5,
    property: "Office Space - CBD",
    location: "CBD, Kigali, Rwanda",
    price: "RWF 750,000/month",
    imageBg: "bg-slate-100",
    status: "Pending",
    appliedDate: "14 May 2026",
    appliedDaysAgo: 1,
    moveIn: "1 Jun 2026",
    leaseTerm: "1 Year",
    income: "RWF 2,000,000/mo",
    employment: "Business Owner",
    landlord: "Mr. David Mugisha",
    landlordInitials: "DM",
    landlordColor: "#2563eb",
    responseTime: "Usually responds in 6 hours",
    progressSteps: 1,
  },
];

// ─── Status config ────────────────────────────────────────────────────────────
const STATUS_CFG: Record<AppStatus, {
  border: string; badgeBg: string; badgeText: string;
  icon: string; label: string;
  msgBg: string; msgBorder: string; msgText: string;
}> = {
  Approved:      { border: "border-green-500", badgeBg: "bg-green-100",  badgeText: "text-green-700",  icon: "✅", label: "Approved",       msgBg: "bg-green-50",  msgBorder: "border-green-200",  msgText: "text-green-800" },
  "Under Review":{ border: "border-blue-500",  badgeBg: "bg-blue-100",   badgeText: "text-blue-700",   icon: "👁", label: "Under Review",   msgBg: "bg-blue-50",   msgBorder: "border-blue-200",   msgText: "text-blue-800"  },
  Pending:       { border: "border-amber-500", badgeBg: "bg-amber-100",  badgeText: "text-amber-700",  icon: "⏳", label: "Pending Review", msgBg: "bg-amber-50",  msgBorder: "border-amber-200",  msgText: "text-amber-800" },
  Rejected:      { border: "border-red-500",   badgeBg: "bg-red-100",    badgeText: "text-red-700",    icon: "❌", label: "Rejected",       msgBg: "bg-red-50",    msgBorder: "border-red-200",    msgText: "text-red-800"   },
  Withdrawn:     { border: "border-gray-300",  badgeBg: "bg-gray-100",   badgeText: "text-gray-500",   icon: "🚫", label: "Withdrawn",      msgBg: "bg-gray-50",   msgBorder: "border-gray-200",   msgText: "text-gray-600"  },
};

const PROGRESS_LABELS = ["Submitted", "Under Review", "Decision Made", "Lease Signed"];

// ─── Progress step state ──────────────────────────────────────────────────────
function stepState(stepNum: number, progressSteps: number, status: AppStatus) {
  if (stepNum < progressSteps) return "completed";
  if (stepNum === progressSteps) {
    if (status === "Under Review") return "active";
    if (status === "Rejected") return "rejected";
    return "completed"; // Pending, Approved, Withdrawn
  }
  return "pending";
}

// ─── ProgressTracker ─────────────────────────────────────────────────────────
function ProgressTracker({ progressSteps, status }: { progressSteps: number; status: AppStatus }) {
  return (
    <div>
      <p className="text-xs font-semibold text-gray-600 mb-3">Application Progress</p>
      <div className="flex items-start">
        {PROGRESS_LABELS.map((label, i) => {
          const sNum = i + 1;
          const state = stepState(sNum, progressSteps, status);
          const isLast = i === PROGRESS_LABELS.length - 1;
          const lineCompleted = sNum < progressSteps;

          return (
            <div key={label} className={`flex items-start ${isLast ? "" : "flex-1"}`}>
              <div className="flex flex-col items-center">
                {/* Circle */}
                <div className="relative">
                  <div className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                    state === "completed" ? "bg-green-500 text-white" :
                    state === "active"    ? "bg-indigo-600 text-white" :
                    state === "rejected"  ? "bg-red-500 text-white" :
                    "bg-gray-200 text-gray-400"
                  }`}>
                    {state === "completed" ? (
                      <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    ) : state === "rejected" ? (
                      <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    ) : (
                      <span>{sNum}</span>
                    )}
                  </div>
                  {state === "active" && (
                    <span className="absolute inset-0 rounded-full bg-indigo-400 animate-ping opacity-30" />
                  )}
                </div>
                {/* Label */}
                <p className={`text-[10px] mt-1.5 text-center max-w-[56px] leading-tight ${
                  state === "pending" ? "text-gray-400" : "text-gray-600"
                }`}>
                  {label}
                </p>
              </div>
              {/* Connector */}
              {!isLast && (
                <div className={`h-0.5 flex-1 mt-3.5 mx-1 rounded-full ${lineCompleted ? "bg-green-400" : "bg-gray-200"}`} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── StatusMessage ────────────────────────────────────────────────────────────
function StatusMessage({ app }: { app: Application }) {
  const cfg = STATUS_CFG[app.status];

  if (app.status === "Approved") {
    return (
      <div className={`rounded-xl px-4 py-3 border ${cfg.msgBg} ${cfg.msgBorder}`}>
        <p className={`text-sm font-semibold ${cfg.msgText}`}>
          🎉 Congratulations! Your application has been approved by {app.landlord}.
        </p>
        <p className="text-sm text-green-700 mt-0.5">Next step: Sign your lease agreement.</p>
        <Link
          href="/tenant/tenancy"
          className="inline-flex items-center gap-1.5 mt-2 text-xs font-bold text-white bg-green-600 hover:bg-green-700 px-3 py-1.5 rounded-lg transition-colors"
        >
          Sign Lease →
        </Link>
      </div>
    );
  }

  if (app.status === "Under Review") {
    return (
      <div className={`rounded-xl px-4 py-3 border ${cfg.msgBg} ${cfg.msgBorder}`}>
        <p className={`text-sm ${cfg.msgText}`}>
          <span className="font-semibold">👁 Under Review —</span> The landlord is currently reviewing your application. They may contact you to schedule a viewing or ask questions.
        </p>
      </div>
    );
  }

  if (app.status === "Pending") {
    return (
      <div className={`rounded-xl px-4 py-3 border ${cfg.msgBg} ${cfg.msgBorder}`}>
        <p className={`text-sm ${cfg.msgText}`}>
          <span className="font-semibold">⏳ Received —</span> Your application has been received. The landlord will review it within 1–3 business days. We will notify you of any updates.
        </p>
      </div>
    );
  }

  if (app.status === "Rejected") {
    return (
      <div className={`rounded-xl px-4 py-3 border ${cfg.msgBg} ${cfg.msgBorder} space-y-2`}>
        <p className={`text-sm font-semibold ${cfg.msgText}`}>
          ❌ Unfortunately your application was not successful this time.
        </p>
        {app.rejectionReason && (
          <p className="text-xs text-red-600">
            <span className="font-semibold">Reason:</span> {app.rejectionReason}
          </p>
        )}
        <Link
          href="/properties"
          className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
        >
          Find Similar Properties →
        </Link>
      </div>
    );
  }

  if (app.status === "Withdrawn") {
    return (
      <div className={`rounded-xl px-4 py-3 border ${cfg.msgBg} ${cfg.msgBorder}`}>
        <p className={`text-sm ${cfg.msgText}`}>
          🚫 You withdrew this application. You can submit a new application for this or similar properties at any time.
        </p>
      </div>
    );
  }

  return null;
}

// ─── ActionButtons ────────────────────────────────────────────────────────────
function ActionButtons({ app, onWithdraw }: { app: Application; onWithdraw: (id: number) => void }) {
  if (app.status === "Approved") {
    return (
      <div className="flex flex-wrap gap-2">
        <button className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
          <span>📄</span> View Lease
        </button>
        <Link href="/tenant/messages" className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
          <span>💬</span> Message Landlord
        </Link>
        <Link href="/tenant/tenancy" className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors">
          <span>🔑</span> Create Tenancy
        </Link>
      </div>
    );
  }

  if (app.status === "Rejected") {
    return (
      <div className="flex flex-wrap gap-2">
        <button className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
          <span>👁</span> View Application
        </button>
        <Link href="/properties" className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors">
          <span>🔍</span> Find Similar
        </Link>
      </div>
    );
  }

  if (app.status === "Withdrawn") {
    return (
      <div className="flex flex-wrap gap-2">
        <button className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
          <span>👁</span> View Application
        </button>
        <Link href="/properties" className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors">
          <span>🏠</span> Browse Properties
        </Link>
      </div>
    );
  }

  // Pending / Under Review
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
        <span>👁</span> View Full Application
      </button>
      <Link href="/tenant/messages" className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
        <span>💬</span> Message Landlord
      </Link>
      <button
        onClick={() => onWithdraw(app.id)}
        className="px-3 py-2 text-xs font-semibold text-red-500 hover:text-red-700 transition-colors"
      >
        🚫 Withdraw Application
      </button>
    </div>
  );
}

// ─── ApplicationCard ──────────────────────────────────────────────────────────
function ApplicationCard({ app, onWithdraw }: { app: Application; onWithdraw: (id: number) => void }) {
  const cfg = STATUS_CFG[app.status];

  return (
    <div className={`bg-white rounded-xl shadow-sm border-l-4 ${cfg.border} border border-gray-100 overflow-hidden`}>
      <div className="p-5 space-y-4">
        {/* Top row */}
        <div className="flex gap-4">
          {/* Image placeholder */}
          <div className={`w-20 h-[70px] rounded-lg shrink-0 ${app.imageBg} flex items-center justify-center`}>
            <svg className="h-8 w-8 text-gray-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
            </svg>
          </div>

          {/* Property info */}
          <div className="flex-1 min-w-0">
            <p className="font-bold text-gray-900 text-sm leading-snug">{app.property}</p>
            <p className="text-xs text-gray-500 mt-0.5">📍 {app.location}</p>
            <p className="text-sm font-bold text-green-600 mt-1">{app.price}</p>
          </div>

          {/* Status + date */}
          <div className="shrink-0 text-right space-y-1.5">
            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${cfg.badgeBg} ${cfg.badgeText}`}>
              {cfg.icon} {cfg.label}
            </span>
            <p className="text-xs text-gray-400">Applied {app.appliedDaysAgo === 1 ? "1 day ago" : `${app.appliedDaysAgo} days ago`}</p>
            <p className="text-xs text-gray-400">{app.appliedDate}</p>
          </div>
        </div>

        {/* Landlord row */}
        <div className="flex items-center justify-between gap-3 bg-gray-50 rounded-lg px-3 py-2.5">
          <div className="flex items-center gap-2.5">
            <div
              className="h-8 w-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
              style={{ backgroundColor: app.landlordColor }}
            >
              {app.landlordInitials}
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">{app.landlord}</p>
              <p className="text-xs text-green-600 font-medium">Verified Landlord ✅</p>
            </div>
          </div>
          <p className="text-xs text-gray-400 text-right">{app.responseTime}</p>
        </div>

        {/* Details pills */}
        <div className="flex flex-wrap gap-2">
          {[
            { icon: "📅", text: `Move-in: ${app.moveIn}` },
            { icon: "📋", text: `Lease: ${app.leaseTerm}` },
            { icon: "💰", text: `Income: ${app.income}` },
            { icon: "💼", text: app.employment },
          ].map((pill) => (
            <span key={pill.text} className="flex items-center gap-1 px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
              {pill.icon} {pill.text}
            </span>
          ))}
        </div>

        {/* Progress tracker */}
        <ProgressTracker progressSteps={app.progressSteps} status={app.status} />

        {/* Status message */}
        <StatusMessage app={app} />

        {/* Divider + actions */}
        <div className="border-t border-gray-100 pt-3">
          <ActionButtons app={app} onWithdraw={onWithdraw} />
        </div>
      </div>
    </div>
  );
}

// ─── WithdrawModal ────────────────────────────────────────────────────────────
function WithdrawModal({
  app,
  reason,
  onReasonChange,
  onConfirm,
  onClose,
}: {
  app: Application;
  reason: string;
  onReasonChange: (v: string) => void;
  onConfirm: () => void;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 space-y-5">
        {/* Icon */}
        <div className="flex justify-center">
          <div className="h-14 w-14 rounded-full bg-amber-100 flex items-center justify-center">
            <svg className="h-7 w-7 text-amber-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
        </div>

        {/* Heading */}
        <div className="text-center">
          <h3 className="text-lg font-bold text-gray-900">Withdraw this application?</h3>
          <p className="text-sm font-semibold text-indigo-600 mt-1">{app.property}</p>
        </div>

        <p className="text-sm text-gray-500 leading-relaxed text-center">
          Are you sure you want to withdraw? This cannot be undone. You will need to submit a new application if you change your mind.
        </p>

        {/* Reason dropdown */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Reason for withdrawing</label>
          <select
            value={reason}
            onChange={(e) => onReasonChange(e.target.value)}
            className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
          >
            <option value="">Select a reason...</option>
            <option value="found">Found another property</option>
            <option value="mind">Changed my mind</option>
            <option value="financial">Financial reasons</option>
            <option value="unavailable">Property no longer available</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={!reason}
            className={`flex-1 py-2.5 text-sm font-semibold text-white rounded-lg transition-colors ${
              reason ? "bg-amber-500 hover:bg-amber-600" : "bg-gray-300 cursor-not-allowed"
            }`}
          >
            Yes, Withdraw
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── EmptyState ───────────────────────────────────────────────────────────────
function EmptyState() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col items-center justify-center py-20 px-6 text-center">
      <div className="h-20 w-20 rounded-full bg-gray-100 flex items-center justify-center mb-5">
        <svg className="h-10 w-10 text-gray-300" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      </div>
      <h3 className="text-lg font-bold text-gray-900">No applications found</h3>
      <p className="text-sm text-gray-500 mt-2 max-w-sm leading-relaxed">
        Start browsing verified listings and submit your first application today.
      </p>
      <Link
        href="/properties"
        className="mt-6 inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors"
      >
        <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
        </svg>
        Browse Properties
      </Link>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
const TABS: AppStatus[] = ["Approved", "Under Review", "Pending", "Rejected", "Withdrawn"];
const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "status", label: "Status" },
  { value: "name",   label: "Property Name" },
];

export default function TenantApplicationsPage() {
  const [activeTab, setActiveTab] = useState<"All" | AppStatus>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [withdrawTarget, setWithdrawTarget] = useState<number | null>(null);
  const [withdrawReason, setWithdrawReason] = useState("");
  const [withdrawnIds, setWithdrawnIds] = useState<Set<number>>(new Set());

  // Apply withdrawals to base data
  const applications = useMemo<Application[]>(
    () => BASE_APPLICATIONS.map((a) => withdrawnIds.has(a.id) ? { ...a, status: "Withdrawn" as AppStatus } : a),
    [withdrawnIds],
  );

  // Tab counts
  const tabCounts = useMemo(() => {
    const counts: Record<string, number> = { All: applications.length };
    applications.forEach((a) => { counts[a.status] = (counts[a.status] ?? 0) + 1; });
    return counts;
  }, [applications]);

  // Filtered + sorted
  const filtered = useMemo(() => {
    let list = applications;
    if (activeTab !== "All") list = list.filter((a) => a.status === activeTab);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter((a) => a.property.toLowerCase().includes(q));
    }
    return [...list].sort((a, b) => {
      if (sortBy === "oldest") return b.appliedDaysAgo - a.appliedDaysAgo;
      if (sortBy === "status") return a.status.localeCompare(b.status);
      if (sortBy === "name")   return a.property.localeCompare(b.property);
      return a.appliedDaysAgo - b.appliedDaysAgo; // newest
    });
  }, [applications, activeTab, searchQuery, sortBy]);

  const withdrawApp = applications.find((a) => a.id === withdrawTarget) ?? null;

  function handleWithdraw() {
    if (!withdrawTarget || !withdrawReason) return;
    setWithdrawnIds((prev) => new Set(prev).add(withdrawTarget));
    setWithdrawTarget(null);
    setWithdrawReason("");
  }

  // Hardcoded stats (spec values: all-time totals including archived)
  const STATS = [
    { label: "Total Applications", value: "5", sub: "All time",                   icon: "📋", bg: "bg-blue-50",   iconBg: "bg-blue-100",   iconColor: "text-blue-600"  },
    { label: "Pending Review",      value: "2", sub: "Awaiting landlord response", icon: "⏳", bg: "bg-amber-50",  iconBg: "bg-amber-100",  iconColor: "text-amber-600" },
    { label: "Approved",            value: "1", sub: "Successful applications",    icon: "✅", bg: "bg-green-50",  iconBg: "bg-green-100",  iconColor: "text-green-600" },
    { label: "Rejected",            value: "2", sub: "Unsuccessful applications",  icon: "❌", bg: "bg-red-50",    iconBg: "bg-red-100",    iconColor: "text-red-600"   },
  ];

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* ── Header ── */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Applications</h1>
          <p className="text-sm text-gray-500 mt-0.5">Track all your rental applications</p>
        </div>
        <Link
          href="/properties"
          className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors shrink-0"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
          </svg>
          Find Properties
        </Link>
      </div>

      {/* ── Stats row ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((s) => (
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

      {/* ── Filter tabs ── */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
        <div className="flex overflow-x-auto">
          {(["All", ...TABS] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center gap-1.5 px-4 py-3.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab
                  ? "border-indigo-600 text-indigo-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab}
              <span className={`text-xs px-1.5 py-0.5 rounded-full font-semibold ${
                activeTab === tab ? "bg-indigo-100 text-indigo-700" : "bg-gray-100 text-gray-500"
              }`}>
                {tabCounts[tab] ?? 0}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ── Filter bar ── */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <span className="absolute inset-y-0 left-3 flex items-center text-gray-400 pointer-events-none">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
            </svg>
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by property name..."
            className="w-full pl-9 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
          />
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent sm:w-44"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      {/* ── Application cards ── */}
      {filtered.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="space-y-4">
          {filtered.map((app) => (
            <ApplicationCard
              key={app.id}
              app={app}
              onWithdraw={(id) => { setWithdrawTarget(id); setWithdrawReason(""); }}
            />
          ))}
        </div>
      )}

      {/* ── Tips banner ── */}
      <div className="bg-indigo-50 border border-indigo-100 rounded-xl px-5 py-4 flex items-center gap-4">
        <span className="text-2xl shrink-0">💡</span>
        <p className="text-sm text-indigo-800 leading-relaxed">
          <span className="font-semibold">Tip:</span> Complete applications with all documents get approved 3x faster.{" "}
          <Link href="/settings" className="font-semibold text-indigo-600 hover:text-indigo-700 transition-colors underline underline-offset-2">
            Upload your documents in Settings →
          </Link>
        </p>
      </div>

      {/* ── Withdraw modal ── */}
      {withdrawApp && (
        <WithdrawModal
          app={withdrawApp}
          reason={withdrawReason}
          onReasonChange={setWithdrawReason}
          onConfirm={handleWithdraw}
          onClose={() => { setWithdrawTarget(null); setWithdrawReason(""); }}
        />
      )}
    </div>
  );
}
