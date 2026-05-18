"use client";
import { useState } from "react";

// ─── Types ─────────────────────────────────────────────────────────────────

type TenancyStatus = "active" | "ended" | "terminated";

interface Payment { month: string; amount: string; status: "paid" | "late" | "pending" }
interface MaintenanceItem { title: string; date: string; status: "resolved" | "open" }

interface Tenancy {
  id: number;
  initials: string;
  avatarBg: string;
  tenantName: string;
  tenantEmail: string;
  tenantPhone: string;
  property: string;
  location: string;
  landlord: string;
  landlordInitials: string;
  landlordBg: string;
  rent: string;
  startDate: string;
  endDate: string;
  status: TenancyStatus;
  terminationReason?: string;
  leaseRef: string;
  leaseType: string;
  depositPaid: string;
  depositStatus: "held" | "refunded" | "withheld";
  payments: Payment[];
  maintenance: MaintenanceItem[];
  nextPaymentDue?: string;
  daysRemaining?: number;
}

// ─── Sample Data ────────────────────────────────────────────────────────────

const INITIAL_TENANCIES: Tenancy[] = [
  {
    id: 1, initials: "JH", avatarBg: "bg-green-500",
    tenantName: "Jean Baptiste Jr", tenantEmail: "jb2@email.com", tenantPhone: "+250 788 901 234",
    property: "2 Bed Apt - Nyamirambo", location: "Nyamirambo, Kigali",
    landlord: "David Mugisha", landlordInitials: "DM", landlordBg: "bg-green-600",
    rent: "RWF 320,000", startDate: "1 Jun 2026", endDate: "31 May 2027",
    status: "active", leaseRef: "HL-TEN-2026-0198", leaseType: "12-month fixed",
    depositPaid: "RWF 640,000", depositStatus: "held",
    nextPaymentDue: "1 Jun 2026", daysRemaining: 335,
    payments: [
      { month: "Jun 2026", amount: "RWF 320,000", status: "pending" },
    ],
    maintenance: [],
  },
  {
    id: 2, initials: "AU", avatarBg: "bg-purple-500",
    tenantName: "Alice Uwase", tenantEmail: "alice@email.com", tenantPhone: "+250 788 456 789",
    property: "4 Bed House - Gisozi", location: "Gisozi, Kigali",
    landlord: "Sarah Nakato", landlordInitials: "SN", landlordBg: "bg-amber-500",
    rent: "RWF 1,200,000", startDate: "1 Apr 2025", endDate: "31 Mar 2027",
    status: "active", leaseRef: "HL-TEN-2025-0156", leaseType: "24-month fixed",
    depositPaid: "RWF 2,400,000", depositStatus: "held",
    nextPaymentDue: "1 Jun 2026", daysRemaining: 335,
    payments: [
      { month: "May 2026", amount: "RWF 1,200,000", status: "paid" },
      { month: "Apr 2026", amount: "RWF 1,200,000", status: "paid" },
      { month: "Mar 2026", amount: "RWF 1,200,000", status: "paid" },
    ],
    maintenance: [
      { title: "Broken AC unit", date: "12 Apr 2026", status: "resolved" },
    ],
  },
  {
    id: 3, initials: "PH", avatarBg: "bg-amber-500",
    tenantName: "Patrick Habimana", tenantEmail: "patrick@email.com", tenantPhone: "+250 788 345 678",
    property: "Studio - Kimihurura", location: "Kimihurura, Kigali",
    landlord: "Grace Wanjiku", landlordInitials: "GW", landlordBg: "bg-teal-500",
    rent: "RWF 450,000", startDate: "15 Jan 2026", endDate: "14 Jan 2027",
    status: "active", leaseRef: "HL-TEN-2026-0174", leaseType: "12-month fixed",
    depositPaid: "RWF 900,000", depositStatus: "held",
    nextPaymentDue: "1 Jun 2026", daysRemaining: 245,
    payments: [
      { month: "May 2026", amount: "RWF 450,000", status: "paid" },
      { month: "Apr 2026", amount: "RWF 450,000", status: "late" },
      { month: "Mar 2026", amount: "RWF 450,000", status: "paid" },
    ],
    maintenance: [
      { title: "Leaking tap", date: "3 Mar 2026", status: "resolved" },
      { title: "Window latch broken", date: "1 May 2026", status: "open" },
    ],
  },
  {
    id: 4, initials: "GU", avatarBg: "bg-green-400",
    tenantName: "Grace Uwimana", tenantEmail: "graceuw@email.com", tenantPhone: "+250 788 234 567",
    property: "Executive Studio - Kimihurura", location: "Kimihurura, Kigali",
    landlord: "Grace Wanjiku", landlordInitials: "GW", landlordBg: "bg-teal-500",
    rent: "RWF 580,000", startDate: "1 Mar 2025", endDate: "28 Feb 2026",
    status: "ended", leaseRef: "HL-TEN-2025-0118", leaseType: "12-month fixed",
    depositPaid: "RWF 1,160,000", depositStatus: "refunded",
    payments: [
      { month: "Feb 2026", amount: "RWF 580,000", status: "paid" },
      { month: "Jan 2026", amount: "RWF 580,000", status: "paid" },
      { month: "Dec 2025", amount: "RWF 580,000", status: "paid" },
    ],
    maintenance: [],
  },
  {
    id: 5, initials: "DM", avatarBg: "bg-green-600",
    tenantName: "David Mugisha", tenantEmail: "david@email.com", tenantPhone: "+250 788 567 890",
    property: "2 Bed Apartment - Remera", location: "Remera, Kigali",
    landlord: "Alice Uwase", landlordInitials: "AU", landlordBg: "bg-purple-500",
    rent: "RWF 280,000", startDate: "1 Aug 2025", endDate: "31 Jan 2026",
    status: "terminated", terminationReason: "Repeated late payments",
    leaseRef: "HL-TEN-2025-0132", leaseType: "6-month fixed",
    depositPaid: "RWF 560,000", depositStatus: "withheld",
    payments: [
      { month: "Jan 2026", amount: "RWF 280,000", status: "late" },
      { month: "Dec 2025", amount: "RWF 280,000", status: "late" },
      { month: "Nov 2025", amount: "RWF 280,000", status: "paid" },
    ],
    maintenance: [],
  },
  {
    id: 6, initials: "NK", avatarBg: "bg-teal-500",
    tenantName: "Nadia Kamali", tenantEmail: "nadia@email.com", tenantPhone: "+250 788 890 123",
    property: "Modern 3 Bed - Kacyiru", location: "Kacyiru, Kigali",
    landlord: "Jean Baptiste", landlordInitials: "JB", landlordBg: "bg-blue-600",
    rent: "RWF 750,000", startDate: "1 Sep 2024", endDate: "31 Aug 2026",
    status: "active", leaseRef: "HL-TEN-2024-0089", leaseType: "24-month fixed",
    depositPaid: "RWF 1,500,000", depositStatus: "held",
    nextPaymentDue: "1 Jun 2026", daysRemaining: 107,
    payments: [
      { month: "May 2026", amount: "RWF 750,000", status: "paid" },
      { month: "Apr 2026", amount: "RWF 750,000", status: "paid" },
      { month: "Mar 2026", amount: "RWF 750,000", status: "paid" },
    ],
    maintenance: [
      { title: "Geyser replacement", date: "10 Jan 2026", status: "resolved" },
    ],
  },
  {
    id: 7, initials: "RM", avatarBg: "bg-gray-400",
    tenantName: "Robert Mugabo", tenantEmail: "robert@email.com", tenantPhone: "+250 788 678 901",
    property: "Office Space - CBD", location: "CBD, Kigali",
    landlord: "Jean Baptiste", landlordInitials: "JB", landlordBg: "bg-blue-600",
    rent: "RWF 2,500,000", startDate: "1 Feb 2025", endDate: "31 Jan 2027",
    status: "active", leaseRef: "HL-TEN-2025-0109", leaseType: "24-month fixed",
    depositPaid: "RWF 5,000,000", depositStatus: "held",
    nextPaymentDue: "1 Jun 2026", daysRemaining: 245,
    payments: [
      { month: "May 2026", amount: "RWF 2,500,000", status: "paid" },
      { month: "Apr 2026", amount: "RWF 2,500,000", status: "paid" },
      { month: "Mar 2026", amount: "RWF 2,500,000", status: "paid" },
    ],
    maintenance: [],
  },
  {
    id: 8, initials: "SN", avatarBg: "bg-purple-400",
    tenantName: "Sarah Nakato", tenantEmail: "sarah@email.com", tenantPhone: "+250 788 789 012",
    property: "Family House - Gisozi", location: "Gisozi, Kigali",
    landlord: "Sarah Nakato", landlordInitials: "SN2", landlordBg: "bg-amber-500",
    rent: "RWF 900,000", startDate: "1 Jun 2024", endDate: "31 May 2025",
    status: "ended", leaseRef: "HL-TEN-2024-0062", leaseType: "12-month fixed",
    depositPaid: "RWF 1,800,000", depositStatus: "refunded",
    payments: [
      { month: "May 2025", amount: "RWF 900,000", status: "paid" },
      { month: "Apr 2025", amount: "RWF 900,000", status: "paid" },
      { month: "Mar 2025", amount: "RWF 900,000", status: "paid" },
    ],
    maintenance: [
      { title: "Roof leak", date: "Nov 2024", status: "resolved" },
    ],
  },
];

