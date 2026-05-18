"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

// ── Types ─────────────────────────────────────────────────────────────────────

type PayMethod = "mtn" | "airtel" | "card" | null;
type ModalStep = 1 | 2 | 3 | 4;
type TxnFilter = "All" | "MTN MoMo" | "Airtel" | "Card";
type PageRole = "tenant" | "landlord";

interface ScheduleRow {
  id: number;
  dueDate: string;
  desc: string;
  amount: string;
  method: string;
  status: "Paid" | "Upcoming" | "Scheduled";
}

interface Transaction {
  id: number;
  method: "MTN" | "Airtel" | "Card";
  desc: string;
  property: string;
  txnId: string;
  date: string;
  amount: string;
  status: "Successful" | "Pending";
}

// ── Static data ───────────────────────────────────────────────────────────────

const SCHEDULE: ScheduleRow[] = [
  { id: 1, dueDate: "1 Jan 2026", desc: "Monthly Rent", amount: "RWF 450,000", method: "MTN MoMo", status: "Paid" },
  { id: 2, dueDate: "1 Feb 2026", desc: "Monthly Rent", amount: "RWF 450,000", method: "MTN MoMo", status: "Paid" },
  { id: 3, dueDate: "1 Mar 2026", desc: "Monthly Rent", amount: "RWF 450,000", method: "Card", status: "Paid" },
  { id: 4, dueDate: "1 Apr 2026", desc: "Monthly Rent", amount: "RWF 450,000", method: "Airtel", status: "Paid" },
  { id: 5, dueDate: "1 May 2026", desc: "Monthly Rent", amount: "RWF 450,000", method: "MTN MoMo", status: "Paid" },
  { id: 6, dueDate: "1 Jun 2026", desc: "Monthly Rent", amount: "RWF 450,000", method: "", status: "Upcoming" },
  { id: 7, dueDate: "1 Jul 2026", desc: "Monthly Rent", amount: "RWF 450,000", method: "", status: "Scheduled" },
  { id: 8, dueDate: "1 Aug 2026", desc: "Monthly Rent", amount: "RWF 450,000", method: "", status: "Scheduled" },
];

const TRANSACTIONS: Transaction[] = [
  { id: 1, method: "MTN", desc: "Monthly Rent — May 2026", property: "Kacyiru Apartment", txnId: "#HL-TXN-2026-08441", date: "1 May 2026, 9:15 AM", amount: "RWF 450,000", status: "Successful" },
  { id: 2, method: "Airtel", desc: "Monthly Rent — Apr 2026", property: "Kacyiru Apartment", txnId: "#HL-TXN-2026-07892", date: "1 Apr 2026, 8:47 AM", amount: "RWF 450,000", status: "Successful" },
  { id: 3, method: "Card", desc: "Monthly Rent — Mar 2026", property: "Kacyiru Apartment", txnId: "#HL-TXN-2026-07243", date: "1 Mar 2026, 10:02 AM", amount: "RWF 450,000", status: "Successful" },
  { id: 4, method: "MTN", desc: "Monthly Rent — Feb 2026", property: "Kacyiru Apartment", txnId: "#HL-TXN-2026-06511", date: "1 Feb 2026, 9:30 AM", amount: "RWF 450,000", status: "Successful" },
  { id: 5, method: "MTN", desc: "Monthly Rent — Jan 2026", property: "Kacyiru Apartment", txnId: "#HL-TXN-2026-05873", date: "1 Jan 2026, 9:00 AM", amount: "RWF 450,000", status: "Successful" },
];

const LANDLORD_INCOME = [
  { tenant: "Joshua Heri", property: "Kacyiru Apartment", dueDate: "1 May 2026", amount: "RWF 450,000", method: "MTN MoMo", status: "Paid" },
  { tenant: "Sarah Nakato", property: "Gisozi House", dueDate: "1 May 2026", amount: "RWF 520,000", method: "MTN MoMo", status: "Paid" },
  { tenant: "David Mugisha", property: "Studio Kimihurura", dueDate: "1 May 2026", amount: "RWF 380,000", method: "Airtel Money", status: "Paid" },
  { tenant: "Alice Mutesi", property: "Remera Property", dueDate: "1 May 2026", amount: "RWF 450,000", method: "MTN MoMo", status: "Pending" },
];

const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// ── Helpers ───────────────────────────────────────────────────────────────────

function fmtCard(v: string) {
  return v.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
}
function fmtExpiry(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
}
function now12h() {
  return new Date().toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true });
}

