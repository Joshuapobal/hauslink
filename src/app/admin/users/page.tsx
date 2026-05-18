"use client";

import { useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

type UserStatus = "active" | "pending" | "unverified" | "suspended";
type UserRole = "landlord" | "tenant" | "admin";
type TabKey = "all" | "landlords" | "tenants" | "admins" | "pending" | "suspended";

interface User {
  id: number;
  initials: string;
  avatarBg: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  role: UserRole;
  status: UserStatus;
  plan?: string;
  specialBadge?: string;
  adminTitle?: string;
  properties?: number;
  tenancies?: number;
  applications?: number;
  suspensionReason?: string;
  joined: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const INITIAL_USERS: User[] = [
  { id: 1,  initials: "JH", avatarBg: "#1e2a4a", name: "HERI Joshua",          email: "joshua@email.com",        phone: "+250 781 234 567", location: "Kigali, Rwanda",  role: "landlord", status: "active",     specialBadge: "CEO & Founder", properties: 4, tenancies: 2,              joined: "15 Jan 2026" },
  { id: 2,  initials: "GW", avatarBg: "#7c3aed", name: "Grace Wanjiku",         email: "grace@email.com",         phone: "+250 722 345 678", location: "Nairobi, Kenya",  role: "landlord", status: "active",                                    properties: 2, tenancies: 2,              joined: "20 Jan 2026" },
  { id: 3,  initials: "JH", avatarBg: "#16a34a", name: "Joshua Heri (Tenant)",  email: "tenant.joshua@email.com", phone: "+250 781 234 567", location: "Kigali, Rwanda",  role: "tenant",   status: "active",     plan: "Professional",                         tenancies: 1,              joined: "1 Feb 2026"  },
  { id: 4,  initials: "SN", avatarBg: "#7c3aed", name: "Sarah Nakato",          email: "sarah@email.com",         phone: "+256 701 234 567", location: "Kampala, Uganda", role: "landlord", status: "active",                                    properties: 6, tenancies: 5,              joined: "15 Feb 2026" },
  { id: 5,  initials: "DM", avatarBg: "#16a34a", name: "David Mugisha",         email: "david@email.com",         phone: "+250 733 456 789", location: "Kigali, Rwanda",  role: "tenant",   status: "active",     plan: "Free",                                 applications: 1,           joined: "1 Mar 2026"  },
  { id: 6,  initials: "PH", avatarBg: "#d97706", name: "Patrick Habimana",      email: "patrick@email.com",       phone: "+250 788 567 890", location: "Musanze, Rwanda", role: "tenant",   status: "pending",    plan: "Professional",                         tenancies: 0,              joined: "10 Apr 2026" },
  { id: 7,  initials: "AU", avatarBg: "#16a34a", name: "Alice Uwase",           email: "alice@email.com",         phone: "+250 722 678 901", location: "Huye, Rwanda",    role: "landlord", status: "active",                                    properties: 1, tenancies: 0,              joined: "15 Apr 2026" },
  { id: 8,  initials: "RM", avatarBg: "#6b7280", name: "Robert Mugabo",         email: "robert@email.com",        phone: "+250 788 789 012", location: "Rubavu, Rwanda",  role: "landlord", status: "suspended",  suspensionReason: "Fraudulent listing", properties: 1,             joined: "20 Apr 2026" },
  { id: 9,  initials: "GU", avatarBg: "#16a34a", name: "Grace Uwimana",         email: "graceuw@email.com",       phone: "+250 781 890 123", location: "Kigali, Rwanda",  role: "tenant",   status: "unverified", plan: "Free",                                 applications: 2,           joined: "1 May 2026"  },
  { id: 10, initials: "JI", avatarBg: "#2563eb", name: "Jocelyne IRAGUHA",      email: "jocelyne@hauslink.com",   phone: "+250 722 901 234", location: "Kigali, Rwanda",  role: "admin",    status: "active",     adminTitle: "Head of Product",                                            joined: "1 Jan 2026"  },
  { id: 11, initials: "JH", avatarBg: "#4f46e5", name: "Josue HABIYAREMYE",     email: "josue@hauslink.com",      phone: "+250 781 012 345", location: "Kigali, Rwanda",  role: "admin",    status: "active",     adminTitle: "Lead Developer",                                             joined: "1 Jan 2026"  },
  { id: 12, initials: "NK", avatarBg: "#d97706", name: "Nadia Kamali",          email: "nadia@email.com",         phone: "+250 733 123 456", location: "Kigali, Rwanda",  role: "tenant",   status: "pending",    plan: "Professional",                                                    joined: "14 May 2026" },
];

const ACTIVITY_LOG = [
  { event: "Profile updated", date: "17 May 2026, 9:45 AM" },
  { event: "Document uploaded for verification", date: "16 May 2026, 2:30 PM" },
  { event: "Account verified by Admin", date: "15 May 2026, 11:00 AM" },
  { event: "Rent payment received: RWF 450,000", date: "1 May 2026, 8:00 AM" },
  { event: "New application submitted", date: "25 Apr 2026, 3:15 PM" },
];

// ─── Small helpers ────────────────────────────────────────────────────────────

function Av({ initials, bg, size = 36 }: { initials: string; bg: string; size?: number }) {
  return (
    <div
      className="rounded-full flex items-center justify-center text-white font-bold shrink-0"
      style={{ backgroundColor: bg, width: size, height: size, fontSize: Math.floor(size * 0.34) }}
    >
      {initials}
    </div>
  );
}

function RoleBadge({ role }: { role: UserRole }) {
  if (role === "admin") return (
    <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: "rgba(212,175,55,0.18)", color: "#b8960c" }}>Admin</span>
  );
  if (role === "landlord") return (
    <span className="text-xs font-semibold bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">Landlord</span>
  );
  return (
    <span className="text-xs font-semibold bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Tenant</span>
  );
}

function StatusBadge({ status, reason }: { status: UserStatus; reason?: string }) {
  if (status === "active") return (
    <span className="inline-flex items-center gap-1 text-xs font-semibold bg-green-100 text-green-700 px-2 py-0.5 rounded-full whitespace-nowrap">
      <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> Active ✅
    </span>
  );
  if (status === "pending") return (
    <div className="space-y-1">
      <span className="inline-flex items-center gap-1 text-xs font-semibold bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full whitespace-nowrap">
        <span className="h-1.5 w-1.5 rounded-full bg-amber-400" /> Pending Verification
      </span>
      <p className="text-xs text-amber-600">⚠️ ID uploaded</p>
    </div>
  );
  if (status === "unverified") return (
    <span className="inline-flex items-center gap-1 text-xs font-semibold bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full whitespace-nowrap">
      📧 Email Unverified
    </span>
  );
  return (
    <div className="space-y-1">
      <span className="inline-flex items-center gap-1 text-xs font-semibold bg-red-100 text-red-700 px-2 py-0.5 rounded-full whitespace-nowrap">
        <span className="h-1.5 w-1.5 rounded-full bg-red-500" /> Suspended
      </span>
      {reason && <p className="text-xs text-red-500 max-w-[140px] leading-tight">{reason}</p>}
    </div>
  );
}

