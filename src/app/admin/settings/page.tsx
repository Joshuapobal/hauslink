"use client";
import { useState } from "react";

type SettingsTab = "general" | "pricing" | "notifications" | "security" | "audit";

// ─── Toggle ──────────────────────────────────────────────────────────────────

function Toggle({ on, onChange }: { on: boolean; onChange: () => void }) {
  return (
    <button onClick={onChange}
      className={`h-5 w-9 rounded-full transition-colors relative shrink-0 ${on ? "bg-green-500" : "bg-gray-300"}`}>
      <span className={`absolute top-0.5 h-4 w-4 bg-white rounded-full shadow transition-transform ${on ? "translate-x-4" : "translate-x-0.5"}`} />
    </button>
  );
}

function ToggleRow({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
      <span className="text-sm text-gray-700">{label}</span>
      <Toggle on={checked} onChange={onChange} />
    </div>
  );
}

// ─── Audit Log ───────────────────────────────────────────────────────────────

const AUDIT_ROWS = [
  { dot: "bg-green-500", admin: "Joshua Heri",          action: "Approved listing: Kacyiru Apartment",         date: "15 May 2026", time: "14:23" },
  { dot: "bg-blue-500",  admin: "Jocelyne IRAGUHA",     action: "Verified user: Patrick Habimana",             date: "15 May 2026", time: "13:45" },
  { dot: "bg-red-500",   admin: "Joshua Heri",          action: "Suspended account: Robert Mugabo",            date: "15 May 2026", time: "11:30" },
  { dot: "bg-amber-400", admin: "Fabrice ISHIMWE",      action: "Updated platform settings",                   date: "14 May 2026", time: "16:22" },
  { dot: "bg-green-500", admin: "Joshua Heri",          action: "Rejected duplicate listing: CBD Office",      date: "14 May 2026", time: "10:15" },
  { dot: "bg-purple-500",admin: "Marius Kevin IKUZWE",  action: "Exported finance report: May 2026",           date: "13 May 2026", time: "09:45" },
  { dot: "bg-blue-500",  admin: "Jocelyne IRAGUHA",     action: "Resolved report: #RPT-005",                   date: "12 May 2026", time: "15:30" },
  { dot: "bg-green-500", admin: "Joshua Heri",          action: "Updated pricing: Featured listing fee",       date: "11 May 2026", time: "14:00" },
  { dot: "bg-amber-400", admin: "Fabrice ISHIMWE",      action: "Added admin: Jocelyne IRAGUHA",               date: "10 May 2026", time: "11:20" },
  { dot: "bg-green-500", admin: "Joshua Heri",          action: "Approved listing: Penthouse Kiyovu",          date: "9 May 2026",  time: "10:05" },
];

