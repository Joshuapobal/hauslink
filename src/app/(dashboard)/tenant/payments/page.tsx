"use client";
import { useState } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

type PayMethod = "mtn" | "airtel" | "card";
type ModalState = "idle" | "form" | "processing" | "success";

interface ScheduleRow {
  month: string; due: string; amount: number;
  paid: boolean; upcoming: boolean; paidDate?: string; method?: string;
}

interface TxRow {
  icon: string; iconBg: string; method: PayMethod; methodLabel: string;
  desc: string; property: string; ref: string;
  date: string; time: string; amount: number;
}

// ─── Data ────────────────────────────────────────────────────────────────────

const INITIAL_SCHEDULE: ScheduleRow[] = [
  { month:"January 2026",   due:"1 Jan", amount:450000, paid:true,  upcoming:false, paidDate:"Paid 1 Jan 2026",  method:"mtn"    },
  { month:"February 2026",  due:"1 Feb", amount:450000, paid:true,  upcoming:false, paidDate:"Paid 31 Jan 2026", method:"mtn"    },
  { month:"March 2026",     due:"1 Mar", amount:450000, paid:true,  upcoming:false, paidDate:"Paid 1 Mar 2026",  method:"card"   },
  { month:"April 2026",     due:"1 Apr", amount:450000, paid:true,  upcoming:false, paidDate:"Paid 1 Apr 2026",  method:"mtn"    },
  { month:"May 2026",       due:"1 May", amount:450000, paid:true,  upcoming:false, paidDate:"Paid 30 Apr 2026", method:"airtel" },
  { month:"June 2026",      due:"1 Jun", amount:450000, paid:false, upcoming:true,  paidDate:undefined,          method:undefined },
  { month:"July 2026",      due:"1 Jul", amount:450000, paid:false, upcoming:false  },
  { month:"August 2026",    due:"1 Aug", amount:450000, paid:false, upcoming:false  },
  { month:"September 2026", due:"1 Sep", amount:450000, paid:false, upcoming:false  },
  { month:"October 2026",   due:"1 Oct", amount:450000, paid:false, upcoming:false  },
  { month:"November 2026",  due:"1 Nov", amount:450000, paid:false, upcoming:false  },
  { month:"December 2026",  due:"1 Dec", amount:450000, paid:false, upcoming:false  },
];

const TRANSACTIONS: TxRow[] = [
  { icon:"🟡", iconBg:"bg-yellow-100", method:"mtn",    methodLabel:"MTN MoMo",
    desc:"Monthly Rent — May 2026",      property:"Kacyiru Apartment", ref:"#HL-TXN-2026-008441",
    date:"30 Apr 2026", time:"09:15 AM", amount:450000 },
  { icon:"🔴", iconBg:"bg-red-100",    method:"airtel", methodLabel:"Airtel Money",
    desc:"Monthly Rent — April 2026",    property:"Kacyiru Apartment", ref:"#HL-TXN-2026-007234",
    date:"1 Apr 2026",  time:"08:45 AM", amount:450000 },
  { icon:"💳", iconBg:"bg-blue-100",   method:"card",   methodLabel:"Visa Card",
    desc:"Monthly Rent — March 2026",    property:"Kacyiru Apartment", ref:"#HL-TXN-2026-006128",
    date:"1 Mar 2026",  time:"10:23 AM", amount:450000 },
  { icon:"🟡", iconBg:"bg-yellow-100", method:"mtn",    methodLabel:"MTN MoMo",
    desc:"Monthly Rent — February 2026", property:"Kacyiru Apartment", ref:"#HL-TXN-2026-004891",
    date:"31 Jan 2026", time:"09:05 AM", amount:450000 },
  { icon:"🟡", iconBg:"bg-yellow-100", method:"mtn",    methodLabel:"MTN MoMo",
    desc:"Monthly Rent — January 2026",  property:"Kacyiru Apartment", ref:"#HL-TXN-2026-003445",
    date:"1 Jan 2026",  time:"08:30 AM", amount:450000 },
];

const METHOD_LABEL: Record<string, string> = { mtn:"MTN MoMo 🟡", airtel:"Airtel 🔴", card:"Card 💳" };

function fmt(n: number) { return "RWF " + n.toLocaleString(); }

// ─── Receipt Modal ────────────────────────────────────────────────────────────

