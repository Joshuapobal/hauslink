"use client";

import { useState, useEffect, useRef } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

type AppStatus = "Pending" | "Under Review" | "Approved" | "Rejected" | "Withdrawn";

interface Document { label: string; verified: boolean; file?: string }
interface Application {
  id: string;
  initials: string;
  name: string;
  avatarBg: string;
  avatarText: string;
  property: string;
  propertyKey: string;
  price: string;
  status: AppStatus;
  appliedDate: string;
  appliedAgo: string;
  employment: string;
  income: string;
  incomeRaw: number;
  location: string;
  age: number;
  moveIn: string;
  leaseDuration: string;
  matchScore: number;
  verifiedId: boolean;
  documents: Document[];
  coverLetterPreview: string;
  rejectionReason?: string;
  approvedDate?: string;
  rejectedDate?: string;
  email?: string;
  phone?: string;
  nationality?: string;
  gender?: string;
  nationalId?: string;
  currentAddress?: string;
  timeAtAddress?: string;
  reasonMoving?: string;
  employer?: string;
  jobTitle?: string;
  emergencyContact?: string;
  emergencyPhone?: string;
}

// ─── Static application data ──────────────────────────────────────────────────

const INIT_APPS: Application[] = [
  {
    id: "a1", initials: "JH", name: "Joshua Heri",
    avatarBg: "bg-green-100", avatarText: "text-green-700",
    property: "Modern 3 Bed Apartment - Kacyiru", propertyKey: "kacyiru",
    price: "RWF 450,000/month", status: "Approved",
    appliedDate: "10 May 2026", appliedAgo: "4 days ago",
    employment: "Employed", income: "RWF 850,000/mo", incomeRaw: 850000,
    location: "Kacyiru, Kigali", age: 28,
    moveIn: "1 June 2026", leaseDuration: "1 Year",
    matchScore: 92, verifiedId: true,
    documents: [
      { label: "National ID", verified: true, file: "national_id_jh.pdf" },
      { label: "Payslip", verified: true, file: "payslip_may2026.pdf" },
      { label: "Bank Statement", verified: true, file: "bank_stmt_3mo.pdf" },
    ],
    coverLetterPreview: "I am a responsible working professional looking for a comfortable and secure home in Kacyiru. With a stable income of RWF 850,000 per month and 3 years of rental history, I believe I would be an excellent tenant...",
    approvedDate: "10 May 2026",
    email: "joshua.heri@email.com", phone: "+250 788 000 001",
    nationality: "Rwandan", gender: "Male", nationalId: "1 199803 1 234567 8 90",
    currentAddress: "Remera, Kigali", timeAtAddress: "2 years", reasonMoving: "Closer to work",
    employer: "MTN Rwanda", jobTitle: "Software Engineer",
    emergencyContact: "Marie Heri", emergencyPhone: "+250 788 111 111",
  },
  {
    id: "a2", initials: "GU", name: "Grace Uwimana",
    avatarBg: "bg-purple-100", avatarText: "text-purple-700",
    property: "Executive Studio - Kimihurura", propertyKey: "kimihurura",
    price: "RWF 280,000/month", status: "Pending",
    appliedDate: "13 May 2026", appliedAgo: "1 day ago",
    employment: "Self-Employed", income: "RWF 600,000/mo", incomeRaw: 600000,
    location: "Kacyiru, Kigali", age: 30,
    moveIn: "1 July 2026", leaseDuration: "6 Months",
    matchScore: 78, verifiedId: true,
    documents: [
      { label: "National ID", verified: true, file: "national_id_gu.pdf" },
      { label: "Payslip", verified: true, file: "payslip_gu.pdf" },
      { label: "Bank Statement", verified: false },
    ],
    coverLetterPreview: "I am a self-employed boutique owner with a stable business income. I have been running my business for 3 years and maintain a strong financial record. I am looking for a quiet studio to live and work from...",
    email: "grace.uwimana@email.com", phone: "+250 788 000 002",
    nationality: "Rwandan", gender: "Female", nationalId: "1 199603 2 345678 9 01",
    currentAddress: "Kacyiru, Kigali", timeAtAddress: "1 year", reasonMoving: "Larger space needed",
    employer: "Grace's Boutique", jobTitle: "Owner",
    emergencyContact: "Jean Uwimana", emergencyPhone: "+250 788 222 222",
  },
  {
    id: "a3", initials: "PH", name: "Patrick Habimana",
    avatarBg: "bg-green-100", avatarText: "text-green-700",
    property: "Executive Studio - Kimihurura", propertyKey: "kimihurura",
    price: "RWF 280,000/month", status: "Pending",
    appliedDate: "12 May 2026", appliedAgo: "2 days ago",
    employment: "Employed", income: "RWF 720,000/mo", incomeRaw: 720000,
    location: "Kimihurura, Kigali", age: 26,
    moveIn: "15 June 2026", leaseDuration: "1 Year",
    matchScore: 85, verifiedId: true,
    documents: [
      { label: "National ID", verified: true, file: "national_id_ph.pdf" },
      { label: "Payslip", verified: true, file: "payslip_ph.pdf" },
      { label: "Bank Statement", verified: true, file: "bank_ph.pdf" },
      { label: "Employment Letter", verified: true, file: "letter_ph.pdf" },
    ],
    coverLetterPreview: "As a software developer at BK Tech, I am seeking a studio apartment that is close to my workplace. I have a steady income and a clean rental history. I would love to make this studio my home for the next year...",
    email: "patrick.h@email.com", phone: "+250 788 000 003",
    nationality: "Rwandan", gender: "Male", nationalId: "1 200003 1 456789 0 12",
    currentAddress: "Nyamirambo, Kigali", timeAtAddress: "6 months", reasonMoving: "Closer to work",
    employer: "BK Tech", jobTitle: "Software Developer",
    emergencyContact: "Agnes Habimana", emergencyPhone: "+250 788 333 333",
  },
  {
    id: "a4", initials: "AU", name: "Alice Uwase",
    avatarBg: "bg-purple-100", avatarText: "text-purple-700",
    property: "4 Bed Family House - Gisozi", propertyKey: "gisozi",
    price: "RWF 850,000/month", status: "Under Review",
    appliedDate: "8 May 2026", appliedAgo: "6 days ago",
    employment: "Employed", income: "RWF 1,800,000/mo", incomeRaw: 1800000,
    location: "Gisozi, Kigali", age: 35,
    moveIn: "1 June 2026", leaseDuration: "2 Years",
    matchScore: 96, verifiedId: true,
    documents: [
      { label: "National ID", verified: true, file: "national_id_au.pdf" },
      { label: "Payslip", verified: true, file: "payslip_au.pdf" },
      { label: "Bank Statement", verified: true, file: "bank_au.pdf" },
      { label: "Employment Letter", verified: true, file: "letter_au.pdf" },
    ],
    coverLetterPreview: "My family and I are relocating from Nairobi and are looking for a family home in Kigali. As a senior manager at a regional bank, I have the financial stability and references to demonstrate I am a reliable tenant...",
    email: "alice.uwase@email.com", phone: "+250 788 000 004",
    nationality: "Rwandan", gender: "Female", nationalId: "1 198903 2 567890 1 23",
    currentAddress: "Nairobi, Kenya", timeAtAddress: "5 years", reasonMoving: "Relocation",
    employer: "Equity Bank Rwanda", jobTitle: "Senior Manager",
    emergencyContact: "Brian Uwase", emergencyPhone: "+250 788 444 444",
  },
  {
    id: "a5", initials: "DM", name: "David Mugisha",
    avatarBg: "bg-green-100", avatarText: "text-green-700",
    property: "Cosy 2 Bed Apartment - Remera", propertyKey: "remera",
    price: "RWF 320,000/month", status: "Under Review",
    appliedDate: "9 May 2026", appliedAgo: "5 days ago",
    employment: "Student", income: "RWF 350,000/mo", incomeRaw: 350000,
    location: "Kicukiro, Kigali", age: 22,
    moveIn: "1 July 2026", leaseDuration: "6 Months",
    matchScore: 54, verifiedId: true,
    documents: [
      { label: "National ID", verified: true, file: "national_id_dm.pdf" },
      { label: "Payslip", verified: false },
      { label: "Bank Statement", verified: false },
    ],
    coverLetterPreview: "I am a final year student at the University of Rwanda and part-time tutor. My parents will co-sign the lease and guarantee payment. I am responsible, clean and quiet and would make a great tenant...",
    email: "david.m@email.com", phone: "+250 788 000 005",
    nationality: "Rwandan", gender: "Male", nationalId: "1 200403 1 678901 2 34",
    currentAddress: "Kicukiro, Kigali", timeAtAddress: "3 years", reasonMoving: "Lease ending",
    employer: "University of Rwanda", jobTitle: "Student / Tutor",
    emergencyContact: "Paul Mugisha", emergencyPhone: "+250 788 555 555",
  },
  {
    id: "a6", initials: "RM", name: "Robert Mugabo",
    avatarBg: "bg-gray-100", avatarText: "text-gray-600",
    property: "Modern 3 Bed Apartment - Kacyiru", propertyKey: "kacyiru",
    price: "RWF 450,000/month", status: "Rejected",
    appliedDate: "5 May 2026", appliedAgo: "9 days ago",
    employment: "Self-Employed", income: "RWF 400,000/mo", incomeRaw: 400000,
    location: "Rubavu, Rwanda", age: 32,
    moveIn: "1 June 2026", leaseDuration: "1 Year",
    matchScore: 48, verifiedId: true,
    documents: [
      { label: "National ID", verified: true, file: "national_id_rm.pdf" },
      { label: "Payslip", verified: false },
    ],
    coverLetterPreview: "I am looking for a 3 bedroom apartment in Kacyiru for my family. I recently relocated from Rubavu and am setting up a small business in Kigali. My income is growing rapidly...",
    rejectionReason: "Income insufficient for rent amount",
    rejectedDate: "7 May 2026",
    email: "robert.m@email.com", phone: "+250 788 000 006",
    nationality: "Rwandan", gender: "Male", nationalId: "1 199203 1 789012 3 45",
    currentAddress: "Rubavu, Rwanda", timeAtAddress: "5 years", reasonMoving: "Relocation",
    employer: "Mugabo Trading Co.", jobTitle: "Owner",
    emergencyContact: "Claire Mugabo", emergencyPhone: "+250 788 666 666",
  },
  {
    id: "a7", initials: "SN", name: "Sarah Nakato",
    avatarBg: "bg-purple-100", avatarText: "text-purple-700",
    property: "Office Space - CBD Kigali", propertyKey: "office-cbd",
    price: "RWF 1,200,000/month", status: "Pending",
    appliedDate: "14 May 2026", appliedAgo: "Today",
    employment: "Employed (Company)", income: "RWF 5,000,000/mo", incomeRaw: 5000000,
    location: "Kampala, Uganda", age: 38,
    moveIn: "1 June 2026", leaseDuration: "1 Year",
    matchScore: 99, verifiedId: true,
    documents: [
      { label: "National ID", verified: true, file: "national_id_sn.pdf" },
      { label: "Payslip", verified: true, file: "payslip_sn.pdf" },
      { label: "Bank Statement", verified: true, file: "bank_sn.pdf" },
      { label: "Employment Letter", verified: true, file: "letter_sn.pdf" },
    ],
    coverLetterPreview: "Our company is expanding operations into Rwanda and we are looking for a professional office space in the CBD. We have been operating for 10 years in Uganda and maintain excellent business records...",
    email: "sarah.nakato@companyke.com", phone: "+256 700 000 001",
    nationality: "Ugandan", gender: "Female", nationalId: "UG-NAT-123456",
    currentAddress: "Kampala, Uganda", timeAtAddress: "10 years", reasonMoving: "Business expansion",
    employer: "Nakato Enterprises Ltd", jobTitle: "CEO",
    emergencyContact: "Mark Nakato", emergencyPhone: "+256 700 111 111",
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

const BORDER_CLS: Record<AppStatus, string> = {
  Pending: "border-l-amber-400",
  "Under Review": "border-l-blue-500",
  Approved: "border-l-green-500",
  Rejected: "border-l-red-500",
  Withdrawn: "border-l-gray-400",
};

const BADGE_CLS: Record<AppStatus, string> = {
  Pending: "bg-amber-100 text-amber-700",
  "Under Review": "bg-blue-100 text-blue-700",
  Approved: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-700",
  Withdrawn: "bg-gray-100 text-gray-600",
};

const BADGE_LABEL: Record<AppStatus, string> = {
  Pending: "Pending",
  "Under Review": "Under Review",
  Approved: "Approved ✓",
  Rejected: "Rejected ✗",
  Withdrawn: "Withdrawn",
};

function matchColor(score: number) {
  if (score >= 80) return { bar: "bg-green-500", text: "text-green-600" };
  if (score >= 60) return { bar: "bg-amber-400", text: "text-amber-600" };
  return { bar: "bg-red-500", text: "text-red-600" };
}

// ─── Application Card ─────────────────────────────────────────────────────────

function AppCard({
  app,
  selected,
  onSelect,
  menuOpen,
  onMenuToggle,
  onView,
  onApprove,
  onReject,
  onSchedule,
}: {
  app: Application;
  selected: boolean;
  onSelect: (id: string) => void;
  menuOpen: boolean;
  onMenuToggle: () => void;
  onView: () => void;
  onApprove: () => void;
  onReject: () => void;
  onSchedule: () => void;
}) {
  const mc = matchColor(app.matchScore);
  const incomeRatio = app.price
    ? Math.round((parseInt(app.price.replace(/[^\d]/g, ""), 10) / app.incomeRaw) * 100)
    : 0;

  return (
    <div className={`bg-white rounded-xl border border-gray-200 border-l-4 ${BORDER_CLS[app.status]} shadow-sm hover:shadow-md transition-shadow`}>
      {/* Header */}
      <div className="flex items-start gap-3 p-4 pb-0">
        {/* Checkbox */}
        <input
          type="checkbox"
          checked={selected}
          onChange={() => onSelect(app.id)}
          className="mt-1.5 h-4 w-4 accent-indigo-600 shrink-0 cursor-pointer"
        />

        {/* Avatar */}
        <div className={`h-11 w-11 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${app.avatarBg} ${app.avatarText}`}>
          {app.initials}
        </div>

        {/* Name + verification */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <p className="text-base font-bold text-gray-900">{app.name}</p>
            {app.verifiedId ? (
              <span className="text-xs font-semibold text-green-600">Verified ID ✅</span>
            ) : (
              <span className="text-xs font-semibold text-amber-600">⚠️ Documents Pending</span>
            )}
          </div>
          <p className="text-xs text-gray-400 mt-0.5">Applied {app.appliedAgo} · {app.appliedDate}</p>
        </div>

        {/* Status badge */}
        <div className="flex items-center gap-2 shrink-0">
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${BADGE_CLS[app.status]}`}>
            {BADGE_LABEL[app.status]}
          </span>

          {/* Three-dot menu */}
          <div className="relative">
            <button
              onClick={(e) => { e.stopPropagation(); onMenuToggle(); }}
              className="h-7 w-7 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
            >
              <span className="text-lg leading-none">⋮</span>
            </button>
            {menuOpen && (
              <div className="absolute right-0 top-8 w-48 bg-white rounded-xl shadow-xl border border-gray-100 z-20 py-1 overflow-hidden">
                {[
                  { icon: "👁", label: "View Full Application", action: onView },
                  { icon: "💬", label: "Message Tenant" },
                  { icon: "📞", label: "Schedule Interview", action: onSchedule },
                  { icon: "📋", label: "Duplicate Application" },
                ].map((item) => (
                  <button
                    key={item.label}
                    onClick={(e) => { e.stopPropagation(); item.action?.(); }}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 text-left"
                  >
                    <span>{item.icon}</span>{item.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="px-4 pb-4 pt-3 space-y-3 ml-7">
        {/* Property row */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <div className="flex items-center gap-1.5">
            <svg className="h-4 w-4 text-gray-400 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            <span className="text-sm font-semibold text-gray-800">{app.property}</span>
          </div>
          <span className="text-sm font-bold text-green-600">{app.price}</span>
          <span className="text-xs text-gray-500">Move-in: <span className="font-medium text-gray-700">{app.moveIn}</span></span>
          <span className="text-xs text-gray-500">Lease: <span className="font-medium text-gray-700">{app.leaseDuration}</span></span>
        </div>

        {/* Info pills */}
        <div className="flex flex-wrap gap-2">
          {[
            { icon: "💼", label: app.employment },
            { icon: "💰", label: `${app.income} income` },
            { icon: "📍", label: app.location },
            { icon: "🎂", label: `${app.age} years old` },
          ].map((pill) => (
            <span key={pill.label} className="flex items-center gap-1 bg-gray-50 border border-gray-100 rounded-full px-3 py-1 text-xs text-gray-700">
              <span>{pill.icon}</span>{pill.label}
            </span>
          ))}
        </div>

        {/* Cover letter preview */}
        <div className="bg-gray-50 rounded-lg p-3">
          <p className="text-xs text-gray-600 italic leading-relaxed line-clamp-2">&ldquo;{app.coverLetterPreview}&rdquo;</p>
          <button onClick={onView} className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 mt-1">
            Read full application →
          </button>
        </div>

        {/* Documents */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-gray-500 shrink-0">Documents:</span>
          {app.documents.map((doc) => (
            <span key={doc.label} className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${doc.verified ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"}`}>
              {doc.verified ? "✅" : "⚠️"} {doc.label}{!doc.verified && " (pending)"}
            </span>
          ))}
        </div>

        {/* Match score */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-medium text-gray-500">Match Score:</span>
            <span className={`text-xs font-bold ${mc.text}`}>{app.matchScore}% Match</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className={`h-full rounded-full ${mc.bar} transition-all duration-500`} style={{ width: `${app.matchScore}%` }} />
          </div>
          <p className="text-xs text-gray-400 mt-1">Based on income ({incomeRatio}% of monthly income), employment and document completeness</p>
        </div>

        {/* Rejection info */}
        {app.status === "Rejected" && (
          <div className="text-xs space-y-0.5">
            <p className="text-red-600 font-semibold">Reason: {app.rejectionReason}</p>
            <p className="text-red-400">Rejected on {app.rejectedDate}</p>
          </div>
        )}

        {/* Approval info */}
        {app.status === "Approved" && (
          <p className="text-xs text-green-600 font-semibold">Approved on {app.approvedDate}</p>
        )}

        {/* Action buttons */}
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-gray-100">
          {/* Common: View */}
          <button onClick={onView} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
            👁 {app.status === "Pending" ? "View Full Application" : "View Details"}
          </button>

          {app.status === "Pending" && (
            <button onClick={onSchedule} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
              📞 Schedule Interview
            </button>
          )}

          {(app.status === "Under Review" || app.status === "Approved") && (
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
              💬 Message Tenant
            </button>
          )}

          {app.status === "Approved" && (
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors ml-auto">
              🔑 Create Tenancy
            </button>
          )}

          {(app.status === "Pending" || app.status === "Under Review") && (
            <>
              <div className="ml-auto flex gap-2">
                <button
                  onClick={onApprove}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors"
                >
                  ✓ Approve
                </button>
                <button
                  onClick={onReject}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                >
                  ✗ Reject
                </button>
              </div>
            </>
          )}

          {app.status === "Rejected" && (
            <button onClick={onView} className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-gray-500 hover:text-gray-700 transition-colors text-xs ml-auto">
              View details →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── View Modal ───────────────────────────────────────────────────────────────

type ModalTab = "personal" | "employment" | "documents" | "cover" | "history";

function ViewModal({ app, onClose, onApprove, onReject, onSchedule }: {
  app: Application;
  onClose: () => void;
  onApprove: () => void;
  onReject: () => void;
  onSchedule: () => void;
}) {
  const [tab, setTab] = useState<ModalTab>("personal");
  const TABS: { key: ModalTab; label: string }[] = [
    { key: "personal", label: "Personal Info" },
    { key: "employment", label: "Employment" },
    { key: "documents", label: "Documents" },
    { key: "cover", label: "Cover Letter" },
    { key: "history", label: "History" },
  ];
  const rentNum = parseInt(app.price.replace(/[^\d]/g, ""), 10);
  const ratio = Math.round((rentNum / app.incomeRaw) * 100);

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
        {/* Modal header */}
        <div className="flex items-start justify-between px-6 py-4 border-b border-gray-100 shrink-0">
          <div>
            <div className="flex items-center gap-3 mb-0.5">
              <div className={`h-9 w-9 rounded-full flex items-center justify-center text-sm font-bold ${app.avatarBg} ${app.avatarText}`}>{app.initials}</div>
              <h2 className="text-base font-bold text-gray-900">{app.name}</h2>
              <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${BADGE_CLS[app.status]}`}>{BADGE_LABEL[app.status]}</span>
            </div>
            <p className="text-xs text-gray-500 ml-12">Application for: <span className="font-semibold text-gray-700">{app.property}</span></p>
            <p className="text-xs text-gray-400 ml-12">Applied: {app.appliedDate} at 10:23 AM</p>
          </div>
          <button onClick={onClose} className="h-8 w-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors shrink-0">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-100 shrink-0 overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-5 py-3 text-xs font-semibold whitespace-nowrap transition-colors border-b-2 ${
                tab === t.key ? "border-indigo-600 text-indigo-600" : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="flex-1 overflow-y-auto px-6 py-5">

          {/* Personal Info */}
          {tab === "personal" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                ["Full Name", app.name],
                ["Date of Birth", `${app.age} years old`],
                ["Email", app.email ?? "—"],
                ["Phone", app.phone ?? "—"],
                ["WhatsApp", app.phone ?? "—"],
                ["Nationality", app.nationality ?? "—"],
                ["Gender", app.gender ?? "—"],
                ["National ID", app.nationalId ?? "—"],
                ["Current Address", app.currentAddress ?? "—"],
                ["Time at Address", app.timeAtAddress ?? "—"],
                ["Reason for Moving", app.reasonMoving ?? "—"],
              ].map(([label, value]) => (
                <div key={label} className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500 font-medium mb-0.5">{label}</p>
                  <p className="text-sm font-semibold text-gray-900">{value}</p>
                </div>
              ))}
            </div>
          )}

          {/* Employment */}
          {tab === "employment" && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full">{app.employment}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  ["Employer / Business", app.employer ?? "—"],
                  ["Job Title / Role", app.jobTitle ?? "—"],
                  ["Work Address", app.location],
                  ["Duration", app.timeAtAddress ?? "—"],
                ].map(([label, value]) => (
                  <div key={label} className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-500 font-medium mb-0.5">{label}</p>
                    <p className="text-sm font-semibold text-gray-900">{value}</p>
                  </div>
                ))}
              </div>

              {/* Income highlight */}
              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                <p className="text-xs font-medium text-gray-600 mb-1">Monthly Income</p>
                <p className="text-2xl font-extrabold text-green-600">{app.income}</p>
                <div className="mt-2">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-gray-600">Income to Rent Ratio</span>
                    <span className={`font-bold ${ratio > 40 ? "text-amber-600" : "text-green-600"}`}>{ratio}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${ratio > 40 ? "bg-amber-400" : "bg-green-500"}`} style={{ width: `${Math.min(ratio, 100)}%` }} />
                  </div>
                </div>
              </div>

              {ratio > 40 && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 text-xs text-amber-800">
                  ⚠️ Recommended: Rent should not exceed 40% of monthly income. This applicant&apos;s rent is {ratio}% of their income.
                </div>
              )}

              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500 font-medium mb-1">Emergency Contact</p>
                <p className="text-sm font-semibold text-gray-900">{app.emergencyContact} — {app.emergencyPhone}</p>
              </div>
            </div>
          )}

          {/* Documents */}
          {tab === "documents" && (
            <div className="space-y-3">
              {app.documents.map((doc) => (
                <div key={doc.label} className={`rounded-xl border p-4 flex items-center justify-between gap-4 ${doc.verified ? "border-green-200 bg-green-50" : "border-amber-200 bg-amber-50"}`}>
                  <div className="flex items-center gap-3">
                    <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${doc.verified ? "bg-green-200" : "bg-amber-200"}`}>
                      <svg className={`h-5 w-5 ${doc.verified ? "text-green-700" : "text-amber-700"}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{doc.label}</p>
                      {doc.file ? (
                        <p className="text-xs text-gray-500">{doc.file} · 2.4 MB · Uploaded {app.appliedDate}</p>
                      ) : (
                        <p className="text-xs text-amber-600 font-medium">Not yet uploaded</p>
                      )}
                    </div>
                  </div>
                  {doc.verified && (
                    <div className="flex gap-2 shrink-0">
                      <button className="px-3 py-1.5 text-xs font-semibold text-blue-600 bg-white border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors">View</button>
                      <button className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">Download</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Cover Letter */}
          {tab === "cover" && (
            <div>
              <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                <p className="text-xs text-gray-400 mb-3">Submitted: {app.appliedDate}</p>
                <p className="text-sm text-gray-700 leading-relaxed">&ldquo;{app.coverLetterPreview}&rdquo;</p>
                <p className="text-sm text-gray-700 leading-relaxed mt-3">I have a clean rental history with references available upon request. I am a non-smoker, do not own any pets, and keep a quiet, organized household. I would be happy to meet in person or on a video call at your convenience to discuss the application further.</p>
                <p className="text-sm text-gray-700 leading-relaxed mt-3">Thank you for considering my application. I look forward to hearing from you.</p>
                <p className="text-sm font-semibold text-gray-900 mt-4">Sincerely,<br />{app.name}</p>
              </div>
            </div>
          )}

          {/* History */}
          {tab === "history" && (
            <div className="space-y-4">
              {[
                { dot: "bg-blue-500", text: "Application submitted", time: `${app.appliedDate} · 10:23 AM`, detail: "Application form completed and submitted online." },
                { dot: "bg-green-500", text: "Documents verified", time: `${app.appliedDate} · 2:00 PM`, detail: "Uploaded documents were reviewed and confirmed." },
                ...(app.status !== "Pending"
                  ? [{ dot: "bg-blue-600", text: "Under review", time: `${app.appliedDate} · 5:00 PM`, detail: "Application moved to under review by landlord." }]
                  : []),
                ...(app.status === "Approved"
                  ? [{ dot: "bg-green-600", text: "Application approved ✓", time: `${app.approvedDate} · 9:00 AM`, detail: "Landlord approved the application. Tenant notified via email." }]
                  : []),
                ...(app.status === "Rejected"
                  ? [{ dot: "bg-red-500", text: "Application rejected ✗", time: `${app.rejectedDate} · 11:00 AM`, detail: `Reason: ${app.rejectionReason}. Tenant notified via email.` }]
                  : []),
              ].map((ev, i, arr) => (
                <div key={i} className="flex gap-3">
                  <div className="flex flex-col items-center shrink-0">
                    <span className={`h-3 w-3 rounded-full mt-1 ${ev.dot}`} />
                    {i < arr.length - 1 && <span className="w-px flex-1 bg-gray-200 mt-1" />}
                  </div>
                  <div className="pb-4">
                    <p className="text-sm font-semibold text-gray-900">{ev.text}</p>
                    <p className="text-xs text-gray-400">{ev.time}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{ev.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal footer */}
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-t border-gray-100 shrink-0">
          <div className="flex gap-2">
            <button onClick={onSchedule} className="px-4 py-2 text-sm font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors">
              📞 Schedule Interview
            </button>
            <button className="px-4 py-2 text-sm font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors">
              💬 Message Tenant
            </button>
          </div>
          {(app.status === "Pending" || app.status === "Under Review") && (
            <div className="flex gap-2">
              <button onClick={() => { onClose(); onReject(); }} className="px-4 py-2 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors">
                ✗ Reject Application
              </button>
              <button onClick={() => { onClose(); onApprove(); }} className="px-5 py-2 text-sm font-bold text-white bg-green-600 hover:bg-green-700 rounded-xl transition-colors">
                ✓ Approve Application
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function LandlordApplicationsPage() {
  const [apps, setApps] = useState<Application[]>(INIT_APPS);
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [propertyFilter, setPropertyFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Modals
  const [viewId, setViewId] = useState<string | null>(null);
  const [approveModal, setApproveModal] = useState<{ open: boolean; id: string; name: string; property: string; message: string }>({ open: false, id: "", name: "", property: "", message: "" });
  const [rejectModal, setRejectModal] = useState<{ open: boolean; id: string; name: string; reason: string; message: string }>({ open: false, id: "", name: "", reason: "", message: "" });
  const [scheduleModal, setScheduleModal] = useState<{ open: boolean; id: string; name: string; type: string; date: string; time: string; location: string; note: string }>({ open: false, id: "", name: "", type: "viewing", date: "", time: "", location: "", note: "" });

  useEffect(() => {
    function h() { setOpenMenuId(null); }
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  function toggleSelect(id: string) {
    setSelectedIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  }

  function openApprove(app: Application) {
    setApproveModal({ open: true, id: app.id, name: app.name, property: app.property, message: "" });
  }
  function openReject(app: Application) {
    setRejectModal({ open: true, id: app.id, name: app.name, reason: "", message: "" });
  }
  function openSchedule(app: Application) {
    setScheduleModal({ open: true, id: app.id, name: app.name, type: "viewing", date: "", time: "", location: "", note: "" });
  }

  function confirmApprove() {
    setApps((prev) => prev.map((a) => a.id === approveModal.id ? { ...a, status: "Approved", approvedDate: "14 May 2026" } : a));
    setApproveModal({ open: false, id: "", name: "", property: "", message: "" });
  }
  function confirmReject() {
    setApps((prev) => prev.map((a) => a.id === rejectModal.id ? { ...a, status: "Rejected", rejectionReason: rejectModal.reason || "Application declined", rejectedDate: "14 May 2026" } : a));
    setRejectModal({ open: false, id: "", name: "", reason: "", message: "" });
  }
  function bulkApprove() {
    setApps((prev) => prev.map((a) => selectedIds.includes(a.id) && (a.status === "Pending" || a.status === "Under Review") ? { ...a, status: "Approved", approvedDate: "14 May 2026" } : a));
    setSelectedIds([]);
  }
  function bulkReject() {
    setApps((prev) => prev.map((a) => selectedIds.includes(a.id) && (a.status === "Pending" || a.status === "Under Review") ? { ...a, status: "Rejected", rejectionReason: "Bulk rejected", rejectedDate: "14 May 2026" } : a));
    setSelectedIds([]);
  }

  const statusMap: Record<string, AppStatus[]> = {
    all: ["Pending", "Under Review", "Approved", "Rejected", "Withdrawn"],
    pending: ["Pending"],
    "under-review": ["Under Review"],
    approved: ["Approved"],
    rejected: ["Rejected"],
  };

  const filtered = apps.filter((a) => {
    const tabMatch = (statusMap[activeTab] ?? []).includes(a.status);
    const searchMatch = !searchQuery || a.name.toLowerCase().includes(searchQuery.toLowerCase()) || a.property.toLowerCase().includes(searchQuery.toLowerCase());
    const statusMatch = statusFilter === "all" || a.status === statusFilter;
    const propMatch = propertyFilter === "all" || a.propertyKey === propertyFilter;
    return tabMatch && searchMatch && statusMatch && propMatch;
  }).sort((a, b) => {
    if (sortBy === "newest") return b.appliedDate.localeCompare(a.appliedDate);
    if (sortBy === "oldest") return a.appliedDate.localeCompare(b.appliedDate);
    if (sortBy === "name") return a.name.localeCompare(b.name);
    if (sortBy === "income") return b.incomeRaw - a.incomeRaw;
    return 0;
  });

  const counts = {
    all: apps.length,
    pending: apps.filter((a) => a.status === "Pending").length,
    "under-review": apps.filter((a) => a.status === "Under Review").length,
    approved: apps.filter((a) => a.status === "Approved").length,
    rejected: apps.filter((a) => a.status === "Rejected").length,
  };

  const viewApp = viewId ? apps.find((a) => a.id === viewId) : null;
  const anyModalOpen = !!viewApp || approveModal.open || rejectModal.open || scheduleModal.open;
  const scheduleApp = scheduleModal.open ? apps.find((a) => a.id === scheduleModal.id) : null;
  const approveApp = approveModal.open ? apps.find((a) => a.id === approveModal.id) : null;
  const rejectApp = rejectModal.open ? apps.find((a) => a.id === rejectModal.id) : null;

  return (
    <div className="p-6 min-h-screen bg-gray-50 space-y-5 pb-24">

      {/* ── Top bar ───────────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Rental Applications</h1>
          <p className="text-sm text-gray-500 mt-0.5">Review and manage tenant applications for your properties</p>
        </div>
        <button className="relative p-2.5 rounded-xl bg-white border border-gray-200 text-gray-500 hover:bg-gray-50 shadow-sm transition-colors">
          <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <span className="absolute top-1 right-1 h-4 w-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">3</span>
        </button>
      </div>

      {/* ── Stats row ─────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 xl:grid-cols-5 gap-3">
        {[
          { label: "Total Applications", value: "23", sub: "All time", iconBg: "bg-blue-100", iconColor: "text-blue-600", icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg> },
          { label: "Pending Review", value: "8", sub: "Needs your attention", iconBg: "bg-amber-100", iconColor: "text-amber-600", icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
          { label: "Under Review", value: "4", sub: "Currently reviewing", iconBg: "bg-blue-100", iconColor: "text-blue-600", icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg> },
          { label: "Approved", value: "7", sub: "Accepted tenants", iconBg: "bg-green-100", iconColor: "text-green-600", icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
          { label: "Rejected", value: "4", sub: "Declined applications", iconBg: "bg-red-100", iconColor: "text-red-600", icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
        ].map((card) => (
          <div key={card.label} className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-3">
            <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${card.iconBg} ${card.iconColor}`}>{card.icon}</div>
            <div className="min-w-0">
              <p className="text-xs text-gray-500 font-medium truncate">{card.label}</p>
              <p className="text-xl font-extrabold text-gray-900 leading-tight">{card.value}</p>
              <p className="text-xs text-gray-400 truncate">{card.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Filter bar ────────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search by tenant name or property..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm text-black placeholder-gray-400 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 text-sm text-black bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400">
          <option className="text-black" value="all">All Status</option>
          <option className="text-black" value="Pending">Pending</option>
          <option className="text-black" value="Under Review">Under Review</option>
          <option className="text-black" value="Approved">Approved</option>
          <option className="text-black" value="Rejected">Rejected</option>
          <option className="text-black" value="Withdrawn">Withdrawn</option>
        </select>
        <select value={propertyFilter} onChange={(e) => setPropertyFilter(e.target.value)} className="px-3 py-2 text-sm text-black bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400">
          <option className="text-black" value="all">All Properties</option>
          <option className="text-black" value="kacyiru">Kacyiru Apartment</option>
          <option className="text-black" value="gisozi">Gisozi House</option>
          <option className="text-black" value="kimihurura">Studio Kimihurura</option>
          <option className="text-black" value="office-cbd">Office CBD</option>
          <option className="text-black" value="remera">Remera Apartment</option>
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-3 py-2 text-sm text-black bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400">
          <option className="text-black" value="newest">Newest First</option>
          <option className="text-black" value="oldest">Oldest First</option>
          <option className="text-black" value="name">Name A–Z</option>
          <option className="text-black" value="income">Income High to Low</option>
        </select>
      </div>

      {/* ── Status tabs ───────────────────────────────────────────────────────── */}
      <div className="flex gap-1 border-b border-gray-200 overflow-x-auto">
        {[
          { key: "all", label: "All", count: counts.all },
          { key: "pending", label: "Pending", count: counts.pending },
          { key: "under-review", label: "Under Review", count: counts["under-review"] },
          { key: "approved", label: "Approved", count: counts.approved },
          { key: "rejected", label: "Rejected", count: counts.rejected },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2.5 text-xs font-semibold whitespace-nowrap border-b-2 transition-colors ${
              activeTab === tab.key ? "border-indigo-600 text-indigo-600" : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab.label}
            <span className={`ml-1.5 px-1.5 py-0.5 rounded-full text-xs ${activeTab === tab.key ? "bg-indigo-100 text-indigo-700" : "bg-gray-100 text-gray-500"}`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* ── Application cards ─────────────────────────────────────────────────── */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 py-16 text-center">
          <p className="text-gray-400 text-sm">No applications match your filters.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((app) => (
            <AppCard
              key={app.id}
              app={app}
              selected={selectedIds.includes(app.id)}
              onSelect={toggleSelect}
              menuOpen={openMenuId === app.id}
              onMenuToggle={() => setOpenMenuId((prev) => (prev === app.id ? null : app.id))}
              onView={() => setViewId(app.id)}
              onApprove={() => openApprove(app)}
              onReject={() => openReject(app)}
              onSchedule={() => openSchedule(app)}
            />
          ))}
        </div>
      )}

      {/* ── Bulk actions bar ──────────────────────────────────────────────────── */}
      {selectedIds.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 bg-gray-900 text-white px-5 py-3 rounded-2xl shadow-2xl">
          <span className="text-sm font-semibold">{selectedIds.length} application{selectedIds.length > 1 ? "s" : ""} selected</span>
          <div className="w-px h-5 bg-white/20" />
          <button onClick={bulkApprove} className="px-3 py-1.5 text-xs font-bold text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors">
            ✓ Approve All
          </button>
          <button onClick={bulkReject} className="px-3 py-1.5 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors">
            ✗ Reject All
          </button>
          <button onClick={() => setSelectedIds([])} className="px-3 py-1.5 text-xs font-semibold text-gray-300 hover:text-white transition-colors">
            Cancel
          </button>
        </div>
      )}

      {/* ── View Full Application Modal ────────────────────────────────────────── */}
      {viewApp && (
        <ViewModal
          app={viewApp}
          onClose={() => setViewId(null)}
          onApprove={() => { setViewId(null); openApprove(viewApp); }}
          onReject={() => { setViewId(null); openReject(viewApp); }}
          onSchedule={() => { setViewId(null); openSchedule(viewApp); }}
        />
      )}

      {/* ── Approve / Reject / Schedule Modal backdrop ────────────────────────── */}
      {(approveModal.open || rejectModal.open || scheduleModal.open) && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => { setApproveModal((p) => ({ ...p, open: false })); setRejectModal((p) => ({ ...p, open: false })); setScheduleModal((p) => ({ ...p, open: false })); }}
        >
          {/* Approve Modal */}
          {approveModal.open && approveApp && (
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
              <div className="flex flex-col items-center text-center mb-5">
                <div className="h-14 w-14 rounded-full bg-green-100 flex items-center justify-center mb-3">
                  <svg className="h-7 w-7 text-green-600" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900">Approve this application?</h3>
                <div className="mt-3 bg-gray-50 rounded-lg px-4 py-3 w-full text-left">
                  <p className="text-sm font-bold text-gray-900">{approveApp.name}</p>
                  <p className="text-xs text-gray-500">{approveApp.property}</p>
                </div>
              </div>
              <div className="bg-green-50 border border-green-100 rounded-xl px-4 py-3 mb-4 space-y-1.5">
                <p className="text-xs font-bold text-green-800 mb-2">By approving, you will:</p>
                {["Notify the tenant immediately via email", "Reject all other pending applications for this property automatically", "Enable you to create a tenancy agreement"].map((item) => (
                  <p key={item} className="text-xs text-green-700 flex items-start gap-2"><span className="shrink-0">✅</span>{item}</p>
                ))}
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Personal message to tenant (optional)</label>
                <textarea
                  rows={3}
                  value={approveModal.message}
                  onChange={(e) => setApproveModal((p) => ({ ...p, message: e.target.value }))}
                  placeholder="Add a personal message to the tenant..."
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 resize-none"
                />
              </div>
              <div className="flex gap-3">
                <button onClick={() => setApproveModal((p) => ({ ...p, open: false }))} className="flex-1 px-4 py-2.5 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors">Cancel</button>
                <button onClick={confirmApprove} className="flex-1 px-4 py-2.5 text-sm font-bold text-white bg-green-600 hover:bg-green-700 rounded-xl transition-colors">Yes, Approve</button>
              </div>
            </div>
          )}

          {/* Reject Modal */}
          {rejectModal.open && rejectApp && (
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
              <div className="flex flex-col items-center text-center mb-5">
                <div className="h-14 w-14 rounded-full bg-red-100 flex items-center justify-center mb-3">
                  <svg className="h-7 w-7 text-red-600" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900">Reject this application?</h3>
                <div className="mt-3 bg-gray-50 rounded-lg px-4 py-2.5 w-full text-left">
                  <p className="text-sm font-bold text-gray-900">{rejectApp.name}</p>
                  <p className="text-xs text-gray-500">{rejectApp.property}</p>
                </div>
              </div>
              <div className="space-y-3 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Rejection reason <span className="text-red-500">*</span></label>
                  <select value={rejectModal.reason} onChange={(e) => setRejectModal((p) => ({ ...p, reason: e.target.value }))} className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-red-400">
                    <option className="text-black" value="">Select reason</option>
                    {["Insufficient income", "Incomplete documents", "Property no longer available", "Another applicant selected", "Failed background check", "Other"].map((r) => (
                      <option key={r} className="text-black" value={r}>{r}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Additional message (optional)</label>
                  <textarea
                    rows={3}
                    value={rejectModal.message}
                    onChange={(e) => setRejectModal((p) => ({ ...p, message: e.target.value }))}
                    placeholder="You may add a polite explanation..."
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-red-400 resize-none"
                  />
                </div>
              </div>
              <div className="bg-blue-50 border border-blue-100 rounded-lg px-4 py-3 mb-4 flex gap-2">
                <span className="text-blue-500 shrink-0">ℹ️</span>
                <p className="text-xs text-blue-700">The tenant will receive an email notification with your reason. Being respectful helps maintain HausLink&apos;s community standards.</p>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setRejectModal((p) => ({ ...p, open: false }))} className="flex-1 px-4 py-2.5 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors">Cancel</button>
                <button onClick={confirmReject} className="flex-1 px-4 py-2.5 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors">Send Rejection</button>
              </div>
            </div>
          )}

          {/* Schedule Interview Modal */}
          {scheduleModal.open && scheduleApp && (
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
              <div className="flex flex-col items-center text-center mb-5">
                <div className="h-14 w-14 rounded-full bg-indigo-100 flex items-center justify-center mb-3">
                  <svg className="h-7 w-7 text-indigo-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900">Schedule a Viewing or Interview</h3>
                <p className="text-sm font-semibold text-gray-600 mt-1">{scheduleApp.name}</p>
              </div>
              <div className="space-y-4">
                {/* Type radio */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Interview type</label>
                  <div className="space-y-2">
                    {[
                      { value: "viewing", label: "Property Viewing", desc: "Tenant visits the property" },
                      { value: "video", label: "Video Call", desc: "Online interview" },
                      { value: "phone", label: "Phone Call", desc: "Quick phone screening" },
                    ].map((opt) => (
                      <label key={opt.value} className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${scheduleModal.type === opt.value ? "border-indigo-400 bg-indigo-50" : "border-gray-200 hover:border-gray-300"}`}>
                        <input type="radio" name="interview-type" value={opt.value} checked={scheduleModal.type === opt.value} onChange={() => setScheduleModal((p) => ({ ...p, type: opt.value }))} className="accent-indigo-600" />
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{opt.label}</p>
                          <p className="text-xs text-gray-500">{opt.desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                    <input type="date" value={scheduleModal.date} onChange={(e) => setScheduleModal((p) => ({ ...p, date: e.target.value }))} className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                    <select value={scheduleModal.time} onChange={(e) => setScheduleModal((p) => ({ ...p, time: e.target.value }))} className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400">
                      <option className="text-black" value="">Select time</option>
                      {["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"].map((t) => (
                        <option key={t} className="text-black" value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {scheduleModal.type === "viewing" && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location / Meeting point</label>
                    <input type="text" value={scheduleModal.location} onChange={(e) => setScheduleModal((p) => ({ ...p, location: e.target.value }))} placeholder="Property address or meeting point" className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400" />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Note to tenant (optional)</label>
                  <textarea rows={2} value={scheduleModal.note} onChange={(e) => setScheduleModal((p) => ({ ...p, note: e.target.value }))} placeholder="Any special instructions..." className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none" />
                </div>
              </div>

              <div className="flex gap-3 mt-5">
                <button onClick={() => setScheduleModal((p) => ({ ...p, open: false }))} className="flex-1 px-4 py-2.5 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors">Cancel</button>
                <button onClick={() => setScheduleModal((p) => ({ ...p, open: false }))} className="flex-1 px-4 py-2.5 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors">Send Invitation</button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
