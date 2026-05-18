"use client";
import { useState } from "react";

// ─── Types ─────────────────────────────────────────────────────────────────

type AppStatus = "pending" | "under_review" | "approved" | "rejected" | "withdrawn";
type TabKey = "all" | "pending" | "under_review" | "approved" | "rejected" | "withdrawn";

interface Doc { label: string; ok: boolean }
interface Application {
  id: number;
  ref: string;
  initials: string;
  avatarBg: string;
  tenantName: string;
  tenantEmail: string;
  tenantPhone: string;
  property: string;
  location: string;
  landlord: string;
  income: string;
  docs: Doc[];
  status: AppStatus;
  rejectionNote?: string;
  withdrawNote?: string;
  applied: string;
  appliedFull: string;
  moveIn: string;
  leaseDuration: string;
  employment: string;
  incomeRatio: number;
  coverLetter: string;
  flagged: boolean;
  submittedTime: string;
  reviewedDate?: string;
  decidedDate?: string;
  decidedBy?: string;
}

// ─── Sample Data ────────────────────────────────────────────────────────────

const INITIAL_APPS: Application[] = [
  {
    id: 1, ref: "HL-APP-2026-0847",
    initials: "JH", avatarBg: "bg-green-500",
    tenantName: "Joshua Heri", tenantEmail: "joshua@email.com", tenantPhone: "+250 788 123 456",
    property: "Modern 3 Bed - Kacyiru", location: "Kacyiru, Kigali",
    landlord: "Jean Baptiste",
    income: "RWF 850,000", docs: [{ label: "ID", ok: true }, { label: "Payslip", ok: true }, { label: "Bank", ok: true }],
    status: "approved", applied: "10 May 2026", appliedFull: "10 May 2026 09:14",
    moveIn: "1 Jun 2026", leaseDuration: "12 months", employment: "Employed", incomeRatio: 53,
    coverLetter: "I am a responsible tenant seeking a comfortable home in Kacyiru. I have been employed at my current company for 3 years and have excellent rental history. I am quiet, respectful and maintain properties well...",
    flagged: false, submittedTime: "10 May 2026 09:14", reviewedDate: "11 May 2026", decidedDate: "12 May 2026", decidedBy: "Jean Baptiste",
  },
  {
    id: 2, ref: "HL-APP-2026-0846",
    initials: "GU", avatarBg: "bg-green-400",
    tenantName: "Grace Uwimana", tenantEmail: "graceuw@email.com", tenantPhone: "+250 788 234 567",
    property: "Studio - Kimihurura", location: "Kimihurura, Kigali",
    landlord: "Grace Wanjiku",
    income: "RWF 600,000", docs: [{ label: "ID", ok: true }, { label: "Payslip", ok: true }, { label: "Bank", ok: false }],
    status: "pending", applied: "13 May 2026", appliedFull: "13 May 2026 14:22",
    moveIn: "1 Jun 2026", leaseDuration: "6 months", employment: "Employed", incomeRatio: 42,
    coverLetter: "Dear Landlord, I am applying for the studio apartment in Kimihurura. I am a working professional with a stable income and clean rental history. I would love to make this my home...",
    flagged: false, submittedTime: "13 May 2026 14:22",
  },
  {
    id: 3, ref: "HL-APP-2026-0845",
    initials: "PH", avatarBg: "bg-amber-500",
    tenantName: "Patrick Habimana", tenantEmail: "patrick@email.com", tenantPhone: "+250 788 345 678",
    property: "Studio - Kimihurura", location: "Kimihurura, Kigali",
    landlord: "Grace Wanjiku",
    income: "RWF 720,000", docs: [{ label: "ID", ok: true }, { label: "Payslip", ok: true }, { label: "Bank", ok: true }, { label: "Letter", ok: true }],
    status: "under_review", applied: "12 May 2026", appliedFull: "12 May 2026 11:05",
    moveIn: "15 Jun 2026", leaseDuration: "12 months", employment: "Self-employed", incomeRatio: 35,
    coverLetter: "I am interested in the studio apartment and believe I would be an excellent tenant. My self-employment income is consistent and I have documentation to support this. Please consider my application...",
    flagged: false, submittedTime: "12 May 2026 11:05", reviewedDate: "13 May 2026",
  },
  {
    id: 4, ref: "HL-APP-2026-0844",
    initials: "AU", avatarBg: "bg-purple-500",
    tenantName: "Alice Uwase", tenantEmail: "alice@email.com", tenantPhone: "+250 788 456 789",
    property: "4 Bed House - Gisozi", location: "Gisozi, Kigali",
    landlord: "Sarah Nakato",
    income: "RWF 1,800,000", docs: [{ label: "ID", ok: true }, { label: "Payslip", ok: true }, { label: "Bank", ok: true }, { label: "Letter", ok: true }],
    status: "under_review", applied: "8 May 2026", appliedFull: "8 May 2026 08:30",
    moveIn: "1 Jul 2026", leaseDuration: "24 months", employment: "Employed", incomeRatio: 28,
    coverLetter: "We are a family of four looking for a spacious home in Gisozi. Both parents are employed professionals with combined stable income. We take excellent care of properties and would love to call this our home for years to come...",
    flagged: false, submittedTime: "8 May 2026 08:30", reviewedDate: "9 May 2026",
  },
  {
    id: 5, ref: "HL-APP-2026-0843",
    initials: "DM", avatarBg: "bg-green-600",
    tenantName: "David Mugisha", tenantEmail: "david@email.com", tenantPhone: "+250 788 567 890",
    property: "2 Bed Apartment - Remera", location: "Remera, Kigali",
    landlord: "Alice Uwase",
    income: "RWF 350,000", docs: [{ label: "ID", ok: true }, { label: "Payslip", ok: false }, { label: "Bank", ok: false }],
    status: "pending", applied: "9 May 2026", appliedFull: "9 May 2026 16:48",
    moveIn: "1 Jun 2026", leaseDuration: "6 months", employment: "Part-time", incomeRatio: 71,
    coverLetter: "I am looking for a 2-bedroom apartment in Remera close to my workplace. I am a reliable tenant and will ensure timely rent payments every month...",
    flagged: false, submittedTime: "9 May 2026 16:48",
  },
  {
    id: 6, ref: "HL-APP-2026-0842",
    initials: "RM", avatarBg: "bg-gray-400",
    tenantName: "Robert Mugabo", tenantEmail: "robert@email.com", tenantPhone: "+250 788 678 901",
    property: "3 Bed Apartment - Kacyiru", location: "Kacyiru, Kigali",
    landlord: "Jean Baptiste",
    income: "RWF 400,000", docs: [{ label: "ID", ok: true }, { label: "Payslip", ok: false }],
    status: "rejected", rejectionNote: "Insufficient income", applied: "5 May 2026", appliedFull: "5 May 2026 10:12",
    moveIn: "1 Jun 2026", leaseDuration: "12 months", employment: "Employed", incomeRatio: 88,
    coverLetter: "I would like to apply for the 3-bedroom apartment. I am currently employed and looking to upgrade my living situation for my family...",
    flagged: false, submittedTime: "5 May 2026 10:12", reviewedDate: "7 May 2026", decidedDate: "8 May 2026", decidedBy: "Jean Baptiste",
  },
  {
    id: 7, ref: "HL-APP-2026-0841",
    initials: "SN", avatarBg: "bg-purple-400",
    tenantName: "Sarah Nakato", tenantEmail: "sarah@email.com", tenantPhone: "+250 788 789 012",
    property: "Office Space - CBD", location: "CBD, Kigali",
    landlord: "Jean Baptiste",
    income: "RWF 5,000,000", docs: [{ label: "ID", ok: true }, { label: "Payslip", ok: true }, { label: "Bank", ok: true }, { label: "Business", ok: true }],
    status: "pending", applied: "14 May 2026", appliedFull: "14 May 2026 09:00",
    moveIn: "1 Jul 2026", leaseDuration: "24 months", employment: "Business Owner", incomeRatio: 12,
    coverLetter: "We are a growing tech company seeking premium office space in the CBD. Our business has been operating for 5 years and we require this space to accommodate our expanding team of 20+ staff members...",
    flagged: false, submittedTime: "14 May 2026 09:00",
  },
  {
    id: 8, ref: "HL-APP-2026-0840",
    initials: "NK", avatarBg: "bg-teal-500",
    tenantName: "Nadia Kamali", tenantEmail: "nadia@email.com", tenantPhone: "+250 788 890 123",
    property: "Executive Studio - Kimihurura", location: "Kimihurura, Kigali",
    landlord: "Grace Wanjiku",
    income: "RWF 480,000", docs: [{ label: "ID", ok: true }, { label: "Payslip", ok: true }],
    status: "pending", applied: "14 May 2026", appliedFull: "14 May 2026 13:37",
    moveIn: "1 Jun 2026", leaseDuration: "12 months", employment: "Employed", incomeRatio: 50,
    coverLetter: "I am a young professional seeking a modern studio in Kimihurura. I work at a reputable NGO and maintain excellent financial records. I am quiet and clean and would be a great tenant...",
    flagged: false, submittedTime: "14 May 2026 13:37",
  },
  {
    id: 9, ref: "HL-APP-2026-0839",
    initials: "JB", avatarBg: "bg-green-500",
    tenantName: "Jean Baptiste Jr", tenantEmail: "jb2@email.com", tenantPhone: "+250 788 901 234",
    property: "2 Bed Apt - Nyamirambo", location: "Nyamirambo, Kigali",
    landlord: "David Mugisha",
    income: "RWF 550,000", docs: [{ label: "ID", ok: true }, { label: "Payslip", ok: true }, { label: "Bank", ok: true }],
    status: "approved", applied: "1 May 2026", appliedFull: "1 May 2026 08:00",
    moveIn: "1 Jun 2026", leaseDuration: "12 months", employment: "Employed", incomeRatio: 45,
    coverLetter: "I am looking for a comfortable 2-bedroom apartment in Nyamirambo. I have been renting for 4 years with no issues and my previous landlords will vouch for my reliability...",
    flagged: false, submittedTime: "1 May 2026 08:00", reviewedDate: "3 May 2026", decidedDate: "4 May 2026", decidedBy: "David Mugisha",
  },
  {
    id: 10, ref: "HL-APP-2026-0838",
    initials: "KM", avatarBg: "bg-green-500",
    tenantName: "Kevin Mugabo", tenantEmail: "kevin@email.com", tenantPhone: "+250 788 012 345",
    property: "Family House - Gisozi", location: "Gisozi, Kigali",
    landlord: "Sarah Nakato",
    income: "RWF 950,000", docs: [{ label: "ID", ok: true }, { label: "Payslip", ok: true }, { label: "Bank", ok: true }],
    status: "withdrawn", withdrawNote: "Tenant withdrew", applied: "28 Apr 2026", appliedFull: "28 Apr 2026 15:20",
    moveIn: "15 May 2026", leaseDuration: "12 months", employment: "Employed", incomeRatio: 32,
    coverLetter: "I am interested in the family house in Gisozi for my family of 3. We are a quiet and responsible family who maintain properties well and always pay rent on time...",
    flagged: false, submittedTime: "28 Apr 2026 15:20", reviewedDate: "30 Apr 2026",
  },
];