// ─── Status helpers ─────────────────────────────────────────────────────────

const STATUS_MAP: Record<TenancyStatus, { label: string; cls: string; dot: string }> = {
  active:      { label: "Active",      cls: "bg-green-100 text-green-700",  dot: "bg-green-500" },
  ended:       { label: "Ended",       cls: "bg-gray-100 text-gray-500",    dot: "bg-gray-400"  },
  terminated:  { label: "Terminated",  cls: "bg-red-100 text-red-600",      dot: "bg-red-500"   },
};

function StatusBadge({ status }: { status: TenancyStatus }) {
  const s = STATUS_MAP[status];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${s.cls}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot} shrink-0`} />
      {s.label}
    </span>
  );
}

const PAY_STATUS: Record<string, { cls: string; label: string }> = {
  paid:    { cls: "bg-green-100 text-green-700", label: "Paid" },
  late:    { cls: "bg-amber-100 text-amber-700", label: "Late" },
  pending: { cls: "bg-gray-100 text-gray-500",   label: "Pending" },
};

function Av({ initials, bg, size = "sm" }: { initials: string; bg: string; size?: "sm" | "lg" }) {
  const sz = size === "lg" ? "h-12 w-12 text-sm" : "h-9 w-9 text-xs";
  return (
    <div className={`${sz} ${bg} rounded-full flex items-center justify-center text-white font-bold shrink-0`}>
      {initials}
    </div>
  );
}

// ─── Detail Panel ────────────────────────────────────────────────────────────

function DetailPanel({ tenancy, onClose }: { tenancy: Tenancy; onClose: () => void }) {
  const [notes, setNotes] = useState("");
  const [noteSaved, setNoteSaved] = useState(false);

  const paidCount = tenancy.payments.filter((p) => p.status === "paid").length;
  const lateCount = tenancy.payments.filter((p) => p.status === "late").length;

  return (
    <>
      <div className="fixed inset-0 z-20" style={{ backgroundColor: "rgba(0,0,0,0.3)" }} onClick={onClose} />
      <div className="fixed right-0 top-0 h-screen w-[420px] bg-white shadow-2xl z-30 flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-gray-100 flex items-start justify-between shrink-0" style={{ backgroundColor: "#1e2a4a" }}>
          <div>
            <h2 className="text-base font-bold text-white">Tenancy Details</h2>
            <p className="text-xs text-white/60 mt-0.5">{tenancy.leaseRef}</p>
          </div>
          <div className="flex items-center gap-2">
            <StatusBadge status={tenancy.status} />
            <button onClick={onClose} className="ml-2 text-white/60 hover:text-white">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Tenant & Property */}
          <div className="px-5 py-4 border-b border-gray-100">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Tenant</p>
            <div className="flex items-center gap-3">
              <Av initials={tenancy.initials} bg={tenancy.avatarBg} size="lg" />
              <div>
                <p className="font-bold text-gray-900">{tenancy.tenantName}</p>
                <p className="text-sm text-gray-500">{tenancy.tenantEmail}</p>
                <p className="text-sm text-gray-500">{tenancy.tenantPhone}</p>
              </div>
            </div>
          </div>

          <div className="px-5 py-4 border-b border-gray-100">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Property</p>
            <p className="font-semibold text-gray-900">{tenancy.property}</p>
            <p className="text-sm text-gray-500 mt-0.5">{tenancy.location}</p>
            <div className="flex items-center gap-2 mt-2">
              <Av initials={tenancy.landlordInitials} bg={tenancy.landlordBg} size="sm" />
              <div>
                <p className="text-sm font-semibold text-gray-700">{tenancy.landlord}</p>
                <p className="text-xs text-gray-400">Landlord ✅</p>
              </div>
            </div>
          </div>

          {/* Lease details */}
          <div className="px-5 py-4 border-b border-gray-100">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Lease Details</p>
            <div className="space-y-2">
              {[
                ["Lease Type",    tenancy.leaseType],
                ["Start Date",    tenancy.startDate],
                ["End Date",      tenancy.endDate],
                ["Monthly Rent",  tenancy.rent],
                ["Deposit Paid",  tenancy.depositPaid],
                ["Deposit Status", tenancy.depositStatus.charAt(0).toUpperCase() + tenancy.depositStatus.slice(1)],
              ].map(([label, val]) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{label}</span>
                  <span className={`text-sm font-semibold ${
                    label === "Deposit Status"
                      ? tenancy.depositStatus === "held" ? "text-blue-600"
                      : tenancy.depositStatus === "refunded" ? "text-green-600"
                      : "text-red-600"
                      : "text-gray-800"
                  }`}>{val}</span>
                </div>
              ))}
            </div>
            {tenancy.daysRemaining !== undefined && (
              <div className="mt-3 bg-blue-50 border border-blue-100 rounded-lg px-3 py-2">
                <p className="text-xs text-blue-700 font-semibold">{tenancy.daysRemaining} days remaining on lease</p>
                {tenancy.nextPaymentDue && <p className="text-xs text-blue-600 mt-0.5">Next payment due: {tenancy.nextPaymentDue}</p>}
              </div>
            )}
            {tenancy.terminationReason && (
              <div className="mt-3 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                <p className="text-xs font-semibold text-red-700">Termination Reason</p>
                <p className="text-xs text-red-600 mt-0.5">{tenancy.terminationReason}</p>
              </div>
            )}
          </div>

          {/* Payment history */}
          <div className="px-5 py-4 border-b border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Payment History</p>
              <div className="flex gap-3 text-xs">
                <span className="text-green-600 font-semibold">{paidCount} paid</span>
                {lateCount > 0 && <span className="text-amber-600 font-semibold">{lateCount} late</span>}
              </div>
            </div>
            <div className="space-y-2">
              {tenancy.payments.map((p, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{p.month}</p>
                    <p className="text-xs text-gray-400">{p.amount}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${PAY_STATUS[p.status].cls}`}>
                    {PAY_STATUS[p.status].label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Maintenance */}
          {tenancy.maintenance.length > 0 && (
            <div className="px-5 py-4 border-b border-gray-100">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Maintenance</p>
              <div className="space-y-2">
                {tenancy.maintenance.map((m, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{m.title}</p>
                      <p className="text-xs text-gray-400">{m.date}</p>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                      m.status === "resolved" ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
                    }`}>{m.status === "resolved" ? "Resolved" : "Open"}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Admin notes */}
          <div className="px-5 py-4 border-b border-gray-100">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Admin Notes</p>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3}
              placeholder="Internal admin notes..."
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none" />
            <button onClick={() => { setNoteSaved(true); setTimeout(() => setNoteSaved(false), 2000); }}
              className="mt-2 px-4 py-1.5 bg-indigo-600 text-white text-xs font-semibold rounded-lg hover:bg-indigo-700">
              {noteSaved ? "Saved ✓" : "Save Note"}
            </button>
          </div>

          {/* Link */}
          <div className="px-5 py-4">
            <a href={`/landlord/tenancies/${tenancy.id}`}
              className="flex items-center justify-center gap-2 w-full py-2.5 border-2 border-purple-200 text-purple-700 font-semibold text-sm rounded-xl hover:bg-purple-50 transition-colors">
              View Full Details →
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-gray-100 grid grid-cols-3 gap-2 shrink-0">
          <button className="py-2 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg">👤 Tenant</button>
          <button className="py-2 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg">🏠 Property</button>
          <button className="py-2 text-xs font-semibold text-red-600 bg-red-100 hover:bg-red-200 rounded-lg">🗑️ Delete</button>
        </div>
      </div>
    </>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

const MENU_ITEMS = [
  { icon: "👁", label: "View Full Details" },
  { icon: "👤", label: "View Tenant Profile" },
  { icon: "🏠", label: "View Property" },
  { icon: "💬", label: "Message Tenant" },
  { icon: "💬", label: "Message Landlord" },
  { icon: "🗑️", label: "Delete Record", danger: true },
];

export default function TenanciesPage() {
  const [activeTab, setActiveTab] = useState<"all" | TenancyStatus>("all");
  const [search, setSearch] = useState("");
  const [viewTenancy, setViewTenancy] = useState<Tenancy | null>(null);
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  }

  const filtered = INITIAL_TENANCIES.filter((t) => {
    if (activeTab !== "all" && t.status !== activeTab) return false;
    if (search && !`${t.tenantName} ${t.tenantEmail} ${t.property} ${t.landlord}`.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const stats = {
    total:      INITIAL_TENANCIES.length,
    active:     INITIAL_TENANCIES.filter((t) => t.status === "active").length,
    ended:      INITIAL_TENANCIES.filter((t) => t.status === "ended").length,
    terminated: INITIAL_TENANCIES.filter((t) => t.status === "terminated").length,
  };

  const TABS = [
    { key: "all" as const,         label: "All",        count: stats.total },
    { key: "active" as const,      label: "Active",     count: stats.active },
    { key: "ended" as const,       label: "Ended",      count: stats.ended },
    { key: "terminated" as const,  label: "Terminated", count: stats.terminated },
  ];

  return (
    <div className="p-6 space-y-6 min-h-screen" style={{ backgroundColor: "#f8fafc" }}>
      {/* Toast */}
      {toast && (
        <div className="fixed top-5 right-5 z-[100] px-5 py-3 rounded-xl text-white text-sm font-semibold shadow-xl bg-green-600">
          {toast}
        </div>
      )}

      {/* Three-dot backdrop */}
      {openMenuId !== null && (
        <div className="fixed inset-0 z-20" onClick={() => setOpenMenuId(null)} />
      )}

      {/* Side panel */}
      {viewTenancy && <DetailPanel tenancy={viewTenancy} onClose={() => setViewTenancy(null)} />}

      {/* ── Top bar ── */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tenancies Management</h1>
          <p className="text-sm text-gray-500 mt-1">Manage and monitor all active and past tenancy agreements</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-semibold text-gray-600 bg-white hover:bg-gray-50 shadow-sm">
            Export CSV
          </button>
          <button className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-purple-600 hover:bg-purple-700 shadow-sm">
            View Reports
          </button>
        </div>
      </div>

      {/* ── Stats ── */}
      <div className="grid grid-cols-4 gap-4">
        {[
          {
            label: "Total Tenancies", value: stats.total, note: "All time",
            iconBg: "bg-blue-100", iconColor: "text-blue-600",
            icon: "M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z",
          },
          {
            label: "Active", value: stats.active, note: "Currently renting",
            iconBg: "bg-green-100", iconColor: "text-green-600",
            icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
          },
          {
            label: "Ended", value: stats.ended, note: "Lease term completed",
            iconBg: "bg-gray-100", iconColor: "text-gray-500",
            icon: "M5 13l4 4L19 7",
          },
          {
            label: "Terminated", value: stats.terminated, note: "Early termination",
            iconBg: "bg-red-100", iconColor: "text-red-500",
            icon: "M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z",
          },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <div className="flex items-start justify-between mb-3">
              <div className={`h-9 w-9 ${s.iconBg} rounded-xl flex items-center justify-center`}>
                <svg className={`h-5 w-5 ${s.iconColor}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d={s.icon} />
                </svg>
              </div>
            </div>
            <p className="text-2xl font-extrabold text-gray-900">{s.value}</p>
            <p className="text-xs font-semibold text-gray-700 mt-0.5">{s.label}</p>
            <p className="text-xs text-gray-400 mt-1">{s.note}</p>
          </div>
        ))}
      </div>

      {/* ── Search ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by tenant, property or landlord..."
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
      </div>

      {/* ── Tabs ── */}
      <div className="flex gap-0 border-b border-gray-200">
        {TABS.map((t) => (
          <button key={t.key} onClick={() => setActiveTab(t.key)}
            className={`px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors border-b-2 -mb-px ${
              activeTab === t.key
                ? "border-purple-600 text-purple-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}>
            {t.label} <span className="ml-1 text-xs opacity-70">({t.count})</span>
          </button>
        ))}
      </div>

      {/* ── Table ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px]">
            <thead>
              <tr className="border-b border-gray-100" style={{ backgroundColor: "#f8fafc" }}>
                {["Tenant", "Property", "Landlord", "Rent", "Start", "End", "Status", "Actions"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((t) => (
                <tr key={t.id} className="hover:bg-gray-50 transition-colors">
                  {/* Tenant */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <Av initials={t.initials} bg={t.avatarBg} />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-gray-900 truncate">{t.tenantName}</p>
                        <p className="text-xs text-gray-400 truncate">{t.tenantEmail}</p>
                      </div>
                    </div>
                  </td>

                  {/* Property */}
                  <td className="px-4 py-3">
                    <p className="text-sm font-semibold text-gray-800 truncate max-w-[160px]">{t.property}</p>
                    <p className="text-xs text-gray-400">{t.location}</p>
                  </td>

                  {/* Landlord */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Av initials={t.landlordInitials} bg={t.landlordBg} />
                      <p className="text-sm font-semibold text-gray-700 truncate">{t.landlord}</p>
                    </div>
                  </td>

                  {/* Rent */}
                  <td className="px-4 py-3 whitespace-nowrap">
                    <p className="text-sm font-bold text-gray-800">{t.rent}</p>
                    <p className="text-xs text-gray-400">/month</p>
                  </td>

                  {/* Start */}
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">{t.startDate}</td>

                  {/* End */}
                  <td className="px-4 py-3 whitespace-nowrap">
                    <p className="text-sm text-gray-600">{t.endDate}</p>
                    {t.daysRemaining !== undefined && (
                      <p className="text-xs text-blue-600 font-semibold">{t.daysRemaining}d left</p>
                    )}
                  </td>

                  {/* Status */}
                  <td className="px-4 py-3">
                    <StatusBadge status={t.status} />
                    {t.terminationReason && (
                      <p className="text-xs text-red-500 mt-0.5 max-w-[120px] truncate">{t.terminationReason}</p>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <button onClick={() => setViewTenancy(t)}
                        className="px-2.5 py-1.5 text-xs font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors">
                        👁 View
                      </button>
                      <div className="relative">
                        <button onClick={() => setOpenMenuId(openMenuId === t.id ? null : t.id)}
                          className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg z-30 relative">
                          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                            <circle cx="12" cy="5"  r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="12" cy="19" r="1.5" />
                          </svg>
                        </button>
                        {openMenuId === t.id && (
                          <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-100 rounded-xl shadow-xl z-30 py-1">
                            {MENU_ITEMS.map((item) => (
                              <button key={item.label}
                                onClick={() => {
                                  if (item.label === "View Full Details") setViewTenancy(t);
                                  setOpenMenuId(null);
                                  showToast(item.label);
                                }}
                                className={`w-full flex items-center gap-2.5 px-4 py-2 text-sm hover:bg-gray-50 ${item.danger ? "text-red-600" : "text-gray-700"}`}>
                                <span>{item.icon}</span>{item.label}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
          <p className="text-sm text-gray-500">Showing {filtered.length} of {INITIAL_TENANCIES.length} tenancies</p>
          <div className="flex items-center gap-1">
            <button className="px-2.5 py-1 border border-gray-200 rounded-lg text-sm text-gray-500 hover:bg-gray-50">←</button>
            <button className="px-2.5 py-1 border border-indigo-600 bg-indigo-600 rounded-lg text-sm font-semibold text-white">1</button>
            <button className="px-2.5 py-1 border border-gray-200 rounded-lg text-sm text-gray-500 hover:bg-gray-50">→</button>
          </div>
        </div>
      </div>
    </div>
  );
}
