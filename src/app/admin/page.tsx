"use client";

import { useState, useEffect, useRef } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

type PropertyStatus = { status: "approved" | "rejected" | "pending"; reason?: string };
type SuspendModal = { open: boolean; user: string };
type ApproveModal = { open: boolean; id: string; name: string; landlord: string };
type RejectModal = { open: boolean; id: string; name: string };

// ─── Static Data ──────────────────────────────────────────────────────────────

const NOTIFICATIONS = [
  {
    dot: "bg-red-500",
    msg: "Emergency maintenance: Power outage at Remera Property",
    time: "2 hours ago",
    action: "View →",
    actionCls: "text-red-600 hover:text-red-700",
  },
  {
    dot: "bg-amber-400",
    msg: "New landlord needs ID verification: Robert Mugabo",
    time: "3 hours ago",
    action: "Review →",
    actionCls: "text-amber-600 hover:text-amber-700",
  },
  {
    dot: "bg-blue-500",
    msg: "8 properties pending your approval",
    time: "5 hours ago",
    action: "Approve →",
    actionCls: "text-blue-600 hover:text-blue-700",
  },
  {
    dot: "bg-green-500",
    msg: "Payment received: RWF 450,000 from Joshua Heri",
    time: "Today",
    action: "Details →",
    actionCls: "text-green-600 hover:text-green-700",
  },
  {
    dot: "bg-purple-500",
    msg: "New 5-star review on Kacyiru Apartment",
    time: "Yesterday",
    action: "View →",
    actionCls: "text-purple-600 hover:text-purple-700",
  },
];

const STAT_CARDS = [
  {
    label: "Total Users",
    value: "1,247",
    sub: "+23 this week",
    subCls: "text-green-600",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    label: "Total Properties",
    value: "342",
    sub: "+8 this week",
    subCls: "text-green-600",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    label: "Active Tenancies",
    value: "198",
    sub: "+5 this week",
    subCls: "text-green-600",
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
      </svg>
    ),
  },
  {
    label: "Platform Revenue",
    value: "RWF 89.1M",
    sub: "+RWF 1.8M this month",
    subCls: "text-green-600",
    iconBg: "bg-yellow-100",
    iconColor: "text-yellow-600",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    label: "Pending Applications",
    value: "47",
    valueCls: "text-amber-600",
    sub: "Awaiting review",
    subCls: "text-amber-600",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 3h6m-6 4h6m-6 4h4" />
      </svg>
    ),
  },
  {
    label: "Open Maintenance",
    value: "23",
    valueCls: "text-red-600",
    sub: "5 emergency",
    subCls: "text-red-600",
    iconBg: "bg-red-100",
    iconColor: "text-red-600",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    label: "New Users Today",
    value: "12",
    sub: "↑ 20% vs yesterday",
    subCls: "text-green-600",
    iconBg: "bg-teal-100",
    iconColor: "text-teal-600",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
      </svg>
    ),
  },
  {
    label: "Platform Uptime",
    value: "99.9%",
    valueCls: "text-green-600",
    sub: "All systems operational",
    subCls: "text-green-600",
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
];

const REVENUE_BARS = [
  { month: "Jan", height: 40, amount: "58M", color: "bg-gray-300", active: false },
  { month: "Feb", height: 55, amount: "71M", color: "bg-gray-300", active: false },
  { month: "Mar", height: 45, amount: "62M", color: "bg-gray-300", active: false },
  { month: "Apr", height: 70, amount: "84M", color: "bg-gray-300", active: false },
  { month: "May", height: 90, amount: "89M", color: "bg-indigo-600", active: true },
  { month: "Jun", height: 0, amount: "projected", color: "", active: false, future: true },
];

const ACTIVITY_FEED = [
  { dot: "bg-green-500", text: "New landlord registered — Jean Baptiste, Kigali", time: "2 mins ago" },
  { dot: "bg-blue-500", text: "Property listed — 3 Bed Apt Kacyiru — RWF 450K/mo", time: "15 mins ago" },
  { dot: "bg-amber-400", text: "Application submitted — Joshua Heri → Gisozi House", time: "32 mins ago" },
  { dot: "bg-green-500", text: "Rent payment received — RWF 450,000 confirmed", time: "1 hour ago" },
  { dot: "bg-red-500", text: "EMERGENCY maintenance — Power outage, Remera", time: "2 hours ago" },
  { dot: "bg-purple-500", text: "New tenant registered — Grace Uwimana, Huye", time: "3 hours ago" },
  { dot: "bg-blue-500", text: "Tenancy created — Studio Kimihurura activated", time: "4 hours ago" },
  { dot: "bg-amber-400", text: "5★ Review submitted — Kacyiru Apartment", time: "5 hours ago" },
  { dot: "bg-green-500", text: "Maintenance resolved — Leaking tap, Kacyiru", time: "6 hours ago" },
  { dot: "bg-red-500", text: "User flagged — Suspicious listing reported", time: "8 hours ago" },
];

