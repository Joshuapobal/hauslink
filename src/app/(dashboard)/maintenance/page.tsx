"use client";

import { useState } from "react";
import Link from "next/link";

// ── Types ─────────────────────────────────────────────────────────────────────

type Priority = "Emergency" | "High" | "Medium" | "Low";
type Status = "Open" | "In Progress" | "Resolved" | "Closed";
type Category = "Plumbing" | "Electrical" | "Structural" | "Appliance" | "Other";

interface MaintenanceRequest {
  id: number;
  title: string;
  category: Category;
  priority: Priority;
  status: Status;
  property: string;
  submittedAgo: string;
  progressStep: number; // 0=submitted only, 1=+under review, 2=all done
  assignedTo: string;
  lastUpdated: string;
  resolvedDate?: string;
}

// ── Config maps ───────────────────────────────────────────────────────────────

const PRIORITY_BAR: Record<Priority, string> = {
  Emergency: "bg-red-500",
  High: "bg-orange-500",
  Medium: "bg-amber-400",
  Low: "bg-green-500",
};

const PRIORITY_BADGE: Record<Priority, string> = {
  Emergency: "bg-red-100 text-red-700",
  High: "bg-orange-100 text-orange-700",
  Medium: "bg-amber-100 text-amber-700",
  Low: "bg-green-100 text-green-700",
};

const PRIORITY_PILL_SELECTED: Record<Priority, string> = {
  Emergency: "bg-red-500 border-red-500 text-white",
  High: "bg-orange-500 border-orange-500 text-white",
  Medium: "bg-amber-400 border-amber-400 text-white",
  Low: "bg-green-500 border-green-500 text-white",
};

const STATUS_BADGE: Record<Status, string> = {
  Open: "bg-gray-100 text-gray-600",
  "In Progress": "bg-blue-100 text-blue-700",
  Resolved: "bg-green-100 text-green-700",
  Closed: "bg-gray-700 text-white",
};

const CATEGORY_ICON: Record<Category, string> = {
  Plumbing: "🔧",
  Electrical: "⚡",
  Structural: "🏗️",
  Appliance: "🏠",
  Other: "📦",
};

// ── Sample data ───────────────────────────────────────────────────────────────

const REQUESTS: MaintenanceRequest[] = [
  {
    id: 1,
    title: "Leaking tap in kitchen",
    category: "Plumbing",
    priority: "High",
    status: "In Progress",
    property: "Kacyiru Apartment",
    submittedAgo: "3 days ago",
    progressStep: 1,
    assignedTo: "Jean Maintenance Team",
    lastUpdated: "1 day ago",
  },
  {
    id: 2,
    title: "Electricity power outage in bedroom",
    category: "Electrical",
    priority: "Emergency",
    status: "Open",
    property: "Kacyiru Apartment",
    submittedAgo: "1 day ago",
    progressStep: 0,
    assignedTo: "",
    lastUpdated: "1 day ago",
  },
  {
    id: 3,
    title: "Broken door lock — main entrance",
    category: "Structural",
    priority: "High",
    status: "Open",
    property: "Gisozi House",
    submittedAgo: "5 days ago",
    progressStep: 0,
    assignedTo: "",
    lastUpdated: "5 days ago",
  },
  {
    id: 4,
    title: "Water heater not working",
    category: "Appliance",
    priority: "Medium",
    status: "In Progress",
    property: "Studio Kimihurura",
    submittedAgo: "1 week ago",
    progressStep: 1,
    assignedTo: "Patrick Repair Services",
    lastUpdated: "2 days ago",
  },
  {
    id: 5,
    title: "Cracked bathroom tiles",
    category: "Structural",
    priority: "Low",
    status: "Resolved",
    property: "Kacyiru Apartment",
    submittedAgo: "2 weeks ago",
    progressStep: 2,
    assignedTo: "Jean Maintenance Team",
    lastUpdated: "3 days ago",
    resolvedDate: "5 May 2026",
  },
  {
    id: 6,
    title: "Broken window in living room",
    category: "Structural",
    priority: "High",
    status: "Resolved",
    property: "Gisozi House",
    submittedAgo: "3 weeks ago",
    progressStep: 2,
    assignedTo: "ABC Repairs Ltd",
    lastUpdated: "1 week ago",
    resolvedDate: "28 Apr 2026",
  },
];