// ─── Page ────────────────────────────────────────────────────────────────────

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("general");
  const [dirty, setDirty] = useState(false);
  const [toast, setToast] = useState(false);
  const [auditFilter, setAuditFilter] = useState("All Actions");

  function markDirty() { setDirty(true); }
  function handleSave() {
    setDirty(false);
    setToast(true);
    setTimeout(() => setToast(false), 3000);
  }

  // General
  const [platformName, setPlatformName] = useState("HausLink");
  const [supportEmail, setSupportEmail] = useState("support@hauslink.com");
  const [supportWA, setSupportWA] = useState("788 347 887");
  const [platformLive, setPlatformLive] = useState(true);
  const [allowReg, setAllowReg] = useState(true);
  const [requireApproval, setRequireApproval] = useState(true);
  const [maintenance, setMaintenance] = useState(false);

  // Pricing
  const [tenantPlan, setTenantPlan] = useState("5000");
  const [landlordFee, setLandlordFee] = useState("10000");
  const [txFee, setTxFee] = useState("2");
  const [featuredMonthly, setFeaturedMonthly] = useState("25000");
  const [featuredWeekly, setFeaturedWeekly] = useState("5000");

  // Notifications email
  const [nEmail, setNEmail] = useState({
    welcome: true, verify: true, payment: true, rent: true,
    application: true, maintenance: true, lease: true, dailySummary: true,
  });
  // Notifications WA
  const [nWA, setNWA] = useState({ payReminder: true, emergency: true, appApproval: false });

  // Security
  const [minPwd, setMinPwd] = useState("8");
  const [secToggles, setSecToggles] = useState({
    uppercase: true, numbers: true, special: false, twofa: true, blockFailed: true,
  });
  const [failedAttempts, setFailedAttempts] = useState("5");
  const [sessionTimeout, setSessionTimeout] = useState("24");

  const NAV: { key: SettingsTab; icon: string; label: string }[] = [
    { key: "general",       icon: "⚙️",  label: "General" },
    { key: "pricing",       icon: "💰",  label: "Pricing & Fees" },
    { key: "notifications", icon: "🔔",  label: "Notifications" },
    { key: "security",      icon: "🔒",  label: "Security" },
    { key: "audit",         icon: "📋",  label: "Audit Log" },
  ];

  function Field({ label, value, onChange, prefix }: { label: string; value: string; onChange: (v: string) => void; prefix?: string }) {
    return (
      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1.5">{label}</label>
        <div className={`flex items-center border border-gray-200 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-indigo-400 ${prefix ? "" : ""}`}>
          {prefix && <span className="px-3 py-2 bg-gray-50 text-sm text-gray-500 border-r border-gray-200 shrink-0">{prefix}</span>}
          <input value={value} onChange={(e) => { onChange(e.target.value); markDirty(); }}
            className="flex-1 px-3 py-2 text-sm text-black bg-white focus:outline-none" />
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 min-h-screen" style={{ backgroundColor: "#f8fafc" }}>
      {toast && (
        <div className="fixed top-5 right-5 z-[100] px-5 py-3 rounded-xl text-white text-sm font-semibold shadow-xl bg-green-600">
          Settings saved ✅
        </div>
      )}

      {/* Top bar */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Platform Settings</h1>
          <p className="text-sm text-gray-500 mt-1">Configure HausLink behaviour and preferences</p>
        </div>
        <button onClick={handleSave} disabled={!dirty}
          className="px-5 py-2 rounded-lg text-sm font-semibold text-white bg-purple-600 hover:bg-purple-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm">
          Save Changes
        </button>
      </div>

      {/* Layout */}
      <div className="flex gap-6">
        {/* Left nav */}
        <div className="w-48 shrink-0">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            {NAV.map((n) => (
              <button key={n.key} onClick={() => setActiveTab(n.key)}
                className={`w-full flex items-center gap-2.5 px-4 py-3 text-sm font-medium transition-colors text-left border-b border-gray-50 last:border-0 ${
                  activeTab === n.key ? "bg-purple-50 text-purple-700 font-semibold border-l-2 border-l-purple-600" : "text-gray-600 hover:bg-gray-50"
                }`}>
                <span>{n.icon}</span>
                <span>{n.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">

          {/* ── General ── */}
          {activeTab === "general" && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
              <h2 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-4">General Platform Settings</h2>
              <div className="grid grid-cols-2 gap-5">
                <Field label="Platform Name" value={platformName} onChange={setPlatformName} />
                <Field label="Support Email" value={supportEmail} onChange={setSupportEmail} />
                <Field label="Support WhatsApp" value={supportWA} onChange={setSupportWA} prefix="+250" />
              </div>
              <div className="border-t border-gray-100 pt-5">
                <p className="text-sm font-semibold text-gray-700 mb-3">Platform Toggles</p>
                <div className="divide-y divide-gray-50">
                  <ToggleRow label="Platform is Live" checked={platformLive} onChange={() => { setPlatformLive((v) => !v); markDirty(); }} />
                  <ToggleRow label="Allow new registrations" checked={allowReg} onChange={() => { setAllowReg((v) => !v); markDirty(); }} />
                  <ToggleRow label="Require listing approval before publishing" checked={requireApproval} onChange={() => { setRequireApproval((v) => !v); markDirty(); }} />
                  <ToggleRow label="Maintenance mode (disables public access)" checked={maintenance} onChange={() => { setMaintenance((v) => !v); markDirty(); }} />
                </div>
              </div>
            </div>
          )}

          {/* ── Pricing ── */}
          {activeTab === "pricing" && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
              <h2 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-4">Pricing Configuration</h2>
              <div className="grid grid-cols-2 gap-5">
                <Field label="Tenant Monthly Plan (RWF)" value={tenantPlan} onChange={setTenantPlan} />
                <Field label="Landlord Registration Fee (RWF)" value={landlordFee} onChange={setLandlordFee} />
                <div className="space-y-1.5">
                  <Field label="Transaction Fee (%)" value={txFee} onChange={setTxFee} />
                  <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                    <span className="text-amber-500 text-xs">⚠️</span>
                    <p className="text-xs text-amber-700">Affects all future transactions</p>
                  </div>
                </div>
                <Field label="Featured Listing Monthly (RWF)" value={featuredMonthly} onChange={setFeaturedMonthly} />
                <Field label="Featured Listing Weekly (RWF)" value={featuredWeekly} onChange={setFeaturedWeekly} />
              </div>
              <div className="pt-2">
                <button onClick={handleSave} className="px-5 py-2 bg-purple-600 text-white text-sm font-semibold rounded-lg hover:bg-purple-700 transition-colors">
                  Save Pricing
                </button>
              </div>
            </div>
          )}

          {/* ── Notifications ── */}
          {activeTab === "notifications" && (
            <div className="space-y-5">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h2 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-4 mb-4">Email Notifications</h2>
                <div className="divide-y divide-gray-50">
                  {(Object.entries(nEmail) as [keyof typeof nEmail, boolean][]).map(([key, val]) => {
                    const labels: Record<keyof typeof nEmail, string> = {
                      welcome: "Welcome email on registration",
                      verify: "Email verification link",
                      payment: "Payment confirmation",
                      rent: "Rent reminder (3 days before due)",
                      application: "Application status updates",
                      maintenance: "Maintenance request updates",
                      lease: "Lease expiry reminder (30 days)",
                      dailySummary: "Daily admin summary report",
                    };
                    return (
                      <ToggleRow key={key} label={labels[key]} checked={val}
                        onChange={() => { setNEmail((p) => ({ ...p, [key]: !p[key] })); markDirty(); }} />
                    );
                  })}
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h2 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-4 mb-4">WhatsApp Notifications</h2>
                <div className="divide-y divide-gray-50">
                  <ToggleRow label="Payment reminders" checked={nWA.payReminder} onChange={() => { setNWA((p) => ({ ...p, payReminder: !p.payReminder })); markDirty(); }} />
                  <ToggleRow label="Emergency maintenance alerts" checked={nWA.emergency} onChange={() => { setNWA((p) => ({ ...p, emergency: !p.emergency })); markDirty(); }} />
                  <ToggleRow label="Application approval notifications" checked={nWA.appApproval} onChange={() => { setNWA((p) => ({ ...p, appApproval: !p.appApproval })); markDirty(); }} />
                </div>
              </div>
            </div>
          )}

          {/* ── Security ── */}
          {activeTab === "security" && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
              <h2 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-4">Security Settings</h2>
              <div className="grid grid-cols-2 gap-5">
                <Field label="Minimum password length" value={minPwd} onChange={(v) => { setMinPwd(v); markDirty(); }} />
                <Field label="Failed attempts before lockout" value={failedAttempts} onChange={(v) => { setFailedAttempts(v); markDirty(); }} />
                <Field label="Session timeout (hours)" value={sessionTimeout} onChange={(v) => { setSessionTimeout(v); markDirty(); }} />
              </div>
              <div className="border-t border-gray-100 pt-4">
                <p className="text-sm font-semibold text-gray-700 mb-3">Password Requirements</p>
                <div className="divide-y divide-gray-50">
                  {(Object.entries(secToggles) as [keyof typeof secToggles, boolean][]).map(([key, val]) => {
                    const labels: Record<keyof typeof secToggles, string> = {
                      uppercase: "Require uppercase letter",
                      numbers: "Require numbers",
                      special: "Require special characters",
                      twofa: "Enable 2FA option for users",
                      blockFailed: "Block account after failed logins",
                    };
                    return (
                      <ToggleRow key={key} label={labels[key]} checked={val}
                        onChange={() => { setSecToggles((p) => ({ ...p, [key]: !p[key] })); markDirty(); }} />
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ── Audit Log ── */}
          {activeTab === "audit" && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <h2 className="text-base font-bold text-gray-900">Admin Activity Log</h2>
                <div className="flex gap-3">
                  <select value={auditFilter} onChange={(e) => setAuditFilter(e.target.value)}
                    className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400">
                    {["All Actions", "Properties", "Users", "Payments", "Settings", "Reports"].map((o) => <option key={o}>{o}</option>)}
                  </select>
                  <button className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm font-semibold text-gray-600 hover:bg-gray-50">
                    Export Audit Log
                  </button>
                </div>
              </div>
              <div className="divide-y divide-gray-50">
                {AUDIT_ROWS.map((row, i) => (
                  <div key={i} className="flex items-start gap-4 px-6 py-3.5 hover:bg-gray-50 transition-colors">
                    <div className={`h-2.5 w-2.5 rounded-full ${row.dot} mt-1.5 shrink-0`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <p className="text-sm font-semibold text-gray-800">{row.admin}</p>
                        <span className="text-gray-300 text-xs">—</span>
                        <p className="text-sm text-gray-600">{row.action}</p>
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5">{row.date} at {row.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
                <p className="text-sm text-gray-500">Showing 1–10 of 247 entries</p>
                <div className="flex gap-1">
                  <button className="px-2.5 py-1 border border-gray-200 rounded-lg text-sm text-gray-500 hover:bg-gray-50">←</button>
                  <button className="px-2.5 py-1 border border-indigo-600 bg-indigo-600 rounded-lg text-sm font-semibold text-white">1</button>
                  <button className="px-2.5 py-1 border border-gray-200 rounded-lg text-sm text-gray-500 hover:bg-gray-50">2</button>
                  <button className="px-2.5 py-1 border border-gray-200 rounded-lg text-sm text-gray-500 hover:bg-gray-50">3</button>
                  <span className="px-1 text-gray-400 text-sm self-center">…</span>
                  <button className="px-2.5 py-1 border border-gray-200 rounded-lg text-sm text-gray-500 hover:bg-gray-50">25</button>
                  <button className="px-2.5 py-1 border border-gray-200 rounded-lg text-sm text-gray-500 hover:bg-gray-50">→</button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