// ─── Status helpers ─────────────────────────────────────────────────────────

const STATUS_MAP: Record<AppStatus, { label: string; cls: string; icon: string }> = {
  pending:      { label: "Pending",      cls: "bg-amber-100 text-amber-700",  icon: "⏳" },
  under_review: { label: "Under Review", cls: "bg-blue-100 text-blue-700",    icon: "👁" },
  approved:     { label: "Approved",     cls: "bg-green-100 text-green-700",  icon: "✅" },
  rejected:     { label: "Rejected",     cls: "bg-red-100 text-red-700",      icon: "❌" },
  withdrawn:    { label: "Withdrawn",    cls: "bg-gray-100 text-gray-500",    icon: "🚫" },
};

function StatusBadge({ status }: { status: AppStatus }) {
  const s = STATUS_MAP[status];
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap ${s.cls}`}>
      {s.icon} {s.label}
    </span>
  );
}

// ─── Avatar ─────────────────────────────────────────────────────────────────

function Av({ initials, bg, size = "sm" }: { initials: string; bg: string; size?: "sm" | "lg" }) {
  const sz = size === "lg" ? "h-14 w-14 text-base" : "h-9 w-9 text-xs";
  return (
    <div className={`${sz} ${bg} rounded-full flex items-center justify-center text-white font-bold shrink-0`}>
      {initials}
    </div>
  );
}

// ─── Flag Modal ──────────────────────────────────────────────────────────────

function FlagModal({ app, onClose, onSubmit }: { app: Application; onClose: () => void; onSubmit: (id: number) => void }) {
  const [reason, setReason] = useState("");
  const [notes, setNotes] = useState("");
  const [action, setAction] = useState("admin");
  const [loading, setLoading] = useState(false);

  function handleSubmit() {
    if (!reason) return;
    setLoading(true);
    setTimeout(() => { onSubmit(app.id); onClose(); }, 1200);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        <div className="p-6 border-b border-gray-100 flex items-center gap-3">
          <div className="h-10 w-10 bg-amber-100 rounded-full flex items-center justify-center">
            <svg className="h-5 w-5 text-amber-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
            </svg>
          </div>
          <div>
            <h3 className="text-base font-bold text-gray-900">Flag This Application</h3>
            <p className="text-xs text-gray-500">{app.tenantName} — {app.property}</p>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Reason *</label>
            <select value={reason} onChange={(e) => setReason(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-amber-400">
              <option value="">Select reason</option>
              <option value="false_docs">Suspected false documents</option>
              <option value="income">Suspicious income claims</option>
              <option value="duplicate">Duplicate application</option>
              <option value="fraud">User reported as fraud</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">Notes</label>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3}
              placeholder="Describe the concern..."
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-2">Action after flagging</label>
            <div className="space-y-2">
              {[
                { val: "admin",    label: "Notify admin team only" },
                { val: "landlord", label: "Notify landlord of concern" },
                { val: "pause",    label: "Pause application review" },
              ].map((opt) => (
                <label key={opt.val} className="flex items-center gap-2.5 cursor-pointer">
                  <div onClick={() => setAction(opt.val)}
                    className={`h-4 w-4 rounded-full border-2 flex items-center justify-center shrink-0 ${action === opt.val ? "border-amber-500" : "border-gray-300"}`}>
                    {action === opt.val && <div className="h-2 w-2 rounded-full bg-amber-500" />}
                  </div>
                  <span className="text-sm text-gray-700">{opt.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-100 flex gap-3">
          <button onClick={onClose} className="flex-1 py-2 border border-gray-200 rounded-lg text-sm font-semibold text-gray-600 hover:bg-gray-50">
            Cancel
          </button>
          <button onClick={handleSubmit} disabled={!reason || loading}
            className="flex-1 py-2 rounded-lg text-sm font-semibold text-white bg-amber-500 hover:bg-amber-600 disabled:opacity-50 transition-colors">
            {loading ? "Submitting…" : "Submit Flag"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Application Detail Panel ────────────────────────────────────────────────

function DetailPanel({ app, onClose, onFlag }: { app: Application; onClose: () => void; onFlag: () => void }) {
  const [notes, setNotes] = useState("");
  const [noteSaved, setNoteSaved] = useState(false);
  const [showFull, setShowFull] = useState(false);

  function saveNote() {
    setNoteSaved(true);
    setTimeout(() => setNoteSaved(false), 2000);
  }

  const letter = showFull ? app.coverLetter : app.coverLetter.slice(0, 200);

  return (
    <>
      <div className="fixed inset-0 z-20" style={{ backgroundColor: "rgba(0,0,0,0.3)" }} onClick={onClose} />
      <div className="fixed right-0 top-0 h-screen w-[420px] bg-white shadow-2xl z-30 flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-gray-100 flex items-start justify-between shrink-0" style={{ backgroundColor: "#1e2a4a" }}>
          <div>
            <h2 className="text-base font-bold text-white">Application Details</h2>
            <p className="text-xs text-white/60 mt-0.5">{app.ref}</p>
          </div>
          <div className="flex items-center gap-2">
            <StatusBadge status={app.status} />
            <button onClick={onClose} className="ml-2 text-white/60 hover:text-white">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto">
          {/* Tenant info */}
          <div className="px-5 py-4 border-b border-gray-100">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Tenant Information</p>
            <div className="flex items-center gap-3 mb-3">
              <Av initials={app.initials} bg={app.avatarBg} size="lg" />
              <div>
                <p className="font-bold text-gray-900">{app.tenantName}</p>
                <p className="text-sm text-gray-500">{app.tenantEmail}</p>
                <p className="text-sm text-gray-500">{app.tenantPhone}</p>
              </div>
            </div>
            <div className="flex gap-2 flex-wrap mb-2">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-700 text-xs font-semibold rounded-full">✅ ID Verified</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">✉️ Email Verified</span>
            </div>
            <button className="text-xs font-semibold text-purple-600 hover:text-purple-500">View Full Profile →</button>
          </div>

          {/* Property info */}
          <div className="px-5 py-4 border-b border-gray-100">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Property Information</p>
            <p className="font-semibold text-gray-900">{app.property}</p>
            <p className="text-sm text-gray-500 mt-0.5">{app.location}</p>
            <div className="flex items-center gap-1.5 mt-2">
              <span className="text-sm text-gray-600">Landlord:</span>
              <span className="text-sm font-semibold text-gray-800">{app.landlord}</span>
              <span className="text-xs text-green-600">✅</span>
            </div>
            <button className="text-xs font-semibold text-purple-600 hover:text-purple-500 mt-2">View Listing →</button>
          </div>

          {/* Application details */}
          <div className="px-5 py-4 border-b border-gray-100">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Application Details</p>
            <div className="space-y-2">
              {[
                ["Move-in Date", app.moveIn],
                ["Lease Duration", app.leaseDuration],
                ["Monthly Income", app.income + "/mo"],
                ["Employment", app.employment],
              ].map(([label, val]) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{label}</span>
                  <span className="text-sm font-semibold text-gray-800">{val}</span>
                </div>
              ))}
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Income-to-rent ratio</span>
                <span className={`text-sm font-bold ${app.incomeRatio > 40 ? "text-amber-600" : "text-green-600"}`}>{app.incomeRatio}%</span>
              </div>
            </div>
            {app.incomeRatio > 40 && (
              <div className="mt-3 flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                <span className="text-amber-500 text-sm shrink-0">⚠️</span>
                <p className="text-xs text-amber-700">Recommended max 40% of income. This tenant may face affordability challenges.</p>
              </div>
            )}
          </div>

          {/* Documents */}
          <div className="px-5 py-4 border-b border-gray-100">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Documents</p>
            <div className="space-y-2">
              {app.docs.map((doc) => (
                <div key={doc.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`text-sm ${doc.ok ? "text-green-500" : "text-amber-500"}`}>{doc.ok ? "✅" : "⚠️"}</span>
                    <span className="text-sm text-gray-700">{doc.label}</span>
                    {!doc.ok && <span className="text-xs text-amber-600 font-semibold">Incomplete</span>}
                  </div>
                  {doc.ok && (
                    <div className="flex gap-1.5">
                      <button className="text-xs text-blue-600 font-semibold hover:text-blue-500">View</button>
                      <span className="text-gray-300">·</span>
                      <button className="text-xs text-blue-600 font-semibold hover:text-blue-500">Download</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Cover letter */}
          <div className="px-5 py-4 border-b border-gray-100">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Cover Letter</p>
            <p className="text-sm text-gray-600 leading-relaxed">
              {letter}{!showFull && app.coverLetter.length > 200 && "..."}
            </p>
            {app.coverLetter.length > 200 && (
              <button onClick={() => setShowFull((v) => !v)} className="text-xs font-semibold text-purple-600 hover:text-purple-500 mt-1">
                {showFull ? "Show less" : "Read more"}
              </button>
            )}
          </div>

          {/* Timeline */}
          <div className="px-5 py-4 border-b border-gray-100">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Timeline</p>
            <div className="space-y-3">
              <div className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="h-2.5 w-2.5 rounded-full bg-blue-500 mt-1" />
                  {(app.reviewedDate || app.decidedDate) && <div className="w-px flex-1 bg-gray-200 mt-1" />}
                </div>
                <div className="pb-3">
                  <p className="text-sm font-semibold text-gray-800">Submitted</p>
                  <p className="text-xs text-gray-500">{app.submittedTime}</p>
                </div>
              </div>
              {app.reviewedDate && (
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="h-2.5 w-2.5 rounded-full bg-indigo-500 mt-1" />
                    {app.decidedDate && <div className="w-px flex-1 bg-gray-200 mt-1" />}
                  </div>
                  <div className="pb-3">
                    <p className="text-sm font-semibold text-gray-800">Under Review</p>
                    <p className="text-xs text-gray-500">{app.reviewedDate}</p>
                  </div>
                </div>
              )}
              {app.decidedDate && (
                <div className="flex gap-3">
                  <div className="h-2.5 w-2.5 rounded-full bg-green-500 mt-1 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Decision Made</p>
                    <p className="text-xs text-gray-500">{app.decidedDate} by {app.decidedBy}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Admin notes */}
          <div className="px-5 py-4 border-b border-gray-100">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Admin Notes</p>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3}
              placeholder="Internal admin notes..."
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none" />
            <button onClick={saveNote}
              className="mt-2 px-4 py-1.5 bg-indigo-600 text-white text-xs font-semibold rounded-lg hover:bg-indigo-700 transition-colors">
              {noteSaved ? "Saved ✓" : "Save Note"}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-gray-100 grid grid-cols-4 gap-2 shrink-0">
          <button className="py-2 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
            👤 Tenant
          </button>
          <button className="py-2 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
            🏠 Property
          </button>
          <button onClick={onFlag} className="py-2 text-xs font-semibold text-amber-700 bg-amber-100 hover:bg-amber-200 rounded-lg transition-colors">
            ⚠️ Flag
          </button>
          <button className="py-2 text-xs font-semibold text-red-600 bg-red-100 hover:bg-red-200 rounded-lg transition-colors">
            🗑️ Delete
          </button>
        </div>
      </div>
    </>
  );
}

// ─── Analytics Summary ───────────────────────────────────────────────────────

const MONTHS = [
  { name: "Jan", count: 89,  h: 47 },
  { name: "Feb", count: 102, h: 54 },
  { name: "Mar", count: 134, h: 71 },
  { name: "Apr", count: 156, h: 82 },
  { name: "May", count: 189, h: 100, current: true },
  { name: "Jun", count: null, h: 60, projected: true },
];

function AnalyticsSummary() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <h3 className="text-base font-bold text-gray-900 mb-6">Applications Overview — 2026</h3>
      <div className="grid grid-cols-3 gap-8">

        {/* Donut */}
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-4">Applications by Status</p>
          <div className="flex items-center gap-5">
            <div className="relative h-32 w-32 rounded-full shrink-0"
              style={{ background: "conic-gradient(#22c55e 0% 37%, #ef4444 37% 84%, #f59e0b 84% 95%, #9ca3af 95% 100%)" }}>
              <div className="absolute inset-5 rounded-full bg-white flex flex-col items-center justify-center">
                <p className="text-xs text-gray-400 leading-none">Total</p>
                <p className="text-sm font-bold text-gray-800 leading-tight mt-0.5">847</p>
              </div>
            </div>
            <div className="space-y-2">
              {[
                { color: "bg-green-500", label: "Approved",  pct: "37%" },
                { color: "bg-red-500",   label: "Rejected",  pct: "47%" },
                { color: "bg-amber-400", label: "Pending",   pct: "11%" },
                { color: "bg-gray-400",  label: "Withdrawn", pct: "5%"  },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-2">
                  <div className={`h-2.5 w-2.5 rounded-full ${s.color} shrink-0`} />
                  <span className="text-xs text-gray-600">{s.label}</span>
                  <span className="text-xs font-bold text-gray-800 ml-auto pl-3">{s.pct}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bar chart */}
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-4">Monthly Application Trend</p>
          <div className="flex items-end gap-2" style={{ height: 100 }}>
            {MONTHS.map((m) => (
              <div key={m.name} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full rounded-t-sm transition-all"
                  style={{
                    height: `${m.h}%`,
                    backgroundColor: m.projected ? "#c7d2fe" : m.current ? "#4f46e5" : "#6366f1",
                    opacity: m.projected ? 0.7 : 1,
                  }} />
                <span className="text-xs text-gray-500">{m.name}</span>
                <span className="text-xs font-bold text-gray-700">{m.count ?? "~"}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-3 mt-3">
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-3 rounded-sm bg-indigo-600" />
              <span className="text-xs text-gray-500">Actual</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-3 rounded-sm bg-indigo-200" />
              <span className="text-xs text-gray-500">Projected</span>
            </div>
          </div>
        </div>

        {/* Top properties */}
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-4">Top Properties by Applications</p>
          <div className="space-y-3">
            {[
              { rank: 1, name: "Office Space CBD",          apps: 23, max: 23 },
              { rank: 2, name: "4 Bed Villa Nyarutarama",   apps: 19, max: 23 },
              { rank: 3, name: "Studio Kimihurura",         apps: 15, max: 23 },
              { rank: 4, name: "Kacyiru Apartment",         apps: 12, max: 23 },
              { rank: 5, name: "Gisozi House",              apps:  9, max: 23 },
            ].map((p) => (
              <div key={p.rank} className="flex items-center gap-2.5">
                <span className="text-xs font-bold text-gray-400 w-4 shrink-0">{p.rank}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-gray-700 truncate">{p.name}</p>
                  <div className="mt-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${(p.apps / p.max) * 100}%` }} />
                  </div>
                </div>
                <span className="text-xs font-bold text-gray-600 shrink-0">{p.apps}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