const PROPERTIES = ["Kacyiru Apartment", "Gisozi House", "Studio Kimihurura"];
const CATEGORIES: Category[] = ["Plumbing", "Electrical", "Structural", "Appliance", "Other"];
const PRIORITIES: Priority[] = ["Emergency", "High", "Medium", "Low"];
const PROGRESS_LABELS = ["Submitted", "Under Review", "Resolved"];

// ── Sidebar ───────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  {
    label: "Dashboard",
    href: "/tenant",
    active: false,
    icon: (
      <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    ),
  },
  {
    label: "Find Properties",
    href: "/properties",
    active: false,
    icon: (
      <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
      </svg>
    ),
  },
  {
    label: "My Applications",
    href: "/tenant/applications",
    active: false,
    icon: (
      <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
  },
  {
    label: "My Tenancy",
    href: "/tenant/tenancy",
    active: false,
    icon: (
      <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
      </svg>
    ),
  },
  {
    label: "Payments",
    href: "/tenant/payments",
    active: false,
    icon: (
      <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </svg>
    ),
  },
  {
    label: "Maintenance",
    href: "/maintenance",
    active: true,
    icon: (
      <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    label: "Messages",
    href: "/messages",
    active: false,
    icon: (
      <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    label: "Saved Properties",
    href: "/tenant/saved",
    active: false,
    icon: (
      <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    label: "Settings",
    href: "/tenant/settings",
    active: false,
    icon: (
      <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
      </svg>
    ),
  },
];

function Sidebar() {
  return (
    <aside
      className="fixed top-0 left-0 h-screen w-[260px] flex flex-col z-40"
      style={{ backgroundColor: "#1e2a4a" }}
    >
      <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10 shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hauslink-logo.png" alt="" className="h-10 w-auto object-contain shrink-0" />
        <span className="text-white font-bold text-lg leading-none">HausLink</span>
      </div>
      <div className="flex items-center gap-3 px-6 py-4 border-b border-white/10 shrink-0">
        <div className="h-10 w-10 rounded-full bg-green-500 flex items-center justify-center text-white text-sm font-bold shrink-0">
          JH
        </div>
        <div className="min-w-0">
          <p className="text-white text-sm font-semibold truncate">Joshua Heri</p>
          <span className="inline-block text-xs bg-green-500/30 text-green-300 px-2 py-0.5 rounded-full mt-0.5">
            Tenant
          </span>
        </div>
      </div>
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              item.active
                ? "bg-indigo-600 text-white"
                : "text-white/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            {item.icon}
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="px-3 py-4 border-t border-white/10 shrink-0">
        <button className="flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:bg-red-400/10 transition-colors">
          <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Log Out
        </button>
      </div>
    </aside>
  );
}

// ── Progress pipeline ─────────────────────────────────────────────────────────

function ProgressPipeline({ step, resolved }: { step: number; resolved: boolean }) {
  const doneDot = resolved ? "bg-green-500 border-green-500" : "bg-indigo-600 border-indigo-600";
  const doneLine = resolved ? "bg-green-400" : "bg-indigo-400";
  const doneText = resolved ? "text-green-600" : "text-indigo-600";

  return (
    <div className="flex items-start">
      {PROGRESS_LABELS.map((label, i) => (
        <div key={label} className="flex items-start">
          <div className="flex flex-col items-center">
            <div
              className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${
                i <= step ? doneDot : "bg-white border-gray-300"
              }`}
            >
              {i <= step && (
                <svg className="h-3 w-3 text-white" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
            <span
              className={`text-xs mt-1 whitespace-nowrap font-medium ${
                i <= step ? doneText : "text-gray-400"
              } ${i === step && !resolved ? "font-semibold" : ""}`}
            >
              {label}
            </span>
          </div>
          {i < PROGRESS_LABELS.length - 1 && (
            <div className={`h-0.5 w-14 mx-2 mt-2.5 shrink-0 ${i < step ? doneLine : "bg-gray-200"}`} />
          )}
        </div>
      ))}
    </div>
  );
}

// ── Assignee avatar ───────────────────────────────────────────────────────────

function AssigneeAvatar({ name }: { name: string }) {
  if (!name) {
    return (
      <div className="flex items-center gap-1.5 text-xs text-gray-400">
        <div className="h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center">
          <svg className="h-3 w-3 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        Not yet assigned
      </div>
    );
  }
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return (
    <div className="flex items-center gap-1.5 text-xs text-gray-600">
      <div className="h-6 w-6 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 text-xs font-bold">
        {initials}
      </div>
      {name}
    </div>
  );
}

// ── Request card ──────────────────────────────────────────────────────────────

function RequestCard({
  req,
  onViewDetails,
}: {
  req: MaintenanceRequest;
  onViewDetails: (req: MaintenanceRequest) => void;
}) {
  const resolved = req.status === "Resolved";

  return (
    <div className="bg-white rounded-xl border border-gray-200 flex overflow-hidden">
      {/* Priority bar */}
      <div className={`w-1.5 shrink-0 ${PRIORITY_BAR[req.priority]}`} />

      {/* Card body */}
      <div className="flex-1 p-4 space-y-3 min-w-0">
        {/* Row 1: title + badges */}
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <h3 className="text-sm font-bold text-gray-900 leading-snug">{req.title}</h3>
          <div className="flex items-center gap-2 flex-wrap shrink-0">
            {req.resolvedDate && (
              <span className="flex items-center gap-1 text-xs font-semibold text-green-700 bg-green-50 border border-green-200 rounded-full px-2.5 py-0.5">
                <svg className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Resolved on {req.resolvedDate}
              </span>
            )}
            <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${PRIORITY_BADGE[req.priority]}`}>
              {req.priority}
            </span>
            <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${STATUS_BADGE[req.status]}`}>
              {req.status}
            </span>
          </div>
        </div>

        {/* Row 2: category + property + submitted */}
        <div className="flex items-center gap-4 flex-wrap text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <span>{CATEGORY_ICON[req.category]}</span>
            {req.category}
          </span>
          <span className="flex items-center gap-1">
            <svg className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            {req.property}
          </span>
          <span className="flex items-center gap-1">
            <svg className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Submitted {req.submittedAgo}
          </span>
        </div>

        {/* Row 3: progress */}
        <ProgressPipeline step={req.progressStep} resolved={resolved} />

        {/* Row 4: assignee + update + actions */}
        <div className="flex items-center justify-between gap-3 flex-wrap pt-1">
          <div className="flex items-center gap-4">
            <AssigneeAvatar name={req.assignedTo} />
            <span className="text-xs text-gray-400">Updated {req.lastUpdated}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onViewDetails(req)}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
            >
              View Details
            </button>
            <button className="text-xs font-medium text-gray-500 border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-50 transition-colors">
              Add Update
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── New request modal ─────────────────────────────────────────────────────────

function NewRequestModal({ onClose }: { onClose: () => void }) {
  const [category, setCategory] = useState<Category | null>(null);
  const [priority, setPriority] = useState<Priority | null>(null);
  const [photoFile, setPhotoFile] = useState<string | null>(null);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* Modal card */}
      <div className="relative bg-white rounded-2xl w-full max-w-xl max-h-[90vh] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 shrink-0">
          <h2 className="text-base font-bold text-gray-900">Submit Maintenance Request</h2>
          <button
            onClick={onClose}
            className="h-8 w-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Scrollable form body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {/* Issue title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Issue Title</label>
            <input
              type="text"
              placeholder="Brief description of the issue"
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
            />
          </div>

          {/* Property */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Property</label>
            <select className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white">
              <option value="" className="text-black">Select property</option>
              {PROPERTIES.map((p) => (
                <option key={p} className="text-black">{p}</option>
              ))}
            </select>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <div className="grid grid-cols-5 gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`flex flex-col items-center gap-1.5 p-2.5 rounded-xl border-2 text-center transition-colors ${
                    category === cat
                      ? "border-indigo-500 bg-indigo-50"
                      : "border-gray-200 hover:border-indigo-300"
                  }`}
                >
                  <span className="text-xl leading-none">{CATEGORY_ICON[cat]}</span>
                  <span className={`text-xs font-medium ${category === cat ? "text-indigo-700" : "text-gray-600"}`}>
                    {cat}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Priority */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
            <div className="flex gap-2 flex-wrap">
              {PRIORITIES.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium border-2 transition-colors ${
                    priority === p
                      ? PRIORITY_PILL_SELECTED[p]
                      : "border-gray-200 text-gray-600 hover:border-gray-300"
                  }`}
                >
                  <span>
                    {p === "Emergency" ? "🔴" : p === "High" ? "🟠" : p === "Medium" ? "🟡" : "🟢"}
                  </span>
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Emergency notice */}
          {priority === "Emergency" && (
            <div className="flex items-start gap-3 rounded-xl bg-red-50 border border-red-200 p-3.5 text-sm text-red-800">
              <span className="text-base shrink-0">🚨</span>
              <span>
                Emergency requests are attended to within 2–4 hours. Our team will contact you immediately after submission.
              </span>
            </div>
          )}

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Detailed Description</label>
            <textarea
              rows={4}
              placeholder="Please describe the issue in detail. When did it start? Is it getting worse?"
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent resize-none"
            />
          </div>

          {/* Photo upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Photos (Optional)</label>
            <div className={`rounded-xl border-2 border-dashed p-5 text-center transition-colors ${
              photoFile ? "border-green-400 bg-green-50" : "border-gray-300 hover:border-indigo-400"
            }`}>
              <div className="flex flex-col items-center gap-2">
                <svg className={`h-8 w-8 ${photoFile ? "text-green-500" : "text-gray-400"}`} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <p className={`text-sm font-medium ${photoFile ? "text-green-700" : "text-gray-600"}`}>
                    {photoFile ? photoFile : "Upload photos of the issue"}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">Up to 5 photos — JPG or PNG — Max 5 MB each</p>
                </div>
                <label className="mt-1 px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-600 bg-white hover:bg-gray-50 cursor-pointer transition-colors">
                  {photoFile ? "Replace Photos" : "Choose Photos"}
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={(e) => setPhotoFile(e.target.files?.[0]?.name ?? null)}
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Preferred schedule */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Preferred Visit Schedule
            </label>
            <p className="text-xs text-gray-500 mb-2">When would you prefer the maintenance team to visit?</p>
            <div className="flex gap-3">
              <input
                type="date"
                className="flex-1 rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <select className="flex-1 rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white">
                <option className="text-black">Morning (8am–12pm)</option>
                <option className="text-black">Afternoon (12pm–5pm)</option>
                <option className="text-black">Evening (5pm–8pm)</option>
                <option className="text-black">Flexible</option>
              </select>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-200 shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-lg text-sm font-medium border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            className="px-5 py-2.5 rounded-lg text-sm font-semibold text-white transition-colors"
            style={{ backgroundColor: "#4f46e5" }}
          >
            Submit Request
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Detail panel ──────────────────────────────────────────────────────────────

function DetailPanel({
  req,
  onClose,
}: {
  req: MaintenanceRequest;
  onClose: () => void;
}) {
  const [comment, setComment] = useState("");
  const resolved = req.status === "Resolved";

  const timelineEvents = [
    {
      done: true,
      label: "Submitted by Joshua Heri",
      detail: "12 May 2026, 10:23 AM",
    },
    {
      done: req.progressStep >= 1,
      label: req.progressStep >= 1 ? "Reviewed by Jean Baptiste" : "Under Review",
      detail: req.progressStep >= 1
        ? `13 May 2026, 9:00 AM${req.assignedTo ? ` · Assigned to ${req.assignedTo}` : ""}`
        : "Waiting for review",
    },
    {
      done: req.progressStep >= 2,
      label: req.progressStep >= 2 ? `Resolved${req.resolvedDate ? ` — ${req.resolvedDate}` : ""}` : "Resolution pending…",
      detail: req.progressStep >= 2 ? "Issue confirmed resolved by maintenance team" : "",
    },
  ];

  const showComments = req.id === 1;

  return (
    <>
      <div className="fixed inset-0 bg-black/30 z-40" onClick={onClose} />
      <div className="fixed top-0 right-0 h-screen w-[420px] bg-white z-50 flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-5 py-4 border-b border-gray-200 shrink-0">
          <div className="min-w-0">
            <h2 className="text-sm font-bold text-gray-900 leading-snug">{req.title}</h2>
            <div className="flex items-center gap-2 mt-1.5 flex-wrap">
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${PRIORITY_BADGE[req.priority]}`}>
                {req.priority}
              </span>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${STATUS_BADGE[req.status]}`}>
                {req.status}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="h-8 w-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors shrink-0"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {/* Details grid */}
          <div className="grid grid-cols-2 gap-3 text-sm">
            {[
              ["Category", `${CATEGORY_ICON[req.category]} ${req.category}`],
              ["Property", req.property],
              ["Submitted", req.submittedAgo],
              ["Last Update", req.lastUpdated],
              ["Assigned To", req.assignedTo || "Not assigned"],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="text-xs text-gray-400 font-medium mb-0.5">{k}</p>
                <p className="text-sm text-gray-800 font-medium">{v}</p>
              </div>
            ))}
          </div>

          {/* Progress timeline */}
          <div>
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Progress Timeline</h3>
            <div className="space-y-0">
              {timelineEvents.map((event, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div
                      className={`h-6 w-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        event.done
                          ? resolved
                            ? "bg-green-500 border-green-500"
                            : "bg-indigo-600 border-indigo-600"
                          : "bg-white border-gray-300"
                      }`}
                    >
                      {event.done && (
                        <svg className="h-3 w-3 text-white" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    {i < timelineEvents.length - 1 && (
                      <div className={`w-0.5 h-8 ${event.done && timelineEvents[i + 1].done ? (resolved ? "bg-green-300" : "bg-indigo-300") : "bg-gray-200"}`} />
                    )}
                  </div>
                  <div className="pb-4 min-w-0">
                    <p className={`text-sm font-semibold ${event.done ? "text-gray-900" : "text-gray-400"}`}>
                      {event.label}
                    </p>
                    {event.detail && (
                      <p className="text-xs text-gray-400 mt-0.5">{event.detail}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Comments */}
          <div>
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Comments & Updates</h3>
            {showComments ? (
              <div className="space-y-3">
                <div className="flex gap-2.5">
                  <div className="h-8 w-8 rounded-full bg-purple-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                    JB
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="bg-gray-50 rounded-xl rounded-tl-sm px-3.5 py-2.5 text-sm text-gray-800">
                      Our team will visit tomorrow between 10am–12pm. Please ensure someone is home.
                    </div>
                    <p className="text-xs text-gray-400 mt-1 ml-1">Jean Baptiste · 13 May 2026</p>
                  </div>
                </div>
                <div className="flex gap-2.5">
                  <div className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                    JH
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="bg-indigo-50 rounded-xl rounded-tl-sm px-3.5 py-2.5 text-sm text-gray-800">
                      Thank you! I will be home in the morning.
                    </div>
                    <p className="text-xs text-gray-400 mt-1 ml-1">Joshua Heri · 13 May 2026</p>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-400 italic">No comments yet.</p>
            )}
          </div>
        </div>

        {/* Comment input */}
        <div className="border-t border-gray-200 px-5 py-4 shrink-0 space-y-2">
          <textarea
            rows={2}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Add a comment or update…"
            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
          />
          <div className="flex justify-end">
            <button
              disabled={!comment.trim()}
              className="px-4 py-2 rounded-lg text-sm font-semibold text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ backgroundColor: "#4f46e5" }}
              onClick={() => setComment("")}
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

const STATS = [
  {
    label: "Total Requests",
    value: "8",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    label: "Open",
    value: "3",
    iconBg: "bg-red-50",
    iconColor: "text-red-500",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
  },
  {
    label: "In Progress",
    value: "2",
    iconBg: "bg-amber-50",
    iconColor: "text-amber-500",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    label: "Resolved",
    value: "3",
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function MaintenancePage() {
  const [showModal, setShowModal] = useState(false);
  const [selectedReq, setSelectedReq] = useState<MaintenanceRequest | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [priorityFilter, setPriorityFilter] = useState("All Priority");
  const [propertyFilter, setPropertyFilter] = useState("All Properties");

  const filtered = REQUESTS.filter((r) => {
    if (search && !r.title.toLowerCase().includes(search.toLowerCase())) return false;
    if (statusFilter !== "All Status" && r.status !== statusFilter) return false;
    if (priorityFilter !== "All Priority" && r.priority !== priorityFilter) return false;
    if (propertyFilter !== "All Properties" && r.property !== propertyFilter) return false;
    return true;
  });

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f8fafc" }}>
      <Sidebar />

      <main className="ml-[260px] min-h-screen">
        <div className="max-w-5xl mx-auto px-6 py-8 space-y-6">
          {/* Top bar */}
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-xl font-bold text-gray-900">Maintenance Requests</h1>
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-colors"
              style={{ backgroundColor: "#4f46e5" }}
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Submit New Request
            </button>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
            {STATS.map((s) => (
              <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-4">
                <div className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 ${s.iconBg} ${s.iconColor}`}>
                  {s.icon}
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{s.value}</p>
                  <p className="text-xs text-gray-500 font-medium">{s.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Filter bar */}
          <div className="bg-white rounded-xl border border-gray-200 p-4 flex flex-wrap gap-3 items-center">
            <div className="relative flex-1 min-w-[180px]">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
              </svg>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search requests…"
                className="w-full rounded-lg bg-gray-100 pl-9 pr-3 py-2 text-sm text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-white transition-colors"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-black focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white"
            >
              {["All Status", "Open", "In Progress", "Resolved", "Closed"].map((v) => (
                <option key={v} className="text-black">{v}</option>
              ))}
            </select>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-black focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white"
            >
              {["All Priority", "Emergency", "High", "Medium", "Low"].map((v) => (
                <option key={v} className="text-black">{v}</option>
              ))}
            </select>
            <select
              value={propertyFilter}
              onChange={(e) => setPropertyFilter(e.target.value)}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm text-black focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white"
            >
              {["All Properties", ...PROPERTIES].map((v) => (
                <option key={v} className="text-black">{v}</option>
              ))}
            </select>
          </div>

          {/* Request list */}
          {filtered.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 py-16 flex flex-col items-center text-center gap-3">
              <div className="h-14 w-14 rounded-full bg-gray-100 flex items-center justify-center">
                <svg className="h-7 w-7 text-gray-300" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <p className="text-sm font-semibold text-gray-600">No requests match your filters</p>
              <p className="text-xs text-gray-400">Try adjusting the search or filter options above</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((req) => (
                <RequestCard key={req.id} req={req} onViewDetails={setSelectedReq} />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Modal */}
      {showModal && <NewRequestModal onClose={() => setShowModal(false)} />}

      {/* Detail panel */}
      {selectedReq && <DetailPanel req={selectedReq} onClose={() => setSelectedReq(null)} />}
    </div>
  );
}