function ReceiptModal({ tx, onClose }: { tx: TxRow; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm">
        {/* Header */}
        <div className="px-6 py-5 text-center border-b border-gray-100" style={{ backgroundColor: "#1e2a4a" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hauslink-logo.png" alt="" className="h-8 w-auto object-contain mx-auto mb-2" />
          <p className="text-white font-bold text-sm">Payment Receipt</p>
          <span className="text-xs bg-green-500/30 text-green-300 px-2 py-0.5 rounded-full font-semibold">Official Receipt</span>
        </div>
        {/* Details */}
        <div className="px-6 py-5 space-y-3">
          {[
            ["Transaction ID", tx.ref],
            ["Date",           `${tx.date} at ${tx.time}`],
            ["Payment Method", tx.methodLabel],
            ["Paid by",        "Joshua Heri"],
            ["Property",       "Modern 3 Bed Apt — Kacyiru"],
            ["Period",         tx.desc.replace("Monthly Rent — ","")],
          ].map(([k, v]) => (
            <div key={k} className="flex items-start justify-between gap-3">
              <span className="text-xs text-gray-500 shrink-0">{k}</span>
              <span className="text-xs font-semibold text-gray-800 text-right">{v}</span>
            </div>
          ))}
          <div className="flex items-center justify-between border-t border-gray-100 pt-3">
            <span className="text-sm font-bold text-gray-800">Amount Paid</span>
            <span className="text-sm font-extrabold text-green-700">{fmt(tx.amount)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500">Status</span>
            <span className="text-xs font-bold text-green-700">Confirmed ✅</span>
          </div>
          <p className="text-center text-xs text-gray-400 italic pt-1">This is an official HausLink receipt</p>
        </div>
        <div className="px-6 pb-5 flex gap-3">
          <button className="flex-1 py-2 bg-green-600 text-white text-sm font-semibold rounded-xl hover:bg-green-700">⬇️ Download</button>
          <button onClick={onClose} className="flex-1 py-2 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50">Close</button>
        </div>
      </div>
    </div>
  );
}

// ─── Make Payment Modal ───────────────────────────────────────────────────────

function PaymentModal({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const [method, setMethod]   = useState<PayMethod | null>(null);
  const [phone, setPhone]     = useState("");
  const [cardNum, setCardNum] = useState("");
  const [expiry, setExpiry]   = useState("");
  const [cvv, setCvv]         = useState("");
  const [name, setName]       = useState("");
  const [state, setState]     = useState<ModalState>("form");
  const [txId]                = useState("#HL-TXN-2026-009" + Math.floor(Math.random() * 1000));

  const fee   = method === "card" ? Math.round(450000 * 0.03) : 0;
  const total = 450000 + fee;

  function handleConfirm() {
    if (!method) return;
    setState("processing");
    setTimeout(() => { setState("success"); onSuccess(); }, 2500);
  }

  if (state === "processing") {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-8 text-center">
          <div className="inline-block h-14 w-14 rounded-full border-4 border-indigo-600 border-t-transparent animate-spin mb-4" />
          <p className="text-lg font-bold text-gray-900 mb-1">Processing payment...</p>
          <p className="text-sm text-gray-500 mb-2">Please do not close this window</p>
          {method !== "card" && (
            <p className="text-xs text-amber-600 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 mt-2">
              Waiting for {method === "mtn" ? "MoMo" : "Airtel Money"} approval on your phone...
            </p>
          )}
        </div>
      </div>
    );
  }

  if (state === "success") {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-8 text-center">
          <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="h-9 w-9 text-green-600" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <p className="text-xl font-extrabold text-gray-900 mb-1">Payment Successful! 🎉</p>
          <p className="text-sm text-gray-500 mb-1">{fmt(450000)} paid for June 2026</p>
          <p className="text-xs text-gray-400 mb-6 font-mono">{txId}</p>
          <div className="flex gap-3">
            <button className="flex-1 py-2.5 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50">⬇️ Receipt</button>
            <button onClick={onClose} className="flex-1 py-2.5 bg-purple-600 text-white text-sm font-semibold rounded-xl hover:bg-purple-700">Done</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white">
          <p className="font-bold text-gray-900 text-base">Make a Payment</p>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <div className="px-6 py-4 space-y-5">
          {/* Property & Amount */}
          <div className="bg-gray-50 rounded-2xl px-4 py-3 flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-gray-900">Kacyiru Apartment — June 2026 Rent</p>
              <p className="text-xs text-gray-500 mt-0.5">Monthly rent payment</p>
            </div>
            <p className="text-lg font-extrabold text-gray-900">{fmt(450000)}</p>
          </div>

          {/* Method cards */}
          <div>
            <p className="text-xs font-semibold text-gray-700 mb-2">Payment Method</p>
            <div className="grid grid-cols-3 gap-2 mb-4">
              {([
                { key:"mtn",    header:"bg-yellow-400", label:"MTN", sub:"Pay with MTN MoMo", badge:"Most Popular" },
                { key:"airtel", header:"bg-red-500",     label:"Airtel", sub:"Pay with Airtel Money" },
                { key:"card",   header:"bg-slate-700",   label:"💳 Card", sub:"Credit or Debit Card" },
              ] as { key:PayMethod; header:string; label:string; sub:string; badge?:string }[]).map((m) => (
                <button key={m.key} onClick={() => setMethod(m.key)}
                  className={`rounded-xl border-2 overflow-hidden text-left transition-all ${method === m.key ? "border-purple-600 shadow-md" : "border-gray-200 hover:border-gray-300"}`}>
                  <div className={`${m.header} px-3 py-2 flex items-center justify-between`}>
                    <span className="text-white text-xs font-bold">{m.label}</span>
                    {m.badge && <span className="text-[9px] bg-white/30 text-white font-bold px-1.5 py-0.5 rounded-full">{m.badge}</span>}
                  </div>
                  <div className="px-3 py-2">
                    <p className="text-[11px] text-gray-600 leading-tight">{m.sub}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Method inputs */}
            {(method === "mtn" || method === "airtel") && (
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1.5">
                  {method === "mtn" ? "MTN" : "Airtel"} Phone Number
                </label>
                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-purple-400">
                  <span className="px-3 py-2 bg-gray-50 text-sm text-gray-500 border-r border-gray-200 shrink-0">+250</span>
                  <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="78X XXX XXX"
                    className="flex-1 px-3 py-2 text-sm text-black bg-white focus:outline-none" />
                </div>
              </div>
            )}

            {method === "card" && (
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1.5">Card Number</label>
                  <input value={cardNum} onChange={e => setCardNum(e.target.value)} placeholder="1234 5678 9012 3456"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1.5">Expiry</label>
                    <input value={expiry} onChange={e => setExpiry(e.target.value)} placeholder="MM / YY"
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1.5">CVV</label>
                    <input value={cvv} onChange={e => setCvv(e.target.value)} placeholder="•••"
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400" />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1.5">Cardholder Name</label>
                  <input value={name} onChange={e => setName(e.target.value)} placeholder="Name on card"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400" />
                </div>
              </div>
            )}
          </div>

          {/* Cost summary */}
          {method && (
            <div className="bg-gray-50 rounded-xl p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Rent amount</span>
                <span className="font-semibold text-gray-800">{fmt(450000)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Processing fee</span>
                <span className={fee > 0 ? "font-semibold text-amber-600" : "font-semibold text-green-600"}>
                  {fee > 0 ? fmt(fee) + " (3%)" : "Free"}
                </span>
              </div>
              <div className="flex justify-between border-t border-gray-200 pt-2">
                <span className="font-bold text-gray-800">Total</span>
                <span className="font-extrabold text-gray-900">{fmt(total)}</span>
              </div>
            </div>
          )}
        </div>

        <div className="px-6 pb-6 flex gap-3">
          <button onClick={onClose} className="flex-1 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50">Cancel</button>
          <button onClick={handleConfirm} disabled={!method}
            className="flex-1 py-3 bg-purple-600 text-white text-sm font-semibold rounded-xl hover:bg-purple-700 disabled:opacity-40 transition-colors">
            Confirm Payment
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function TenantPaymentsPage() {
  const [schedule, setSchedule]   = useState<ScheduleRow[]>(INITIAL_SCHEDULE);
  const [showPayModal, setShowPayModal] = useState(false);
  const [receiptTx, setReceiptTx]       = useState<TxRow | null>(null);
  const [txFilter, setTxFilter]         = useState<"all" | PayMethod>("all");
  const [txSearch, setTxSearch]         = useState("");
  const [transactions, setTransactions] = useState<TxRow[]>(TRANSACTIONS);

  function handlePaySuccess() {
    setSchedule(prev => prev.map(r => r.upcoming ? { ...r, paid: true, upcoming: false, paidDate: "Paid just now", method: "mtn" } : r));
  }

  const filteredTx = transactions.filter(t => {
    if (txFilter !== "all" && t.method !== txFilter) return false;
    if (txSearch && !`${t.desc} ${t.property} ${t.ref}`.toLowerCase().includes(txSearch.toLowerCase())) return false;
    return true;
  });

  const paidCount   = schedule.filter(r => r.paid).length;
  const upcomingRow = schedule.find(r => r.upcoming);

  return (
    <div className="p-6 space-y-6 min-h-screen" style={{ backgroundColor: "#f8fafc" }}>
      {showPayModal && (
        <PaymentModal onClose={() => setShowPayModal(false)} onSuccess={handlePaySuccess} />
      )}
      {receiptTx && (
        <ReceiptModal tx={receiptTx} onClose={() => setReceiptTx(null)} />
      )}

      {/* Top bar */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Payments</h1>
          <p className="text-sm text-gray-500 mt-1">Track your rent payments and upcoming dues</p>
        </div>
        <button onClick={() => setShowPayModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white text-sm font-semibold rounded-xl hover:bg-purple-700 shadow-sm transition-colors">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Make a Payment
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <div className="h-9 w-9 bg-green-100 rounded-xl flex items-center justify-center mb-3">
            <svg className="h-5 w-5 text-green-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
          </div>
          <p className="text-xl font-extrabold text-gray-900">{fmt(paidCount * 450000)}</p>
          <p className="text-xs font-semibold text-gray-700 mt-0.5">Total Paid</p>
          <p className="text-xs text-gray-400 mt-0.5">{paidCount} payments made</p>
          <p className="text-xs text-gray-400">Jan — May 2026</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <div className="h-9 w-9 bg-blue-100 rounded-xl flex items-center justify-center mb-3">
            <svg className="h-5 w-5 text-blue-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
            </svg>
          </div>
          <p className="text-xl font-extrabold text-gray-900">1 June 2026</p>
          <p className="text-xs font-semibold text-gray-700 mt-0.5">Next Payment Due</p>
          <p className="text-xs text-amber-600 font-semibold mt-0.5">In 17 days</p>
          <p className="text-xs text-gray-400">{fmt(450000)}</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <div className="h-9 w-9 bg-purple-100 rounded-xl flex items-center justify-center mb-3">
            <svg className="h-5 w-5 text-purple-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"/>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z"/>
            </svg>
          </div>
          <p className="text-xl font-extrabold text-gray-900">{paidCount} months</p>
          <p className="text-xs font-semibold text-gray-700 mt-0.5">Payment Streak</p>
          <p className="text-xs text-green-600 font-semibold mt-0.5">Always on time 🎉</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
          <div className="h-9 w-9 bg-green-100 rounded-xl flex items-center justify-center mb-3">
            <svg className="h-5 w-5 text-green-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
          </div>
          <p className="text-xl font-extrabold text-gray-900">{fmt(0)}</p>
          <p className="text-xs font-semibold text-gray-700 mt-0.5">Outstanding</p>
          <p className="text-xs text-green-600 font-semibold mt-0.5">All payments up to date ✅</p>
        </div>
      </div>

      {/* Next payment alert */}
      {upcomingRow && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex items-center gap-5">
          <div className="h-12 w-12 bg-amber-100 rounded-2xl flex items-center justify-center shrink-0">
            <svg className="h-7 w-7 text-amber-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-amber-600 uppercase tracking-wider mb-0.5">Next Payment Due</p>
            <p className="text-lg font-extrabold text-gray-900">{fmt(450000)} due on 1 June 2026</p>
            <p className="text-sm text-gray-600">Kacyiru Apartment — Monthly Rent</p>
            <p className="text-xs text-amber-600 font-semibold mt-0.5">In 17 days</p>
          </div>
          <button onClick={() => setShowPayModal(true)}
            className="px-5 py-3 bg-purple-600 text-white text-sm font-bold rounded-xl hover:bg-purple-700 shrink-0 transition-colors">
            Pay Now
          </button>
        </div>
      )}

      {/* Payment schedule */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-base font-bold text-gray-900">Payment Schedule 2026</h2>
          <button className="px-3 py-1.5 border border-gray-200 rounded-lg text-xs font-semibold text-gray-600 hover:bg-gray-50">Export</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                {["Month","Due Date","Description","Amount","Method","Status","Action"].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {schedule.map((row) => (
                <tr key={row.month} className={`transition-colors ${row.paid ? "hover:bg-green-50/30" : row.upcoming ? "bg-amber-50/30 hover:bg-amber-50" : "hover:bg-gray-50"}`}>
                  <td className="px-4 py-3 text-sm font-semibold text-gray-800 whitespace-nowrap">{row.month}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">{row.due}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">Monthly Rent</td>
                  <td className="px-4 py-3 text-sm font-bold text-gray-900 whitespace-nowrap">{fmt(row.amount)}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {row.method ? METHOD_LABEL[row.method] : "—"}
                  </td>
                  <td className="px-4 py-3">
                    {row.paid ? (
                      <div>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-700">✅ Paid</span>
                        {row.paidDate && <p className="text-xs text-gray-400 mt-0.5">{row.paidDate}</p>}
                      </div>
                    ) : row.upcoming ? (
                      <div>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-700">⏳ Upcoming</span>
                        <p className="text-xs text-amber-600 font-semibold mt-0.5">Due in 17 days</p>
                      </div>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-gray-100 text-gray-500">📅 Scheduled</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {row.paid ? (
                      <button onClick={() => setReceiptTx(TRANSACTIONS.find(t => t.desc.includes(row.month.split(" ")[0])) ?? TRANSACTIONS[0])}
                        className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                        Receipt
                      </button>
                    ) : row.upcoming ? (
                      <button onClick={() => setShowPayModal(true)}
                        className="px-3 py-1.5 text-xs font-bold text-white bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors">
                        Pay Now
                      </button>
                    ) : (
                      <span className="text-gray-300 text-sm">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
            {/* Totals row */}
            <tfoot>
              <tr className="border-t-2 border-gray-200 bg-gray-50">
                <td colSpan={3} className="px-4 py-3 text-sm font-bold text-gray-700">Totals</td>
                <td className="px-4 py-3"></td>
                <td className="px-4 py-3"></td>
                <td className="px-4 py-3">
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-green-700">Paid: {fmt(paidCount * 450000)}</p>
                    <p className="text-xs font-bold text-amber-600">Upcoming: {fmt(450000)}</p>
                    <p className="text-xs font-semibold text-gray-500">Remaining: {fmt((12 - paidCount - 1) * 450000)}</p>
                    <p className="text-xs text-gray-400">Lease total: {fmt(12 * 450000)}</p>
                  </div>
                </td>
                <td className="px-4 py-3"></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Transaction history */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h2 className="text-base font-bold text-gray-900 mb-4">Transaction History</h2>
        {/* Search + filter pills */}
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <input value={txSearch} onChange={e => setTxSearch(e.target.value)} placeholder="Search transactions..."
            className="flex-1 min-w-[200px] border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400" />
          <div className="flex gap-1.5">
            {(["all","mtn","airtel","card"] as const).map(f => (
              <button key={f} onClick={() => setTxFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${txFilter === f ? "bg-purple-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
                {f === "all" ? "All" : f === "mtn" ? "MTN MoMo" : f === "airtel" ? "Airtel" : "Card"}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filteredTx.map((tx) => (
            <div key={tx.ref} className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
              <div className={`h-11 w-11 ${tx.iconBg} rounded-2xl flex items-center justify-center text-lg shrink-0`}>
                {tx.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-gray-900">{tx.desc}</p>
                <p className="text-xs text-gray-500">{tx.property}</p>
                <p className="text-xs text-gray-400 font-mono">{tx.ref}</p>
                <p className="text-xs text-gray-400">{tx.date} · {tx.time}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-base font-extrabold text-green-700">{fmt(tx.amount)}</p>
                <p className="text-xs text-green-600 font-semibold">Successful ✅</p>
                <button onClick={() => setReceiptTx(tx)} className="text-xs font-semibold text-purple-600 hover:text-purple-500 mt-1">
                  Receipt →
                </button>
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-4 text-center">Showing {filteredTx.length} of {transactions.length} transactions</p>
      </div>

      {/* Payment tips */}
      <div className="rounded-2xl border border-purple-200 p-5" style={{ backgroundColor: "#f5f3ff" }}>
        <p className="text-sm font-bold text-purple-800 mb-3">💡 Payment Tips</p>
        <div className="space-y-2">
          {[
            "Always pay through HausLink for a secure receipt and payment protection",
            "Set up WhatsApp alerts for payment reminders before your due date",
            "Pay early to maintain your 5-star payment score and improve your tenant rating",
          ].map((tip) => (
            <p key={tip} className="text-sm text-purple-700 flex items-start gap-2">
              <span className="shrink-0">✅</span>{tip}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}