const ALL_USERS = [
  {
    id: "u1",
    initials: "JB",
    avatarBg: "bg-purple-100",
    avatarText: "text-purple-700",
    name: "Jean Baptiste",
    role: "Landlord",
    roleCls: "bg-purple-100 text-purple-700",
    location: "Kigali, Rwanda",
    activity: "4 properties · 2 active tenancies",
    status: "Active",
    statusCls: "bg-green-100 text-green-700",
    joined: "Jan 2026",
    actions: ["view", "edit", "suspend"],
    filter: "landlords",
  },
  {
    id: "u2",
    initials: "JH",
    avatarBg: "bg-green-100",
    avatarText: "text-green-700",
    name: "Joshua Heri",
    role: "Tenant",
    roleCls: "bg-green-100 text-green-700",
    location: "Kigali, Rwanda",
    activity: "3 applications · 1 active tenancy",
    status: "Active",
    statusCls: "bg-green-100 text-green-700",
    joined: "Feb 2026",
    actions: ["view", "edit", "suspend"],
    filter: "tenants",
  },
  {
    id: "u3",
    initials: "GW",
    avatarBg: "bg-purple-100",
    avatarText: "text-purple-700",
    name: "Grace Wanjiku",
    role: "Landlord",
    roleCls: "bg-purple-100 text-purple-700",
    location: "Nairobi, Kenya",
    activity: "2 properties · 2 active tenancies",
    status: "Active",
    statusCls: "bg-green-100 text-green-700",
    joined: "Feb 2026",
    actions: ["view", "edit", "suspend"],
    filter: "landlords",
  },
  {
    id: "u4",
    initials: "DM",
    avatarBg: "bg-green-100",
    avatarText: "text-green-700",
    name: "David Mugisha",
    role: "Tenant",
    roleCls: "bg-green-100 text-green-700",
    location: "Kigali, Rwanda",
    activity: "1 application · 1 active tenancy",
    status: "Active",
    statusCls: "bg-green-100 text-green-700",
    joined: "Mar 2026",
    actions: ["view", "edit", "suspend"],
    filter: "tenants",
  },
  {
    id: "u5",
    initials: "SN",
    avatarBg: "bg-purple-100",
    avatarText: "text-purple-700",
    name: "Sarah Nakato",
    role: "Landlord",
    roleCls: "bg-purple-100 text-purple-700",
    location: "Kampala, Uganda",
    activity: "6 properties · 5 active tenancies",
    status: "Active",
    statusCls: "bg-green-100 text-green-700",
    joined: "Mar 2026",
    actions: ["view", "edit", "suspend"],
    filter: "landlords",
  },
  {
    id: "u6",
    initials: "PH",
    avatarBg: "bg-green-100",
    avatarText: "text-green-700",
    name: "Patrick Habimana",
    role: "Tenant",
    roleCls: "bg-green-100 text-green-700",
    location: "Musanze, Rwanda",
    activity: "2 applications · 0 tenancies",
    status: "Pending Verification",
    statusCls: "bg-amber-100 text-amber-700",
    joined: "Apr 2026",
    actions: ["view", "verify", "suspend"],
    filter: "tenants",
  },
  {
    id: "u7",
    initials: "AU",
    avatarBg: "bg-green-100",
    avatarText: "text-green-700",
    name: "Alice Uwase",
    role: "Tenant",
    roleCls: "bg-green-100 text-green-700",
    location: "Huye, Rwanda",
    activity: "0 applications",
    status: "Active",
    statusCls: "bg-green-100 text-green-700",
    joined: "Apr 2026",
    actions: ["view", "edit", "suspend"],
    filter: "tenants",
  },
  {
    id: "u8",
    initials: "RM",
    avatarBg: "bg-gray-100",
    avatarText: "text-gray-600",
    name: "Robert Mugabo",
    role: "Landlord",
    roleCls: "bg-purple-100 text-purple-700",
    location: "Rubavu, Rwanda",
    activity: "1 property · 0 active tenancies",
    status: "Suspended",
    statusCls: "bg-red-100 text-red-700",
    joined: "May 2026",
    actions: ["view", "reinstate", "delete"],
    filter: "suspended",
  },
];

