"use client";

import { useState } from "react";
import Link from "next/link";

type Tab = "profile" | "security" | "notifications" | "payments" | "mobile" | "language" | "privacy" | "help" | "delete";

const IC = "w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400";
const SC = "w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400";
const TA = "w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none";

function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button type="button" onClick={() => onChange(!on)} className="relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors duration-200 focus:outline-none" style={{ backgroundColor: on ? "#4f46e5" : "#d1d5db" }}>
      <span className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-all duration-200" style={{ left: on ? "22px" : "2px" }} />
    </button>
  );
}

function PwEye({ show, toggle }: { show: boolean; toggle: () => void }) {
  return (
    <button type="button" onClick={toggle} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors">
      <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        {show ? (
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
        ) : (
          <>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </>
        )}
      </svg>
    </button>
  );
}

const SETTINGS_TABS: { key: Tab; icon: string; label: string; danger?: boolean }[] = [
  { key: "profile", icon: "👤", label: "Profile Information" },
  { key: "security", icon: "🔒", label: "Password & Security" },
  { key: "notifications", icon: "🔔", label: "Notifications" },
  { key: "payments", icon: "💳", label: "Payment Methods" },
  { key: "mobile", icon: "📱", label: "Mobile & WhatsApp" },
  { key: "language", icon: "🌍", label: "Language & Region" },
  { key: "privacy", icon: "🛡️", label: "Privacy & Data" },
  { key: "help", icon: "❓", label: "Help & Support" },
  { key: "delete", icon: "🗑️", label: "Delete Account", danger: true },
];

const FAQS = [
  { q: "How do I list my first property?", a: "Go to My Properties → Add New Property and follow the 4-step form to add your property details, photos, pricing and availability." },
  { q: "How long does application review take?", a: "Landlords typically respond within 1-3 business days. You'll receive a notification as soon as there's an update on your application." },
  { q: "What payment methods are accepted?", a: "HausLink accepts MTN Mobile Money, Airtel Money, and Visa/Mastercard credit or debit cards. More payment options coming soon." },
  { q: "How is my data protected?", a: "All data is encrypted using industry-standard SSL encryption. We never share your personal data with third parties without your consent." },
  { q: "How do I report a problem?", a: "Use the Report button on any listing or contact our support team via Live Chat, Email, or WhatsApp. We aim to resolve all issues within 24 hours." },
];

const NOTIF_CATS = [
  { key: "applications", label: "Applications", desc: "When someone applies for your property", email: true, sms: true, inApp: true },
  { key: "payments", label: "Payments", desc: "Rent received, payment reminders, receipts", email: true, sms: true, inApp: true },
  { key: "maintenance", label: "Maintenance Requests", desc: "New requests, status updates, resolved", email: true, sms: false, inApp: true },
  { key: "messages", label: "Messages", desc: "New messages from tenants/landlords", email: false, sms: false, inApp: true },
  { key: "lease", label: "Lease & Tenancy", desc: "Lease renewals, expiry reminders", email: true, sms: true, inApp: true },
  { key: "platform", label: "Platform Updates", desc: "New features, HausLink announcements", email: true, sms: false, inApp: true },
  { key: "marketing", label: "Marketing", desc: "Tips, property insights, special offers", email: false, sms: false, inApp: false },
] as const;