// ── Sidebar ───────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { label: "Dashboard", href: "/tenant", active: false, icon: <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg> },
  { label: "Find Properties", href: "/properties", active: false, icon: <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" /></svg> },
  { label: "My Applications", href: "/tenant/applications", active: false, icon: <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg> },
  { label: "My Tenancy", href: "/tenant/tenancy", active: false, icon: <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg> },
  { label: "Payments", href: "/payments", active: true, icon: <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg> },
  { label: "Maintenance", href: "/maintenance", active: false, icon: <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg> },
  { label: "Messages", href: "/messages", active: false, icon: <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg> },
  { label: "Saved Properties", href: "/tenant/saved", active: false, icon: <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg> },
  { label: "Settings", href: "/tenant/settings", active: false, icon: <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg> },
];

function Sidebar() {
  return (
    <aside className="fixed top-0 left-0 h-screen w-[260px] flex flex-col z-40" style={{ backgroundColor: "#1e2a4a" }}>
      <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10 shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hauslink-logo.png" alt="" className="h-10 w-auto object-contain shrink-0" />
        <span className="text-white font-bold text-lg leading-none">HausLink</span>
      </div>
      <div className="flex items-center gap-3 px-6 py-4 border-b border-white/10 shrink-0">
        <div className="h-10 w-10 rounded-full bg-green-500 flex items-center justify-center text-white text-sm font-bold shrink-0">JH</div>
        <div className="min-w-0">
          <p className="text-white text-sm font-semibold truncate">Joshua Heri</p>
          <span className="inline-block text-xs bg-green-500/30 text-green-300 px-2 py-0.5 rounded-full mt-0.5">Tenant</span>
        </div>
      </div>
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
        {NAV_ITEMS.map((item) => (
          <Link key={item.label} href={item.href} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${item.active ? "bg-indigo-600 text-white" : "text-white/70 hover:bg-white/10 hover:text-white"}`}>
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
  );
}

// ── Phone field ───────────────────────────────────────────────────────────────

function PhoneField({ placeholder }: { placeholder: string }) {
  return (
    <div className="flex rounded-lg border border-gray-300 overflow-hidden focus-within:ring-2 focus-within:ring-indigo-400 focus-within:border-transparent">
      <div className="flex shrink-0 select-none items-center gap-1.5 px-3 py-2.5" style={{ backgroundColor: "#1e2a4a" }}>
        <span aria-hidden="true">🇷🇼</span>
        <span className="text-sm font-medium text-white">+250</span>
      </div>
      <input type="text" inputMode="numeric" placeholder={placeholder} maxLength={9} className="flex-1 px-3 py-2.5 text-sm text-black placeholder-gray-400 bg-white focus:outline-none" onInput={(e) => { const el = e.currentTarget; el.value = el.value.replace(/\D/g, "").slice(0, 9); }} />
    </div>
  );
}

// ── Method icon (for transaction history) ─────────────────────────────────────

function MethodIcon({ method }: { method: "MTN" | "Airtel" | "Card" }) {
  if (method === "MTN") return <div className="h-9 w-9 rounded-full bg-yellow-400 flex items-center justify-center text-yellow-900 text-xs font-black shrink-0">M</div>;
  if (method === "Airtel") return <div className="h-9 w-9 rounded-full bg-red-500 flex items-center justify-center text-white text-xs font-black shrink-0">A</div>;
  return (
    <div className="h-9 w-9 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: "#1e2a4a" }}>
      <svg className="h-4 w-4 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
    </div>
  );
}

// ── Payment modal ─────────────────────────────────────────────────────────────

function PaymentModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<ModalStep>(1);
  const [method, setMethod] = useState<PayMethod>(null);
  const [phone, setPhone] = useState("");
  const [cardNum, setCardNum] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardName, setCardName] = useState("");

  const isCard = method === "card";
  const fee = isCard ? 13500 : 0;
  const total = 450000 + fee;
  const methodLabel = method === "mtn" ? "MTN Mobile Money" : method === "airtel" ? "Airtel Money" : "Credit / Debit Card";

  useEffect(() => {
    if (step !== 3) return;
    const t = setTimeout(() => setStep(4), 2000);
    return () => clearTimeout(t);
  }, [step]);

  const stepTitles: Record<ModalStep, string> = {
    1: "Make a Payment",
    2: "Confirm Payment",
    3: "Processing…",
    4: "Payment Successful",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={step === 1 || step === 4 ? onClose : undefined} />
      <div className="relative bg-white rounded-2xl w-full max-w-xl flex flex-col shadow-2xl max-h-[92vh]">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 shrink-0">
          <div className="flex items-center gap-3">
            {step === 2 && (
              <button onClick={() => setStep(1)} className="h-8 w-8 flex items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
              </button>
            )}
            <h2 className="text-base font-bold text-gray-900">{stepTitles[step]}</h2>
          </div>
          {step !== 3 && (
            <button onClick={onClose} className="h-8 w-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          )}
        </div>

        {/* Step 1 — Details */}
        {step === 1 && (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {/* Property & amount */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wide">Payment Details</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Property</label>
                    <select className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white">
                      <option className="text-black">Kacyiru Apartment</option>
                      <option className="text-black">Gisozi House</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Payment Type</label>
                    <select className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white">
                      <option className="text-black">Monthly Rent</option>
                      <option className="text-black">Security Deposit</option>
                      <option className="text-black">Late Fee</option>
                      <option className="text-black">Other</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
                    <div className="flex rounded-lg border border-gray-300 overflow-hidden focus-within:ring-2 focus-within:ring-indigo-400">
                      <div className="flex shrink-0 select-none items-center px-3 py-2.5 text-sm font-semibold text-white" style={{ backgroundColor: "#1e2a4a" }}>RWF</div>
                      <input type="text" defaultValue="450,000" className="flex-1 px-3 py-2.5 text-sm text-black bg-white focus:outline-none font-medium" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Payment Period</label>
                    <select className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white">
                      <option className="text-black">June 2026</option>
                      <option className="text-black">July 2026</option>
                      <option className="text-black">August 2026</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Note (Optional)</label>
                  <input type="text" placeholder="Add a note…" className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400" />
                </div>
              </div>

              {/* Payment method */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wide">Choose Payment Method</h3>

                {/* MTN */}
                <div onClick={() => setMethod("mtn")} className={`rounded-xl border-2 overflow-hidden cursor-pointer transition-all ${method === "mtn" ? "border-indigo-500" : "border-gray-200 hover:border-gray-300"}`}>
                  <div className="bg-yellow-400 px-4 py-3 flex items-center justify-between">
                    <span className="font-black text-yellow-900 text-lg tracking-tight">MTN</span>
                    <span className="text-xs bg-yellow-200 text-yellow-800 px-2 py-0.5 rounded-full font-bold">Most Popular</span>
                  </div>
                  <div className="px-4 py-3">
                    <p className="text-sm font-semibold text-gray-900">MTN Mobile Money</p>
                    <p className="text-xs text-gray-500 mt-0.5">Pay instantly using your MTN MoMo wallet</p>
                  </div>
                  {method === "mtn" && (
                    <div className="px-4 pb-4 space-y-2" onClick={(e) => e.stopPropagation()}>
                      <PhoneField placeholder="78X XXX XXX" />
                      <p className="text-xs text-gray-400 flex items-center gap-1">
                        <svg className="h-3 w-3 text-blue-400 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        You will receive a payment prompt on your phone to confirm.
                      </p>
                    </div>
                  )}
                </div>

                {/* Airtel */}
                <div onClick={() => setMethod("airtel")} className={`rounded-xl border-2 overflow-hidden cursor-pointer transition-all ${method === "airtel" ? "border-indigo-500" : "border-gray-200 hover:border-gray-300"}`}>
                  <div className="bg-red-500 px-4 py-3">
                    <span className="font-black text-white text-lg tracking-tight">Airtel</span>
                  </div>
                  <div className="px-4 py-3">
                    <p className="text-sm font-semibold text-gray-900">Airtel Money</p>
                    <p className="text-xs text-gray-500 mt-0.5">Pay using your Airtel Money account</p>
                  </div>
                  {method === "airtel" && (
                    <div className="px-4 pb-4 space-y-2" onClick={(e) => e.stopPropagation()}>
                      <PhoneField placeholder="73X XXX XXX" />
                      <p className="text-xs text-gray-400 flex items-center gap-1">
                        <svg className="h-3 w-3 text-blue-400 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        You will receive an Airtel Money prompt to approve the payment.
                      </p>
                    </div>
                  )}
                </div>

                {/* Card */}
                <div onClick={() => setMethod("card")} className={`rounded-xl border-2 overflow-hidden cursor-pointer transition-all ${method === "card" ? "border-indigo-500" : "border-gray-200 hover:border-gray-300"}`}>
                  <div className="px-4 py-3 flex items-center justify-between" style={{ backgroundColor: "#1e2a4a" }}>
                    <div className="flex items-center gap-2">
                      <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
                      <span className="px-1.5 py-0.5 rounded text-xs font-bold bg-blue-600 text-white">VISA</span>
                      <span className="px-1.5 py-0.5 rounded text-xs font-bold bg-orange-500 text-white">MC</span>
                    </div>
                  </div>
                  <div className="px-4 py-3">
                    <p className="text-sm font-semibold text-gray-900">Credit or Debit Card</p>
                    <p className="text-xs text-gray-500 mt-0.5">Pay securely with Visa or Mastercard · 3% processing fee</p>
                  </div>
                  {method === "card" && (
                    <div className="px-4 pb-4 space-y-3" onClick={(e) => e.stopPropagation()}>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Card Number</label>
                        <input type="text" value={cardNum} onChange={(e) => setCardNum(fmtCard(e.target.value))} placeholder="XXXX XXXX XXXX XXXX" maxLength={19} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-black placeholder-gray-400 bg-white font-mono focus:outline-none focus:ring-2 focus:ring-indigo-400 tracking-widest" />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1">Expiry (MM/YY)</label>
                          <input type="text" value={expiry} onChange={(e) => setExpiry(fmtExpiry(e.target.value))} placeholder="MM/YY" maxLength={5} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400" />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1">CVV</label>
                          <input type="text" value={cvv} onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))} placeholder="•••" maxLength={4} className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Cardholder Name</label>
                        <input type="text" value={cardName} onChange={(e) => setCardName(e.target.value)} placeholder="As it appears on your card" className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400" />
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-gray-400">
                        <svg className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                        Secured by Stripe · 256-bit SSL encryption
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-200 shrink-0">
              <button onClick={onClose} className="px-4 py-2.5 rounded-lg text-sm font-medium border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors">Cancel</button>
              <button disabled={!method} onClick={() => setStep(2)} className="px-5 py-2.5 rounded-lg text-sm font-semibold text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed" style={{ backgroundColor: "#4f46e5" }}>
                Review Payment →
              </button>
            </div>
          </>
        )}

        {/* Step 2 — Confirm */}
        {step === 2 && (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {/* Summary card */}
              <div className="rounded-xl border border-gray-200 bg-gray-50 divide-y divide-gray-200">
                {[
                  ["Payment Method", methodLabel],
                  ["Property", "Kacyiru Apartment"],
                  ["Amount", "RWF 450,000"],
                  ["Period", "June 2026"],
                  ["Processing Fee", fee === 0 ? "RWF 0 (free)" : `RWF ${fee.toLocaleString()} (3%)`],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between px-4 py-3 text-sm">
                    <span className="text-gray-500">{k}</span>
                    <span className="font-semibold text-gray-900">{v}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="text-sm font-bold text-gray-900">Total</span>
                  <span className="text-base font-bold text-indigo-600">RWF {total.toLocaleString()}</span>
                </div>
              </div>

              {/* MoMo prompt warning */}
              {(method === "mtn" || method === "airtel") && (
                <div className="flex items-start gap-3 rounded-xl bg-blue-50 border border-blue-200 p-3.5 text-sm text-blue-800">
                  <span className="shrink-0 text-base">📱</span>
                  <span>
                    A payment prompt will be sent to <strong>+250 78X XXX XXX</strong>. Please approve it within 2 minutes.
                  </span>
                </div>
              )}

              {/* Card security notice */}
              {method === "card" && (
                <div className="flex items-start gap-3 rounded-xl bg-gray-50 border border-gray-200 p-3.5 text-sm text-gray-600">
                  <svg className="h-4 w-4 shrink-0 text-gray-400 mt-0.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                  Your card details are encrypted and processed securely by Stripe. HausLink never stores your card number.
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 px-6 py-4 border-t border-gray-200 shrink-0">
              <button onClick={() => setStep(1)} className="px-4 py-2.5 rounded-lg text-sm font-medium border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors">← Back</button>
              <button onClick={() => setStep(3)} className="px-6 py-2.5 rounded-lg text-sm font-semibold text-white transition-colors" style={{ backgroundColor: "#4f46e5" }}>
                Confirm Payment — RWF {total.toLocaleString()}
              </button>
            </div>
          </>
        )}

        {/* Step 3 — Processing */}
        {step === 3 && (
          <div className="flex-1 flex flex-col items-center justify-center px-6 py-16 text-center gap-4">
            <div className="animate-spin h-16 w-16 rounded-full border-4 border-indigo-100 border-t-indigo-600" />
            <div>
              <p className="text-base font-bold text-gray-900">Processing your payment…</p>
              <p className="text-sm text-gray-500 mt-1">Please do not close this window.</p>
              {(method === "mtn" || method === "airtel") && (
                <p className="text-sm text-indigo-600 font-medium mt-2">📱 Waiting for approval on your phone…</p>
              )}
            </div>
          </div>
        )}

        {/* Step 4 — Success */}
        {step === 4 && (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
              <div className="flex flex-col items-center text-center gap-3">
                <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center">
                  <svg className="h-8 w-8 text-green-500" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Payment Successful! 🎉</h3>
                  <p className="text-sm text-gray-500 mt-1">RWF 450,000 has been sent successfully.</p>
                </div>
              </div>

              {/* Receipt card */}
              <div className="rounded-xl border border-gray-200 bg-gray-50 divide-y divide-gray-200">
                {[
                  ["Transaction ID", "HL-TXN-2026-08472"],
                  ["Payment Method", methodLabel],
                  ["Date & Time", now12h()],
                  ["Property", "Kacyiru Apartment"],
                  ["Period", "June 2026"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between px-4 py-3 text-sm">
                    <span className="text-gray-500">{k}</span>
                    <span className="font-medium text-gray-900 text-right">{v}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between px-4 py-3 text-sm">
                  <span className="text-gray-500">Status</span>
                  <span className="flex items-center gap-1 font-semibold text-green-600">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    Confirmed
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-200 shrink-0">
              <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                Download Receipt
              </button>
              <button onClick={onClose} className="px-5 py-2.5 rounded-lg text-sm font-semibold text-white" style={{ backgroundColor: "#4f46e5" }}>Done</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ── Receipt modal ─────────────────────────────────────────────────────────────

function ReceiptModal({ txn, onClose }: { txn: Transaction; onClose: () => void }) {
  const methodLabel = txn.method === "MTN" ? "MTN Mobile Money" : txn.method === "Airtel" ? "Airtel Money" : "Credit / Debit Card";
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-2xl w-full max-w-sm shadow-2xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <h2 className="text-sm font-bold text-gray-900">Payment Receipt</h2>
          <button onClick={onClose} className="h-8 w-8 flex items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 transition-colors">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        <div className="px-5 py-4">
          <div className="flex flex-col items-center text-center mb-4">
            <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center mb-2">
              <svg className="h-6 w-6 text-green-500" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
            </div>
            <p className="text-xl font-bold text-gray-900">{txn.amount}</p>
            <p className="text-xs text-gray-500 mt-0.5">{txn.desc}</p>
          </div>
          <div className="rounded-xl border border-gray-200 divide-y divide-gray-100">
            {[
              ["Transaction ID", txn.txnId],
              ["Method", methodLabel],
              ["Property", txn.property],
              ["Date", txn.date],
              ["Status", txn.status],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between px-3 py-2.5 text-xs">
                <span className="text-gray-500">{k}</span>
                <span className={`font-medium ${k === "Status" ? "text-green-600" : "text-gray-900"}`}>{v}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex gap-2 px-5 pb-5">
          <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            Download
          </button>
          <button onClick={onClose} className="flex-1 py-2 rounded-lg text-sm font-semibold text-white" style={{ backgroundColor: "#4f46e5" }}>Close</button>
        </div>
      </div>
    </div>
  );
}

// ── Schedule method badge ─────────────────────────────────────────────────────

function ScheduleMethodBadge({ method }: { method: string }) {
  if (!method) return <span className="text-gray-400">—</span>;
  if (method === "MTN MoMo") return <span className="flex items-center gap-1 text-xs font-medium text-yellow-700"><span className="h-2 w-2 rounded-full bg-yellow-400 shrink-0" />MTN MoMo</span>;
  if (method === "Airtel") return <span className="flex items-center gap-1 text-xs font-medium text-red-600"><span className="h-2 w-2 rounded-full bg-red-500 shrink-0" />Airtel</span>;
  return (
    <span className="flex items-center gap-1 text-xs font-medium text-gray-600">
      <svg className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
      Card
    </span>
  );
}

// ── Landlord view ─────────────────────────────────────────────────────────────

function LandlordView({ onPay }: { onPay: () => void }) {
  return (
    <div className="space-y-6">
      {/* Landlord stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: "Received This Month", value: "RWF 1,800,000", iconBg: "bg-green-50", iconColor: "text-green-600", icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg> },
          { label: "Properties Paying", value: "4 of 4", iconBg: "bg-green-50", iconColor: "text-green-600", icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg> },
          { label: "Overdue Tenants", value: "0", iconBg: "bg-green-50", iconColor: "text-green-600", icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
          { label: "Pending Confirmation", value: "1", iconBg: "bg-amber-50", iconColor: "text-amber-500", icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-4">
            <div className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 ${s.iconBg} ${s.iconColor}`}>{s.icon}</div>
            <div>
              <p className="text-xl font-bold text-gray-900">{s.value}</p>
              <p className="text-xs text-gray-500 font-medium">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Income table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <h2 className="text-sm font-bold text-gray-900">Rent Received — May 2026</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                {["Tenant", "Property", "Due Date", "Amount", "Method", "Status", "Action"].map((h) => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {LANDLORD_INCOME.map((row, i) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3.5 font-medium text-gray-900">{row.tenant}</td>
                  <td className="px-5 py-3.5 text-gray-600">{row.property}</td>
                  <td className="px-5 py-3.5 text-gray-600">{row.dueDate}</td>
                  <td className="px-5 py-3.5 font-semibold text-gray-900">{row.amount}</td>
                  <td className="px-5 py-3.5"><ScheduleMethodBadge method={row.method === "Airtel Money" ? "Airtel" : "MTN MoMo"} /></td>
                  <td className="px-5 py-3.5">
                    <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full ${row.status === "Paid" ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"}`}>
                      {row.status === "Paid" ? "✓ Paid" : "⏳ Pending"}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    {row.status === "Paid" ? (
                      <button className="text-xs font-medium text-indigo-600 hover:underline">Receipt</button>
                    ) : (
                      <button onClick={onPay} className="text-xs font-semibold text-amber-600 border border-amber-300 rounded-lg px-2.5 py-1 hover:bg-amber-50 transition-colors">Remind</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function PaymentsPage() {
  const [role, setRole] = useState<PageRole>("tenant");
  const [showModal, setShowModal] = useState(false);
  const [receiptTxn, setReceiptTxn] = useState<Transaction | null>(null);
  const [txnFilter, setTxnFilter] = useState<TxnFilter>("All");
  const [txnSearch, setTxnSearch] = useState("");
  const [schYear, setSchYear] = useState(2026);
  const [schMonth, setSchMonth] = useState(4); // 0=Jan

  function prevMonth() {
    if (schMonth === 0) { setSchMonth(11); setSchYear((y) => y - 1); }
    else setSchMonth((m) => m - 1);
  }
  function nextMonth() {
    if (schMonth === 11) { setSchMonth(0); setSchYear((y) => y + 1); }
    else setSchMonth((m) => m + 1);
  }

  const filteredTxns = TRANSACTIONS.filter((t) => {
    if (txnFilter === "MTN MoMo" && t.method !== "MTN") return false;
    if (txnFilter === "Airtel" && t.method !== "Airtel") return false;
    if (txnFilter === "Card" && t.method !== "Card") return false;
    if (txnSearch && !t.desc.toLowerCase().includes(txnSearch.toLowerCase()) && !t.txnId.toLowerCase().includes(txnSearch.toLowerCase())) return false;
    return true;
  });

  const TENANT_STATS = [
    { label: "Total Paid", value: "RWF 2,250,000", iconBg: "bg-green-50", iconColor: "text-green-600", icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg> },
    { label: "Pending Payments", value: "RWF 450,000", iconBg: "bg-amber-50", iconColor: "text-amber-500", icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
    { label: "Next Due Date", value: "1 Jun 2026", iconBg: "bg-blue-50", iconColor: "text-blue-600", icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg> },
    { label: "Overdue", value: "RWF 0", iconBg: "bg-red-50", iconColor: "text-green-600", icon: <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg> },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f8fafc" }}>
      <Sidebar />
      <main className="ml-[260px] min-h-screen">
        <div className="max-w-6xl mx-auto px-6 py-8 space-y-6">

          {/* Top bar */}
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-bold text-gray-900">Payments</h1>
              {/* Role toggle (demo) */}
              <div className="flex items-center bg-gray-100 rounded-lg p-0.5 text-xs font-medium">
                {(["tenant", "landlord"] as PageRole[]).map((r) => (
                  <button key={r} onClick={() => setRole(r)} className={`px-3 py-1.5 rounded-md capitalize transition-colors ${role === r ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>{r}</button>
                ))}
              </div>
            </div>
            {role === "tenant" ? (
              <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-colors" style={{ backgroundColor: "#4f46e5" }}>
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
                Make a Payment
              </button>
            ) : (
              <span className="text-sm font-semibold text-gray-500">Rent Received — May 2026</span>
            )}
          </div>

          {/* Landlord view */}
          {role === "landlord" && <LandlordView onPay={() => setShowModal(true)} />}

          {/* Tenant view */}
          {role === "tenant" && (
            <>
              {/* Stats */}
              <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
                {TENANT_STATS.map((s) => (
                  <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-4">
                    <div className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 ${s.iconBg} ${s.iconColor}`}>{s.icon}</div>
                    <div>
                      <p className="text-lg font-bold text-gray-900 leading-tight">{s.value}</p>
                      <p className="text-xs text-gray-500 font-medium mt-0.5">{s.label}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Payment schedule */}
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
                  <h2 className="text-sm font-bold text-gray-900">Payment Schedule</h2>
                  <div className="flex items-center gap-2">
                    <button onClick={prevMonth} className="h-7 w-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors">
                      <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
                    </button>
                    <span className="text-sm font-semibold text-gray-700 w-28 text-center">{MONTH_NAMES[schMonth]} {schYear}</span>
                    <button onClick={nextMonth} className="h-7 w-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors">
                      <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                    </button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-100 bg-gray-50">
                        {["Due Date", "Description", "Amount", "Method", "Status", "Action"].map((h) => (
                          <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {SCHEDULE.map((row) => (
                        <tr key={row.id} className={`hover:bg-gray-50 transition-colors ${row.status === "Upcoming" ? "bg-amber-50/40" : ""}`}>
                          <td className="px-5 py-3.5 text-gray-600 whitespace-nowrap">{row.dueDate}</td>
                          <td className="px-5 py-3.5 font-medium text-gray-900">{row.desc}</td>
                          <td className="px-5 py-3.5 font-semibold text-gray-900">{row.amount}</td>
                          <td className="px-5 py-3.5"><ScheduleMethodBadge method={row.method} /></td>
                          <td className="px-5 py-3.5">
                            {row.status === "Paid" && <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-700 bg-green-100 px-2.5 py-0.5 rounded-full">✓ Paid</span>}
                            {row.status === "Upcoming" && <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-full">⏳ Upcoming</span>}
                            {row.status === "Scheduled" && <span className="inline-flex items-center gap-1 text-xs font-semibold text-gray-600 bg-gray-100 px-2.5 py-0.5 rounded-full">📅 Scheduled</span>}
                          </td>
                          <td className="px-5 py-3.5">
                            {row.status === "Paid" && <button className="text-xs font-medium text-indigo-600 hover:underline">Receipt</button>}
                            {row.status === "Upcoming" && <button onClick={() => setShowModal(true)} className="text-xs font-semibold text-white px-3 py-1.5 rounded-lg transition-colors" style={{ backgroundColor: "#4f46e5" }}>Pay Now</button>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="border-t-2 border-gray-200 bg-gray-50">
                        <td colSpan={2} className="px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Summary</td>
                        <td colSpan={2} className="px-5 py-3 text-xs font-semibold text-green-700">Total Paid: RWF 2,250,000</td>
                        <td className="px-5 py-3 text-xs font-semibold text-gray-600">Remaining: RWF 2,250,000</td>
                        <td className="px-5 py-3 text-xs font-semibold text-amber-600">Next: 1 Jun 2026</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>

              {/* Transaction history */}
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-gray-200 flex-wrap">
                  <h2 className="text-sm font-bold text-gray-900">Transaction History</h2>
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <svg className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" /></svg>
                      <input type="text" value={txnSearch} onChange={(e) => setTxnSearch(e.target.value)} placeholder="Search…" className="rounded-lg bg-gray-100 pl-8 pr-3 py-2 text-xs text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-white w-40 transition-colors" />
                    </div>
                    <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-300 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                      <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                      Export CSV
                    </button>
                  </div>
                </div>

                {/* Filter pills */}
                <div className="flex gap-2 px-5 py-3 border-b border-gray-100">
                  {(["All", "MTN MoMo", "Airtel", "Card"] as TxnFilter[]).map((f) => (
                    <button key={f} onClick={() => setTxnFilter(f)} className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${txnFilter === f ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{f}</button>
                  ))}
                </div>

                {/* Rows */}
                <div className="divide-y divide-gray-100">
                  {filteredTxns.length === 0 ? (
                    <div className="py-12 text-center text-sm text-gray-400">No transactions match your filter.</div>
                  ) : (
                    filteredTxns.map((txn) => (
                      <div key={txn.id} className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition-colors">
                        <MethodIcon method={txn.method} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-gray-900 truncate">{txn.desc}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{txn.property} · <span className="font-mono">{txn.txnId}</span></p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-xs text-gray-400">{txn.date}</p>
                        </div>
                        <div className="text-right shrink-0 w-28">
                          <p className="text-sm font-bold text-green-600">{txn.amount}</p>
                        </div>
                        <span className={`shrink-0 text-xs font-semibold px-2.5 py-0.5 rounded-full ${txn.status === "Successful" ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"}`}>
                          {txn.status}
                        </span>
                        <button onClick={() => setReceiptTxn(txn)} className="shrink-0 text-xs font-semibold text-indigo-600 hover:underline">Receipt</button>
                      </div>
                    ))
                  )}
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100 text-xs text-gray-500">
                  <span>Showing 1–{filteredTxns.length} of 12 transactions</span>
                  <div className="flex gap-1">
                    <button className="px-2.5 py-1 rounded border border-gray-200 hover:bg-gray-50 transition-colors">← Prev</button>
                    <button className="px-2.5 py-1 rounded border border-gray-200 bg-indigo-600 text-white">1</button>
                    <button className="px-2.5 py-1 rounded border border-gray-200 hover:bg-gray-50 transition-colors">2</button>
                    <button className="px-2.5 py-1 rounded border border-gray-200 hover:bg-gray-50 transition-colors">3</button>
                    <button className="px-2.5 py-1 rounded border border-gray-200 hover:bg-gray-50 transition-colors">Next →</button>
                  </div>
                </div>
              </div>

              {/* Saved payment methods */}
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
                  <h2 className="text-sm font-bold text-gray-900">Saved Payment Methods</h2>
                  <button className="flex items-center gap-1.5 text-xs font-semibold text-white px-3 py-1.5 rounded-lg transition-colors" style={{ backgroundColor: "#4f46e5" }}>
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
                    Add New Method
                  </button>
                </div>
                <div className="p-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* MTN */}
                  <div className="rounded-xl border-l-4 border-yellow-400 border border-gray-200 p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="h-9 w-9 rounded-full bg-yellow-400 flex items-center justify-center text-yellow-900 text-xs font-black shrink-0">M</div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">MTN Mobile Money</p>
                        <p className="text-xs text-gray-500">+250 781 234 567</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs bg-green-100 text-green-700 font-semibold px-2 py-0.5 rounded-full">Default</span>
                      <button className="text-xs text-red-500 hover:text-red-700 font-medium">Remove</button>
                    </div>
                  </div>

                  {/* Airtel */}
                  <div className="rounded-xl border-l-4 border-red-500 border border-gray-200 p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="h-9 w-9 rounded-full bg-red-500 flex items-center justify-center text-white text-xs font-black shrink-0">A</div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Airtel Money</p>
                        <p className="text-xs text-gray-500">+250 733 456 789</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <button className="text-xs text-gray-500 hover:text-gray-700 font-medium underline">Set as Default</button>
                      <button className="text-xs text-red-500 hover:text-red-700 font-medium">Remove</button>
                    </div>
                  </div>

                  {/* Add new */}
                  <button className="rounded-xl border-2 border-dashed border-gray-300 hover:border-indigo-400 p-4 flex flex-col items-center justify-center gap-2 text-gray-400 hover:text-indigo-500 transition-colors min-h-[100px]">
                    <div className="h-9 w-9 rounded-full bg-gray-100 flex items-center justify-center">
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
                    </div>
                    <div className="text-center">
                      <p className="text-xs font-semibold">Add Payment Method</p>
                      <p className="text-xs text-gray-400">Connect MoMo or Card</p>
                    </div>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </main>

      {showModal && <PaymentModal onClose={() => setShowModal(false)} />}
      {receiptTxn && <ReceiptModal txn={receiptTxn} onClose={() => setReceiptTxn(null)} />}
    </div>
  );
}




