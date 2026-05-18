"use client";

import { useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

type DateRange = "7days" | "30days" | "3months" | "6months" | "year" | "all";
type ChartTab  = "all" | "rent" | "fees";

interface RangeMetrics {
  revenue: string; revenueGrowth: string;
  fees: string; feesGrowth: string;
  activeUsers: string; activeNote: string;
  newReg: string; regGrowth: string;
  properties: string; propNote: string;
  applications: string; appNote: string;
  transactions: string; transNote: string;
}

// ─── Per-range sample data ────────────────────────────────────────────────────

const RANGE_METRICS: Record<DateRange, RangeMetrics> = {
  "7days":    { revenue:"RWF 22,275,000",   revenueGrowth:"+RWF 3.1M vs last week ↑16%",     fees:"RWF 445,500",     feesGrowth:"↑16% vs last week",    activeUsers:"612",   activeNote:"49% engagement rate",  newReg:"47",    regGrowth:"↑12% vs last week",  properties:"89",    propNote:"+2 new · 8 pending",   applications:"43",   appNote:"Approval rate: 37%",  transactions:"51",   transNote:"Total: RWF 22.3M" },
  "30days":   { revenue:"RWF 89,100,000",   revenueGrowth:"+RWF 12.3M vs last month ↑16%",   fees:"RWF 1,782,000",   feesGrowth:"↑16% vs last month",   activeUsers:"847",   activeNote:"68% engagement rate",  newReg:"203",   regGrowth:"↑20% vs last month", properties:"342",   propNote:"+8 new · 8 pending",   applications:"189",  appNote:"Approval rate: 37%",  transactions:"198",  transNote:"Total: RWF 89.1M" },
  "3months":  { revenue:"RWF 267,300,000",  revenueGrowth:"+RWF 45.6M vs last quarter ↑21%", fees:"RWF 5,346,000",   feesGrowth:"↑21% vs last quarter", activeUsers:"1,023", activeNote:"82% engagement rate",  newReg:"612",   regGrowth:"↑15% vs Q1",         properties:"342",   propNote:"+24 new this quarter", applications:"567",  appNote:"Approval rate: 39%",  transactions:"594",  transNote:"Total: RWF 267.3M" },
  "6months":  { revenue:"RWF 534,600,000",  revenueGrowth:"↑28% vs H1 last year",            fees:"RWF 10,692,000",  feesGrowth:"↑28% vs H1 2025",     activeUsers:"1,189", activeNote:"95% engagement rate",  newReg:"987",   regGrowth:"↑19% vs H1 2025",    properties:"342",   propNote:"+48 new this half",    applications:"1,134",appNote:"Approval rate: 40%",  transactions:"1,188",transNote:"Total: RWF 534.6M" },
  "year":     { revenue:"RWF 404,000,000",  revenueGrowth:"YTD 2026 · ↑67% vs 2025",         fees:"RWF 8,080,000",   feesGrowth:"YTD · ↑67% vs 2025",  activeUsers:"1,247", activeNote:"100% registered",      newReg:"1,247", regGrowth:"Total 2026",          properties:"342",   propNote:"Total active listings",applications:"1,890",appNote:"YTD approval rate: 38%",transactions:"1,980",transNote:"Total: RWF 404M" },
  "all":      { revenue:"RWF 850,000,000",  revenueGrowth:"All time since launch",            fees:"RWF 17,000,000",  feesGrowth:"All time",             activeUsers:"1,247", activeNote:"All registered users", newReg:"1,247", regGrowth:"Total since launch",  properties:"1,200+",propNote:"All time listings",    applications:"4,200+",appNote:"All time · 38% rate",  transactions:"4,400+",transNote:"Total: RWF 850M" },
};

// ─── Activity data ────────────────────────────────────────────────────────────

const ALL_ACTIVITIES = [
  { dot: "bg-green-500",  text: "Rent payment received",         detail: "Joshua Heri → Jean Baptiste",         extra: "RWF 450,000 via MTN MoMo",   time: "3 min ago"  },
  { dot: "bg-blue-500",   text: "New application submitted",     detail: "Grace Uwimana → Studio Kimihurura",   extra: "Professional tenant",         time: "12 min ago" },
  { dot: "bg-purple-500", text: "New landlord registered",       detail: "Patrick Habimana | Musanze",          extra: "Paid RWF 10,000 one-time",    time: "34 min ago" },
  { dot: "bg-green-500",  text: "Property listing approved",     detail: "Family House — Kimihurura",           extra: "",                            time: "1h ago"     },
  { dot: "bg-red-500",    text: "Emergency maintenance reported",detail: "Power outage — Remera",               extra: "",                            time: "2h ago"     },
  { dot: "bg-amber-500",  text: "Subscription renewed",          detail: "Alice Uwase | RWF 5,000",             extra: "",                            time: "2h ago"     },
  { dot: "bg-blue-500",   text: "New tenant registered",         detail: "Nadia Kamali | Free Plan",            extra: "",                            time: "3h ago"     },
  { dot: "bg-green-500",  text: "5-star review submitted",       detail: "Kacyiru Apartment",                   extra: "",                            time: "4h ago"     },
  { dot: "bg-purple-500", text: "Featured listing activated",    detail: "4 Bed Villa — Nyarutarama",           extra: "RWF 25,000",                  time: "5h ago"     },
  { dot: "bg-amber-500",  text: "Tenancy created",               detail: "Studio Kimihurura",                   extra: "",                            time: "6h ago"     },
  { dot: "bg-green-500",  text: "Rent payment received",         detail: "Sarah Nakato → Tenant",               extra: "RWF 350,000 via Airtel",      time: "7h ago"     },
  { dot: "bg-blue-500",   text: "Support ticket resolved",       detail: "Ticket #1023 closed",                 extra: "",                            time: "8h ago"     },
  { dot: "bg-purple-500", text: "New property listed",           detail: "3 Bed — Kacyiru | Alice Uwase",       extra: "",                            time: "10h ago"    },
  { dot: "bg-amber-500",  text: "Identity verification approved",detail: "David Mugisha | KG ID verified",      extra: "",                            time: "12h ago"    },
  { dot: "bg-red-500",    text: "Report flagged and resolved",   detail: "Suspicious listing removed",          extra: "",                            time: "14h ago"    },
];

// ─── Export Modal ─────────────────────────────────────────────────────────────

function ExportModal({ onClose }: { onClose: () => void }) {
  const [sections, setSections] = useState([true, true, true, true, true]);
  const [format, setFormat] = useState<"pdf" | "excel" | "csv">("pdf");
  const [from, setFrom] = useState("2026-01-01");
  const [to, setTo] = useState("2026-05-17");
  const [loading, setLoading] = useState(false);

  const SECTION_LABELS = ["Revenue analytics", "User growth", "Property performance", "Subscriptions", "Maintenance summary"];

  function generate() {
    setLoading(true);
    setTimeout(() => { setLoading(false); onClose(); }, 1800);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        <div className="flex items-start justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-full bg-green-100 flex items-center justify-center shrink-0">
              <svg className="h-5 w-5 text-green-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Export Analytics Report</h3>
              <p className="text-sm text-gray-500">Select sections and format</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 mt-1"><svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg></button>
        </div>

        <div className="p-6 space-y-5">
          <div className="space-y-2.5">
            <p className="text-sm font-semibold text-gray-700">Include Sections</p>
            {SECTION_LABELS.map((label, i) => (
              <label key={label} className="flex items-center gap-2.5 cursor-pointer select-none">
                <input type="checkbox" checked={sections[i]} onChange={() => setSections((s) => s.map((v, j) => j === i ? !v : v))} className="h-4 w-4 rounded border-gray-300 accent-green-500" />
                <span className="text-sm text-gray-700">{label}</span>
              </label>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">From</label>
              <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-green-400" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">To</label>
              <input type="date" value={to} onChange={(e) => setTo(e.target.value)} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-green-400" />
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-semibold text-gray-700">Format</p>
            <div className="flex gap-3">
              {(["pdf", "excel", "csv"] as const).map((f) => (
                <label key={f} className={`flex-1 flex items-center justify-center gap-2 p-2.5 rounded-xl border-2 cursor-pointer text-sm font-semibold transition-colors ${format === f ? "border-green-400 bg-green-50 text-green-700" : "border-gray-200 text-gray-600 hover:border-gray-300"}`}>
                  <input type="radio" name="fmt" checked={format === f} onChange={() => setFormat(f)} className="sr-only" />
                  {f.toUpperCase()}
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-3 px-6 pb-6">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-lg text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors">Cancel</button>
          <button onClick={generate} disabled={loading} className="flex-1 py-2.5 rounded-lg text-sm font-semibold text-white bg-green-600 hover:bg-green-700 transition-colors disabled:opacity-60 flex items-center justify-center gap-2">
            {loading ? <><svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>Generating…</> : "Generate & Download"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Revenue Section ──────────────────────────────────────────────────────────

function RevenueSection() {
  const [tab, setTab] = useState<ChartTab>("all");

  const MONTHS = [
    { name: "Jan", rentH: 55, feeH: 5,  rentVal: "67.5M", feeVal: "1.35M" },
    { name: "Feb", rentH: 55, feeH: 5,  rentVal: "67.5M", feeVal: "1.35M" },
    { name: "Mar", rentH: 73, feeH: 7,  rentVal: "90.0M", feeVal: "1.80M" },
    { name: "Apr", rentH: 73, feeH: 7,  rentVal: "90.0M", feeVal: "1.80M" },
    { name: "May", rentH: 72, feeH: 7,  rentVal: "89.1M", feeVal: "1.78M", current: true },
    { name: "Jun", rentH: 75, feeH: 7,  rentVal: "–",     feeVal: "–",     projected: true },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-sm font-bold text-gray-900 mb-5">Revenue Analytics</h2>
      <div className="flex flex-col xl:flex-row gap-8">

        {/* Left — bar chart */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs font-semibold text-gray-600">Monthly Revenue — 2026</p>
            <div className="flex items-center gap-1 p-1 bg-gray-100 rounded-lg">
              {(["all", "rent", "fees"] as ChartTab[]).map((t) => (
                <button key={t} onClick={() => setTab(t)} className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors capitalize ${tab === t ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>{t === "all" ? "All" : t === "rent" ? "Rent" : "Fees"}</button>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            {/* Y-axis */}
            <div className="flex flex-col justify-between text-right pr-2 shrink-0" style={{ height: 160 }}>
              {["100M", "80M", "60M", "40M", "20M", "0"].map((l) => <span key={l} className="text-xs text-gray-400 leading-none">{l}</span>)}
            </div>

            {/* Bars area */}
            <div className="flex-1 border-l border-b border-gray-100 relative" style={{ height: 160 }}>
              {/* Horizontal grid lines */}
              {[0, 20, 40, 60, 80].map((p) => (
                <div key={p} className="absolute left-0 right-0 border-t border-gray-50" style={{ bottom: `${p}%` }} />
              ))}
              <div className="absolute inset-0 flex items-end gap-1 px-2">
                {MONTHS.map((m) => (
                  <div key={m.name} className="flex-1 flex flex-col items-center">
                    <div className="w-full flex items-end justify-center gap-0.5 h-full">
                      {m.projected ? (
                        (tab === "all" || tab === "rent") && (
                          <div className="flex-1 rounded-t-sm border-2 border-dashed border-gray-300" style={{ height: `${m.rentH}%` }} />
                        )
                      ) : (
                        <>
                          {(tab === "all" || tab === "rent") && (
                            <div className="flex-1 rounded-t-sm transition-all" style={{ height: `${m.rentH}%`, backgroundColor: m.current ? "#4f46e5" : "#22c55e" }} title={`Rent: RWF ${m.rentVal}`} />
                          )}
                          {(tab === "all" || tab === "fees") && (
                            <div className="flex-1 rounded-t-sm bg-purple-400 transition-all" style={{ height: `${m.feeH}%` }} title={`Fees: RWF ${m.feeVal}`} />
                          )}
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* X labels */}
          <div className="flex gap-1 pl-14 mt-1">
            {MONTHS.map((m) => (
              <div key={m.name} className="flex-1 text-center">
                <span className={`text-xs ${m.current ? "font-bold text-indigo-600" : "text-gray-400"}`}>{m.name}{m.current ? " ★" : ""}</span>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-green-500 shrink-0" /> Total Rent</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-purple-400 shrink-0" /> Platform Fees</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-indigo-500 shrink-0" /> Current Month</span>
          </div>

          {/* Summary pills */}
          <div className="flex flex-wrap gap-2 mt-4">
            <span className="text-xs font-semibold bg-green-100 text-green-700 px-3 py-1.5 rounded-full">YTD: RWF 404M</span>
            <span className="text-xs font-semibold bg-purple-100 text-purple-700 px-3 py-1.5 rounded-full">Fees YTD: RWF 8.08M</span>
            <span className="text-xs font-semibold bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full">Avg/Month: RWF 80.8M</span>
          </div>
        </div>

        {/* Right — donut + payment methods */}
        <div className="xl:w-72 space-y-6 shrink-0">
          <div>
            <p className="text-xs font-semibold text-gray-600 mb-4">Revenue Breakdown — May 2026</p>
            <div className="flex items-center gap-5">
              {/* Donut */}
              <div className="relative h-32 w-32 rounded-full shrink-0" style={{ background: "conic-gradient(#22c55e 0% 92%, #7c3aed 92% 98%, #d4af37 98% 100%)" }}>
                <div className="absolute inset-5 rounded-full bg-white flex flex-col items-center justify-center">
                  <p className="text-xs text-gray-400 leading-none">Total</p>
                  <p className="text-xs font-bold text-gray-800 leading-tight mt-0.5">89.1M</p>
                </div>
              </div>
              {/* Legend */}
              <div className="space-y-2 text-xs">
                {[
                  { dot: "bg-green-500",  label: "Rent",     val: "RWF 89.1M" },
                  { dot: "bg-purple-400", label: "Fees",     val: "RWF 1.78M" },
                  { dot: "bg-amber-400",  label: "Featured", val: "RWF 625K"  },
                ].map((r) => (
                  <div key={r.label} className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5"><span className={`h-2 w-2 rounded-full ${r.dot} shrink-0`} /><span className="text-gray-600">{r.label}</span></div>
                    <span className="font-semibold text-gray-800">{r.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Payment methods */}
          <div>
            <p className="text-xs font-semibold text-gray-600 mb-3">Payment Methods</p>
            <div className="space-y-3">
              {[
                { name: "MTN Mobile Money", pct: 68, bar: "bg-yellow-400", amount: "RWF 60.6M", txn: "135 transactions" },
                { name: "Airtel Money",     pct: 22, bar: "bg-red-400",    amount: "RWF 19.6M", txn: "44 transactions"  },
                { name: "Visa / Mastercard",pct: 10, bar: "bg-blue-500",   amount: "RWF 8.9M",  txn: "19 transactions"  },
              ].map((m) => (
                <div key={m.name}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-gray-700">{m.name}</span>
                    <span className="text-xs font-bold text-gray-800">{m.pct}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full ${m.bar} rounded-full`} style={{ width: `${m.pct}%` }} />
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">{m.amount} · {m.txn}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── User Section ─────────────────────────────────────────────────────────────

function UserSection() {
  const lData = [180, 220, 265, 310, 374];
  const tData = [350, 430, 530, 650, 811];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun*"];

  const cx = (i: number) => 60 + i * 100;
  const cy = (v: number) => 170 - v * 0.16;

  const lLine = lData.map((v, i) => `${i === 0 ? "M" : "L"} ${cx(i)} ${cy(v)}`).join(" ");
  const tLine = tData.map((v, i) => `${i === 0 ? "M" : "L"} ${cx(i)} ${cy(v)}`).join(" ");
  const lArea = lLine + ` L ${cx(4)} 170 L ${cx(0)} 170 Z`;
  const tArea = tLine + ` L ${cx(4)} 170 L ${cx(0)} 170 Z`;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-sm font-bold text-gray-900 mb-5">User Growth &amp; Behaviour</h2>
      <div className="flex flex-col xl:flex-row gap-8">

        {/* Left — SVG line chart */}
        <div className="xl:w-80 shrink-0">
          <p className="text-xs font-semibold text-gray-600 mb-3">User Growth — 2026</p>
          <svg viewBox="0 0 620 210" className="w-full">
            {[170, 138, 106, 74, 42, 10].map((y, i) => (
              <line key={i} x1="60" y1={y} x2="560" y2={y} stroke="#f3f4f6" strokeWidth="1" />
            ))}
            {[0, 200, 400, 600, 800, 1000].map((v, i) => (
              <text key={i} x="52" y={cy(v) + 4} textAnchor="end" fontSize="10" fill="#9ca3af">{v}</text>
            ))}
            {months.map((m, i) => (
              <text key={m} x={cx(i)} y="200" textAnchor="middle" fontSize="10" fill={i === 5 ? "#a78bfa" : "#9ca3af"}>{m}</text>
            ))}
            <path d={tArea} fill="#16a34a" fillOpacity="0.07" />
            <path d={lArea} fill="#7c3aed" fillOpacity="0.09" />
            <path d={tLine} fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
            <path d={lLine} fill="none" stroke="#7c3aed" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
            <path d={`M ${cx(4)} ${cy(374)} L ${cx(5)} ${cy(420)}`} fill="none" stroke="#7c3aed" strokeWidth="2" strokeDasharray="5,4" strokeOpacity="0.5" />
            <path d={`M ${cx(4)} ${cy(811)} L ${cx(5)} ${cy(950)}`} fill="none" stroke="#16a34a" strokeWidth="2" strokeDasharray="5,4" strokeOpacity="0.5" />
            {lData.map((v, i) => <circle key={i} cx={cx(i)} cy={cy(v)} r="4.5" fill="white" stroke="#7c3aed" strokeWidth="2.5" />)}
            {tData.map((v, i) => <circle key={i} cx={cx(i)} cy={cy(v)} r="4.5" fill="white" stroke="#16a34a" strokeWidth="2.5" />)}
            {lData.map((v, i) => <text key={i} x={cx(i)} y={cy(v) - 8} textAnchor="middle" fontSize="9" fill="#7c3aed" fontWeight="600">{v}</text>)}
            {tData.map((v, i) => <text key={i} x={cx(i)} y={cy(v) - 8} textAnchor="middle" fontSize="9" fill="#16a34a" fontWeight="600">{v}</text>)}
          </svg>
          <div className="flex items-center gap-5 mt-2 text-xs">
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-purple-500" /> Landlords</span>
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-green-500" /> Tenants</span>
          </div>
          <div className="mt-3 space-y-1 text-xs">
            <p className="text-purple-600 font-semibold">Landlords: +194 this year (+108%)</p>
            <p className="text-green-600 font-semibold">Tenants: +461 this year (+132%)</p>
          </div>
        </div>

        {/* Right — engagement */}
        <div className="flex-1 space-y-6">
          <div>
            <p className="text-xs font-semibold text-gray-600 mb-3">Platform Engagement</p>

            {/* Top pages */}
            <div className="space-y-2.5 mb-5">
              {[
                { page: "/properties",           pct: 34, bar: "bg-purple-500" },
                { page: "/ (homepage)",          pct: 22, bar: "bg-indigo-400" },
                { page: "/properties/[id]",      pct: 18, bar: "bg-blue-400"   },
                { page: "/landlord/dashboard",   pct: 12, bar: "bg-teal-400"   },
                { page: "/tenant/dashboard",     pct:  8, bar: "bg-green-400"  },
              ].map((p, i) => (
                <div key={p.page}>
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="text-xs text-gray-600 font-mono">{i + 1}. {p.page}</span>
                    <span className="text-xs font-bold text-gray-700">{p.pct}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full ${p.bar} rounded-full`} style={{ width: `${p.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Device breakdown */}
            <div className="space-y-2 mb-5">
              <p className="text-xs font-semibold text-gray-600">Device Breakdown</p>
              {[
                { label: "📱 Mobile",  pct: 64, bar: "bg-purple-500" },
                { label: "💻 Desktop", pct: 28, bar: "bg-blue-500"   },
                { label: "📊 Tablet",  pct:  8, bar: "bg-gray-400"   },
              ].map((d) => (
                <div key={d.label}>
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="text-xs text-gray-600">{d.label}</span>
                    <span className="text-xs font-bold text-gray-700">{d.pct}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full ${d.bar} rounded-full`} style={{ width: `${d.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Key stats row */}
            <div className="grid grid-cols-3 gap-3 mb-4">
              {[
                { label: "Avg session", value: "8m 34s" },
                { label: "Pages/visit", value: "4.2" },
                { label: "Bounce rate", value: "32%" },
              ].map((s) => (
                <div key={s.label} className="bg-gray-50 rounded-xl p-3 text-center">
                  <p className="text-sm font-bold text-gray-900">{s.value}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Top search terms */}
            <div>
              <p className="text-xs font-semibold text-gray-600 mb-2">Top Search Terms</p>
              <div className="flex flex-wrap gap-2">
                {["kacyiru apartment", "studio kigali", "2 bedroom", "kimihurura house", "office space cbd"].map((t) => (
                  <span key={t} className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full font-medium">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Property Section ─────────────────────────────────────────────────────────

function PropertySection() {
  const TOP_LISTINGS = [
    { name: "4 Bed Villa — Nyarutarama", views: "1,247", apps: 23, badge: "⭐ Featured", badgeColor: "bg-amber-100 text-amber-700", revenue: "RWF 3.5M/mo" },
    { name: "Penthouse — Kiyovu",        views: "892",   apps: 12, badge: "⭐ Featured", badgeColor: "bg-amber-100 text-amber-700", revenue: "RWF 2.5M/mo" },
    { name: "Office Space — CBD",        views: "312",   apps:  7, badge: "🔵 Rented",   badgeColor: "bg-blue-100 text-blue-700",   revenue: "RWF 1.2M/mo" },
    { name: "Modern 3 Bed — Kacyiru",    views: "247",   apps:  5, badge: "🟢 Live",     badgeColor: "bg-green-100 text-green-700", revenue: "RWF 450K/mo" },
    { name: "Studio — Kimihurura",       views: "189",   apps:  3, badge: "🟢 Live",     badgeColor: "bg-green-100 text-green-700", revenue: "RWF 280K/mo" },
  ];

  const CITIES = [
    { name: "Kigali",     pct: 78, listings: 267, tenants: 611 },
    { name: "Musanze",    pct:  8, listings:  28, tenants:  47 },
    { name: "Huye",       pct:  6, listings:  22, tenants:  39 },
    { name: "Rubavu",     pct:  4, listings:  15, tenants:  28 },
    { name: "Nyagatare",  pct:  3, listings:  10, tenants:  21 },
    { name: "Other",      pct:  1, listings:   0, tenants:   0, expansion: true },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-sm font-bold text-gray-900 mb-5">Property Analytics</h2>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Most Popular Type", value: "Apartments", sub: "156 listings" },
          { label: "Highest Demand City", value: "Kacyiru, Kigali", sub: "Most searches" },
          { label: "Avg Days to Rent", value: "14 days", sub: "From listing to tenancy" },
          { label: "Approval Rate", value: "94%", sub: "Of listings approved" },
        ].map((s) => (
          <div key={s.label} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
            <p className="text-xs text-gray-400 font-medium">{s.label}</p>
            <p className="text-base font-bold text-gray-900 mt-1">{s.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Top listings table */}
      <div className="mb-6">
        <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-3">Top Performing Listings</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                {["Property", "Views", "Applications", "Status", "Revenue"].map((h) => (
                  <th key={h} className="pb-2 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider pr-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {TOP_LISTINGS.map((l) => (
                <tr key={l.name} className="hover:bg-gray-50 transition-colors">
                  <td className="py-2.5 pr-4 text-sm font-medium text-gray-800 whitespace-nowrap">{l.name}</td>
                  <td className="py-2.5 pr-4 text-sm text-gray-600">{l.views}</td>
                  <td className="py-2.5 pr-4 text-sm text-gray-600">{l.apps}</td>
                  <td className="py-2.5 pr-4"><span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${l.badgeColor}`}>{l.badge}</span></td>
                  <td className="py-2.5 text-sm font-semibold text-gray-800">{l.revenue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* City demand */}
      <div>
        <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-3">Demand by City</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {CITIES.map((c) => (
            <div key={c.name} className="border border-gray-100 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold text-gray-800">{c.name}</p>
                {c.expansion ? (
                  <span className="text-xs font-semibold bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">Expansion opportunity</span>
                ) : (
                  <span className="text-xs font-bold text-gray-600">{c.pct}%</span>
                )}
              </div>
              {!c.expansion && (
                <>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-1.5">
                    <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${c.pct}%` }} />
                  </div>
                  <p className="text-xs text-gray-400">{c.listings} listings · {c.tenants} tenants</p>
                </>
              )}
              {c.expansion && <p className="text-xs text-gray-400">Growth potential identified</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Subscription Section ─────────────────────────────────────────────────────

function SubscriptionSection() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-sm font-bold text-gray-900 mb-5">Subscriptions &amp; Conversions</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Left — plan distribution */}
        <div>
          <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-4">Plan Distribution</p>
          <div className="space-y-5">
            {[
              { label: "Free Starter",         pct: 76, count: "947 users",    revenue: "RWF 0/month",          badge: "Conversion target", badgeColor: "bg-amber-100 text-amber-600", bar: "bg-gray-400" },
              { label: "Professional Tenant",  pct: 21, count: "262 tenants",  revenue: "RWF 1,310,000/month",  badge: "+34 this month ↑",  badgeColor: "bg-green-100 text-green-600",  bar: "bg-purple-500" },
              { label: "Registered Landlord",  pct:  3, count: "38 landlords", revenue: "RWF 380,000 one-time", badge: "",                  badgeColor: "",                             bar: "bg-indigo-500" },
            ].map((p) => (
              <div key={p.label}>
                <div className="flex items-start justify-between mb-1.5">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{p.label}</p>
                    <p className="text-xs text-gray-400">{p.count}</p>
                  </div>
                  <span className="text-sm font-bold text-gray-700">{p.pct}%</span>
                </div>
                <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden mb-1.5">
                  <div className={`h-full ${p.bar} rounded-full`} style={{ width: `${p.pct}%` }} />
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-gray-500">{p.revenue}</p>
                  {p.badge && <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${p.badgeColor}`}>{p.badge}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Center — conversion funnel */}
        <div>
          <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-4">Funnel — Free to Paid</p>
          <div className="space-y-1.5">
            {[
              { label: "1,247 Registered Users", width: "w-full",   bg: "style={{ backgroundColor: \"#1e2a4a\" }}", textColor: "text-white", style: { backgroundColor: "#1e2a4a" } },
              { label: "847 Active (68%)",        width: "w-5/6",    bg: "bg-blue-500",    textColor: "text-white", style: {} },
              { label: "262 Professional (21%)",  width: "w-3/5",    bg: "bg-purple-600",  textColor: "text-white", style: {} },
              { label: "198 Paying Rent (16%)",   width: "w-2/5",    bg: "bg-green-500",   textColor: "text-white", style: {} },
            ].map((step, i) => {
              const bgClasses = i === 0 ? "" : ["", "bg-blue-500", "bg-purple-600", "bg-green-500"][i];
              return (
                <div key={step.label} className={`mx-auto ${step.width} rounded-lg py-2.5 text-center text-xs font-semibold ${step.textColor} ${bgClasses}`} style={i === 0 ? { backgroundColor: "#1e2a4a" } : {}}>
                  {step.label}
                </div>
              );
            })}
          </div>
          <div className="mt-4 text-center">
            <p className="text-2xl font-bold text-gray-900">21%</p>
            <p className="text-xs text-gray-500">Conversion rate</p>
            <span className="inline-block mt-1 text-xs font-bold text-green-700 bg-green-100 px-3 py-1 rounded-full">4x industry average!</span>
          </div>
        </div>

        {/* Right — revenue projections */}
        <div>
          <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-4">Monthly Forecast</p>
          <div className="space-y-3">
            {[
              { label: "Conservative",          value: "RWF 95,000,000",  sub: "Current trajectory",     style: "border-gray-200 bg-gray-50",     valueColor: "text-gray-900" },
              { label: "Moderate (+10% MoM)",   value: "RWF 110,000,000", sub: "10% monthly growth",     style: "border-blue-200 bg-blue-50",     valueColor: "text-blue-700" },
              { label: "Optimistic (+20% MoM)", value: "RWF 125,000,000", sub: "20% monthly growth",     style: "border-green-200 bg-green-50",   valueColor: "text-green-700" },
            ].map((s) => (
              <div key={s.label} className={`border rounded-xl p-4 ${s.style}`}>
                <p className="text-xs font-medium text-gray-600">{s.label}</p>
                <p className={`text-base font-bold ${s.valueColor} mt-1`}>{s.value}</p>
                <p className="text-xs text-gray-500 mt-0.5">{s.sub}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2">
            {[
              "🎯 500 Pro tenants = RWF 2.5M/mo subscriptions",
              "🎯 1,000 tenancies = RWF 9M/mo in platform fees",
            ].map((m) => (
              <p key={m} className="text-xs text-gray-600 bg-gray-50 rounded-lg px-3 py-2 leading-relaxed">{m}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Operations Section ───────────────────────────────────────────────────────

function OperationsSection() {
  const OPS_CARDS = [
    {
      title: "Maintenance Requests",
      stats: [["Total", "89"], ["Resolved", "71 (80%)"], ["Open", "18"], ["Emergency", "3"]],
      sub: "Avg resolution: 2.4 days",
      iconBg: "bg-blue-100", iconColor: "text-blue-600",
      icon: "M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z",
    },
    {
      title: "Support Tickets",
      stats: [["Total", "47"], ["Resolved", "43 (91%)"], ["Open", "4"], ["Avg response", "1h 23m"]],
      sub: "91% resolution rate",
      iconBg: "bg-purple-100", iconColor: "text-purple-600",
      icon: "M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z",
    },
    {
      title: "User Reports",
      stats: [["Total Flagged", "12"], ["Resolved", "9"], ["Pending", "3"], ["Removed", "2 properties"]],
      sub: "Avg review: 6 hours",
      iconBg: "bg-red-100", iconColor: "text-red-600",
      icon: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z",
    },
    {
      title: "Verification Queue",
      stats: [["Pending", "23"], ["Done Today", "8"], ["Rejection Rate", "12%"], ["Avg Review", "4 hours"]],
      sub: "Queue processing normally",
      iconBg: "bg-amber-100", iconColor: "text-amber-600",
      icon: "M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z",
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-sm font-bold text-gray-900 mb-5">Operations &amp; Support</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {OPS_CARDS.map((c) => (
          <div key={c.title} className="border border-gray-100 rounded-xl p-4">
            <div className={`h-9 w-9 rounded-lg ${c.iconBg} flex items-center justify-center mb-3`}>
              <svg className={`h-5 w-5 ${c.iconColor}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d={c.icon} /></svg>
            </div>
            <p className="text-xs font-bold text-gray-700 mb-2">{c.title}</p>
            <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-xs mb-2">
              {c.stats.map(([k, v]) => (
                <div key={k}>
                  <p className="text-gray-400">{k}</p>
                  <p className="font-semibold text-gray-800">{v}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-400">{c.sub}</p>
          </div>
        ))}
      </div>

      {/* Maintenance by category */}
      <div>
        <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-3">Maintenance by Category</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {[
            { label: "🔧 Plumbing",    pct: 34, bar: "bg-blue-500"   },
            { label: "⚡ Electrical",  pct: 28, bar: "bg-yellow-400" },
            { label: "🏗️ Structural",  pct: 18, bar: "bg-red-400"    },
            { label: "🏠 Appliance",   pct: 13, bar: "bg-purple-400" },
            { label: "📦 Other",       pct:  7, bar: "bg-gray-400"   },
          ].map((c) => (
            <div key={c.label}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600">{c.label}</span>
                <span className="text-xs font-bold text-gray-700">{c.pct}%</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className={`h-full ${c.bar} rounded-full`} style={{ width: `${c.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Activity Feed ────────────────────────────────────────────────────────────

function ActivityFeed() {
  const [count, setCount] = useState(10);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-bold text-gray-900">Live Platform Activity</h2>
          <span className="flex items-center gap-1.5 text-xs font-semibold text-green-600 bg-green-100 px-2 py-0.5 rounded-full">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />Live
          </span>
        </div>
      </div>

      <div className="space-y-0 divide-y divide-gray-50">
        {ALL_ACTIVITIES.slice(0, count).map((a, i) => (
          <div key={i} className="flex items-start gap-3 py-3 hover:bg-gray-50 px-2 -mx-2 rounded-lg transition-colors">
            <span className={`h-2.5 w-2.5 rounded-full ${a.dot} shrink-0 mt-1.5`} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-800">{a.text}</p>
              <p className="text-xs text-gray-500 mt-0.5">{a.detail}</p>
              {a.extra && <p className="text-xs text-gray-400 mt-0.5">{a.extra}</p>}
            </div>
            <span className="text-xs text-gray-400 shrink-0 mt-0.5 whitespace-nowrap">{a.time}</span>
          </div>
        ))}
      </div>

      {count < ALL_ACTIVITIES.length && (
        <div className="mt-4 text-center">
          <button onClick={() => setCount((c) => Math.min(c + 5, ALL_ACTIVITIES.length))} className="text-sm font-semibold text-indigo-600 hover:text-indigo-500 transition-colors">
            Load More →
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AnalyticsPage() {
  const [range, setRange] = useState<DateRange>("30days");
  const [showExport, setShowExport] = useState(false);
  const [toast, setToast] = useState(false);

  const m = RANGE_METRICS[range];

  const METRICS = [
    {
      label: "Total Revenue",       value: m.revenue,       sub: m.revenueGrowth,
      subColor: "text-green-600", iconBg: "bg-amber-100",   iconColor: "text-amber-500",
      desc: "Platform transaction volume",
      icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    },
    {
      label: "Platform Fees Earned", value: m.fees,         sub: m.feesGrowth,
      subColor: "text-purple-600", iconBg: "bg-purple-100", iconColor: "text-purple-600",
      desc: "2% of all transactions",
      icon: "M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z",
    },
    {
      label: "Active Users (30 days)", value: m.activeUsers, sub: m.activeNote,
      subColor: "text-blue-600",   iconBg: "bg-blue-100",   iconColor: "text-blue-600",
      desc: "Out of 1,247 registered",
      icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
    },
    {
      label: "New Registrations",    value: m.newReg,       sub: m.regGrowth,
      subColor: "text-teal-600",    iconBg: "bg-teal-100",  iconColor: "text-teal-600",
      desc: "New accounts created",
      icon: "M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z",
    },
    {
      label: "Properties Listed",    value: m.properties,   sub: m.propNote,
      subColor: "text-amber-600",   iconBg: "bg-indigo-100",iconColor: "text-indigo-600",
      desc: "Verified listings live",
      icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
    },
    {
      label: "Applications Submitted",value: m.applications, sub: m.appNote,
      subColor: "text-gray-500",    iconBg: "bg-amber-100", iconColor: "text-amber-600",
      desc: "Rental applications filed",
      icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
    },
    {
      label: "Rent Transactions",    value: m.transactions, sub: m.transNote,
      subColor: "text-green-600",   iconBg: "bg-green-100", iconColor: "text-green-600",
      desc: "Successful payments processed",
      icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
    },
    {
      label: "Platform Uptime",      value: "99.9%",        sub: "0 major incidents",
      subColor: "text-green-600",   iconBg: "bg-green-100", iconColor: "text-green-600",
      desc: "Last 30 days availability",
      icon: "M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z",
    },
  ];

  return (
    <div className="p-6 space-y-6 min-h-screen bg-gray-50">

      {/* Toast */}
      {toast && (
        <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-5 py-3 rounded-xl shadow-xl text-sm font-medium">
          ✅ Report exported successfully
        </div>
      )}

      {/* ── Top bar ── */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Platform Analytics</h1>
          <p className="text-sm text-gray-500 mt-0.5">Track HausLink growth, revenue and user behaviour</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={range}
            onChange={(e) => setRange(e.target.value as DateRange)}
            className="px-3 py-2.5 border border-gray-200 rounded-lg text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 shadow-sm"
          >
            <option value="7days">Last 7 days</option>
            <option value="30days">Last 30 days</option>
            <option value="3months">Last 3 months</option>
            <option value="6months">Last 6 months</option>
            <option value="year">This year</option>
            <option value="all">All time</option>
          </select>
          <button
            onClick={() => setShowExport(true)}
            className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors shadow-sm"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            Export Report
          </button>
        </div>
      </div>

      {/* ── Key metrics (8 cards, 2 rows of 4) ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {METRICS.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <div className={`h-9 w-9 rounded-lg ${stat.iconBg} flex items-center justify-center mb-3`}>
              <svg className={`h-5 w-5 ${stat.iconColor}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d={stat.icon} />
              </svg>
            </div>
            <p className="text-xs text-gray-400 font-medium">{stat.label}</p>
            <p className="text-xl font-bold text-gray-900 mt-0.5 leading-tight">{stat.value}</p>
            <p className="text-xs text-gray-400 mt-0.5">{stat.desc}</p>
            <p className={`text-xs font-semibold ${stat.subColor} mt-1.5 leading-tight`}>{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* ── Sections ── */}
      <RevenueSection />
      <UserSection />
      <PropertySection />
      <SubscriptionSection />
      <OperationsSection />
      <ActivityFeed />

      {/* ── Export modal ── */}
      {showExport && (
        <ExportModal
          onClose={() => {
            setShowExport(false);
            setToast(true);
            setTimeout(() => setToast(false), 3000);
          }}
        />
      )}
    </div>
  );
}