type NotifKey = typeof NOTIF_CATS[number]["key"];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("profile");
  const [hasChanges, setHasChanges] = useState(false);
  const [pendingTab, setPendingTab] = useState<Tab | null>(null);
  const [showUnsaved, setShowUnsaved] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Profile
  const [profile, setProfile] = useState({
    firstName: "Joshua", lastName: "Heri", email: "joshua@email.com",
    dob: "1995-03-15", gender: "Male", nationality: "Rwandan",
    nationalId: "1 1995 8 0012345 6 78", phone: "781 234 567",
    whatsapp: "781 234 567", samePhone: true, altEmail: "",
    bio: "Experienced property owner with 5+ years managing residential and commercial properties in Kigali. I pride myself on maintaining excellent properties and being responsive to tenants.",
    langs: ["Kinyarwanda", "English"] as string[],
    country: "Rwanda", city: "Kigali", district: "Kacyiru",
    address: "KG 123 Street, Kacyiru, Kigali",
  });

  // Security
  const [pwForm, setPwForm] = useState({ current: "", newPw: "", confirm: "", showC: false, showN: false, showCf: false });
  const [twoFa, setTwoFa] = useState(false);

  // Notifications
  const [masterNotif, setMasterNotif] = useState(true);
  const initialNotifs = Object.fromEntries(NOTIF_CATS.map(c => [c.key, { email: c.email, sms: c.sms, inApp: c.inApp }])) as Record<NotifKey, { email: boolean; sms: boolean; inApp: boolean }>;
  const [notifs, setNotifs] = useState(initialNotifs);
  const [quietHours, setQuietHours] = useState({ enabled: true, from: "22:00", to: "07:00" });
  const [reminders, setReminders] = useState({ payment: "3", lease: "2" });

  // Payments
  const [defaultPay, setDefaultPay] = useState("mtn");
  const [momoModal, setMomoModal] = useState(false);
  const [momoPhone, setMomoPhone] = useState("");
  const [momoOtp, setMomoOtp] = useState("");
  const [momoStep, setMomoStep] = useState(1);
  const [bankForm, setBankForm] = useState({ bank: "", account: "", holder: "" });

  // Mobile
  const [whatsappNotifs, setWhatsappNotifs] = useState(true);
  const [smsOnly, setSmsOnly] = useState(true);
  const [mobileTypes, setMobileTypes] = useState({ payments: true, applications: true, maintenance: true, lease: true, marketing: false, tips: false });

  // Language
  const [selectedLang, setSelectedLang] = useState("en");
  const [timezone, setTimezone] = useState("Africa/Kigali");
  const [dateFormat, setDateFormat] = useState("DD/MM/YYYY");
  const [timeFormat, setTimeFormat] = useState("12");
  const [currency, setCurrency] = useState("RWF");

  // Privacy
  const [visibility, setVisibility] = useState("transact");
  const [showPhone, setShowPhone] = useState(true);
  const [anonData, setAnonData] = useState(true);
  const [marketingPref, setMarketingPref] = useState(true);
  const [partnerData, setPartnerData] = useState(false);

  // Help
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [reportIssue, setReportIssue] = useState("");
  const [reportDesc, setReportDesc] = useState("");

  // Delete
  const [deleteEmail, setDeleteEmail] = useState("");
  const [deletePw, setDeletePw] = useState("");
  const [deleteReason, setDeleteReason] = useState("");
  const [deleteModal, setDeleteModal] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState("");

  // Helpers
  const markDirty = () => { setHasChanges(true); setSaveSuccess(false); };

  function switchTab(tab: Tab) {
    if (hasChanges) { setPendingTab(tab); setShowUnsaved(true); }
    else setActiveTab(tab);
  }

  function discardSwitch() {
    setHasChanges(false); setShowUnsaved(false);
    if (pendingTab) { setActiveTab(pendingTab); setPendingTab(null); }
  }

  function saveAll() {
    setHasChanges(false); setSaveSuccess(true); setShowUnsaved(false);
    setTimeout(() => setSaveSuccess(false), 3000);
  }

  // Password strength
  const pw = pwForm.newPw;
  const pwChecks = { "At least 8 characters": pw.length >= 8, "One uppercase letter": /[A-Z]/.test(pw), "One number": /[0-9]/.test(pw), "One special character (!@#$)": /[^A-Za-z0-9]/.test(pw) };
  const pwScore = Object.values(pwChecks).filter(Boolean).length;
  const SC_COLORS = ["", "bg-red-500", "bg-amber-400", "bg-green-500", "bg-green-700"];
  const SC_LABELS = ["", "Weak", "Fair", "Strong", "Very Strong"];
  const SC_TEXT = ["", "text-red-600", "text-amber-600", "text-green-600", "text-green-700"];

  const deleteEnabled = deleteEmail === "joshua@email.com" && deletePw.length >= 6;
  const deleteFinalEnabled = deleteConfirm === "DELETE";

  const LANGS = [
    { key: "rw", flag: "🇷🇼", label: "Kinyarwanda" },
    { key: "en", flag: "🇬🇧", label: "English" },
    { key: "fr", flag: "🇫🇷", label: "Français" },
    { key: "sw", flag: "🇰🇪", label: "Kiswahili" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">

      {/* ── Dark Navy App Sidebar ───────────────────────────────────────────── */}
      <aside className="fixed top-0 left-0 h-screen w-[260px] flex flex-col z-40" style={{ backgroundColor: "#1e2a4a" }}>
        <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10 shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hauslink-logo.png" alt="" className="h-10 w-auto object-contain shrink-0" />
          <span className="text-white font-bold text-lg leading-none">HausLink</span>
        </div>
        <div className="flex items-center gap-3 px-6 py-4 border-b border-white/10 shrink-0">
          <div className="h-10 w-10 rounded-full bg-green-600 flex items-center justify-center text-white text-sm font-bold shrink-0">JH</div>
          <div className="min-w-0">
            <p className="text-white text-sm font-semibold truncate">Joshua Heri</p>
            <span className="inline-block text-xs bg-indigo-500/30 text-indigo-300 px-2 py-0.5 rounded-full mt-0.5">Landlord</span>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
          {[
            { label: "Dashboard", href: "/landlord", icon: <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg> },
            { label: "My Properties", href: "/landlord/properties", icon: <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg> },
            { label: "Applications", href: "/landlord/applications", icon: <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg> },
            { label: "Tenancies", href: "/landlord/tenancies", icon: <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg> },
            { label: "Maintenance", href: "/landlord/maintenance", icon: <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg> },
            { label: "Payments", href: "/landlord/payments", icon: <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg> },
            { label: "Finance", href: "/landlord/finance", icon: <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg> },
            { label: "Messages", href: "/landlord/messages", icon: <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg> },
            { label: "Settings", href: "/landlord/settings", icon: <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>, active: true },
          ].map((item) => (
            <Link key={item.label} href={item.href} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${"active" in item && item.active ? "bg-indigo-600 text-white" : "text-white/70 hover:bg-white/10 hover:text-white"}`}>
              {item.icon}{item.label}
            </Link>
          ))}
        </nav>
        <div className="px-3 py-4 border-t border-white/10 shrink-0">
          <button className="flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:bg-red-400/10 transition-colors">
            <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
            Log Out
          </button>
        </div>
      </aside>

      {/* ── Main Content ────────────────────────────────────────────────────── */}
      <main className="ml-[260px] flex-1 p-6 space-y-5 min-h-screen">

        {/* Top bar */}
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Settings</h1>
            <p className="text-sm text-gray-500 mt-0.5">Manage your account preferences</p>
          </div>
          <button
            onClick={saveAll}
            disabled={!hasChanges}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-xl transition-colors shadow-sm ${hasChanges ? "bg-indigo-600 text-white hover:bg-indigo-700" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}
          >
            <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
            Save All Changes
          </button>
        </div>

        {/* Success banner */}
        {saveSuccess && (
          <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3 flex items-center gap-2 text-sm font-semibold text-green-700">
            ✅ Profile updated successfully!
          </div>
        )}

        {/* Unsaved changes warning */}
        {showUnsaved && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-amber-800">⚠️ You have unsaved changes on this tab.</p>
            <div className="flex gap-2 shrink-0">
              <button onClick={saveAll} className="px-3 py-1.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors">Save Changes</button>
              <button onClick={discardSwitch} className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">Discard</button>
            </div>
          </div>
        )}

        {/* Settings layout */}
        <div className="flex gap-5 items-start">

          {/* Settings nav */}
          <div className="w-[220px] shrink-0 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            {SETTINGS_TABS.map((t) => (
              <button
                key={t.key}
                onClick={() => switchTab(t.key)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors text-left ${
                  activeTab === t.key
                    ? "bg-indigo-600 text-white"
                    : t.danger
                    ? "text-red-500 hover:bg-red-50"
                    : "text-gray-600 hover:bg-indigo-50 hover:text-indigo-700"
                }`}
              >
                <span className="text-base leading-none">{t.icon}</span>
                <span className="text-xs font-semibold">{t.label}</span>
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="flex-1 min-w-0">

            {/* ── PROFILE TAB ──────────────────────────────────────────── */}
            {activeTab === "profile" && (
              <div className="space-y-5">
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                  <h2 className="text-base font-bold text-gray-900 mb-0.5">Profile Information</h2>
                  <p className="text-xs text-gray-500 mb-5">Update your personal details and public profile</p>

                  {/* Photo */}
                  <div className="flex items-center gap-5 pb-5 border-b border-gray-100 mb-5">
                    <div className="h-20 w-20 rounded-full bg-green-100 flex items-center justify-center text-2xl font-bold text-green-700 shrink-0">JH</div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">{profile.firstName} {profile.lastName}</p>
                      <span className="inline-block text-xs bg-indigo-100 text-indigo-700 px-2.5 py-0.5 rounded-full font-semibold mt-1">Landlord</span>
                      <div className="flex gap-2 mt-3">
                        <button className="px-3 py-1.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors">Upload New Photo</button>
                        <button className="px-3 py-1.5 text-xs font-semibold text-red-500 hover:text-red-700 transition-colors">Remove Photo</button>
                      </div>
                      <p className="text-xs text-gray-400 mt-1.5">JPG, PNG under 2MB</p>
                    </div>
                  </div>

                  {/* Personal details */}
                  <p className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">Personal Details</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">First Name</label>
                      <input className={IC} value={profile.firstName} onChange={e => { setProfile(p => ({ ...p, firstName: e.target.value })); markDirty(); }} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Last Name</label>
                      <input className={IC} value={profile.lastName} onChange={e => { setProfile(p => ({ ...p, lastName: e.target.value })); markDirty(); }} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Email Address</label>
                      <div className="relative">
                        <input className={IC} value={profile.email} onChange={e => { setProfile(p => ({ ...p, email: e.target.value })); markDirty(); }} />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-green-600">✅ Verified</span>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Date of Birth</label>
                      <input type="date" className={IC} value={profile.dob} onChange={e => { setProfile(p => ({ ...p, dob: e.target.value })); markDirty(); }} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Gender</label>
                      <select className={SC} value={profile.gender} onChange={e => { setProfile(p => ({ ...p, gender: e.target.value })); markDirty(); }}>
                        {["Male", "Female", "Prefer not to say"].map(o => <option key={o} className="text-black">{o}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Nationality</label>
                      <select className={SC} value={profile.nationality} onChange={e => { setProfile(p => ({ ...p, nationality: e.target.value })); markDirty(); }}>
                        {["Rwandan", "Ugandan", "Kenyan", "Tanzanian", "Other"].map(o => <option key={o} className="text-black">{o}</option>)}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-gray-600 mb-1">National ID Number</label>
                      <input className={IC} value={profile.nationalId} onChange={e => { setProfile(p => ({ ...p, nationalId: e.target.value })); markDirty(); }} />
                      <p className="text-xs text-gray-400 mt-1">🔒 This is kept private and secure</p>
                    </div>
                  </div>

                  {/* Contact */}
                  <p className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">Contact Information</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Phone Number</label>
                      <div className="flex gap-2">
                        <span className="flex items-center px-3 py-2.5 bg-gray-100 border border-gray-300 rounded-lg text-sm text-gray-700 shrink-0">🇷🇼 +250</span>
                        <div className="flex-1 relative">
                          <input className={IC} value={profile.phone} onChange={e => { setProfile(p => ({ ...p, phone: e.target.value })); markDirty(); }} />
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-green-600">✅</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">WhatsApp Number</label>
                      <div className="flex gap-2">
                        <span className="flex items-center px-3 py-2.5 bg-gray-100 border border-gray-300 rounded-lg text-sm shrink-0">🟢 +250</span>
                        <input className={IC} value={profile.samePhone ? profile.phone : profile.whatsapp} onChange={e => { setProfile(p => ({ ...p, whatsapp: e.target.value, samePhone: false })); markDirty(); }} disabled={profile.samePhone} />
                      </div>
                      <label className="flex items-center gap-2 mt-1.5 cursor-pointer">
                        <input type="checkbox" checked={profile.samePhone} onChange={e => { setProfile(p => ({ ...p, samePhone: e.target.checked })); markDirty(); }} className="accent-indigo-600" />
                        <span className="text-xs text-gray-500">Same as phone number</span>
                      </label>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Alternative Email</label>
                      <input className={IC} placeholder="Optional backup email" value={profile.altEmail} onChange={e => { setProfile(p => ({ ...p, altEmail: e.target.value })); markDirty(); }} />
                    </div>
                  </div>

                  {/* About */}
                  <p className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">About You</p>
                  <p className="text-xs text-gray-400 mb-3">This appears on your public profile</p>
                  <textarea rows={4} className={TA} value={profile.bio} onChange={e => { setProfile(p => ({ ...p, bio: e.target.value })); markDirty(); }} maxLength={500} />
                  <p className="text-xs text-gray-400 text-right mt-1">{profile.bio.length} / 500</p>

                  <div className="mt-3 mb-5">
                    <label className="block text-xs font-semibold text-gray-600 mb-2">Languages Spoken</label>
                    <div className="flex flex-wrap gap-2">
                      {["Kinyarwanda", "English", "French", "Swahili", "Other"].map(lang => {
                        const sel = profile.langs.includes(lang);
                        return (
                          <button key={lang} onClick={() => { setProfile(p => ({ ...p, langs: sel ? p.langs.filter(l => l !== lang) : [...p.langs, lang] })); markDirty(); }}
                            className={`px-3 py-1.5 text-xs font-semibold rounded-full border transition-colors ${sel ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-gray-600 border-gray-300 hover:border-indigo-400"}`}>
                            {lang}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Address */}
                  <p className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">Your Address</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Country</label>
                      <select className={SC} value={profile.country} onChange={e => { setProfile(p => ({ ...p, country: e.target.value })); markDirty(); }}>
                        <option className="text-black">Rwanda</option>
                        <option className="text-black">Uganda</option>
                        <option className="text-black">Kenya</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">City</label>
                      <select className={SC} value={profile.city} onChange={e => { setProfile(p => ({ ...p, city: e.target.value })); markDirty(); }}>
                        {["Kigali", "Huye", "Musanze", "Rubavu", "Other"].map(c => <option key={c} className="text-black">{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">District / Neighbourhood</label>
                      <input className={IC} value={profile.district} onChange={e => { setProfile(p => ({ ...p, district: e.target.value })); markDirty(); }} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Full Address</label>
                      <input className={IC} value={profile.address} onChange={e => { setProfile(p => ({ ...p, address: e.target.value })); markDirty(); }} />
                    </div>
                  </div>

                  <button onClick={saveAll} className="mt-5 w-full py-3 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors">Save Profile Changes</button>
                </div>
              </div>
            )}

            {/* ── SECURITY TAB ─────────────────────────────────────────── */}
            {activeTab === "security" && (
              <div className="space-y-5">
                {/* Change password */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                  <h2 className="text-base font-bold text-gray-900 mb-4">Password & Security</h2>
                  <p className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">Change Password</p>
                  <div className="space-y-3 max-w-md">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Current Password</label>
                      <div className="relative">
                        <input type={pwForm.showC ? "text" : "password"} className={IC} placeholder="Enter current password" value={pwForm.current} onChange={e => { setPwForm(p => ({ ...p, current: e.target.value })); markDirty(); }} />
                        <PwEye show={pwForm.showC} toggle={() => setPwForm(p => ({ ...p, showC: !p.showC }))} />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">New Password</label>
                      <div className="relative">
                        <input type={pwForm.showN ? "text" : "password"} className={IC} placeholder="Enter new password" value={pwForm.newPw} onChange={e => { setPwForm(p => ({ ...p, newPw: e.target.value })); markDirty(); }} />
                        <PwEye show={pwForm.showN} toggle={() => setPwForm(p => ({ ...p, showN: !p.showN }))} />
                      </div>
                      {pwForm.newPw && (
                        <div className="mt-2 space-y-1.5">
                          <div className="flex gap-1">
                            {[1,2,3,4].map(i => <div key={i} className={`h-1.5 flex-1 rounded-full transition-all ${i <= pwScore ? SC_COLORS[pwScore] : "bg-gray-200"}`} />)}
                          </div>
                          <p className={`text-xs font-semibold ${SC_TEXT[pwScore]}`}>{SC_LABELS[pwScore]} {pwScore >= 3 ? "✅" : ""}</p>
                          {Object.entries(pwChecks).map(([label, ok]) => (
                            <p key={label} className={`text-xs flex items-center gap-1 ${ok ? "text-green-600" : "text-gray-400"}`}>{ok ? "✅" : "❌"} {label}</p>
                          ))}
                        </div>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Confirm New Password</label>
                      <div className="relative">
                        <input type={pwForm.showCf ? "text" : "password"} className={IC} placeholder="Confirm new password" value={pwForm.confirm} onChange={e => { setPwForm(p => ({ ...p, confirm: e.target.value })); markDirty(); }} />
                        <PwEye show={pwForm.showCf} toggle={() => setPwForm(p => ({ ...p, showCf: !p.showCf }))} />
                      </div>
                      {pwForm.confirm && pwForm.newPw && (
                        <p className={`text-xs font-semibold mt-1 ${pwForm.confirm === pwForm.newPw ? "text-green-600" : "text-red-500"}`}>
                          {pwForm.confirm === pwForm.newPw ? "✅ Passwords match" : "❌ Passwords do not match"}
                        </p>
                      )}
                    </div>
                    <button onClick={saveAll} className="w-full py-2.5 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors mt-2">Update Password</button>
                  </div>
                </div>

                {/* 2FA */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="text-sm font-bold text-gray-900">Two-Factor Authentication (2FA)</p>
                      <p className="text-xs text-gray-500 mt-0.5">Add an extra layer of security to your account. You will receive a code via SMS when logging in.</p>
                    </div>
                    <Toggle on={twoFa} onChange={v => { setTwoFa(v); markDirty(); }} />
                  </div>
                  {twoFa && (
                    <div className="mt-4 bg-indigo-50 border border-indigo-100 rounded-xl p-4 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold text-gray-700">2FA Phone: +250 781 234 567</p>
                        <button className="text-xs text-indigo-600 hover:text-indigo-700 font-semibold mt-0.5">Change number</button>
                      </div>
                      <button className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">Test 2FA</button>
                    </div>
                  )}
                </div>

                {/* Sessions */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                  <h3 className="text-sm font-bold text-gray-900 mb-0.5">Active Login Sessions</h3>
                  <p className="text-xs text-gray-500 mb-4">Devices currently logged into your account</p>
                  <div className="space-y-3">
                    {[
                      { icon: "💻", device: "Windows PC — Chrome Browser", location: "Kigali, Rwanda", time: "Current session", current: true },
                      { icon: "📱", device: "Android Phone — Chrome Mobile", location: "Kigali, Rwanda", time: "Last active 2 hours ago", current: false },
                      { icon: "📱", device: "iPhone — Safari", location: "Nairobi, Kenya", time: "Last active 3 days ago", current: false },
                    ].map((s, i) => (
                      <div key={i} className="flex items-center justify-between gap-3 bg-gray-50 rounded-xl p-3">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{s.icon}</span>
                          <div>
                            <p className="text-sm font-semibold text-gray-800">{s.device}</p>
                            <p className="text-xs text-gray-500">{s.location} · {s.time}</p>
                          </div>
                        </div>
                        {s.current ? (
                          <span className="text-xs font-bold text-green-700 bg-green-100 px-2.5 py-1 rounded-full">This device</span>
                        ) : (
                          <button className="text-xs font-semibold text-red-500 hover:text-red-700 transition-colors">Log out</button>
                        )}
                      </div>
                    ))}
                  </div>
                  <button className="mt-3 w-full py-2.5 text-sm font-bold text-red-600 border border-red-200 hover:bg-red-50 rounded-xl transition-colors">Log out all other devices</button>
                </div>

                {/* Login history */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                  <h3 className="text-sm font-bold text-gray-900 mb-4">Recent Login Activity</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="border-b border-gray-100">
                          {["Date & Time", "Device", "Location", "Status"].map(h => <th key={h} className="text-left py-2 px-3 font-semibold text-gray-500">{h}</th>)}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {[
                          { date: "15 May 2026, 9:23 AM", device: "Windows/Chrome", loc: "Kigali, Rwanda", status: "✅ Successful", ok: true },
                          { date: "14 May 2026, 8:45 AM", device: "Android", loc: "Kigali, Rwanda", status: "✅ Successful", ok: true },
                          { date: "13 May 2026, 11:30 PM", device: "iPhone/Safari", loc: "Nairobi, Kenya", status: "⚠️ New location", ok: false },
                        ].map((row, i) => (
                          <tr key={i} className={!row.ok ? "bg-amber-50" : ""}>
                            <td className="py-2.5 px-3 text-gray-700">{row.date}</td>
                            <td className="py-2.5 px-3 text-gray-700">{row.device}</td>
                            <td className="py-2.5 px-3 text-gray-700">{row.loc}</td>
                            <td className={`py-2.5 px-3 font-semibold ${row.ok ? "text-green-600" : "text-amber-600"}`}>{row.status}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* ── NOTIFICATIONS TAB ─────────────────────────────────────── */}
            {activeTab === "notifications" && (
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-6">
                <div>
                  <h2 className="text-base font-bold text-gray-900 mb-0.5">Notification Preferences</h2>
                  <p className="text-xs text-gray-500">Choose how and when HausLink contacts you</p>
                </div>
                <div className="flex items-center justify-between bg-indigo-50 border border-indigo-100 rounded-xl p-4">
                  <div>
                    <p className="text-sm font-bold text-gray-900">Enable all notifications</p>
                    <p className="text-xs text-gray-500 mt-0.5">Master switch for all notification channels</p>
                  </div>
                  <Toggle on={masterNotif} onChange={v => { setMasterNotif(v); markDirty(); }} />
                </div>

                {/* Category list */}
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-100">
                        <th className="text-left py-2 text-xs font-semibold text-gray-500 w-full">Category</th>
                        {["📧 Email", "📱 SMS", "🔔 In-App"].map(h => <th key={h} className="py-2 text-xs font-semibold text-gray-500 text-center whitespace-nowrap px-4">{h}</th>)}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {NOTIF_CATS.map((cat) => (
                        <tr key={cat.key}>
                          <td className="py-3 pr-4">
                            <p className="text-sm font-semibold text-gray-800">{cat.label}</p>
                            <p className="text-xs text-gray-500">{cat.desc}</p>
                          </td>
                          {(["email", "sms", "inApp"] as const).map(ch => (
                            <td key={ch} className="py-3 text-center px-4">
                              <Toggle on={notifs[cat.key][ch]} onChange={v => { setNotifs(prev => ({ ...prev, [cat.key]: { ...prev[cat.key], [ch]: v } })); markDirty(); }} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Quiet hours */}
                <div className="border-t border-gray-100 pt-5">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-sm font-bold text-gray-900">Quiet Hours</p>
                      <p className="text-xs text-gray-500 mt-0.5">No SMS or push notifications during these hours</p>
                    </div>
                    <Toggle on={quietHours.enabled} onChange={v => { setQuietHours(p => ({ ...p, enabled: v })); markDirty(); }} />
                  </div>
                  {quietHours.enabled && (
                    <div className="flex items-center gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">From</label>
                        <select className={SC + " w-36"} value={quietHours.from} onChange={e => { setQuietHours(p => ({ ...p, from: e.target.value })); markDirty(); }}>
                          {["8:00 PM", "9:00 PM", "10:00 PM", "11:00 PM"].map(t => <option key={t} className="text-black">{t}</option>)}
                        </select>
                      </div>
                      <span className="text-gray-400 mt-5">to</span>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">To</label>
                        <select className={SC + " w-36"} value={quietHours.to} onChange={e => { setQuietHours(p => ({ ...p, to: e.target.value })); markDirty(); }}>
                          {["6:00 AM", "7:00 AM", "8:00 AM", "9:00 AM"].map(t => <option key={t} className="text-black">{t}</option>)}
                        </select>
                      </div>
                    </div>
                  )}
                </div>

                {/* Reminder settings */}
                <div className="border-t border-gray-100 pt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Send payment reminder</label>
                    <select className={SC} value={reminders.payment} onChange={e => { setReminders(p => ({ ...p, payment: e.target.value })); markDirty(); }}>
                      {[["1", "1 day before"], ["3", "3 days before"], ["7", "7 days before"], ["0", "No reminder"]].map(([v, l]) => <option key={v} className="text-black" value={v}>{l}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Send lease expiry reminder</label>
                    <select className={SC} value={reminders.lease} onChange={e => { setReminders(p => ({ ...p, lease: e.target.value })); markDirty(); }}>
                      {[["1", "1 month before"], ["2", "2 months before"], ["3", "3 months before"]].map(([v, l]) => <option key={v} className="text-black" value={v}>{l}</option>)}
                    </select>
                  </div>
                </div>

                <button onClick={saveAll} className="w-full py-3 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors">Save Notification Settings</button>
              </div>
            )}

            {/* ── PAYMENTS TAB ─────────────────────────────────────────── */}
            {activeTab === "payments" && (
              <div className="space-y-5">
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                  <h2 className="text-base font-bold text-gray-900 mb-0.5">Payment Methods</h2>
                  <p className="text-xs text-gray-500 mb-5">Manage how you send and receive payments</p>

                  <p className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">Saved Methods</p>
                  <div className="space-y-3 mb-6">
                    {/* MTN */}
                    <div className="flex items-center justify-between gap-4 border border-l-4 border-l-yellow-400 border-gray-200 rounded-xl p-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-yellow-100 flex items-center justify-center text-xs font-black text-yellow-700 shrink-0">MTN</div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-bold text-gray-900">MTN Mobile Money</p>
                            {defaultPay === "mtn" && <span className="text-xs font-bold text-green-700 bg-green-100 px-2 py-0.5 rounded-full">Default</span>}
                          </div>
                          <p className="text-xs text-gray-500">+250 781 234 567 · Last used: 1 May 2026</p>
                        </div>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <button onClick={() => { setDefaultPay("mtn"); markDirty(); }} disabled={defaultPay === "mtn"} className="px-3 py-1.5 text-xs font-semibold text-gray-500 bg-gray-100 rounded-lg disabled:opacity-40">Set Default</button>
                        <button className="text-xs font-semibold text-red-500 hover:text-red-700">Remove</button>
                      </div>
                    </div>
                    {/* Airtel */}
                    <div className="flex items-center justify-between gap-4 border border-l-4 border-l-red-400 border-gray-200 rounded-xl p-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center text-xs font-black text-red-700 shrink-0">AIR</div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-bold text-gray-900">Airtel Money</p>
                            {defaultPay === "airtel" && <span className="text-xs font-bold text-green-700 bg-green-100 px-2 py-0.5 rounded-full">Default</span>}
                          </div>
                          <p className="text-xs text-gray-500">+250 733 456 789 · Last used: 15 Apr 2026</p>
                        </div>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <button onClick={() => { setDefaultPay("airtel"); markDirty(); }} className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg">Set Default</button>
                        <button className="text-xs font-semibold text-red-500 hover:text-red-700">Remove</button>
                      </div>
                    </div>
                    {/* Card */}
                    <div className="flex items-center justify-between gap-4 border border-l-4 border-l-blue-400 border-gray-200 rounded-xl p-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-xs font-black text-blue-700 shrink-0">VISA</div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-bold text-gray-900">Visa ending in 4567</p>
                            {defaultPay === "card" && <span className="text-xs font-bold text-green-700 bg-green-100 px-2 py-0.5 rounded-full">Default</span>}
                          </div>
                          <p className="text-xs text-gray-500">Expires 12/2027 · Last used: 1 Mar 2026</p>
                        </div>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <button onClick={() => { setDefaultPay("card"); markDirty(); }} className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg">Set Default</button>
                        <button className="text-xs font-semibold text-red-500 hover:text-red-700">Remove</button>
                      </div>
                    </div>
                  </div>

                  {/* Add new */}
                  <p className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">Add New Method</p>
                  <div className="flex flex-wrap gap-3 mb-6">
                    <button onClick={() => setMomoModal(true)} className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-yellow-700 border-2 border-yellow-400 hover:bg-yellow-50 rounded-xl transition-colors">➕ Add MTN Mobile Money</button>
                    <button className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-red-700 border-2 border-red-400 hover:bg-red-50 rounded-xl transition-colors">➕ Add Airtel Money</button>
                    <button className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-blue-700 border-2 border-blue-400 hover:bg-blue-50 rounded-xl transition-colors">➕ Add Credit/Debit Card</button>
                  </div>

                  {/* Bank account */}
                  <div className="border-t border-gray-100 pt-5">
                    <p className="text-sm font-bold text-gray-900 mb-0.5">Bank Account for Receiving Rent</p>
                    <p className="text-xs text-gray-500 mb-4">Where HausLink transfers your collected rent</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Bank Name</label>
                        <select className={SC} value={bankForm.bank} onChange={e => { setBankForm(p => ({ ...p, bank: e.target.value })); markDirty(); }}>
                          <option className="text-black" value="">Select bank</option>
                          {["Bank of Kigali", "Equity Bank", "I&M Bank", "BPR Atlas Mara", "Other"].map(b => <option key={b} className="text-black">{b}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Account Number</label>
                        <input className={IC} placeholder="Account number" value={bankForm.account} onChange={e => { setBankForm(p => ({ ...p, account: e.target.value })); markDirty(); }} />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Account Holder Name</label>
                        <input className={IC} placeholder="Full name as on account" value={bankForm.holder} onChange={e => { setBankForm(p => ({ ...p, holder: e.target.value })); markDirty(); }} />
                      </div>
                    </div>
                    <button onClick={saveAll} className="mt-4 px-5 py-2.5 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors">Save Bank Account</button>
                  </div>
                </div>
              </div>
            )}

            {/* ── MOBILE TAB ───────────────────────────────────────────── */}
            {activeTab === "mobile" && (
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-6">
                <h2 className="text-base font-bold text-gray-900">Mobile & WhatsApp Settings</h2>

                {/* WhatsApp */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-sm font-bold text-gray-900">Receive notifications on WhatsApp</p>
                      <p className="text-xs text-gray-500 mt-0.5">+250 781 234 567 · <span className="text-green-600 font-semibold">Verified ✅</span></p>
                    </div>
                    <Toggle on={whatsappNotifs} onChange={v => { setWhatsappNotifs(v); markDirty(); }} />
                  </div>
                  {whatsappNotifs && (
                    <button className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">Send test message</button>
                  )}
                </div>

                {/* WhatsApp types */}
                <div className="border-t border-gray-100 pt-5">
                  <p className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">WhatsApp Notification Types</p>
                  <div className="space-y-2.5">
                    {[
                      { key: "payments" as const, label: "Payment confirmations and receipts" },
                      { key: "applications" as const, label: "Application status updates" },
                      { key: "maintenance" as const, label: "Maintenance request updates" },
                      { key: "lease" as const, label: "Lease renewal reminders" },
                      { key: "marketing" as const, label: "Marketing messages" },
                      { key: "tips" as const, label: "Platform tips and guides" },
                    ].map(item => (
                      <label key={item.key} className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" checked={mobileTypes[item.key]} onChange={e => { setMobileTypes(p => ({ ...p, [item.key]: e.target.checked })); markDirty(); }} className="h-4 w-4 accent-indigo-600" />
                        <span className="text-sm text-gray-700">{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Mobile app */}
                <div className="border-t border-gray-100 pt-5">
                  <p className="text-sm font-bold text-gray-900 mb-3">HausLink Mobile App</p>
                  <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-5 text-center">
                    <p className="text-2xl mb-2">📱</p>
                    <p className="text-sm font-bold text-gray-900 mb-1">Get the full HausLink experience on your phone</p>
                    <p className="text-xs text-gray-500 mb-4">Available on Android and iOS</p>
                    <div className="flex gap-3 justify-center">
                      <button className="flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-green-600 hover:bg-green-700 rounded-xl transition-colors">📱 Download for Android</button>
                      <button className="flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-gray-800 hover:bg-gray-900 rounded-xl transition-colors">📱 Download for iOS</button>
                    </div>
                  </div>
                </div>

                {/* SMS */}
                <div className="border-t border-gray-100 pt-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-gray-900">Receive SMS for critical alerts only</p>
                    <p className="text-xs text-gray-500 mt-0.5">This includes payment failures and emergency maintenance only</p>
                  </div>
                  <Toggle on={smsOnly} onChange={v => { setSmsOnly(v); markDirty(); }} />
                </div>
              </div>
            )}

            {/* ── LANGUAGE TAB ─────────────────────────────────────────── */}
            {activeTab === "language" && (
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-6">
                <h2 className="text-base font-bold text-gray-900">Language & Region</h2>

                <div>
                  <p className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">Display Language</p>
                  <div className="grid grid-cols-2 gap-3">
                    {LANGS.map(l => (
                      <button key={l.key} onClick={() => { setSelectedLang(l.key); markDirty(); }}
                        className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-colors text-left ${selectedLang === l.key ? "border-indigo-500 bg-indigo-50" : "border-gray-200 hover:border-gray-300"}`}>
                        <span className="text-2xl">{l.flag}</span>
                        <span className={`text-sm font-semibold ${selectedLang === l.key ? "text-indigo-700" : "text-gray-700"}`}>{l.label}</span>
                        {selectedLang === l.key && <span className="ml-auto text-indigo-600">✓</span>}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-5">
                  <p className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">Region Settings</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Country</label>
                      <select className={SC}><option className="text-black">Rwanda</option></select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Timezone</label>
                      <select className={SC} value={timezone} onChange={e => { setTimezone(e.target.value); markDirty(); }}>
                        {["Africa/Kigali (UTC+2)", "Africa/Nairobi (UTC+3)", "UTC (UTC+0)"].map(t => <option key={t} className="text-black">{t}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Date Format</label>
                      <select className={SC} value={dateFormat} onChange={e => { setDateFormat(e.target.value); markDirty(); }}>
                        {["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"].map(f => <option key={f} className="text-black">{f}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-2">Time Format</label>
                      <div className="flex gap-4">
                        {[["12", "12-hour"], ["24", "24-hour"]].map(([v, l]) => (
                          <label key={v} className="flex items-center gap-2 cursor-pointer">
                            <input type="radio" name="timeformat" value={v} checked={timeFormat === v} onChange={() => { setTimeFormat(v); markDirty(); }} className="accent-indigo-600" />
                            <span className="text-sm text-gray-700">{l}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-5">
                  <p className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">Currency</p>
                  <select className={SC + " max-w-xs"} value={currency} onChange={e => { setCurrency(e.target.value); markDirty(); }}>
                    {[["RWF", "RWF — Rwandan Franc"], ["USD", "USD — US Dollar"], ["EUR", "EUR — Euro"], ["KES", "KES — Kenyan Shilling"], ["UGX", "UGX — Ugandan Shilling"]].map(([v, l]) => <option key={v} className="text-black" value={v}>{l}</option>)}
                  </select>
                </div>

                <button onClick={saveAll} className="w-full py-3 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors">Save Language Settings</button>
              </div>
            )}

            {/* ── PRIVACY TAB ──────────────────────────────────────────── */}
            {activeTab === "privacy" && (
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-6">
                <h2 className="text-base font-bold text-gray-900">Privacy & Data</h2>

                <div>
                  <p className="text-sm font-bold text-gray-900 mb-2">Who can see your profile?</p>
                  <div className="space-y-2">
                    {[["everyone", "Everyone on HausLink"], ["verified", "Only verified users"], ["transact", "Only people I transact with"]].map(([v, l]) => (
                      <label key={v} className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${visibility === v ? "border-indigo-400 bg-indigo-50" : "border-gray-200 hover:border-gray-300"}`}>
                        <input type="radio" name="visibility" value={v} checked={visibility === v} onChange={() => { setVisibility(v); markDirty(); }} className="accent-indigo-600" />
                        <span className="text-sm text-gray-800">{l}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-gray-900">Show phone to tenants after application approved</p>
                    <p className="text-xs text-gray-500 mt-0.5">Recommended for faster communication</p>
                  </div>
                  <Toggle on={showPhone} onChange={v => { setShowPhone(v); markDirty(); }} />
                </div>

                <div className="border-t border-gray-100 pt-5 space-y-4">
                  <p className="text-xs font-bold text-gray-700 uppercase tracking-wider">Data & Privacy</p>

                  {/* Download data */}
                  <div className="bg-gray-50 rounded-xl border border-gray-200 p-4">
                    <p className="text-sm font-bold text-gray-900 mb-0.5">Download Your Data</p>
                    <p className="text-xs text-gray-500 mb-1">Get a copy of all your HausLink data</p>
                    <p className="text-xs text-gray-400 mb-3">Includes profile, payments, messages, documents</p>
                    <button className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors">Request Data Download</button>
                    <p className="text-xs text-gray-400 mt-1.5">Usually ready within 24 hours</p>
                  </div>

                  {/* Data processing */}
                  <div className="bg-gray-50 rounded-xl border border-gray-200 p-4">
                    <p className="text-sm font-bold text-gray-900 mb-1">Data Processing</p>
                    <Link href="#" className="text-xs text-indigo-600 font-semibold hover:underline">View HausLink Privacy Policy →</Link>
                    <div className="flex items-center justify-between mt-3">
                      <p className="text-xs text-gray-700">Allow anonymised data for platform improvement</p>
                      <Toggle on={anonData} onChange={v => { setAnonData(v); markDirty(); }} />
                    </div>
                  </div>

                  {/* Marketing */}
                  <div className="bg-gray-50 rounded-xl border border-gray-200 p-4 space-y-3">
                    <p className="text-sm font-bold text-gray-900">Marketing Preferences</p>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-gray-700">Receive personalised property recommendations</p>
                      <Toggle on={marketingPref} onChange={v => { setMarketingPref(v); markDirty(); }} />
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-gray-700">Share data with trusted partners</p>
                      <Toggle on={partnerData} onChange={v => { setPartnerData(v); markDirty(); }} />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ── HELP TAB ─────────────────────────────────────────────── */}
            {activeTab === "help" && (
              <div className="space-y-5">
                {/* Contact */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                  <h2 className="text-base font-bold text-gray-900 mb-4">Help & Support</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { icon: "💬", title: "Live Chat", sub: "Chat with our support team", info: "Available 24/7 — Avg response: 2 min", btnLabel: "Start Chat", btnCls: "bg-indigo-600 text-white hover:bg-indigo-700" },
                      { icon: "📧", title: "Email Support", sub: "support@hauslink.com", info: "Response within 24 hours", btnLabel: "Send Email", btnCls: "bg-gray-100 text-gray-700 hover:bg-gray-200" },
                      { icon: "📞", title: "WhatsApp Support", sub: "+250 788 347 887", info: "Mon-Sat 8am-6pm", btnLabel: "Open WhatsApp", btnCls: "bg-green-600 text-white hover:bg-green-700" },
                    ].map(card => (
                      <div key={card.title} className="bg-gray-50 rounded-xl border border-gray-200 p-4 text-center">
                        <span className="text-3xl">{card.icon}</span>
                        <p className="text-sm font-bold text-gray-900 mt-2">{card.title}</p>
                        <p className="text-xs text-gray-600 mt-0.5">{card.sub}</p>
                        <p className="text-xs text-gray-400 mt-0.5 mb-3">{card.info}</p>
                        <button className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors ${card.btnCls}`}>{card.btnLabel}</button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* FAQ */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                  <h3 className="text-sm font-bold text-gray-900 mb-4">Frequently Asked Questions</h3>
                  <div className="space-y-2">
                    {FAQS.map((faq, i) => (
                      <div key={i} className="border border-gray-200 rounded-xl overflow-hidden">
                        <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between px-4 py-3.5 text-left hover:bg-gray-50 transition-colors">
                          <span className="text-sm font-semibold text-gray-800">{faq.q}</span>
                          <svg className={`h-4 w-4 text-gray-400 shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                        {openFaq === i && (
                          <div className="px-4 pb-4 bg-gray-50">
                            <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Report */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                  <h3 className="text-sm font-bold text-gray-900 mb-4">Report a Problem</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Issue Type</label>
                      <select className={SC} value={reportIssue} onChange={e => setReportIssue(e.target.value)}>
                        <option className="text-black" value="">Select issue type</option>
                        {["Technical bug", "Payment issue", "Suspicious listing", "Account issue", "Other"].map(o => <option key={o} className="text-black">{o}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Description</label>
                      <textarea rows={4} className={TA} placeholder="Describe the problem..." value={reportDesc} onChange={e => setReportDesc(e.target.value)} />
                    </div>
                    <button className="px-5 py-2.5 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors">Submit Report</button>
                  </div>
                </div>
              </div>
            )}

            {/* ── DELETE TAB ───────────────────────────────────────────── */}
            {activeTab === "delete" && (
              <div className="bg-white rounded-xl border-2 border-red-200 shadow-sm p-6 space-y-5">
                <div>
                  <h2 className="text-base font-bold text-red-600">Delete Account</h2>
                  <p className="text-xs text-gray-500 mt-0.5">Permanently remove your HausLink account</p>
                </div>

                {/* Warning */}
                <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                  <p className="text-sm font-bold text-red-800 mb-2">⚠️ This action is irreversible. Deleting your account will:</p>
                  {["Remove all your profile data permanently", "Cancel all active applications", "End all active tenancies immediately", "Delete all your messages and documents", "Remove all your property listings"].map(item => (
                    <p key={item} className="text-xs text-red-700 flex items-center gap-1.5 mt-1"><span>•</span>{item}</p>
                  ))}
                </div>

                {/* Before deleting */}
                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-2">Before deleting, please consider:</p>
                  <div className="space-y-2">
                    <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-indigo-600 transition-colors">📥 Download your data first →</button>
                    <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-indigo-600 transition-colors">📞 Contact support to resolve any issues →</button>
                  </div>
                </div>

                {/* Confirmation form */}
                <div className="border-t border-gray-100 pt-5 space-y-3">
                  <p className="text-sm font-bold text-gray-800">To confirm deletion, type your email address below:</p>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Email address</label>
                    <input className={IC} placeholder="your@email.com" value={deleteEmail} onChange={e => setDeleteEmail(e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Password</label>
                    <input type="password" className={IC} placeholder="Enter your password" value={deletePw} onChange={e => setDeletePw(e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Reason for leaving (optional)</label>
                    <select className={SC} value={deleteReason} onChange={e => setDeleteReason(e.target.value)}>
                      <option className="text-black" value="">Select reason</option>
                      {["Moving to another platform", "Privacy concerns", "Technical issues", "No longer need the service", "Other"].map(r => <option key={r} className="text-black">{r}</option>)}
                    </select>
                  </div>
                  <button
                    onClick={() => deleteEnabled && setDeleteModal(true)}
                    disabled={!deleteEnabled}
                    className={`w-full py-3 text-sm font-bold rounded-xl transition-colors ${deleteEnabled ? "bg-red-600 text-white hover:bg-red-700" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}
                  >
                    Delete My Account Permanently
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      </main>

      {/* ── MTN MoMo Modal ──────────────────────────────────────────────────── */}
      {momoModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setMomoModal(false)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6" onClick={e => e.stopPropagation()}>
            <div className="flex flex-col items-center text-center mb-5">
              <div className="h-14 w-14 rounded-full bg-yellow-100 flex items-center justify-center mb-3">
                <span className="text-2xl">📱</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900">Connect MTN Mobile Money</h3>
            </div>
            {momoStep === 1 ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Phone Number</label>
                  <div className="flex gap-2">
                    <span className="flex items-center px-3 py-2.5 bg-gray-100 border border-gray-300 rounded-lg text-sm text-gray-700 shrink-0">🇷🇼 +250</span>
                    <input className={IC} placeholder="78X XXX XXX" value={momoPhone} onChange={e => setMomoPhone(e.target.value)} />
                  </div>
                </div>
                <button onClick={() => setMomoStep(2)} className="w-full py-2.5 text-sm font-bold text-white bg-yellow-500 hover:bg-yellow-600 rounded-xl transition-colors">Send Verification Code</button>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-xs text-gray-500 text-center">Enter the 6-digit code sent to +250 {momoPhone}</p>
                <input className={IC + " text-center text-xl tracking-widest"} placeholder="000000" maxLength={6} value={momoOtp} onChange={e => setMomoOtp(e.target.value)} />
                <button onClick={() => { setMomoModal(false); setMomoStep(1); setMomoPhone(""); setMomoOtp(""); }} className="w-full py-2.5 text-sm font-bold text-white bg-yellow-500 hover:bg-yellow-600 rounded-xl transition-colors">Verify & Connect</button>
              </div>
            )}
            <button onClick={() => { setMomoModal(false); setMomoStep(1); }} className="mt-3 w-full py-2 text-sm font-semibold text-gray-500 hover:text-gray-700 transition-colors">Cancel</button>
          </div>
        </div>
      )}

      {/* ── Delete Confirmation Modal ────────────────────────────────────────── */}
      {deleteModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setDeleteModal(false)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6" onClick={e => e.stopPropagation()}>
            <div className="flex flex-col items-center text-center mb-5">
              <div className="h-14 w-14 rounded-full bg-red-100 flex items-center justify-center mb-3">
                <svg className="h-7 w-7 text-red-600" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900">Are you absolutely sure?</h3>
              <p className="text-sm text-gray-500 mt-1">This cannot be undone. Type <span className="font-bold text-red-600">DELETE</span> to confirm.</p>
            </div>
            <input className={IC + " text-center"} placeholder="Type DELETE here" value={deleteConfirm} onChange={e => setDeleteConfirm(e.target.value)} />
            <div className="flex gap-3 mt-4">
              <button onClick={() => { setDeleteModal(false); setDeleteConfirm(""); }} className="flex-1 py-2.5 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors">Cancel</button>
              <button
                disabled={!deleteFinalEnabled}
                className={`flex-1 py-2.5 text-sm font-bold rounded-xl transition-colors ${deleteFinalEnabled ? "bg-red-600 text-white hover:bg-red-700" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}
              >
                Permanently Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}




