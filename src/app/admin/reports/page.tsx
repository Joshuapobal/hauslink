"use client";
import { useState } from "react";

type ReportStatus = "pending" | "under_review" | "resolved" | "dismissed";
type Priority = "high" | "medium" | "low";
type TabKey = "all" | "pending" | "under_review" | "resolved";

interface Report {
  id: string; type: string; description: string;
  reporter: string; priority: Priority;
  status: ReportStatus; date: string;
  resolution?: string;
}

const INITIAL_REPORTS: Report[] = [
  { id: "RPT-001", type: "Fake Listing",          description: "Studio listing - photos do not match",     reporter: "David Mugisha",  priority: "high",   status: "pending",      date: "14 May 2026" },
  { id: "RPT-002", type: "Harassment",             description: "Abusive messages from landlord",           reporter: "Grace Uwimana",  priority: "medium", status: "pending",      date: "13 May 2026" },
  { id: "RPT-003", type: "Payment Scam",           description: "Asked to pay outside platform",            reporter: "Alice Uwase",    priority: "high",   status: "under_review", date: "12 May 2026" },
  { id: "RPT-004", type: "Fake Documents",         description: "Altered National ID submitted",            reporter: "Admin System",   priority: "high",   status: "pending",      date: "11 May 2026" },
  { id: "RPT-005", type: "Wrong Information",      description: "Listing photos misleading",                reporter: "Nadia Kamali",   priority: "medium", status: "resolved",     date: "10 May 2026", resolution: "Listing removed" },
  { id: "RPT-006", type: "Inappropriate Content",  description: "Offensive language in messages",           reporter: "Sarah Nakato",   priority: "low",    status: "dismissed",    date: "9 May 2026",  resolution: "False alarm" },
  { id: "RPT-007", type: "Duplicate Listing",      description: "Same property listed twice",               reporter: "Admin System",   priority: "low",    status: "resolved",     date: "8 May 2026",  resolution: "Duplicate removed" },
  { id: "RPT-008", type: "Overcharging",           description: "Hidden fees added to rent amount",         reporter: "Joshua Heri",    priority: "medium", status: "pending",      date: "7 May 2026" },
];

const PRIORITY_MAP: Record<Priority, { label: string; dot: string; text: string }> = {
  high:   { label: "🔴 High",   dot: "bg-red-500",    text: "text-red-600" },
  medium: { label: "🟠 Medium", dot: "bg-amber-400",  text: "text-amber-600" },
  low:    { label: "🟢 Low",    dot: "bg-green-400",  text: "text-green-600" },
};

const STATUS_MAP: Record<ReportStatus, { label: string; cls: string; icon: string }> = {
  pending:      { label: "Pending",      cls: "bg-amber-100 text-amber-700",  icon: "⏳" },
  under_review: { label: "Under Review", cls: "bg-blue-100 text-blue-700",    icon: "👁" },
  resolved:     { label: "Resolved",     cls: "bg-green-100 text-green-700",  icon: "✅" },
  dismissed:    { label: "Dismissed",    cls: "bg-gray-100 text-gray-500",    icon: "❌" },
};

const TABS: { key: TabKey; label: string; count: number }[] = [
  { key: "all", label: "All", count: 34 },
  { key: "pending", label: "Pending", count: 7 },
  { key: "under_review", label: "Under Review", count: 3 },
  { key: "resolved", label: "Resolved", count: 24 },
];

// ─── Resolve Modal ───────────────────────────────────────────────────────────