const TABS: { key: TabKey; label: string; count: number }[] = [
  { key: "all",          label: "All",          count: 847 },
  { key: "pending",      label: "Pending",      count: 47  },
  { key: "under_review", label: "Under Review", count: 190 },
  { key: "approved",     label: "Approved",     count: 312 },
  { key: "rejected",     label: "Rejected",     count: 398 },
  { key: "withdrawn",    label: "Withdrawn",    count: 90  },
];

const MENU_ITEMS = [
  { icon: "👁", label: "View Full Application" },
  { icon: "👤", label: "View Tenant Profile" },
  { icon: "🏠", label: "View Property Listing" },
  { icon: "⚠️", label: "Flag Application" },
  { icon: "💬", label: "Contact Tenant" },
  { icon: "💬", label: "Contact Landlord" },
  { icon: "🗑️", label: "Delete Application Record", danger: true },
];

export default function ApplicationsPage() {
  const [apps, setApps] = useState<Application[]>(INITIAL_APPS);
  const [activeTab, setActiveTab] = useState<TabKey>("all");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [sortFilter, setSortFilter] = useState("newest");

  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  const [viewApp, setViewApp] = useState<Application | null>(null);
  const [flagApp, setFlagApp] = useState<Application | null>(null);
  const [toast, setToast] = useState<{ msg: string; color: string } | null>(null);

  function showToast(msg: string, color = "bg-green-600") {
    setToast({ msg, color });
    setTimeout(() => setToast(null), 3000);
  }

  function handleFlag(id: number) {
    setApps((prev) => prev.map((a) => a.id === id ? { ...a, flagged: true } : a));
    showToast("Application flagged", "bg-amber-600");
  }

  const filtered = apps.filter((a) => {
    if (activeTab !== "all" && a.status !== activeTab) return false;
    if (search && !`${a.tenantName} ${a.tenantEmail} ${a.property} ${a.landlord}`.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const allSelected = filtered.length > 0 && filtered.every((a) => selectedIds.has(a.id));

  function toggleAll() {
    if (allSelected) setSelectedIds(new Set());
    else setSelectedIds(new Set(filtered.map((a) => a.id)));
  }

  function toggleOne(id: number) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  return (
    <div className="p-6 space-y-6 min-h-screen" style={{ backgroundColor: "#f8fafc" }}>
      {/* Toast */}
      {toast && (
        <div className={`fixed top-5 right-5 z-[100] px-5 py-3 rounded-xl text-white text-sm font-semibold shadow-xl ${toast.color}`}>
          {toast.msg}
        </div>
      )}

      {/* Three-dot backdrop */}
      {openMenuId !== null && (
        <div className="fixed inset-0 z-20" onClick={() => setOpenMenuId(null)} />
      )}

      {/* Side panel */}
      {viewApp && (
        <DetailPanel
          app={viewApp}
          onClose={() => setViewApp(null)}
          onFlag={() => { setFlagApp(viewApp); setViewApp(null); }}
        />
      )}

      {/* Flag modal */}
      {flagApp && (
        <FlagModal app={flagApp} onClose={() => setFlagApp(null)} onSubmit={handleFlag} />
      )}

      {/* ── Top bar ── */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Applications Management</h1>
          <p className="text-sm text-gray-500 mt-1">Monitor all rental applications across the platform</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-semibold text-gray-600 bg-white hover:bg-gray-50 transition-colors shadow-sm">
            Export CSV
          </button>
          <button className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-purple-600 hover:bg-purple-700 transition-colors shadow-sm">
            View Reports
          </button>
        </div>
      </div>

      {/* ── Stats row ── */}
      <div className="grid grid-cols-5 gap-4">
        {[
          {
            label: "Total Applications", value: "847", note: "All time", noteColor: "text-gray-400",
            iconBg: "bg-blue-100", iconColor: "text-blue-600",
            icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
          },
          {
            label: "Pending Review", value: "47", note: "Awaiting landlord decision", note2: "Oldest: 5 days ago", noteColor: "text-gray-400", note2Color: "text-amber-600",
            iconBg: "bg-amber-100", iconColor: "text-amber-500",
            icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
          },
          {
            label: "Approved", value: "312", note: "Successful applications", note2: "37% approval rate", noteColor: "text-gray-400", note2Color: "text-green-600",
            iconBg: "bg-green-100", iconColor: "text-green-600",
            icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
          },
          {
            label: "Rejected", value: "398", note: "Unsuccessful applications", noteColor: "text-gray-400",
            iconBg: "bg-red-100", iconColor: "text-red-500",
            icon: "M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z",
          },
          {
            label: "Withdrawn", value: "90", note: "Tenant withdrew application", noteColor: "text-gray-400",
            iconBg: "bg-gray-100", iconColor: "text-gray-500",
            icon: "M11 17l-5-5m0 0l5-5m-5 5h12",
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
            <p className={`text-xs mt-1 ${s.noteColor}`}>{s.note}</p>
            {"note2" in s && s.note2 && (
              <p className={`text-xs font-semibold mt-0.5 ${(s as { note2Color?: string }).note2Color}`}>{s.note2}</p>
            )}
          </div>
        ))}
      </div>

      {/* ── Filters ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
        <div className="flex flex-wrap gap-3">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by tenant, landlord or property name..."
            className="flex-1 min-w-[240px] border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          {[
            { val: statusFilter, set: setStatusFilter, opts: ["All Status", "Pending", "Under Review", "Approved", "Rejected", "Withdrawn"] },
            { val: typeFilter,   set: setTypeFilter,   opts: ["All Types", "Apartment", "House", "Studio", "Office", "Land"] },
            { val: cityFilter,   set: setCityFilter,   opts: ["All Cities", "Kigali", "Huye", "Musanze", "Rubavu", "Other"] },
            { val: dateFilter,   set: setDateFilter,   opts: ["All Time", "Today", "This Week", "This Month", "Last 3 Months"] },
            { val: sortFilter,   set: setSortFilter,   opts: ["Newest First", "Oldest First", "Income Highest", "Status"] },
          ].map((f, i) => (
            <select key={i} value={f.val} onChange={(e) => f.set(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400">
              {f.opts.map((o) => <option key={o}>{o}</option>)}
            </select>
          ))}
        </div>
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

      {/* ── Bulk actions bar ── */}
      {selectedIds.size > 0 && (
        <div className="flex items-center gap-3 bg-indigo-50 border border-indigo-200 rounded-xl px-4 py-3">
          <span className="text-sm font-semibold text-indigo-700">{selectedIds.size} application{selectedIds.size > 1 ? "s" : ""} selected</span>
          <div className="flex gap-2 ml-auto">
            <button className="px-3 py-1.5 rounded-lg text-xs font-bold text-amber-700 bg-amber-100 hover:bg-amber-200">⚠️ Flag All</button>
            <button className="px-3 py-1.5 rounded-lg text-xs font-bold text-red-700 bg-red-100 hover:bg-red-200">🗑️ Delete All</button>
            <button className="px-3 py-1.5 rounded-lg text-xs font-bold text-blue-700 bg-blue-100 hover:bg-blue-200">📧 Email Tenants</button>
            <button onClick={() => setSelectedIds(new Set())} className="px-3 py-1.5 rounded-lg text-xs font-bold text-gray-600 bg-gray-100 hover:bg-gray-200">✕ Cancel</button>
          </div>
        </div>
      )}

      {/* ── Table ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px]">
            <thead>
              <tr className="border-b border-gray-100" style={{ backgroundColor: "#f8fafc" }}>
                <th className="pl-4 pr-2 py-3 text-left">
                  <input type="checkbox" checked={allSelected} onChange={toggleAll}
                    className="h-4 w-4 rounded border-gray-300 text-indigo-600 cursor-pointer" />
                </th>
                {["Tenant", "Property & Landlord", "Income", "Documents", "Status", "Applied", "Actions"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((app) => (
                <tr key={app.id} className={`hover:bg-gray-50 transition-colors ${selectedIds.has(app.id) ? "bg-indigo-50/50" : ""}`}>
                  <td className="pl-4 pr-2 py-3">
                    <input type="checkbox" checked={selectedIds.has(app.id)} onChange={() => toggleOne(app.id)}
                      className="h-4 w-4 rounded border-gray-300 text-indigo-600 cursor-pointer" />
                  </td>

                  {/* Tenant */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <Av initials={app.initials} bg={app.avatarBg} />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="text-sm font-semibold text-gray-900 truncate">{app.tenantName}</p>
                          {app.flagged && <span className="text-xs bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded font-bold">Flagged ⚠️</span>}
                        </div>
                        <p className="text-xs text-gray-400 truncate">{app.tenantEmail}</p>
                      </div>
                    </div>
                  </td>

                  {/* Property & Landlord */}
                  <td className="px-4 py-3">
                    <p className="text-sm font-semibold text-gray-800 truncate max-w-[180px]">{app.property}</p>
                    <p className="text-xs text-gray-500 mt-0.5">Landlord: {app.landlord} ✅</p>
                  </td>

                  {/* Income */}
                  <td className="px-4 py-3 whitespace-nowrap">
                    <p className="text-sm font-semibold text-gray-800">{app.income}</p>
                    <p className="text-xs text-gray-400">/mo income</p>
                  </td>

                  {/* Documents */}
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {app.docs.map((d) => (
                        <span key={d.label} className="inline-flex items-center gap-0.5 text-xs">
                          <span>{d.ok ? "✅" : "⚠️"}</span>
                          <span className="text-gray-500">{d.label}</span>
                        </span>
                      ))}
                    </div>
                  </td>

                  {/* Status */}
                  <td className="px-4 py-3">
                    <StatusBadge status={app.status} />
                    {app.rejectionNote && <p className="text-xs text-red-500 mt-0.5">{app.rejectionNote}</p>}
                    {app.withdrawNote && <p className="text-xs text-gray-400 mt-0.5">{app.withdrawNote}</p>}
                  </td>

                  {/* Applied */}
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{app.applied}</td>

                  {/* Actions */}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <button onClick={() => setViewApp(app)}
                        className="px-2.5 py-1.5 text-xs font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors">
                        👁 View
                      </button>
                      {(app.status === "pending" || app.docs.some((d) => !d.ok)) && (
                        <button onClick={() => setFlagApp(app)}
                          className="px-2.5 py-1.5 text-xs font-semibold text-amber-600 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors">
                          ⚠️ Flag
                        </button>
                      )}
                      <div className="relative">
                        <button onClick={() => setOpenMenuId(openMenuId === app.id ? null : app.id)}
                          className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors z-30 relative">
                          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                            <circle cx="12" cy="5"  r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="12" cy="19" r="1.5" />
                          </svg>
                        </button>
                        {openMenuId === app.id && (
                          <div className="absolute right-0 top-full mt-1 w-52 bg-white border border-gray-100 rounded-xl shadow-xl z-30 py-1">
                            {MENU_ITEMS.map((item) => (
                              <button key={item.label}
                                onClick={() => {
                                  if (item.label === "View Full Application") { setViewApp(app); }
                                  if (item.label === "Flag Application") { setFlagApp(app); }
                                  setOpenMenuId(null);
                                }}
                                className={`w-full flex items-center gap-2.5 px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${item.danger ? "text-red-600" : "text-gray-700"}`}>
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

        {/* Table footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
          <p className="text-sm text-gray-500">Showing 1–{filtered.length} of 847 applications</p>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <button className="px-2.5 py-1 border border-gray-200 rounded-lg text-sm text-gray-500 hover:bg-gray-50">←</button>
              {[1, 2, 3].map((p) => (
                <button key={p} className={`px-2.5 py-1 border rounded-lg text-sm font-semibold ${p === 1 ? "border-indigo-600 bg-indigo-600 text-white" : "border-gray-200 text-gray-500 hover:bg-gray-50"}`}>{p}</button>
              ))}
              <span className="text-gray-400 text-sm px-1">…</span>
              <button className="px-2.5 py-1 border border-gray-200 rounded-lg text-sm text-gray-500 hover:bg-gray-50">85</button>
              <button className="px-2.5 py-1 border border-gray-200 rounded-lg text-sm text-gray-500 hover:bg-gray-50">→</button>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">Rows per page:</span>
              {[10, 25, 50].map((n) => (
                <button key={n} className={`text-sm font-semibold ${n === 10 ? "text-indigo-600" : "text-gray-400 hover:text-gray-600"}`}>{n}</button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Analytics ── */}
      <AnalyticsSummary />
    </div>
  );
}