const PROPERTIES_PENDING = [
  { id: "prop1", name: "3 Bed Apartment - Kacyiru", landlord: "Jean Baptiste", location: "Kigali", price: "RWF 450K/mo", type: "Apartment", submitted: "2 hours ago" },
  { id: "prop2", name: "Executive Studio - Kimihurura", landlord: "Grace Wanjiku", location: "Kigali", price: "RWF 280K/mo", type: "Studio", submitted: "Yesterday" },
  { id: "prop3", name: "4 Bed Family House - Gisozi", landlord: "Sarah Nakato", location: "Kigali", price: "RWF 850K/mo", type: "House", submitted: "2 days ago" },
  { id: "prop4", name: "Office Space - CBD Kigali", landlord: "Jean Baptiste", location: "Kigali", price: "RWF 1.2M/mo", type: "Office", submitted: "3 days ago" },
  { id: "prop5", name: "Land Plot - Nyagatare", landlord: "Robert Mugabo", location: "Nyagatare", price: "RWF 25M sale", type: "Land", submitted: "5 days ago" },
];

// ─── Page Component ───────────────────────────────────────────────────────────

export default function AdminPage() {
  const [showNotifications, setShowNotifications] = useState(false);
  const [userFilter, setUserFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeRevenueTab, setActiveRevenueTab] = useState("May");
  const [suspendModal, setSuspendModal] = useState<SuspendModal>({ open: false, user: "" });
  const [approveModal, setApproveModal] = useState<ApproveModal>({ open: false, id: "", name: "", landlord: "" });
  const [rejectModal, setRejectModal] = useState<RejectModal>({ open: false, id: "", name: "" });
  const [suspendReason, setSuspendReason] = useState("");
  const [suspendNotes, setSuspendNotes] = useState("");
  const [rejectReason, setRejectReason] = useState("");
  const [rejectNotes, setRejectNotes] = useState("");
  const [propertyStatuses, setPropertyStatuses] = useState<Record<string, PropertyStatus>>({});
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifications(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const filteredUsers = ALL_USERS.filter((u) => {
    const matchesFilter = userFilter === "all" || u.filter === userFilter;
    const matchesSearch =
      !searchQuery ||
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  function handleApproveConfirm() {
    setPropertyStatuses((prev) => ({
      ...prev,
      [approveModal.id]: { status: "approved" },
    }));
    setApproveModal({ open: false, id: "", name: "", landlord: "" });
  }

  function handleRejectConfirm() {
    setPropertyStatuses((prev) => ({
      ...prev,
      [rejectModal.id]: { status: "rejected", reason: rejectReason },
    }));
    setRejectModal({ open: false, id: "", name: "" });
    setRejectReason("");
    setRejectNotes("");
  }

  const anyModalOpen = suspendModal.open || approveModal.open || rejectModal.open;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ── Top Bar ──────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-20 bg-white border-b border-gray-200">
        <div className="flex items-center justify-between px-6 h-16">
          {/* Left */}
          <div>
            <h1 className="text-xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-xs text-gray-500 mt-0.5">Wednesday, 14 May 2026</p>
          </div>

          {/* Right */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative hidden md:block">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search anything..."
                className="pl-9 pr-4 py-2 text-sm text-black placeholder-gray-400 bg-gray-100 rounded-lg border border-transparent focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-white w-56 transition-colors"
              />
            </div>

            {/* Bell */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => setShowNotifications((v) => !v)}
                className="relative p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <span className="absolute top-1 right-1 h-4 w-4 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  5
                </span>
              </button>

              {/* Notification Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 top-full mt-2 w-96 bg-white rounded-xl shadow-xl border border-gray-200 z-50">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                    <span className="font-bold text-gray-900">Notifications</span>
                    <button className="text-xs font-semibold text-indigo-600 hover:text-indigo-700">Mark all read</button>
                  </div>
                  <div className="divide-y divide-gray-50">
                    {NOTIFICATIONS.map((n, i) => (
                      <div key={i} className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50 transition-colors">
                        <span className={`mt-1.5 h-2.5 w-2.5 rounded-full shrink-0 ${n.dot}`} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-gray-800 leading-snug">{n.msg}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{n.time}</p>
                        </div>
                        <button className={`text-xs font-semibold shrink-0 ${n.actionCls}`}>{n.action}</button>
                      </div>
                    ))}
                  </div>
                  <div className="px-4 py-3 border-t border-gray-100 text-center">
                    <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">View All Notifications →</button>
                  </div>
                </div>
              )}
            </div>

            {/* Admin avatar */}
            <div className="flex items-center gap-2 cursor-pointer">
              <div
                className="h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold"
                style={{ backgroundColor: "#1e2a4a", color: "#d4af37" }}
              >
                JH
              </div>
              <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </header>

      {/* ── Main Scrollable Content ───────────────────────────────────────────── */}
      <div className="px-6 py-6 space-y-6 max-w-[1600px] mx-auto">

        {/* ── Platform Stats ─────────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STAT_CARDS.map((card) => (
            <div key={card.label} className="bg-white rounded-xl border border-gray-200 p-4 flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-gray-500 mb-1">{card.label}</p>
                <p className={`text-2xl font-extrabold ${card.valueCls ?? "text-gray-900"} leading-tight`}>
                  {card.value}
                </p>
                <p className={`text-xs font-medium mt-1 ${card.subCls}`}>{card.sub}</p>
              </div>
              <div className={`h-10 w-10 rounded-lg flex items-center justify-center shrink-0 ${card.iconBg} ${card.iconColor}`}>
                {card.icon}
              </div>
            </div>
          ))}
        </div>

        {/* ── Charts Row ─────────────────────────────────────────────────────── */}
        <div className="flex gap-4 flex-col lg:flex-row">
          {/* Revenue Bar Chart — 60% */}
          <div className="bg-white rounded-xl border border-gray-200 p-5 lg:flex-[3]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-gray-900">Revenue Overview</h2>
              <div className="flex gap-1">
                {REVENUE_BARS.map((b) => (
                  <button
                    key={b.month}
                    onClick={() => setActiveRevenueTab(b.month)}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                      activeRevenueTab === b.month
                        ? "text-indigo-600 border-b-2 border-indigo-600"
                        : "text-gray-400 hover:text-gray-600"
                    }`}
                  >
                    {b.month}
                  </button>
                ))}
              </div>
            </div>

            {/* Bars */}
            <div className="flex items-end gap-3 h-40 mb-3">
              {REVENUE_BARS.map((b) => (
                <div key={b.month} className="flex-1 flex flex-col items-center gap-1">
                  {!b.future ? (
                    <div
                      className={`w-full rounded-t-lg transition-all duration-300 ${b.active ? "bg-indigo-600" : "bg-gray-200"}`}
                      style={{ height: `${b.height}%` }}
                      title={`RWF ${b.amount}`}
                    />
                  ) : (
                    <div
                      className="w-full rounded-t-lg border-2 border-dashed border-gray-300"
                      style={{ height: "20%" }}
                    />
                  )}
                  <span className="text-xs text-gray-500">{b.month}</span>
                  <span className="text-xs font-semibold text-gray-700">{b.future ? "—" : b.amount}</span>
                </div>
              ))}
            </div>

            {/* Summary badges */}
            <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-100">
              <span className="text-xs font-semibold bg-green-100 text-green-700 px-3 py-1 rounded-full">Total YTD: RWF 364M</span>
              <span className="text-xs font-semibold bg-blue-100 text-blue-700 px-3 py-1 rounded-full">Monthly Avg: RWF 72.8M</span>
              <span className="text-xs font-semibold bg-green-100 text-green-700 px-3 py-1 rounded-full">Growth vs last year: +34%</span>
            </div>
          </div>

          {/* User Distribution Donut — 40% */}
          <div className="bg-white rounded-xl border border-gray-200 p-5 lg:flex-[2]">
            <h2 className="text-sm font-bold text-gray-900 mb-1">User Distribution</h2>
            <p className="text-xs text-gray-500 mb-4">Platform Users by Role</p>

            {/* Donut chart */}
            <div className="flex items-center gap-6">
              <div className="relative h-36 w-36 shrink-0">
                <div
                  className="h-full w-full rounded-full"
                  style={{
                    background:
                      "conic-gradient(#3b82f6 0% 65%, #7c3aed 65% 95%, #6b7280 95% 100%)",
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="h-[82px] w-[82px] rounded-full bg-white flex flex-col items-center justify-center shadow-sm">
                    <span className="text-base font-extrabold text-gray-900">1,247</span>
                    <span className="text-xs text-gray-500 leading-tight text-center">Total Users</span>
                  </div>
                </div>
              </div>

              <div className="flex-1 space-y-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-sm bg-blue-500 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-800">Tenants</p>
                    <p className="text-xs text-gray-500">811 users · 65%</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-sm bg-purple-600 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-800">Landlords</p>
                    <p className="text-xs text-gray-500">374 users · 30%</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-sm bg-gray-500 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-800">Admins</p>
                    <p className="text-xs text-gray-500">62 users · 5%</p>
                  </div>
                </div>
              </div>
            </div>

            {/* New users card */}
            <div className="mt-4 bg-gray-50 rounded-lg p-3 border border-gray-100">
              <p className="text-xs font-bold text-gray-700 mb-2">New Users This Week</p>
              <div className="flex gap-4 text-xs">
                <span className="font-semibold text-gray-900">+23 total</span>
                <span className="text-blue-600 font-semibold">+15 tenants</span>
                <span className="text-purple-600 font-semibold">+8 landlords</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Pending Actions ─────────────────────────────────────────────────── */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-sm font-bold text-gray-900">Requires Your Attention</h2>
            <span className="bg-red-100 text-red-700 text-xs font-bold px-2.5 py-0.5 rounded-full">12 pending actions</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
            {[
              {
                border: "border-l-red-500",
                bg: "bg-red-50",
                badge: "EMERGENCY",
                badgeCls: "bg-red-100 text-red-700",
                icon: "🚨",
                title: "5 Emergency Maintenance Requests",
                desc: "Unassigned and unresolved",
                age: "Oldest: 6 hours ago",
                btn: "Resolve Now →",
                btnCls: "bg-red-600 hover:bg-red-700 text-white",
              },
              {
                border: "border-l-amber-500",
                bg: "bg-amber-50",
                badge: "HIGH",
                badgeCls: "bg-amber-100 text-amber-700",
                icon: "📋",
                title: "47 Applications Awaiting Review",
                desc: "Tenants waiting for landlord decisions",
                age: "Oldest application: 5 days ago",
                btn: "Review Applications →",
                btnCls: "bg-amber-500 hover:bg-amber-600 text-white",
              },
              {
                border: "border-l-blue-500",
                bg: "bg-blue-50",
                badge: "MEDIUM",
                badgeCls: "bg-blue-100 text-blue-700",
                icon: "🏠",
                title: "8 Property Listings Need Approval",
                desc: "Cannot be published without your review",
                age: "Newest submitted: 2 hours ago",
                btn: "Approve Listings →",
                btnCls: "bg-blue-600 hover:bg-blue-700 text-white",
              },
              {
                border: "border-l-green-500",
                bg: "bg-green-50",
                badge: "LOW",
                badgeCls: "bg-green-100 text-green-700",
                icon: "👤",
                title: "23 User Verification Requests",
                desc: "ID documents uploaded, awaiting review",
                age: "Newest: 1 hour ago",
                btn: "Verify Users →",
                btnCls: "bg-green-600 hover:bg-green-700 text-white",
              },
            ].map((item) => (
              <div key={item.title} className={`rounded-lg border-l-4 ${item.border} ${item.bg} p-4 flex flex-col gap-2`}>
                <div className="flex items-center gap-2">
                  <span className="text-lg">{item.icon}</span>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded ${item.badgeCls}`}>{item.badge}</span>
                </div>
                <p className="text-sm font-bold text-gray-900 leading-snug">{item.title}</p>
                <p className="text-xs text-gray-600">{item.desc}</p>
                <p className="text-xs text-gray-500">{item.age}</p>
                <button className={`mt-auto text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${item.btnCls}`}>
                  {item.btn}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* ── Activity + Quick Actions ────────────────────────────────────────── */}
        <div className="flex gap-4 flex-col lg:flex-row">
          {/* Activity Feed — 65% */}
          <div className="bg-white rounded-xl border border-gray-200 p-5 lg:flex-[13]">
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-sm font-bold text-gray-900">Live Activity</h2>
              <div className="flex items-center gap-1.5 text-xs text-green-600 font-semibold">
                <span className="relative h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                </span>
                Auto-refreshing
              </div>
            </div>
            <div className="space-y-3">
              {ACTIVITY_FEED.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="flex flex-col items-center shrink-0 pt-1.5">
                    <span className={`h-2.5 w-2.5 rounded-full ${item.dot}`} />
                    {i < ACTIVITY_FEED.length - 1 && <span className="w-px flex-1 bg-gray-100 mt-1 min-h-[16px]" />}
                  </div>
                  <div className="flex-1 min-w-0 pb-3">
                    <p className="text-sm text-gray-800 leading-snug">{item.text}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700">
              Load More Activity →
            </button>
          </div>

          {/* Quick Actions — 35% */}
          <div className="bg-white rounded-xl border border-gray-200 p-5 lg:flex-[7]">
            <h2 className="text-sm font-bold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-2">
              {[
                { color: "bg-indigo-600 hover:bg-indigo-700", icon: "🏠", label: "Approve Pending Listings", sub: "8 properties waiting" },
                { color: "bg-amber-500 hover:bg-amber-600", icon: "📋", label: "Review Applications", sub: "47 applications pending" },
                { color: "bg-red-600 hover:bg-red-700", icon: "🔧", label: "Handle Emergency Maintenance", sub: "5 urgent requests" },
                { color: "bg-green-600 hover:bg-green-700", icon: "✅", label: "Verify User Identities", sub: "23 documents to review" },
                { color: "bg-blue-600 hover:bg-blue-700", icon: "📈", label: "Generate Monthly Report", sub: "May 2026 report ready" },
                { color: "bg-gray-600 hover:bg-gray-700", icon: "📢", label: "Send Platform Announcement", sub: "Notify all users" },
              ].map((btn) => (
                <button
                  key={btn.label}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-white transition-colors ${btn.color}`}
                >
                  <span className="text-base shrink-0">{btn.icon}</span>
                  <div className="flex-1 min-w-0 text-left">
                    <p className="text-sm font-semibold">{btn.label}</p>
                    <p className="text-xs opacity-80">{btn.sub}</p>
                  </div>
                  <svg className="h-4 w-4 shrink-0 opacity-70" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── User Management Table ───────────────────────────────────────────── */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="text-sm font-bold text-gray-900">User Management</h2>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                placeholder="Search users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="px-3 py-1.5 text-sm text-black placeholder-gray-400 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 w-44"
              />
              <select className="px-3 py-1.5 text-sm text-black bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400">
                <option className="text-black">All Roles</option>
                <option className="text-black">Landlord</option>
                <option className="text-black">Tenant</option>
                <option className="text-black">Admin</option>
              </select>
              <button className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                Export CSV
              </button>
              <button className="px-3 py-1.5 text-xs font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors">
                + Add User
              </button>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-1 mb-4 flex-wrap">
            {[
              { key: "all", label: "All", count: "1,247" },
              { key: "landlords", label: "Landlords", count: "374" },
              { key: "tenants", label: "Tenants", count: "811" },
              { key: "admins", label: "Admins", count: "62" },
              { key: "suspended", label: "Suspended", count: "8" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setUserFilter(tab.key)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                  userFilter === tab.key
                    ? "bg-indigo-100 text-indigo-700"
                    : "text-gray-500 hover:bg-gray-100"
                }`}
              >
                {tab.label}
                <span className="ml-1.5 text-xs opacity-60">({tab.count})</span>
              </button>
            ))}
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  {["User", "Role", "Location", "Activity", "Status", "Joined", "Actions"].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-500 pb-2 pr-4 whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-2.5">
                        <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${user.avatarBg} ${user.avatarText}`}>
                          {user.initials}
                        </div>
                        <span className="font-medium text-gray-900 whitespace-nowrap">{user.name}</span>
                      </div>
                    </td>
                    <td className="py-3 pr-4">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${user.roleCls}`}>
                        {user.role === "Landlord" ? "🏠" : "🔑"} {user.role}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-xs text-gray-600 whitespace-nowrap">
                      📍 {user.location}
                    </td>
                    <td className="py-3 pr-4 text-xs text-gray-600 whitespace-nowrap">{user.activity}</td>
                    <td className="py-3 pr-4">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${user.statusCls}`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-xs text-gray-500 whitespace-nowrap">{user.joined}</td>
                    <td className="py-3">
                      <div className="flex items-center gap-1">
                        {user.actions.includes("view") && (
                          <button className="p-1.5 rounded text-gray-500 hover:bg-gray-100 transition-colors" title="View">
                            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          </button>
                        )}
                        {user.actions.includes("edit") && (
                          <button className="p-1.5 rounded text-blue-500 hover:bg-blue-50 transition-colors" title="Edit">
                            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                        )}
                        {user.actions.includes("verify") && (
                          <button className="p-1.5 rounded text-green-600 hover:bg-green-50 transition-colors" title="Verify">
                            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </button>
                        )}
                        {user.actions.includes("reinstate") && (
                          <button className="p-1.5 rounded text-green-600 hover:bg-green-50 transition-colors" title="Reinstate">
                            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </button>
                        )}
                        {user.actions.includes("suspend") && (
                          <button
                            onClick={() => setSuspendModal({ open: true, user: user.name })}
                            className="p-1.5 rounded text-amber-500 hover:bg-amber-50 transition-colors"
                            title="Suspend"
                          >
                            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                            </svg>
                          </button>
                        )}
                        {user.actions.includes("delete") && (
                          <button className="p-1.5 rounded text-red-500 hover:bg-red-50 transition-colors" title="Delete">
                            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Table footer */}
          <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
            <p className="text-xs text-gray-500">Showing 1–{filteredUsers.length} of 1,247 users</p>
            <div className="flex items-center gap-1">
              <button className="px-2 py-1 text-xs text-gray-500 hover:bg-gray-100 rounded transition-colors">←</button>
              {[1, 2, 3].map((p) => (
                <button key={p} className={`px-2.5 py-1 text-xs rounded transition-colors ${p === 1 ? "bg-indigo-600 text-white" : "text-gray-500 hover:bg-gray-100"}`}>
                  {p}
                </button>
              ))}
              <span className="text-xs text-gray-400 px-1">...</span>
              <button className="px-2.5 py-1 text-xs text-gray-500 hover:bg-gray-100 rounded transition-colors">156</button>
              <button className="px-2 py-1 text-xs text-gray-500 hover:bg-gray-100 rounded transition-colors">→</button>
            </div>
          </div>
        </div>

        {/* ── Property Approvals Table ────────────────────────────────────────── */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-sm font-bold text-gray-900">Properties Awaiting Approval</h2>
            <span className="bg-amber-100 text-amber-700 text-xs font-bold px-2.5 py-0.5 rounded-full">8 pending review</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  {["Property", "Landlord", "Location", "Price", "Type", "Submitted", "Actions"].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-500 pb-2 pr-4 whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {PROPERTIES_PENDING.map((prop) => {
                  const status = propertyStatuses[prop.id];
                  return (
                    <tr key={prop.id} className="hover:bg-gray-50 transition-colors">
                      <td className="py-3 pr-4">
                        <p className="font-medium text-gray-900 whitespace-nowrap">{prop.name}</p>
                      </td>
                      <td className="py-3 pr-4 text-xs text-gray-600 whitespace-nowrap">{prop.landlord}</td>
                      <td className="py-3 pr-4 text-xs text-gray-600 whitespace-nowrap">📍 {prop.location}</td>
                      <td className="py-3 pr-4 text-xs font-semibold text-gray-800 whitespace-nowrap">{prop.price}</td>
                      <td className="py-3 pr-4">
                        <span className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full font-medium">{prop.type}</span>
                      </td>
                      <td className="py-3 pr-4 text-xs text-gray-500 whitespace-nowrap">{prop.submitted}</td>
                      <td className="py-3">
                        {status?.status === "approved" ? (
                          <span className="text-xs font-bold text-green-600 bg-green-100 px-3 py-1 rounded-full">✓ Approved</span>
                        ) : status?.status === "rejected" ? (
                          <div>
                            <span className="text-xs font-bold text-red-600 bg-red-100 px-3 py-1 rounded-full">✗ Rejected</span>
                            {status.reason && (
                              <p className="text-xs text-red-500 mt-1">{status.reason}</p>
                            )}
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5 whitespace-nowrap">
                            <button
                              onClick={() => setApproveModal({ open: true, id: prop.id, name: prop.name, landlord: prop.landlord })}
                              className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors"
                            >
                              ✓ Approve
                            </button>
                            <button
                              onClick={() => setRejectModal({ open: true, id: prop.id, name: prop.name })}
                              className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                            >
                              ✗ Reject
                            </button>
                            <button className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                              👁 Preview
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── Platform Revenue Summary ────────────────────────────────────────── */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h2 className="text-sm font-bold text-gray-900 mb-0.5">Revenue & Platform Fees</h2>
          <p className="text-xs text-gray-500 mb-4">HausLink earns 2% on every transaction</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* This Month */}
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">This Month — May 2026</p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Total rent processed</span>
                  <span className="font-semibold text-gray-900">RWF 89,100,000</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Platform fee (2%)</span>
                  <span className="font-bold text-green-600">RWF 1,782,000</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Transactions</span>
                  <span className="font-semibold text-gray-900">198</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Avg transaction</span>
                  <span className="font-semibold text-gray-900">RWF 450,000</span>
                </div>
              </div>
            </div>

            {/* This Year */}
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">This Year — 2026</p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Total rent processed</span>
                  <span className="font-semibold text-gray-900">RWF 364,000,000</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Platform fee earned</span>
                  <span className="font-bold text-green-600">RWF 7,280,000</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Transactions</span>
                  <span className="font-semibold text-gray-900">809</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Growth vs 2025</span>
                  <span className="font-bold text-green-600">+34%</span>
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Payment Methods Split</p>
              <div className="space-y-3">
                {[
                  { label: "MTN MoMo", pct: 68, barCls: "bg-yellow-400" },
                  { label: "Airtel Money", pct: 22, barCls: "bg-red-500" },
                  { label: "Card (Stripe)", pct: 10, barCls: "bg-blue-500" },
                ].map((m) => (
                  <div key={m.label}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-700 font-medium">{m.label}</span>
                      <span className="font-bold text-gray-900">{m.pct}%</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${m.barCls}`} style={{ width: `${m.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── System Health ───────────────────────────────────────────────────── */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-sm font-bold text-gray-900">System Health</h2>
            <span className="flex items-center gap-1.5 bg-green-100 text-green-700 text-xs font-bold px-3 py-0.5 rounded-full">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
              All Operational
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {[
              {
                dot: "bg-green-500",
                name: "Database Server",
                status: "Connected & Healthy",
                meta: "Response time: 12ms",
                pct: 98,
                barCls: "bg-green-500",
              },
              {
                dot: "bg-green-500",
                name: "Payment Gateway",
                status: "Stripe + MTN MoMo + Airtel Active",
                meta: "Last transaction: 1 min ago",
                pct: 100,
                barCls: "bg-green-500",
              },
              {
                dot: "bg-green-500",
                name: "Email Service",
                status: "Operational",
                meta: "247 emails sent today",
                pct: 95,
                barCls: "bg-green-500",
              },
              {
                dot: "bg-blue-500",
                name: "File Storage",
                status: "234GB of 500GB used",
                meta: "85% available",
                pct: 47,
                barCls: "bg-blue-500",
              },
            ].map((s) => (
              <div key={s.name} className="bg-gray-50 rounded-lg p-4 border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${s.dot}`} />
                  <p className="text-sm font-bold text-gray-900">{s.name}</p>
                </div>
                <p className="text-xs text-gray-600 mb-0.5">{s.status}</p>
                <p className="text-xs text-gray-500 mb-3">{s.meta}</p>
                <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${s.barCls}`} style={{ width: `${s.pct}%` }} />
                </div>
                <p className="text-xs text-gray-400 mt-1 text-right">{s.pct}%</p>
              </div>
            ))}
          </div>
        </div>

      </div>{/* end main content */}

      {/* ── Modals Backdrop ────────────────────────────────────────────────────── */}
      {anyModalOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4"
          onClick={() => {
            setSuspendModal({ open: false, user: "" });
            setApproveModal({ open: false, id: "", name: "", landlord: "" });
            setRejectModal({ open: false, id: "", name: "" });
          }}
        >
          {/* ── Suspend Modal ─────────────────────────────────────────────────── */}
          {suspendModal.open && (
            <div
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col items-center text-center mb-5">
                <div className="h-14 w-14 rounded-full bg-red-100 flex items-center justify-center mb-3">
                  <svg className="h-7 w-7 text-red-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900">Suspend User Account</h3>
                <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                  Are you sure you want to suspend <span className="font-bold text-gray-900">{suspendModal.user}</span>?<br />
                  They will immediately lose access to HausLink.<br />
                  Their listings will be hidden from the platform.<br />
                  You can reinstate them at any time.
                </p>
              </div>

              <div className="space-y-3 mb-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Reason <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={suspendReason}
                    onChange={(e) => setSuspendReason(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-red-400"
                  >
                    <option className="text-black" value="">Select reason</option>
                    <option className="text-black">Fake listing</option>
                    <option className="text-black">Fraud</option>
                    <option className="text-black">Harassment</option>
                    <option className="text-black">Fake documents</option>
                    <option className="text-black">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Additional Notes</label>
                  <textarea
                    rows={3}
                    value={suspendNotes}
                    onChange={(e) => setSuspendNotes(e.target.value)}
                    placeholder="Optional additional context..."
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-red-400 resize-none"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setSuspendModal({ open: false, user: "" })}
                  className="flex-1 px-4 py-2.5 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setSuspendModal({ open: false, user: "" })}
                  className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors"
                >
                  Yes, Suspend Account
                </button>
              </div>
            </div>
          )}

          {/* ── Approve Modal ─────────────────────────────────────────────────── */}
          {approveModal.open && (
            <div
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col items-center text-center mb-5">
                <div className="h-14 w-14 rounded-full bg-green-100 flex items-center justify-center mb-3">
                  <svg className="h-7 w-7 text-green-600" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900">Approve this listing?</h3>
                <div className="mt-3 bg-gray-50 rounded-lg px-4 py-3 w-full text-left">
                  <p className="text-sm font-semibold text-gray-900">{approveModal.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">Landlord: {approveModal.landlord}</p>
                </div>
                <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                  This listing will go live immediately and be visible to all tenants.
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setApproveModal({ open: false, id: "", name: "", landlord: "" })}
                  className="flex-1 px-4 py-2.5 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleApproveConfirm}
                  className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 rounded-xl transition-colors"
                >
                  Yes, Approve
                </button>
              </div>
            </div>
          )}

          {/* ── Reject Modal ──────────────────────────────────────────────────── */}
          {rejectModal.open && (
            <div
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col items-center text-center mb-5">
                <div className="h-14 w-14 rounded-full bg-red-100 flex items-center justify-center mb-3">
                  <svg className="h-7 w-7 text-red-600" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900">Reject this listing?</h3>
                <div className="mt-3 bg-gray-50 rounded-lg px-4 py-2.5 w-full text-left">
                  <p className="text-sm font-semibold text-gray-900">{rejectModal.name}</p>
                </div>
              </div>

              <div className="space-y-3 mb-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Reason <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-red-400"
                  >
                    <option className="text-black" value="">Select reason</option>
                    <option className="text-black">Incomplete information</option>
                    <option className="text-black">Fake listing</option>
                    <option className="text-black">Wrong pricing</option>
                    <option className="text-black">Poor photos</option>
                    <option className="text-black">Policy violation</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Rejection Notes</label>
                  <textarea
                    rows={3}
                    value={rejectNotes}
                    onChange={(e) => setRejectNotes(e.target.value)}
                    placeholder="Explain to the landlord why this listing was rejected..."
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-red-400 resize-none"
                  />
                </div>
                <p className="text-xs text-gray-500">
                  The landlord will be notified with your reason.
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setRejectModal({ open: false, id: "", name: "" })}
                  className="flex-1 px-4 py-2.5 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleRejectConfirm}
                  className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors"
                >
                  Send Rejection
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