function Toggle({ on, onToggle, label }: { on: boolean; onToggle: () => void; label: string }) {
  return (
    <button type="button" onClick={onToggle} className="flex items-center justify-between w-full">
      <span className="text-sm text-gray-700">{label}</span>
      <div className={`relative h-5 w-9 rounded-full transition-colors shrink-0 ${on ? "bg-indigo-600" : "bg-gray-300"}`}>
        <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-all ${on ? "left-[18px]" : "left-0.5"}`} />
      </div>
    </button>
  );
}

// ─── Verify Modal ─────────────────────────────────────────────────────────────

function VerifyModal({ user, onClose, onApprove }: { user: User; onClose: () => void; onApprove: (id: number) => void }) {
  const [checks, setChecks] = useState([false, false, false, false]);
  const [decision, setDecision] = useState<"approve" | "reject" | "">("");
  const [rejectReason, setRejectReason] = useState("");
  const [note, setNote] = useState("");

  const allChecked = checks.every(Boolean);
  const canSubmit = decision === "approve" ? allChecked : (decision === "reject" && !!rejectReason);

  function submit() {
    if (decision === "approve") onApprove(user.id);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 py-8 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg my-auto">
        <div className="flex items-start justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-full bg-green-100 flex items-center justify-center shrink-0">
              <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Verify User Identity</h3>
              <p className="text-sm text-gray-500">{user.name}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg></button>
        </div>

        <div className="p-6 space-y-5">
          <p className="text-sm text-gray-600 bg-gray-50 rounded-xl px-4 py-3">You are about to verify this user&apos;s identity documents. Please review carefully before deciding.</p>

          <div className="grid grid-cols-2 gap-3">
            {[{ title: "National ID", file: `${user.name.split(" ")[0]}_ID.pdf`, btn: "View Document" }, { title: "Selfie Photo", file: `${user.name.split(" ")[0]}_selfie.jpg`, btn: "View Photo" }].map((doc) => (
              <div key={doc.title} className="border border-gray-200 rounded-xl overflow-hidden">
                <div className="h-24 bg-gray-100 flex items-center justify-center">
                  <svg className="h-8 w-8 text-gray-300" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                </div>
                <div className="p-3 space-y-1.5">
                  <p className="text-xs font-semibold text-gray-700">{doc.title}</p>
                  <p className="text-xs text-gray-400 truncate">{doc.file}</p>
                  <button className="w-full py-1.5 text-xs font-semibold text-white bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors">{doc.btn}</button>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2.5">
            <p className="text-sm font-semibold text-gray-800">Verification Checklist</p>
            {["ID document appears genuine", "Name matches registration", "Photo matches ID", "Document is not expired"].map((item, i) => (
              <label key={i} className="flex items-center gap-2.5 cursor-pointer select-none">
                <input type="checkbox" checked={checks[i]} onChange={() => setChecks((c) => c.map((v, j) => j === i ? !v : v))} className="h-4 w-4 rounded border-gray-300 accent-green-500" />
                <span className="text-sm text-gray-700">{item}</span>
              </label>
            ))}
          </div>

          <div className="space-y-2.5">
            <p className="text-sm font-semibold text-gray-800">Verification Decision</p>
            {[
              { val: "approve" as const, label: "✅ Approve Verification", sub: "User will receive Verified ✅ badge", ring: "border-green-400 bg-green-50" },
              { val: "reject" as const, label: "❌ Reject Verification", sub: "Requires reason below", ring: "border-red-400 bg-red-50" },
            ].map((opt) => (
              <label key={opt.val} className={`flex items-start gap-3 p-3 rounded-xl border-2 cursor-pointer transition-colors ${decision === opt.val ? opt.ring : "border-gray-200 hover:border-gray-300"}`}>
                <input type="radio" name="vdecision" value={opt.val} checked={decision === opt.val} onChange={() => setDecision(opt.val)} className="mt-0.5 accent-green-500" />
                <div>
                  <p className="text-sm font-semibold text-gray-900">{opt.label}</p>
                  <p className="text-xs text-gray-500">{opt.sub}</p>
                </div>
              </label>
            ))}
          </div>

          {decision === "reject" && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Rejection Reason (required)</label>
              <select value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-red-400">
                <option value="">Select reason</option>
                <option>Document unclear or unreadable</option>
                <option>Document appears altered</option>
                <option>Name does not match</option>
                <option>Document expired</option>
                <option>Wrong document type</option>
                <option>Other</option>
              </select>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Note to User (optional)</label>
            <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2} placeholder="Add a message to the user..." className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none" />
          </div>
        </div>

        <div className="flex gap-3 px-6 pb-6">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-lg text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors">Cancel</button>
          <button onClick={submit} disabled={!canSubmit} className={`flex-1 py-2.5 rounded-lg text-sm font-semibold text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${decision === "reject" ? "bg-red-500 hover:bg-red-600" : "bg-green-500 hover:bg-green-600"}`}>
            Submit Verification Decision
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Suspend Modal ────────────────────────────────────────────────────────────

function SuspendModal({ user, onClose, onSuspend }: { user: User; onClose: () => void; onSuspend: (id: number, reason: string) => void }) {
  const [reason, setReason] = useState("");
  const [type, setType] = useState<"temp" | "perm">("perm");
  const [duration, setDuration] = useState("");
  const [notify, setNotify] = useState(true);
  const [message, setMessage] = useState("");

  function submit() {
    if (!reason) return;
    onSuspend(user.id, reason);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 py-8 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg my-auto">
        <div className="flex items-start justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-full bg-red-100 flex items-center justify-center shrink-0">
              <svg className="h-6 w-6 text-red-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" /></svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Suspend User Account</h3>
              <p className="text-sm text-red-600 font-medium">{user.name}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg></button>
        </div>

        <div className="p-6 space-y-5">
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-800">
            <p className="font-semibold mb-2">Suspending this account will:</p>
            <ul className="space-y-1 text-xs">
              {["Immediately block platform access", "Hide all their property listings", "Pause active applications", "Notify the user by email"].map((w) => (
                <li key={w} className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-red-400 shrink-0" />{w}</li>
              ))}
            </ul>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Suspension Reason (required)</label>
            <select value={reason} onChange={(e) => setReason(e.target.value)} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-red-400">
              <option value="">Select reason</option>
              <option>Fraudulent listing</option>
              <option>Fake identity documents</option>
              <option>Harassment of other users</option>
              <option>Payment fraud</option>
              <option>Terms of service violation</option>
              <option>Suspicious activity</option>
              <option>User requested suspension</option>
              <option>Other</option>
            </select>
          </div>

          <div className="space-y-2.5">
            <p className="text-sm font-medium text-gray-700">Duration</p>
            {[
              { val: "temp" as const, label: "Temporary suspension" },
              { val: "perm" as const, label: "Permanent suspension" },
            ].map((opt) => (
              <label key={opt.val} className="flex items-center gap-2.5 cursor-pointer">
                <input type="radio" name="stype" checked={type === opt.val} onChange={() => setType(opt.val)} className="accent-red-500" />
                <span className="text-sm text-gray-700">{opt.label}</span>
              </label>
            ))}
            {type === "temp" && (
              <select value={duration} onChange={(e) => setDuration(e.target.value)} className="ml-6 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-red-400">
                <option value="">Select duration</option>
                <option>1 day</option>
                <option>3 days</option>
                <option>1 week</option>
                <option>1 month</option>
                <option>Custom date</option>
              </select>
            )}
          </div>

          <Toggle on={notify} onToggle={() => setNotify((v) => !v)} label="Notify user by email" />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Message to User (optional)</label>
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={3} placeholder="Explain reason to user (optional)..." className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-400 resize-none" />
          </div>
        </div>

        <div className="flex gap-3 px-6 pb-6">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-lg text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors">Cancel</button>
          <button onClick={submit} disabled={!reason} className="flex-1 py-2.5 rounded-lg text-sm font-semibold text-white bg-red-500 hover:bg-red-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
            Suspend Account
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Delete Modal ─────────────────────────────────────────────────────────────

function DeleteModal({ user, onClose, onDelete }: { user: User; onClose: () => void; onDelete: (id: number) => void }) {
  const [typed, setTyped] = useState("");
  const confirmed = typed === user.email;

  function submit() {
    if (!confirmed) return;
    onDelete(user.id);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        <div className="flex items-start justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-full bg-red-100 flex items-center justify-center shrink-0">
              <svg className="h-6 w-6 text-red-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Permanently Delete Account</h3>
              <p className="text-sm font-semibold text-red-600">{user.name}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg></button>
        </div>

        <div className="p-6 space-y-5">
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-800">
            <p className="font-semibold mb-2">⚠️ This action cannot be undone. This will permanently delete:</p>
            <ul className="space-y-1 text-xs">
              {["All profile and personal data", "All property listings", "All rental applications", "All messages and documents", "All payment records"].map((w) => (
                <li key={w} className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-red-400 shrink-0" />{w}</li>
              ))}
            </ul>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Type the user&apos;s email to confirm:</label>
            <input type="email" value={typed} onChange={(e) => setTyped(e.target.value)} placeholder={user.email} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-400" />
          </div>
        </div>

        <div className="flex gap-3 px-6 pb-6">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-lg text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors">Cancel</button>
          <button onClick={submit} disabled={!confirmed} className="flex-1 py-2.5 rounded-lg text-sm font-semibold text-white bg-red-600 hover:bg-red-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
            Delete Permanently
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Add User Modal ───────────────────────────────────────────────────────────

function AddUserModal({ onClose, onAdd }: { onClose: () => void; onAdd: (u: User) => void }) {
  const [role, setRole] = useState<UserRole | null>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [adminLevel, setAdminLevel] = useState("");
  const [sendWelcome, setSendWelcome] = useState(true);

  const canSubmit = !!role && !!firstName && !!lastName && !!email && !!password && password === confirm;

  function submit() {
    if (!canSubmit || !role) return;
    const newUser: User = {
      id: Date.now(),
      initials: (firstName[0] + lastName[0]).toUpperCase(),
      avatarBg: role === "landlord" ? "#7c3aed" : role === "admin" ? "#1e2a4a" : "#16a34a",
      name: `${firstName} ${lastName}`,
      email,
      phone: phone ? `+250 ${phone}` : "+250 000 000 000",
      location: city ? `${city}, Rwanda` : "Rwanda",
      role,
      status: "active",
      plan: role === "tenant" ? "Free" : undefined,
      adminTitle: role === "admin" ? adminLevel : undefined,
      joined: "17 May 2026",
    };
    onAdd(newUser);
    onClose();
  }

  const ROLES: { val: UserRole; icon: string; label: string; sub: string }[] = [
    { val: "tenant",   icon: "👤", label: "Tenant",   sub: "Find and rent properties" },
    { val: "landlord", icon: "🏠", label: "Landlord", sub: "List and manage properties" },
    { val: "admin",    icon: "⚙️", label: "Admin",    sub: "Platform administration" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 py-8 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg my-auto">
        <div className="flex items-start justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-full bg-indigo-100 flex items-center justify-center shrink-0">
              <svg className="h-6 w-6 text-indigo-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Add New User</h3>
              <p className="text-sm text-gray-500">Create a user account manually</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg></button>
        </div>

        <div className="p-6 space-y-5">
          <div className="grid grid-cols-3 gap-2">
            {ROLES.map((r) => (
              <button key={r.val} type="button" onClick={() => setRole(r.val)} className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 text-center transition-colors ${role === r.val ? "border-indigo-500 bg-indigo-50" : "border-gray-200 hover:border-gray-300"}`}>
                <span className="text-xl">{r.icon}</span>
                <p className={`text-xs font-semibold ${role === r.val ? "text-indigo-700" : "text-gray-700"}`}>{r.label}</p>
                <p className="text-xs text-gray-400 leading-tight">{r.sub}</p>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">First Name</label>
              <input value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="Grace" className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Last Name</label>
              <input value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Wanjiku" className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Email Address</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400" />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Phone Number</label>
            <div className="flex rounded-lg border border-gray-300 overflow-hidden focus-within:ring-2 focus-within:ring-indigo-400">
              <div className="flex items-center gap-1 px-3 py-2.5 shrink-0 text-sm font-medium text-white" style={{ backgroundColor: "#1e2a4a" }}>
                <span>🇷🇼</span> <span>+250</span>
              </div>
              <input value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 9))} placeholder="788 000 000" className="flex-1 px-3 py-2.5 text-sm text-black bg-white placeholder-gray-400 focus:outline-none" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">City</label>
            <select value={city} onChange={(e) => setCity(e.target.value)} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400">
              <option value="">Select city</option>
              <option>Kigali</option>
              <option>Huye</option>
              <option>Musanze</option>
              <option>Rubavu</option>
              <option>Nyagatare</option>
              <option>Other</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create password" className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Confirm Password</label>
              <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Repeat password" className={`w-full px-3 py-2.5 border rounded-lg text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 ${confirm && confirm !== password ? "border-red-400" : "border-gray-300"}`} />
            </div>
          </div>

          {role === "admin" && (
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Admin Level</label>
              <select value={adminLevel} onChange={(e) => setAdminLevel(e.target.value)} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400">
                <option value="">Select level</option>
                <option>Super Admin</option>
                <option>Moderator</option>
                <option>Support Agent</option>
              </select>
            </div>
          )}

          <div className="bg-gray-50 rounded-xl p-3">
            <Toggle on={sendWelcome} onToggle={() => setSendWelcome((v) => !v)} label="Send welcome email" />
            {sendWelcome && <p className="text-xs text-gray-400 mt-1 ml-0.5">User will receive login credentials</p>}
          </div>
        </div>

        <div className="flex gap-3 px-6 pb-6">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-lg text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors">Cancel</button>
          <button onClick={submit} disabled={!canSubmit} className="flex-1 py-2.5 rounded-lg text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
            Create Account
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Plan Modal ───────────────────────────────────────────────────────────────