function ResolveModal({ report, onClose, onResolve }: {
  report: Report; onClose: () => void; onResolve: (id: string, resolution: string) => void;
}) {
  const [action, setAction] = useState("");
  const [note, setNote] = useState("");
  const [notify, setNotify] = useState(true);
  const [loading, setLoading] = useState(false);

  function handleSubmit() {
    if (!action) return;
    setLoading(true);
    setTimeout(() => { onResolve(report.id, action); onClose(); }, 1000);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        <div className="p-5 border-b border-gray-100 flex items-center gap-3">
          <div className="h-10 w-10 bg-green-100 rounded-full flex items-center justify-center text-xl">✅</div>
          <div>
            <p className="font-bold text-gray-900">Resolve This Report</p>
            <p className="text-xs text-gray-500">#{report.id} — {report.type}</p>
          </div>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1.5">Action Taken *</label>
            <select value={action} onChange={(e) => setAction(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-green-400">
              <option value="">Select action</option>
              <option>Warning sent to user</option>
              <option>Listing removed</option>
              <option>Account suspended</option>
              <option>No action - false alarm</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1.5">Resolution Note</label>
            <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3}
              placeholder="Describe what action was taken..."
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 resize-none" />
          </div>
          <label className="flex items-center gap-2.5 cursor-pointer">
            <button onClick={() => setNotify((v) => !v)}
              className={`h-5 w-9 rounded-full transition-colors relative ${notify ? "bg-green-500" : "bg-gray-300"}`}>
              <span className={`absolute top-0.5 h-4 w-4 bg-white rounded-full shadow transition-transform ${notify ? "translate-x-4" : "translate-x-0.5"}`} />
            </button>
            <span className="text-sm text-gray-700">Notify reporter by email</span>
          </label>
        </div>
        <div className="p-5 border-t border-gray-100 flex gap-3">
          <button onClick={onClose} className="flex-1 py-2 border border-gray-200 rounded-lg text-sm font-semibold text-gray-600 hover:bg-gray-50">Cancel</button>
          <button onClick={handleSubmit} disabled={!action || loading}
            className="flex-1 py-2 rounded-lg text-sm font-semibold text-white bg-green-600 hover:bg-green-700 disabled:opacity-40 transition-colors">
            {loading ? "Saving…" : "Mark as Resolved"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Dismiss Modal ───────────────────────────────────────────────────────────

function DismissModal({ report, onClose, onDismiss }: {
  report: Report; onClose: () => void; onDismiss: (id: string) => void;
}) {
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm">
        <div className="p-5 border-b border-gray-100 flex items-center gap-3">
          <div className="h-10 w-10 bg-gray-100 rounded-full flex items-center justify-center text-xl">✕</div>
          <div>
            <p className="font-bold text-gray-900">Dismiss as False Alarm?</p>
            <p className="text-xs text-gray-500">#{report.id}</p>
          </div>
        </div>
        <div className="p-5 space-y-3">
          <p className="text-sm text-gray-600">This report will be marked as dismissed with no action taken.</p>
          <textarea value={reason} onChange={(e) => setReason(e.target.value)} rows={3}
            placeholder="Reason for dismissal..."
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-400 resize-none" />
        </div>
        <div className="p-5 border-t border-gray-100 flex gap-3">
          <button onClick={onClose} className="flex-1 py-2 border border-gray-200 rounded-lg text-sm font-semibold text-gray-600 hover:bg-gray-50">Cancel</button>
          <button onClick={() => { setLoading(true); setTimeout(() => { onDismiss(report.id); onClose(); }, 800); }}
            disabled={loading}
            className="flex-1 py-2 rounded-lg text-sm font-semibold text-white bg-gray-600 hover:bg-gray-700 disabled:opacity-40">
            {loading ? "Dismissing…" : "Dismiss"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function ReportsPage() {
  const [reports, setReports] = useState<Report[]>(INITIAL_REPORTS);
  const [activeTab, setActiveTab] = useState<TabKey>("all");
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [resolveReport, setResolveReport] = useState<Report | null>(null);
  const [dismissReport, setDismissReport] = useState<Report | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  }

  function handleResolve(id: string, resolution: string) {
    setReports((prev) => prev.map((r) => r.id === id ? { ...r, status: "resolved", resolution } : r));
    showToast("Report resolved ✅");
  }

  function handleDismiss(id: string) {
    setReports((prev) => prev.map((r) => r.id === id ? { ...r, status: "dismissed", resolution: "False alarm" } : r));
    showToast("Report dismissed");
  }

  const filtered = reports.filter((r) => {
    if (activeTab !== "all" && r.status !== activeTab) return false;
    if (search && !`${r.id} ${r.type} ${r.description} ${r.reporter}`.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="p-6 space-y-5 min-h-screen" style={{ backgroundColor: "#f8fafc" }}>
      {toast && (
        <div className="fixed top-5 right-5 z-[100] px-5 py-3 rounded-xl text-white text-sm font-semibold shadow-xl bg-green-600">{toast}</div>
      )}
      {resolveReport && <ResolveModal report={resolveReport} onClose={() => setResolveReport(null)} onResolve={handleResolve} />}
      {dismissReport && <DismissModal report={dismissReport} onClose={() => setDismissReport(null)} onDismiss={handleDismiss} />}

      {/* Top bar */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports &amp; Flags</h1>
          <p className="text-sm text-gray-500 mt-1">Review user reports requiring admin action</p>
        </div>
        <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-semibold text-gray-600 bg-white hover:bg-gray-50 shadow-sm">Export All</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Reports",  value: "34", note: "All time",           iconBg: "bg-red-100",   iconColor: "text-red-500",   icon: "M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" },
          { label: "Pending",        value: "7",  note: "Awaiting review",    iconBg: "bg-amber-100", iconColor: "text-amber-500", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
          { label: "Resolved",       value: "24", note: "Actions taken",      iconBg: "bg-green-100", iconColor: "text-green-600", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
          { label: "False Alarms",   value: "3",  note: "Dismissed",          iconBg: "bg-gray-100",  iconColor: "text-gray-500",  icon: "M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <div className={`h-9 w-9 ${s.iconBg} rounded-xl flex items-center justify-center mb-3`}>
              <svg className={`h-5 w-5 ${s.iconColor}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d={s.icon} />
              </svg>
            </div>
            <p className="text-2xl font-extrabold text-gray-900">{s.value}</p>
            <p className="text-xs font-semibold text-gray-700 mt-0.5">{s.label}</p>
            <p className="text-xs text-gray-400 mt-0.5">{s.note}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-wrap gap-3">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search reports..."
          className="flex-1 min-w-[200px] border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400" />
        {[
          { val: typeFilter,     set: setTypeFilter,     opts: ["All Types", "Fake Listing", "Fraud", "Harassment", "Fake Documents", "Payment Scam", "Other"] },
          { val: statusFilter,   set: setStatusFilter,   opts: ["All Status", "Pending", "Under Review", "Resolved", "Dismissed"] },
          { val: priorityFilter, set: setPriorityFilter, opts: ["All Priority", "High", "Medium", "Low"] },
        ].map((f, i) => (
          <select key={i} value={f.val} onChange={(e) => f.set(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400">
            {f.opts.map((o) => <option key={o}>{o}</option>)}
          </select>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        {TABS.map((t) => (
          <button key={t.key} onClick={() => setActiveTab(t.key)}
            className={`px-4 py-2.5 text-sm font-semibold border-b-2 -mb-px transition-colors ${
              activeTab === t.key ? "border-purple-600 text-purple-600" : "border-transparent text-gray-500 hover:text-gray-700"
            }`}>
            {t.label} <span className="ml-1 text-xs opacity-70">({t.count})</span>
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                {["Report ID", "Type", "Description", "Reporter", "Priority", "Status", "Date", "Actions"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((r) => {
                const st = STATUS_MAP[r.status];
                const pr = PRIORITY_MAP[r.priority];
                const isActive = r.status === "pending" || r.status === "under_review";
                return (
                  <tr key={r.id} className={`hover:bg-gray-50 transition-colors ${r.status === "resolved" ? "opacity-80" : ""}`}>
                    <td className="px-4 py-3 text-xs font-bold text-gray-500">#{r.id}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-gray-800 whitespace-nowrap">{r.type}</td>
                    <td className="px-4 py-3 text-sm text-gray-600 max-w-[220px]">
                      <p className="truncate">{r.description}</p>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap">{r.reporter}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className={`text-xs font-semibold ${pr.text}`}>{pr.label}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${st.cls}`}>
                        {st.icon} {st.label}
                      </span>
                      {r.resolution && <p className="text-xs text-gray-400 mt-0.5">{r.resolution}</p>}
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-500 whitespace-nowrap">{r.date}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1.5">
                        <button onClick={() => isActive ? setResolveReport(r) : undefined}
                          className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                            isActive ? "bg-green-100 text-green-700 hover:bg-green-200" : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                          }`}>
                          👁 {isActive ? "Review" : "View"}
                        </button>
                        {isActive && (
                          <button onClick={() => setDismissReport(r)}
                            className="px-2.5 py-1.5 text-xs font-semibold bg-gray-100 text-gray-600 hover:bg-gray-200 rounded-lg transition-colors">
                            ❌ Dismiss
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
          <p className="text-sm text-gray-500">Showing 1–{filtered.length} of 34 reports</p>
          <div className="flex gap-1">
            {[1, 2, 3, 4].map((p) => (
              <button key={p} className={`px-2.5 py-1 border rounded-lg text-sm font-semibold ${p === 1 ? "border-indigo-600 bg-indigo-600 text-white" : "border-gray-200 text-gray-500 hover:bg-gray-50"}`}>{p}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Analytics */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="text-base font-bold text-gray-900 mb-6">Reports Summary</h3>
        <div className="grid grid-cols-4 gap-8">
          <div>
            <p className="text-sm font-semibold text-gray-700 mb-3">By Type</p>
            <div className="space-y-2">
              {[["Fake Listing","35%","bg-red-400"],["Harassment","24%","bg-orange-400"],["Fraud","21%","bg-amber-400"],["Documents","12%","bg-blue-400"],["Other","8%","bg-gray-300"]].map(([l,p,c]) => (
                <div key={l} className="flex items-center gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between text-xs mb-0.5">
                      <span className="text-gray-600">{l}</span>
                      <span className="font-bold text-gray-700">{p}</span>
                    </div>
                    <div className="h-1.5 bg-gray-100 rounded-full"><div className={`h-full ${c} rounded-full`} style={{ width: p }} /></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-700 mb-3">By Priority</p>
            <div className="space-y-3">
              {[["High","41%","bg-red-500"],["Medium","35%","bg-amber-400"],["Low","24%","bg-green-400"]].map(([l,p,c]) => (
                <div key={l}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-600">{l}</span>
                    <span className="font-bold text-gray-700">{p}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full"><div className={`h-full ${c} rounded-full`} style={{ width: p }} /></div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-700 mb-3">Resolution Time</p>
            <div className="flex flex-col items-center justify-center h-20 bg-green-50 rounded-2xl">
              <p className="text-3xl font-extrabold text-green-700">1.8</p>
              <p className="text-xs text-green-600 font-semibold">days average</p>
            </div>
            <p className="text-xs text-gray-400 text-center mt-2">Across resolved reports</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-700 mb-3">Month Comparison</p>
            <div className="flex items-end gap-4 justify-center" style={{ height: 80 }}>
              {[{ l: "Last", h: 80 }, { l: "This", h: 100, current: true }].map((b) => (
                <div key={b.l} className="flex flex-col items-center gap-1 flex-1">
                  <div className="w-full rounded-t-lg" style={{ height: `${b.h}%`, backgroundColor: b.current ? "#4f46e5" : "#c7d2fe" }} />
                  <span className="text-xs text-gray-500">{b.l}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-amber-600 font-semibold text-center mt-2">+3 reports this month</p>
          </div>
        </div>
      </div>
    </div>
  );
}