function PlanModal({ user, onClose }: { user: User; onClose: () => void }) {
  const [plan, setPlan] = useState(user.plan ?? "Free");
  const [reason, setReason] = useState("");
  const [note, setNote] = useState("");
  const [charge, setCharge] = useState(true);

  const PLANS = [
    { val: "Free",         label: "Free Starter",          price: "Free" },
    { val: "Professional", label: "Professional Tenant",   price: "RWF 5,000/mo" },
    { val: "Admin",        label: "Admin Access",          price: "Internal" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        <div className="flex items-start justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-full bg-purple-100 flex items-center justify-center shrink-0">
              <svg className="h-6 w-6 text-purple-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" /></svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Change User Plan</h3>
              <p className="text-sm text-gray-500">{user.name}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg></button>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex items-center gap-2">
            <p className="text-sm text-gray-600">Current plan:</p>
            <span className="text-xs font-semibold bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full">{user.plan ?? "Free Starter"}</span>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-700">New Plan</p>
            {PLANS.map((p) => (
              <label key={p.val} className={`flex items-center justify-between p-3 rounded-xl border-2 cursor-pointer transition-colors ${plan === p.val ? "border-purple-400 bg-purple-50" : "border-gray-200 hover:border-gray-300"}`}>
                <div className="flex items-center gap-2.5">
                  <input type="radio" name="plan" checked={plan === p.val} onChange={() => setPlan(p.val)} className="accent-purple-500" />
                  <p className="text-sm font-semibold text-gray-800">{p.label}</p>
                </div>
                <span className="text-xs font-bold text-gray-500">{p.price}</span>
              </label>
            ))}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Reason for Change</label>
            <select value={reason} onChange={(e) => setReason(e.target.value)} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-purple-400">
              <option value="">Select reason</option>
              <option>Complimentary upgrade</option>
              <option>Resolving support issue</option>
              <option>Partnership agreement</option>
              <option>Testing purposes</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Note to User (optional)</label>
            <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2} placeholder="Optional message..." className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none" />
          </div>

          <div className="bg-gray-50 rounded-xl p-3 space-y-1">
            <Toggle on={charge} onToggle={() => setCharge((v) => !v)} label="Charge user for this plan" />
            {!charge && <p className="text-xs text-gray-400">Complimentary — no charge applied</p>}
          </div>
        </div>

        <div className="flex gap-3 px-6 pb-6">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-lg text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors">Cancel</button>
          <button onClick={onClose} className="flex-1 py-2.5 rounded-lg text-sm font-semibold text-white bg-purple-600 hover:bg-purple-700 transition-colors">Update Plan</button>
        </div>
      </div>
    </div>
  );
}

// ─── User Detail Panel ────────────────────────────────────────────────────────

function UserDetailPanel({
  user, onClose, onVerify, onSuspend, onDelete, onPlan,
}: {
  user: User; onClose: () => void;
  onVerify: () => void; onSuspend: () => void; onDelete: () => void; onPlan: () => void;
}) {
  const [noteInput, setNoteInput] = useState("");
  const [notes, setNotes] = useState(["Verified ID on 15 May 2026 — Admin JH"]);

  function saveNote() {
    if (!noteInput.trim()) return;
    setNotes((n) => [...n, `${noteInput.trim()} — Admin JH`]);
    setNoteInput("");
  }

  return (
    <>
      <div className="fixed inset-0 z-30 bg-black/30" onClick={onClose} />
      <div className="fixed right-0 top-0 h-screen w-[420px] bg-white shadow-2xl z-40 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between px-5 py-4 border-b border-gray-100 shrink-0" style={{ backgroundColor: "#1e2a4a" }}>
          <div className="flex items-center gap-3">
            <Av initials={user.initials} bg={user.avatarBg} size={44} />
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <p className="text-base font-bold text-white">{user.name}</p>
                <RoleBadge role={user.role} />
              </div>
              <StatusBadge status={user.status} reason={user.suspensionReason} />
            </div>
          </div>
          <button onClick={onClose} className="text-white/60 hover:text-white transition-colors mt-1 shrink-0">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto">
          {/* Profile */}
          <div className="px-5 py-5 border-b border-gray-100 text-center">
            <Av initials={user.initials} bg={user.avatarBg} size={72} />
            <p className="mt-3 text-base font-bold text-gray-900">{user.name}</p>
            {user.specialBadge && <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: "rgba(212,175,55,0.18)", color: "#b8960c" }}>{user.specialBadge}</span>}
            {user.adminTitle && <p className="text-xs text-indigo-600 font-semibold mt-1">{user.adminTitle}</p>}
            <p className="text-sm text-gray-500 mt-1">{user.email}</p>
            <p className="text-sm text-gray-500">{user.phone}</p>
            <p className="text-xs text-gray-400 mt-1">{user.location} · Joined {user.joined}</p>
          </div>

          {/* Verification status */}
          <div className="px-5 py-4 border-b border-gray-100">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Identity Verification</p>
            <div className="space-y-2">
              {[
                { label: "National ID", ok: user.status === "active" },
                { label: "Selfie photo", ok: user.status === "active" },
                { label: "Email", ok: user.status !== "unverified" },
                { label: "Phone", ok: false },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between text-sm">
                  <span className="text-gray-700">{row.label}</span>
                  <span className={`text-xs font-semibold ${row.ok ? "text-green-600" : "text-amber-500"}`}>{row.ok ? "✅ Verified" : "⚠️ Not verified"}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-2">Verified by: Admin on 15 May 2026</p>
          </div>

          {/* Account details */}
          <div className="px-5 py-4 border-b border-gray-100">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Account Details</p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
              {[
                { label: "Account Type", value: user.role.charAt(0).toUpperCase() + user.role.slice(1) },
                { label: "Plan", value: user.plan ?? "N/A" },
                { label: "Member Since", value: user.joined },
                { label: "Last Login", value: "Today 9:23 AM" },
                { label: "Login Count", value: "47 times" },
                { label: "Total Sessions", value: "89" },
              ].map((row) => (
                <div key={row.label}>
                  <p className="text-gray-400 font-medium">{row.label}</p>
                  <p className="text-gray-800 font-semibold mt-0.5">{row.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Activity summary */}
          <div className="px-5 py-4 border-b border-gray-100">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Activity Summary</p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
              {(user.role === "landlord" ? [
                { label: "Properties Listed", value: `${user.properties ?? 0}` },
                { label: "Active Tenancies", value: `${user.tenancies ?? 0}` },
                { label: "Rent Collected", value: "RWF 5.4M" },
                { label: "Applications", value: "23" },
              ] : user.role === "tenant" ? [
                { label: "Applications", value: `${user.applications ?? user.tenancies ?? 0}` },
                { label: "Active Tenancy", value: `${user.tenancies ?? 0}` },
                { label: "Rent Paid", value: "RWF 1,800,000" },
                { label: "Saved Properties", value: "7" },
              ] : [
                { label: "Users Moderated", value: "142" },
                { label: "Verifications", value: "89" },
                { label: "Reports Resolved", value: "34" },
                { label: "Tickets Closed", value: "56" },
              ]).map((row) => (
                <div key={row.label}>
                  <p className="text-gray-400 font-medium">{row.label}</p>
                  <p className="text-gray-800 font-semibold mt-0.5">{row.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Documents */}
          <div className="px-5 py-4 border-b border-gray-100">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Uploaded Documents</p>
            <div className="space-y-2">
              {[
                { name: "National_ID.pdf", ok: true },
                { name: "Selfie_photo.jpg", ok: true },
              ].map((doc) => (
                <div key={doc.name} className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                    <span className="text-xs text-gray-700 font-medium">{doc.name}</span>
                    <span className="text-xs text-green-600">✅</span>
                  </div>
                  <button className="text-xs text-indigo-600 hover:text-indigo-500 font-semibold">View</button>
                </div>
              ))}
            </div>
          </div>

          {/* Admin notes */}
          <div className="px-5 py-4 border-b border-gray-100">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Internal Notes (Private)</p>
            <div className="space-y-2 mb-3">
              {notes.map((n, i) => (
                <p key={i} className="text-xs text-gray-600 bg-gray-50 rounded-lg px-3 py-2">{n}</p>
              ))}
            </div>
            <textarea value={noteInput} onChange={(e) => setNoteInput(e.target.value)} rows={2} placeholder="Add a note about this user..." className="w-full px-3 py-2 border border-gray-300 rounded-lg text-xs text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none" />
            <button onClick={saveNote} className="mt-2 px-3 py-1.5 text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">Save Note</button>
          </div>

          {/* Account history */}
          <div className="px-5 py-4 border-b border-gray-100">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Account History</p>
            <div className="space-y-3">
              {ACTIVITY_LOG.map((ev, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-gray-700">{ev.event}</p>
                    <p className="text-xs text-gray-400">{ev.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="px-5 py-4 border-t border-gray-100 space-y-2 shrink-0 bg-white">
          <div className="grid grid-cols-2 gap-2">
            <button className="py-2 text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">✏️ Edit Profile</button>
            <button className="py-2 text-xs font-semibold text-white bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors">📧 Send Email</button>
            <button className="py-2 text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">🔑 Reset Password</button>
            <button onClick={onPlan} className="py-2 text-xs font-semibold text-white bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors">⭐ Change Plan</button>
          </div>
          {user.status !== "suspended" ? (
            <button onClick={onSuspend} className="w-full py-2 text-xs font-semibold text-white bg-amber-500 hover:bg-amber-600 rounded-lg transition-colors">🚫 Suspend Account</button>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <button className="py-2 text-xs font-semibold text-white bg-green-500 hover:bg-green-600 rounded-lg transition-colors">✅ Reinstate</button>
              <button onClick={onDelete} className="py-2 text-xs font-semibold text-white bg-red-500 hover:bg-red-600 rounded-lg transition-colors">🗑️ Delete Account</button>
            </div>
          )}
          {user.status === "active" && (
            <button onClick={onDelete} className="w-full py-2 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-red-200">🗑️ Delete Account Permanently</button>
          )}
        </div>
      </div>
    </>
  );
}

// ─── Growth Chart ─────────────────────────────────────────────────────────────

function GrowthChart() {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun*"];
  const lData = [180, 220, 265, 310, 374];
  const tData = [350, 430, 530, 650, 811];

  const cx = (i: number) => 80 + i * 120;
  const cy = (v: number) => 180 - v * 0.16;

  const lLine = lData.map((v, i) => `${i === 0 ? "M" : "L"} ${cx(i)} ${cy(v)}`).join(" ");
  const tLine = tData.map((v, i) => `${i === 0 ? "M" : "L"} ${cx(i)} ${cy(v)}`).join(" ");
  const lArea = lLine + ` L ${cx(4)} 180 L ${cx(0)} 180 Z`;
  const tArea = tLine + ` L ${cx(4)} 180 L ${cx(0)} 180 Z`;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-sm font-bold text-gray-900">User Growth — 2026</h2>
          <p className="text-xs text-gray-500 mt-0.5">Monthly registrations by account type</p>
        </div>
        <div className="flex items-center gap-5 text-xs">
          <span className="flex items-center gap-1.5 text-gray-600"><span className="h-2.5 w-2.5 rounded-full bg-purple-500 shrink-0" /> Landlords</span>
          <span className="flex items-center gap-1.5 text-gray-600"><span className="h-2.5 w-2.5 rounded-full bg-green-500 shrink-0" /> Tenants</span>
        </div>
      </div>

      <svg viewBox="0 0 760 210" className="w-full">
        {/* Grid */}
        {[180, 148, 116, 84, 52, 20].map((y, i) => (
          <line key={i} x1="80" y1={y} x2="680" y2={y} stroke="#f3f4f6" strokeWidth="1" />
        ))}
        {/* Y labels */}
        {[0, 200, 400, 600, 800, 1000].map((v, i) => (
          <text key={i} x="72" y={cy(v) + 4} textAnchor="end" fontSize="10" fill="#9ca3af">{v}</text>
        ))}
        {/* X labels */}
        {months.map((m, i) => (
          <text key={m} x={cx(i)} y="198" textAnchor="middle" fontSize="10" fill={i === 5 ? "#a78bfa" : "#9ca3af"}>{m}</text>
        ))}

        {/* Area fills */}
        <path d={tArea} fill="#16a34a" fillOpacity="0.07" />
        <path d={lArea} fill="#7c3aed" fillOpacity="0.09" />

        {/* Lines */}
        <path d={tLine} fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
        <path d={lLine} fill="none" stroke="#7c3aed" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />

        {/* Projected */}
        <path d={`M ${cx(4)} ${cy(374)} L ${cx(5)} ${cy(450)}`} fill="none" stroke="#7c3aed" strokeWidth="2" strokeDasharray="5,4" strokeOpacity="0.5" />
        <path d={`M ${cx(4)} ${cy(811)} L ${cx(5)} ${cy(980)}`} fill="none" stroke="#16a34a" strokeWidth="2" strokeDasharray="5,4" strokeOpacity="0.5" />

        {/* Data points — landlords */}
        {lData.map((v, i) => <circle key={i} cx={cx(i)} cy={cy(v)} r="4.5" fill="white" stroke="#7c3aed" strokeWidth="2.5" />)}
        {/* Data points — tenants */}
        {tData.map((v, i) => <circle key={i} cx={cx(i)} cy={cy(v)} r="4.5" fill="white" stroke="#16a34a" strokeWidth="2.5" />)}
      </svg>

      <div className="grid grid-cols-4 gap-4 mt-4 pt-4 border-t border-gray-100">
        {[
          { label: "Total growth this year", value: "+1,017 users", color: "text-gray-900" },
          { label: "Landlord growth",        value: "+194 (108%)", color: "text-purple-600" },
          { label: "Tenant growth",          value: "+461 (132%)", color: "text-green-600"  },
          { label: "Monthly average",        value: "+203 users",  color: "text-gray-700"  },
        ].map((s) => (
          <div key={s.label}>
            <p className="text-xs text-gray-400">{s.label}</p>
            <p className={`text-sm font-bold ${s.color} mt-0.5`}>{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [activeTab, setActiveTab] = useState<TabKey>("all");
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [locationFilter, setLocationFilter] = useState("all");
  const [subscriptionFilter, setSubscriptionFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  const [viewUser, setViewUser] = useState<User | null>(null);
  const [verifyUser, setVerifyUser] = useState<User | null>(null);
  const [suspendUser, setSuspendUser] = useState<User | null>(null);
  const [deleteUser, setDeleteUser] = useState<User | null>(null);
  const [planUser, setPlanUser] = useState<User | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [toast, setToast] = useState<{ msg: string; color: string } | null>(null);

  function showToast(msg: string, color = "bg-gray-900") {
    setToast({ msg, color });
    setTimeout(() => setToast(null), 3000);
  }

  // Filtering
  let visible = users.filter((u) => {
    if (activeTab === "landlords" && u.role !== "landlord") return false;
    if (activeTab === "tenants"   && u.role !== "tenant")   return false;
    if (activeTab === "admins"    && u.role !== "admin")     return false;
    if (activeTab === "pending"   && u.status !== "pending") return false;
    if (activeTab === "suspended" && u.status !== "suspended") return false;
    if (roleFilter !== "all" && u.role !== roleFilter) return false;
    if (statusFilter === "active"    && u.status !== "active")     return false;
    if (statusFilter === "pending"   && u.status !== "pending")    return false;
    if (statusFilter === "unverified"&& u.status !== "unverified") return false;
    if (statusFilter === "suspended" && u.status !== "suspended")  return false;
    if (locationFilter !== "all" && !u.location.toLowerCase().includes(locationFilter.toLowerCase())) return false;
    if (subscriptionFilter !== "all") {
      if (subscriptionFilter === "professional" && u.plan !== "Professional") return false;
      if (subscriptionFilter === "free" && u.plan !== "Free") return false;
    }
    if (search) {
      const q = search.toLowerCase();
      if (!u.name.toLowerCase().includes(q) && !u.email.toLowerCase().includes(q) && !u.phone.includes(q)) return false;
    }
    return true;
  });

  if (sortBy === "name") visible = [...visible].sort((a, b) => a.name.localeCompare(b.name));

  // Selection
  const allSelected = visible.length > 0 && visible.every((u) => selectedIds.has(u.id));

  function toggleSelectAll() {
    if (allSelected) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(visible.map((u) => u.id)));
    }
  }

  function toggleSelect(id: number) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  // Mutations
  function handleApprove(id: number) {
    setUsers((prev) => prev.map((u) => u.id === id ? { ...u, status: "active" as const } : u));
    if (viewUser?.id === id) setViewUser((u) => u ? { ...u, status: "active" as const } : u);
    showToast("✅ User verified successfully", "bg-green-600");
  }

  function handleSuspend(id: number, reason: string) {
    setUsers((prev) => prev.map((u) => u.id === id ? { ...u, status: "suspended" as const, suspensionReason: reason } : u));
    if (viewUser?.id === id) setViewUser((u) => u ? { ...u, status: "suspended" as const, suspensionReason: reason } : u);
    showToast("🚫 Account suspended", "bg-red-600");
  }

  function handleReinstate(id: number) {
    setUsers((prev) => prev.map((u) => u.id === id ? { ...u, status: "active" as const, suspensionReason: undefined } : u));
    showToast("✅ Account reinstated", "bg-green-600");
  }

  function handleDelete(id: number) {
    setUsers((prev) => prev.filter((u) => u.id !== id));
    if (viewUser?.id === id) setViewUser(null);
    setSelectedIds((prev) => { const next = new Set(prev); next.delete(id); return next; });
    showToast("🗑️ Account permanently deleted", "bg-gray-800");
  }

  function handleAdd(u: User) {
    setUsers((prev) => [u, ...prev]);
    showToast("✅ New user account created", "bg-green-600");
  }

  function openMenu(id: number) {
    setOpenMenuId((prev) => prev === id ? null : id);
  }

  const TABS: { key: TabKey; label: string; count: number }[] = [
    { key: "all",       label: "All",       count: users.length },
    { key: "landlords", label: "Landlords", count: users.filter((u) => u.role === "landlord").length },
    { key: "tenants",   label: "Tenants",   count: users.filter((u) => u.role === "tenant").length },
    { key: "admins",    label: "Admins",    count: users.filter((u) => u.role === "admin").length },
    { key: "pending",   label: "Pending",   count: users.filter((u) => u.status === "pending").length },
    { key: "suspended", label: "Suspended", count: users.filter((u) => u.status === "suspended").length },
  ];

  const STATS = [
    { label: "Total Users",           value: "1,247", sub: "+23 this week",       subColor: "text-green-600", iconBg: "bg-blue-100",   iconColor: "text-blue-600",   desc: "All registered accounts",     icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" },
    { label: "Landlords",             value: "374",   sub: "+8 this week",        subColor: "text-green-600", iconBg: "bg-purple-100", iconColor: "text-purple-600", desc: "Property owners",              icon: "M3 9.75L12 3l9 6.75V21H3V9.75z" },
    { label: "Tenants",               value: "811",   sub: "+15 this week",       subColor: "text-green-600", iconBg: "bg-green-100",  iconColor: "text-green-600",  desc: "Active renters",               icon: "M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" },
    { label: "Pending Verification",  value: "23",    sub: "Needs your review",   subColor: "text-amber-600", iconBg: "bg-amber-100",  iconColor: "text-amber-600",  desc: "ID documents uploaded",        icon: "M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" },
    { label: "Suspended",             value: "8",     sub: "Review required",     subColor: "text-red-600",   iconBg: "bg-red-100",    iconColor: "text-red-600",    desc: "Restricted accounts",          icon: "M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" },
    { label: "New Today",             value: "12",    sub: "↑ 20% vs yesterday",  subColor: "text-green-600", iconBg: "bg-teal-100",   iconColor: "text-teal-600",   desc: "Registered today",             icon: "M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" },
  ];

  const MENU_ITEMS = (user: User) => [
    { icon: "👁", label: "View Full Profile",         action: () => { setViewUser(user); setOpenMenuId(null); } },
    { icon: "✏️", label: "Edit User Details",          action: () => { setViewUser(user); setOpenMenuId(null); } },
    { icon: "📧", label: "Send Email to User",         action: () => { setOpenMenuId(null); showToast("📧 Email sent to " + user.email); } },
    { icon: "💬", label: "Send WhatsApp Message",      action: () => { setOpenMenuId(null); showToast("💬 WhatsApp opened"); } },
    { icon: "🔑", label: "Reset Password",             action: () => { setOpenMenuId(null); showToast("🔑 Password reset link sent"); } },
    { icon: "⭐", label: "Upgrade/Downgrade Plan",    action: () => { setPlanUser(user); setOpenMenuId(null); } },
    { icon: "🚫", label: "Suspend Account",            action: () => { setSuspendUser(user); setOpenMenuId(null); }, danger: true },
    { icon: "🗑️", label: "Delete Account Permanently", action: () => { setDeleteUser(user); setOpenMenuId(null); }, danger: true },
  ];

  const selCount = selectedIds.size;

  return (
    <div className="p-6 space-y-6 min-h-screen bg-gray-50">

      {/* Toast */}
      {toast && (
        <div className={`fixed top-4 right-4 z-[60] ${toast.color} text-white px-5 py-3 rounded-xl shadow-xl text-sm font-medium flex items-center gap-2 max-w-xs`}>
          {toast.msg}
        </div>
      )}

      {/* ── Top bar ── */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage all landlords, tenants and admins on the platform</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors shadow-sm">
            Export CSV
          </button>
          <button onClick={() => setShowAddModal(true)} className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors shadow-sm">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
            Add New User
          </button>
        </div>
      </div>

      {/* ── Stats ── */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {STATS.map((s) => (
          <div key={s.label} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <div className={`h-9 w-9 rounded-lg ${s.iconBg} flex items-center justify-center mb-3`}>
              <svg className={`h-5 w-5 ${s.iconColor}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d={s.icon} />
              </svg>
            </div>
            <p className="text-2xl font-bold text-gray-900">{s.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{s.desc}</p>
            <p className={`text-xs font-semibold ${s.subColor} mt-1.5`}>{s.sub}</p>
          </div>
        ))}
      </div>

      {/* ── Pending verification banner ── */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="text-xl shrink-0">⚠️</span>
          <div>
            <p className="text-sm font-bold text-amber-900">23 users have uploaded identity documents awaiting your verification</p>
            <p className="text-xs text-amber-700 mt-0.5">Verifying users builds trust and unlocks their full platform access</p>
          </div>
        </div>
        <button onClick={() => setActiveTab("pending")} className="px-4 py-2 text-sm font-semibold text-white rounded-lg transition-colors shrink-0" style={{ backgroundColor: "#1e2a4a" }}>
          Review Verifications →
        </button>
      </div>

      {/* ── Filters ── */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
          <div className="xl:col-span-2">
            <div className="relative">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, email or phone..." className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400" />
            </div>
          </div>
          {[
            { val: roleFilter, set: setRoleFilter, options: [["all", "All Roles"], ["landlord", "Landlord"], ["tenant", "Tenant"], ["admin", "Admin"]] },
            { val: statusFilter, set: setStatusFilter, options: [["all", "All Status"], ["active", "Active"], ["pending", "Pending Verification"], ["unverified", "Email Unverified"], ["suspended", "Suspended"]] },
            { val: locationFilter, set: setLocationFilter, options: [["all", "All Cities"], ["kigali", "Kigali"], ["huye", "Huye"], ["musanze", "Musanze"], ["rubavu", "Rubavu"], ["nyagatare", "Nyagatare"]] },
            { val: subscriptionFilter, set: setSubscriptionFilter, options: [["all", "All Plans"], ["free", "Free Starter"], ["professional", "Professional Tenant"]] },
            { val: sortBy, set: setSortBy, options: [["newest", "Newest First"], ["oldest", "Oldest First"], ["name", "Name A–Z"]] },
          ].map((f, i) => (
            <select key={i} value={f.val} onChange={(e) => f.set(e.target.value)} className="px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400">
              {f.options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          ))}
        </div>
      </div>

      {/* ── Role tabs ── */}
      <div className="flex items-center gap-1 overflow-x-auto">
        {TABS.map((t) => (
          <button key={t.key} onClick={() => setActiveTab(t.key)} className={`flex items-center gap-1.5 px-4 py-2 text-sm font-semibold whitespace-nowrap rounded-lg transition-colors ${activeTab === t.key ? "bg-indigo-600 text-white" : "text-gray-600 hover:bg-gray-100"}`}>
            {t.label}
            <span className={`text-xs px-1.5 py-0.5 rounded-full ${activeTab === t.key ? "bg-indigo-500 text-white" : "bg-gray-100 text-gray-500"}`}>{t.count}</span>
          </button>
        ))}
      </div>

      {/* ── Bulk actions bar ── */}
      {selCount > 0 && (
        <div className="flex flex-wrap items-center gap-3 bg-white rounded-xl border border-indigo-200 shadow-sm px-4 py-3">
          <p className="text-sm font-semibold text-gray-800">{selCount} user{selCount > 1 ? "s" : ""} selected</p>
          <div className="flex items-center gap-2 flex-wrap">
            <button onClick={() => { showToast("📧 Emails sent"); setSelectedIds(new Set()); }} className="px-3 py-1.5 text-xs font-semibold text-white bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors">📧 Email All</button>
            <button onClick={() => { showToast("✅ Users verified"); setUsers((p) => p.map((u) => selectedIds.has(u.id) ? { ...u, status: "active" as const } : u)); setSelectedIds(new Set()); }} className="px-3 py-1.5 text-xs font-semibold text-white bg-green-500 hover:bg-green-600 rounded-lg transition-colors">✅ Verify All</button>
            <button onClick={() => { showToast("🚫 Accounts suspended"); setUsers((p) => p.map((u) => selectedIds.has(u.id) ? { ...u, status: "suspended" as const } : u)); setSelectedIds(new Set()); }} className="px-3 py-1.5 text-xs font-semibold text-white bg-amber-500 hover:bg-amber-600 rounded-lg transition-colors">🚫 Suspend All</button>
            <button onClick={() => { showToast("🗑️ Accounts deleted"); setUsers((p) => p.filter((u) => !selectedIds.has(u.id))); setSelectedIds(new Set()); }} className="px-3 py-1.5 text-xs font-semibold text-white bg-red-500 hover:bg-red-600 rounded-lg transition-colors">🗑️ Delete All</button>
            <button onClick={() => setSelectedIds(new Set())} className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">✕ Cancel</button>
          </div>
        </div>
      )}

      {/* ── Table ── */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="px-4 py-3 text-left">
                  <input type="checkbox" checked={allSelected} onChange={toggleSelectAll} className="h-4 w-4 rounded border-gray-300 accent-indigo-500" />
                </th>
                {["User", "Role", "Contact", "Location", "Activity", "Status", "Joined", "Actions"].map((h) => (
                  <th key={h} className="px-3 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {visible.length === 0 && (
                <tr><td colSpan={9} className="px-4 py-12 text-center text-sm text-gray-400">No users match your filters.</td></tr>
              )}
              {visible.map((user) => (
                <tr key={user.id} className={`hover:bg-gray-50 transition-colors ${selectedIds.has(user.id) ? "bg-indigo-50/40" : ""}`}>
                  {/* Checkbox */}
                  <td className="px-4 py-3">
                    <input type="checkbox" checked={selectedIds.has(user.id)} onChange={() => toggleSelect(user.id)} className="h-4 w-4 rounded border-gray-300 accent-indigo-500" />
                  </td>

                  {/* User */}
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2.5">
                      <Av initials={user.initials} bg={user.avatarBg} size={36} />
                      <div>
                        <p className="text-sm font-semibold text-gray-900 whitespace-nowrap">{user.name}</p>
                        <p className="text-xs text-gray-400">{user.email}</p>
                        {user.specialBadge && <span className="text-xs font-bold px-1.5 py-0.5 rounded" style={{ backgroundColor: "rgba(212,175,55,0.15)", color: "#b8960c" }}>{user.specialBadge}</span>}
                        {user.adminTitle && <p className="text-xs text-indigo-500 font-medium">{user.adminTitle}</p>}
                      </div>
                    </div>
                  </td>

                  {/* Role */}
                  <td className="px-3 py-3"><RoleBadge role={user.role} /></td>

                  {/* Contact */}
                  <td className="px-3 py-3">
                    <p className="text-xs text-gray-700 whitespace-nowrap">{user.phone}</p>
                  </td>

                  {/* Location */}
                  <td className="px-3 py-3">
                    <p className="text-xs text-gray-600 whitespace-nowrap">{user.location}</p>
                  </td>

                  {/* Activity */}
                  <td className="px-3 py-3">
                    <div className="text-xs text-gray-600 space-y-0.5">
                      {user.plan && <p><span className="font-semibold">{user.plan === "Professional" ? "Professional 💎" : "Free Starter"}</span></p>}
                      {user.properties !== undefined && <p>{user.properties} properties</p>}
                      {user.tenancies !== undefined && <p>{user.tenancies} tenancies</p>}
                      {user.applications !== undefined && <p>{user.applications} applications</p>}
                      {user.adminTitle && <p className="text-indigo-500 font-medium">{user.adminTitle}</p>}
                    </div>
                  </td>

                  {/* Status */}
                  <td className="px-3 py-3"><StatusBadge status={user.status} reason={user.suspensionReason} /></td>

                  {/* Joined */}
                  <td className="px-3 py-3"><p className="text-xs text-gray-500 whitespace-nowrap">{user.joined}</p></td>

                  {/* Actions */}
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-1 relative">
                      <button onClick={() => setViewUser(user)} className="px-2.5 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors whitespace-nowrap">👁 View</button>

                      {user.status === "pending" ? (
                        <button onClick={() => setVerifyUser(user)} className="px-2.5 py-1.5 text-xs font-semibold text-white bg-green-500 hover:bg-green-600 rounded-lg transition-colors whitespace-nowrap">✅ Verify</button>
                      ) : user.status === "suspended" ? (
                        <>
                          <button onClick={() => handleReinstate(user.id)} className="px-2.5 py-1.5 text-xs font-semibold text-white bg-green-500 hover:bg-green-600 rounded-lg transition-colors whitespace-nowrap">✅ Reinstate</button>
                          <button onClick={() => setDeleteUser(user)} className="px-2.5 py-1.5 text-xs font-semibold text-white bg-red-500 hover:bg-red-600 rounded-lg transition-colors whitespace-nowrap">🗑️</button>
                        </>
                      ) : user.status === "unverified" ? (
                        <button onClick={() => showToast("📧 Verification email resent")} className="px-2.5 py-1.5 text-xs font-semibold text-white bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors whitespace-nowrap">📧 Resend</button>
                      ) : (
                        <button onClick={() => setViewUser(user)} className="px-2.5 py-1.5 text-xs font-semibold text-white bg-indigo-500 hover:bg-indigo-600 rounded-lg transition-colors whitespace-nowrap">✏️ Edit</button>
                      )}

                      {/* Three dot */}
                      <div className="relative">
                        {openMenuId === user.id && (
                          <div className="fixed inset-0 z-20" onClick={() => setOpenMenuId(null)} />
                        )}
                        <button onClick={() => openMenu(user.id)} className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="5" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="12" cy="19" r="1.5" /></svg>
                        </button>
                        {openMenuId === user.id && (
                          <div className="absolute right-0 top-8 z-30 bg-white rounded-xl shadow-2xl border border-gray-100 py-1.5 w-52">
                            {MENU_ITEMS(user).map((item, i) => (
                              <button key={i} onClick={item.action} className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-sm transition-colors hover:bg-gray-50 ${item.danger ? "text-red-600 hover:bg-red-50" : "text-gray-700"}`}>
                                <span>{item.icon}</span>
                                <span>{item.label}</span>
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

        {/* Table footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-t border-gray-100 bg-gray-50">
          <p className="text-xs text-gray-500">Showing 1–{visible.length} of 1,247 users</p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">← Prev</button>
            {[1, 2, 3].map((p) => (
              <button key={p} className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${p === 1 ? "bg-indigo-600 text-white" : "text-gray-600 bg-white border border-gray-200 hover:bg-gray-50"}`}>{p}</button>
            ))}
            <span className="text-xs text-gray-400">...</span>
            <button className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">104</button>
            <button className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">Next →</button>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">Rows:</span>
            {[12, 25, 50].map((n) => (
              <button key={n} className={`px-2.5 py-1 text-xs font-semibold rounded-lg ${n === 12 ? "bg-indigo-600 text-white" : "text-gray-600 hover:bg-gray-100"}`}>{n}</button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Growth Chart ── */}
      <GrowthChart />

      {/* ── Modals & Panel ── */}
      {viewUser && (
        <UserDetailPanel
          user={viewUser}
          onClose={() => setViewUser(null)}
          onVerify={() => { setVerifyUser(viewUser); setViewUser(null); }}
          onSuspend={() => { setSuspendUser(viewUser); setViewUser(null); }}
          onDelete={() => { setDeleteUser(viewUser); setViewUser(null); }}
          onPlan={() => { setPlanUser(viewUser); setViewUser(null); }}
        />
      )}
      {verifyUser  && <VerifyModal  user={verifyUser}  onClose={() => setVerifyUser(null)}  onApprove={handleApprove} />}
      {suspendUser && <SuspendModal user={suspendUser} onClose={() => setSuspendUser(null)} onSuspend={handleSuspend} />}
      {deleteUser  && <DeleteModal  user={deleteUser}  onClose={() => setDeleteUser(null)}  onDelete={handleDelete}   />}
      {planUser    && <PlanModal    user={planUser}    onClose={() => setPlanUser(null)}                               />}
      {showAddModal && <AddUserModal onClose={() => setShowAddModal(false)} onAdd={handleAdd} />}
    </div>
  );
}
