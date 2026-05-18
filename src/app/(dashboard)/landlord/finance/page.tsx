"use client";

import { useState } from "react";
import type { ReactNode } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface IncomeRow {
  id: number;
  property: string;
  tenant: string;
  dueDate: string;
  amount: number;
  method: string;
  methodIcon: string;
  dateReceived: string;
  status: "received" | "vacant" | "overdue";
}

interface Expense {
  id: number;
  property: string;
  category: string;
  categoryIcon: string;
  description: string;
  date: string;
  amount: number;
}

// ─── Static data ──────────────────────────────────────────────────────────────

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const MONTH_DATA: Record<
  string,
  {
    income: number;
    outstanding: number;
    incomeRows: IncomeRow[];
    baseExpenses: Expense[];
  }
> = {
  "2026-01": {
    income: 1350000,
    outstanding: 0,
    incomeRows: [
      {
        id: 1,
        property: "Modern 3 Bed - Kacyiru",
        tenant: "Joshua Heri",
        dueDate: "1 Jan 2026",
        amount: 450000,
        method: "MTN MoMo",
        methodIcon: "🟡",
        dateReceived: "31 Dec 2025",
        status: "received",
      },
      {
        id: 2,
        property: "Office Space - CBD",
        tenant: "ABC Company Ltd",
        dueDate: "1 Jan 2026",
        amount: 900000,
        method: "Bank Transfer",
        methodIcon: "🏦",
        dateReceived: "2 Jan 2026",
        status: "received",
      },
      {
        id: 3,
        property: "Studio - Kimihurura",
        tenant: "—",
        dueDate: "—",
        amount: 0,
        method: "—",
        methodIcon: "",
        dateReceived: "—",
        status: "vacant",
      },
    ],
    baseExpenses: [
      {
        id: 101,
        property: "Kacyiru Apartment",
        category: "Maintenance",
        categoryIcon: "🔧",
        description: "General maintenance check",
        date: "15 Jan 2026",
        amount: 80000,
      },
      {
        id: 102,
        property: "All Properties",
        category: "Insurance",
        categoryIcon: "🛡️",
        description: "Property insurance premium — Jan",
        date: "1 Jan 2026",
        amount: 45000,
      },
      {
        id: 103,
        property: "Office Space CBD",
        category: "Agent Fee",
        categoryIcon: "🏢",
        description: "Monthly management fee",
        date: "1 Jan 2026",
        amount: 55000,
      },
    ],
  },
  "2026-02": {
    income: 1350000,
    outstanding: 0,
    incomeRows: [
      {
        id: 1,
        property: "Modern 3 Bed - Kacyiru",
        tenant: "Joshua Heri",
        dueDate: "1 Feb 2026",
        amount: 450000,
        method: "MTN MoMo",
        methodIcon: "🟡",
        dateReceived: "1 Feb 2026",
        status: "received",
      },
      {
        id: 2,
        property: "Office Space - CBD",
        tenant: "ABC Company Ltd",
        dueDate: "1 Feb 2026",
        amount: 900000,
        method: "Bank Transfer",
        methodIcon: "🏦",
        dateReceived: "3 Feb 2026",
        status: "received",
      },
      {
        id: 3,
        property: "Studio - Kimihurura",
        tenant: "—",
        dueDate: "—",
        amount: 0,
        method: "—",
        methodIcon: "",
        dateReceived: "—",
        status: "vacant",
      },
    ],
    baseExpenses: [
      {
        id: 201,
        property: "Office Space CBD",
        category: "Maintenance",
        categoryIcon: "🔧",
        description: "AC unit servicing",
        date: "12 Feb 2026",
        amount: 80000,
      },
      {
        id: 202,
        property: "All Properties",
        category: "Insurance",
        categoryIcon: "🛡️",
        description: "Property insurance premium — Feb",
        date: "1 Feb 2026",
        amount: 45000,
      },
      {
        id: 203,
        property: "Office Space CBD",
        category: "Utilities",
        categoryIcon: "💡",
        description: "Common area electricity — Feb",
        date: "5 Feb 2026",
        amount: 75000,
      },
    ],
  },
  "2026-03": {
    income: 1800000,
    outstanding: 0,
    incomeRows: [
      {
        id: 1,
        property: "Modern 3 Bed - Kacyiru",
        tenant: "Joshua Heri",
        dueDate: "1 Mar 2026",
        amount: 450000,
        method: "MTN MoMo",
        methodIcon: "🟡",
        dateReceived: "28 Feb 2026",
        status: "received",
      },
      {
        id: 2,
        property: "Office Space - CBD",
        tenant: "ABC Company Ltd",
        dueDate: "1 Mar 2026",
        amount: 1200000,
        method: "Bank Transfer",
        methodIcon: "🏦",
        dateReceived: "2 Mar 2026",
        status: "received",
      },
      {
        id: 3,
        property: "Studio - Kimihurura",
        tenant: "—",
        dueDate: "—",
        amount: 0,
        method: "—",
        methodIcon: "",
        dateReceived: "—",
        status: "vacant",
      },
      {
        id: 4,
        property: "4 Bed House - Gisozi",
        tenant: "Alice Uwase",
        dueDate: "1 Mar 2026",
        amount: 150000,
        method: "Airtel",
        methodIcon: "🔴",
        dateReceived: "1 Mar 2026",
        status: "received",
      },
    ],
    baseExpenses: [
      {
        id: 301,
        property: "Kacyiru Apartment",
        category: "Maintenance",
        categoryIcon: "🔧",
        description: "Painting and touch-ups",
        date: "20 Mar 2026",
        amount: 75000,
      },
      {
        id: 302,
        property: "All Properties",
        category: "Insurance",
        categoryIcon: "🛡️",
        description: "Property insurance premium — Mar",
        date: "1 Mar 2026",
        amount: 45000,
      },
      {
        id: 303,
        property: "Office Space CBD",
        category: "Agent Fee",
        categoryIcon: "🏢",
        description: "Monthly management fee",
        date: "1 Mar 2026",
        amount: 45000,
      },
    ],
  },
  "2026-04": {
    income: 1800000,
    outstanding: 0,
    incomeRows: [
      {
        id: 1,
        property: "Modern 3 Bed - Kacyiru",
        tenant: "Joshua Heri",
        dueDate: "1 Apr 2026",
        amount: 450000,
        method: "MTN MoMo",
        methodIcon: "🟡",
        dateReceived: "30 Mar 2026",
        status: "received",
      },
      {
        id: 2,
        property: "Office Space - CBD",
        tenant: "ABC Company Ltd",
        dueDate: "1 Apr 2026",
        amount: 1200000,
        method: "Bank Transfer",
        methodIcon: "🏦",
        dateReceived: "1 Apr 2026",
        status: "received",
      },
      {
        id: 3,
        property: "Studio - Kimihurura",
        tenant: "—",
        dueDate: "—",
        amount: 0,
        method: "—",
        methodIcon: "",
        dateReceived: "—",
        status: "vacant",
      },
      {
        id: 4,
        property: "4 Bed House - Gisozi",
        tenant: "Alice Uwase",
        dueDate: "1 Apr 2026",
        amount: 150000,
        method: "Airtel",
        methodIcon: "🔴",
        dateReceived: "1 Apr 2026",
        status: "received",
      },
    ],
    baseExpenses: [
      {
        id: 401,
        property: "Office Space CBD",
        category: "Agent Fee",
        categoryIcon: "🏢",
        description: "Monthly management fee",
        date: "1 Apr 2026",
        amount: 120000,
      },
      {
        id: 402,
        property: "All Properties",
        category: "Insurance",
        categoryIcon: "🛡️",
        description: "Property insurance premium — Apr",
        date: "1 Apr 2026",
        amount: 45000,
      },
      {
        id: 403,
        property: "Kacyiru Apartment",
        category: "Utilities",
        categoryIcon: "💡",
        description: "Common area electricity — Apr",
        date: "5 Apr 2026",
        amount: 35000,
      },
      {
        id: 404,
        property: "Gisozi House",
        category: "Maintenance",
        categoryIcon: "🔧",
        description: "Plumbing repair",
        date: "22 Apr 2026",
        amount: 20000,
      },
    ],
  },
  "2026-05": {
    income: 1800000,
    outstanding: 0,
    incomeRows: [
      {
        id: 1,
        property: "Modern 3 Bed - Kacyiru",
        tenant: "Joshua Heri",
        dueDate: "1 May 2026",
        amount: 450000,
        method: "MTN MoMo",
        methodIcon: "🟡",
        dateReceived: "30 Apr 2026",
        status: "received",
      },
      {
        id: 2,
        property: "Office Space - CBD",
        tenant: "ABC Company Ltd",
        dueDate: "1 May 2026",
        amount: 1200000,
        method: "Bank Transfer",
        methodIcon: "🏦",
        dateReceived: "2 May 2026",
        status: "received",
      },
      {
        id: 3,
        property: "Studio - Kimihurura",
        tenant: "—",
        dueDate: "—",
        amount: 0,
        method: "—",
        methodIcon: "",
        dateReceived: "—",
        status: "vacant",
      },
      {
        id: 4,
        property: "4 Bed House - Gisozi",
        tenant: "Alice Uwase (new tenant)",
        dueDate: "15 May 2026",
        amount: 150000,
        method: "Airtel",
        methodIcon: "🔴",
        dateReceived: "15 May 2026",
        status: "received",
      },
    ],
    baseExpenses: [
      {
        id: 501,
        property: "Kacyiru Apartment",
        category: "Maintenance",
        categoryIcon: "🔧",
        description: "Kitchen tap repair — Jean Maintenance",
        date: "10 May 2026",
        amount: 45000,
      },
      {
        id: 502,
        property: "Office Space CBD",
        category: "Agent Fee",
        categoryIcon: "🏢",
        description: "Monthly property management fee",
        date: "1 May 2026",
        amount: 120000,
      },
      {
        id: 503,
        property: "Kacyiru Apartment",
        category: "Utilities",
        categoryIcon: "💡",
        description: "Common area electricity — May",
        date: "5 May 2026",
        amount: 35000,
      },
      {
        id: 504,
        property: "All Properties",
        category: "Insurance",
        categoryIcon: "🛡️",
        description: "Property insurance premium — May",
        date: "1 May 2026",
        amount: 45000,
      },
    ],
  },
  "2026-06": {
    income: 1800000,
    outstanding: 1800000,
    incomeRows: [
      {
        id: 1,
        property: "Modern 3 Bed - Kacyiru",
        tenant: "Joshua Heri",
        dueDate: "1 Jun 2026",
        amount: 450000,
        method: "—",
        methodIcon: "",
        dateReceived: "—",
        status: "overdue",
      },
      {
        id: 2,
        property: "Office Space - CBD",
        tenant: "ABC Company Ltd",
        dueDate: "1 Jun 2026",
        amount: 1200000,
        method: "—",
        methodIcon: "",
        dateReceived: "—",
        status: "overdue",
      },
      {
        id: 3,
        property: "Studio - Kimihurura",
        tenant: "—",
        dueDate: "—",
        amount: 0,
        method: "—",
        methodIcon: "",
        dateReceived: "—",
        status: "vacant",
      },
      {
        id: 4,
        property: "4 Bed House - Gisozi",
        tenant: "Alice Uwase",
        dueDate: "15 Jun 2026",
        amount: 150000,
        method: "—",
        methodIcon: "",
        dateReceived: "—",
        status: "overdue",
      },
    ],
    baseExpenses: [],
  },
};

const BAR_DATA = [
  { month: "Jan", income: 1350000, expenses: 180000 },
  { month: "Feb", income: 1350000, expenses: 200000 },
  { month: "Mar", income: 1800000, expenses: 165000 },
  { month: "Apr", income: 1800000, expenses: 220000 },
  { month: "May", income: 1800000, expenses: 245000, current: true },
  { month: "Jun", income: 1800000, expenses: 0, projected: true },
];

const PROPERTY_PERF = [
  {
    name: "Modern 3 Bed - Kacyiru",
    type: "Apartment",
    occupied: true,
    income: 450000,
    expenses: 80000,
    days: 31,
    totalDays: 31,
  },
  {
    name: "Office Space - CBD",
    type: "Office",
    occupied: true,
    income: 1200000,
    expenses: 120000,
    days: 31,
    totalDays: 31,
  },
  {
    name: "Studio - Kimihurura",
    type: "Studio",
    occupied: false,
    income: 0,
    expenses: 0,
    days: 0,
    totalDays: 31,
  },
  {
    name: "4 Bed House - Gisozi",
    type: "House",
    occupied: true,
    income: 150000,
    expenses: 45000,
    days: 17,
    totalDays: 31,
  },
];

const ANNUAL_ROWS = [
  { label: "Jan 2026", income: 1350000, expenses: 180000 },
  { label: "Feb 2026", income: 1350000, expenses: 200000 },
  { label: "Mar 2026", income: 1800000, expenses: 165000 },
  { label: "Apr 2026", income: 1800000, expenses: 220000 },
  { label: "May 2026", income: 1800000, expenses: 245000 },
  { label: "Jun 2026", income: null, expenses: null },
];

const EXPENSE_CATEGORIES = [
  { key: "Maintenance", icon: "🔧" },
  { key: "Agent Fee", icon: "🏢" },
  { key: "Utilities", icon: "💡" },
  { key: "Insurance", icon: "🛡️" },
  { key: "Renovation", icon: "🏗️" },
  { key: "Other", icon: "📦" },
];

const PROPERTIES_LIST = [
  "All Properties",
  "Kacyiru Apartment",
  "Office Space CBD",
  "Studio Kimihurura",
  "Gisozi House",
];

function fmtN(n: number) {
  return n.toLocaleString("en-RW");
}
function fmtRWF(n: number) {
  return `RWF ${fmtN(n)}`;
}

// ─── HeroCard ─────────────────────────────────────────────────────────────────

function HeroCard({
  label,
  value,
  valueColor,
  icon,
  iconBg,
  sub,
  trend,
  trendColor,
}: {
  label: string;
  value: string;
  valueColor: string;
  icon: ReactNode;
  iconBg: string;
  sub: string;
  trend: string;
  trendColor: string;
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            {label}
          </p>
          <p className={`text-2xl font-bold mt-1 ${valueColor} leading-tight`}>
            {value}
          </p>
        </div>
        <div className={`${iconBg} rounded-xl p-3 shrink-0 ml-3`}>{icon}</div>
      </div>
      <p className="text-xs text-gray-500 mb-1">{sub}</p>
      <p className={`text-xs font-semibold ${trendColor}`}>{trend}</p>
    </div>
  );
}

// ─── Donut Chart ──────────────────────────────────────────────────────────────

function DonutChart({
  income,
  expensesTotal,
}: {
  income: number;
  expensesTotal: number;
}) {
  const profitPct =
    income > 0 ? Math.round(((income - expensesTotal) / income) * 100) : 0;
  const greenDeg = (profitPct / 100) * 360;
  return (
    <div
      className="relative flex items-center justify-center shrink-0"
      style={{
        width: 140,
        height: 140,
        borderRadius: "50%",
        background: `conic-gradient(#22c55e 0deg ${greenDeg}deg, #f59e0b ${greenDeg}deg 360deg)`,
      }}
    >
      <div
        className="absolute bg-white rounded-full flex flex-col items-center justify-center"
        style={{ width: 94, height: 94 }}
      >
        <p className="text-lg font-bold text-gray-900">{profitPct}%</p>
        <p className="text-[9px] text-gray-500 text-center leading-tight">
          profit
          <br />
          margin
        </p>
      </div>
    </div>
  );
}

// ─── Bar Chart ────────────────────────────────────────────────────────────────

function BarChart({ currentMonthKey }: { currentMonthKey: string }) {
  const MAX = 1800000;
  const H = 130;
  const monthIdx = parseInt(currentMonthKey.split("-")[1]) - 1;
  const shortLabels = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const curShort = shortLabels[monthIdx];

  return (
    <div>
      <div
        className="flex items-end gap-3 border-b border-gray-100 pb-2"
        style={{ height: H + 8 }}
      >
        {BAR_DATA.map(({ month, income, expenses, projected, current }) => {
          const isCurrent = month === curShort;
          return (
            <div
              key={month}
              className="flex flex-col items-center gap-0 flex-1"
            >
              <div
                className="flex items-end gap-0.5 justify-center"
                style={{ height: H }}
              >
                <div
                  className={`w-6 rounded-t transition-all ${projected ? "bg-green-200" : isCurrent ? "bg-green-600" : "bg-green-400"}`}
                  style={{ height: `${Math.round((income / MAX) * H)}px` }}
                />
                <div
                  className={`w-4 rounded-t transition-all ${projected ? "bg-amber-100" : isCurrent ? "bg-amber-500" : "bg-amber-300"}`}
                  style={{
                    height:
                      expenses > 0
                        ? `${Math.round((expenses / MAX) * H)}px`
                        : "2px",
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex gap-3 mt-1.5">
        {BAR_DATA.map(({ month, projected }) => (
          <div key={month} className="flex-1 text-center">
            <p
              className={`text-[10px] ${projected ? "text-gray-400 italic" : "text-gray-500"}`}
            >
              {month}
              {projected ? "*" : ""}
            </p>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-5 mt-3 flex-wrap">
        <span className="flex items-center gap-1.5 text-xs text-gray-600">
          <span className="h-2.5 w-2.5 rounded bg-green-500 shrink-0" />
          Income
        </span>
        <span className="flex items-center gap-1.5 text-xs text-gray-600">
          <span className="h-2.5 w-2.5 rounded bg-amber-400 shrink-0" />
          Expenses
        </span>
        <span className="text-[10px] text-gray-400 ml-auto">* Projected</span>
      </div>
    </div>
  );
}

// ─── Income Status Badge ──────────────────────────────────────────────────────

function IncomeStatusBadge({ status }: { status: IncomeRow["status"] }) {
  if (status === "received")
    return (
      <span className="text-xs font-semibold bg-green-100 text-green-700 px-2 py-0.5 rounded-full whitespace-nowrap">
        ✅ Received
      </span>
    );
  if (status === "vacant")
    return (
      <span className="text-xs font-semibold bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full whitespace-nowrap">
        ⬜ Vacant
      </span>
    );
  return (
    <span className="text-xs font-semibold bg-red-100 text-red-600 px-2 py-0.5 rounded-full whitespace-nowrap">
      🔴 Pending
    </span>
  );
}

// ─── Add / Edit Expense Modal ─────────────────────────────────────────────────

function AddExpenseModal({
  open,
  onClose,
  onSave,
  initialData,
}: {
  open: boolean;
  onClose: () => void;
  onSave: (e: Omit<Expense, "id">) => void;
  initialData: Expense | null;
}) {
  const [property, setProperty] = useState(
    initialData?.property ?? "All Properties",
  );
  const [category, setCategory] = useState(initialData?.category ?? "");
  const [description, setDesc] = useState(initialData?.description ?? "");
  const [amount, setAmount] = useState(
    initialData ? String(initialData.amount) : "",
  );
  const [date, setDate] = useState(initialData?.date ?? "");
  const [notes, setNotes] = useState("");
  const [linkToggle, setLinkToggle] = useState(false);

  if (!open) return null;

  const selCat = EXPENSE_CATEGORIES.find((c) => c.key === category);
  const canSave = category && description.trim() && amount && date;

  function handleSave() {
    if (!canSave) return;
    onSave({
      property,
      category,
      categoryIcon: selCat?.icon ?? "📦",
      description: description.trim(),
      date,
      amount: parseInt(amount.replace(/\D/g, ""), 10) || 0,
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-y-auto max-h-[92vh]">
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <h2 className="text-base font-bold text-gray-900">
            {initialData ? "Edit Expense" : "Add New Expense"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Property */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Property
            </label>
            <select
              value={property}
              onChange={(e) => setProperty(e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
            >
              {PROPERTIES_LIST.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Expense Category
            </label>
            <div className="grid grid-cols-3 gap-2">
              {EXPENSE_CATEGORIES.map(({ key, icon }) => (
                <button
                  key={key}
                  onClick={() => setCategory(key)}
                  className={`flex flex-col items-center gap-1 p-3 rounded-lg border-2 transition-colors ${category === key ? "border-amber-500 bg-amber-50" : "border-gray-200 hover:border-gray-300 bg-white"}`}
                >
                  <span className="text-xl">{icon}</span>
                  <span className="text-xs font-medium text-gray-700">
                    {key}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Description
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Brief description of the expense"
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Amount (RWF)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-500 font-medium select-none">
                RWF
              </span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0"
                className="w-full pl-12 pr-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Date of Expense
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          {/* Maintenance link */}
          <div>
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-gray-700">
                Linked to maintenance request?{" "}
                <span className="font-normal text-gray-400">(optional)</span>
              </label>
              <button
                onClick={() => setLinkToggle(!linkToggle)}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${linkToggle ? "bg-amber-500" : "bg-gray-300"}`}
              >
                <span
                  className="inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform"
                  style={{
                    transform: linkToggle
                      ? "translateX(18px)"
                      : "translateX(2px)",
                  }}
                />
              </button>
            </div>
            {linkToggle && (
              <select className="mt-2 w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-amber-400">
                <option>Kitchen tap repair — Kacyiru (Open)</option>
                <option>AC unit servicing — Office CBD (Open)</option>
              </select>
            )}
          </div>

          {/* Receipt upload */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Receipt
            </label>
            <div className="border-2 border-dashed border-gray-200 rounded-lg p-5 text-center bg-gray-50">
              <svg
                className="h-8 w-8 text-gray-300 mx-auto mb-2"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.338-2.32 5.75 5.75 0 011.042 11.095H6.75z"
                />
              </svg>
              <p className="text-xs text-gray-500 mb-0.5">
                Upload receipt or invoice (optional)
              </p>
              <p className="text-[10px] text-gray-400 mb-2">
                PDF, JPG, PNG — Max 5MB
              </p>
              <button className="text-xs font-semibold bg-amber-100 text-amber-700 hover:bg-amber-200 px-3 py-1.5 rounded-lg transition-colors">
                Choose File
              </button>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Notes
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any additional notes..."
              rows={3}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none"
            />
          </div>
        </div>

        <div className="flex gap-3 px-6 py-4 border-t border-gray-100">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 border border-gray-300 text-gray-700 font-semibold text-sm rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!canSave}
            className="flex-1 py-2.5 bg-amber-500 hover:bg-amber-600 disabled:bg-amber-200 disabled:cursor-not-allowed text-white font-semibold text-sm rounded-lg transition-colors"
          >
            Save Expense
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Download Report Modal ────────────────────────────────────────────────────

function DownloadReportModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [reportType, setReportType] = useState("Monthly Report");
  const [period, setPeriod] = useState("May 2026");
  const [format, setFormat] = useState("excel");
  const [sections, setSections] = useState({
    income: true,
    expenses: true,
    performance: true,
    comparison: true,
    tax: false,
  });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  if (!open) return null;

  function generate() {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDone(true);
    }, 2000);
  }

  if (done)
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-8 text-center">
          <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="h-8 w-8 text-green-600"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h3 className="text-base font-bold text-gray-900 mb-1">
            Report Ready!
          </h3>
          <p className="text-sm text-gray-500 mb-5">
            Your finance report has been generated successfully.
          </p>
          <button
            onClick={() => {
              setDone(false);
              onClose();
            }}
            className="w-full py-2.5 bg-green-600 hover:bg-green-700 text-white font-semibold text-sm rounded-lg transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-y-auto max-h-[90vh]">
        <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-100">
          <div className="bg-green-100 rounded-full p-2 shrink-0">
            <svg
              className="h-4 w-4 text-green-600"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
          </div>
          <h2 className="text-base font-bold text-gray-900 flex-1">
            Download Finance Report
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Report Type
            </label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-green-400"
            >
              {[
                "Monthly Report",
                "Quarterly Report",
                "Annual Report",
                "Custom Date Range",
              ].map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Period
            </label>
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-green-400"
            >
              {[
                "May 2026",
                "Apr 2026",
                "Q1 2026",
                "Full Year 2026",
                "Custom",
              ].map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Format
            </label>
            <div className="space-y-2">
              {[
                ["pdf", "PDF Report (formatted)"],
                ["excel", "Excel Spreadsheet (data)"],
                ["csv", "CSV (raw data)"],
              ].map(([k, l]) => (
                <label
                  key={k}
                  className="flex items-center gap-2.5 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="fmt"
                    value={k}
                    checked={format === k}
                    onChange={() => setFormat(k)}
                    className="accent-green-600"
                  />
                  <span className="text-sm text-gray-700">{l}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Include Sections
            </label>
            <div className="space-y-2">
              {(
                [
                  ["income", "Income summary"],
                  ["expenses", "Expense breakdown"],
                  ["performance", "Property performance"],
                  ["comparison", "Monthly comparison"],
                  ["tax", "Tax summary"],
                ] as [keyof typeof sections, string][]
              ).map(([k, l]) => (
                <label
                  key={k}
                  className="flex items-center gap-2.5 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={sections[k]}
                    onChange={() => setSections((p) => ({ ...p, [k]: !p[k] }))}
                    className="h-4 w-4 rounded accent-green-600"
                  />
                  <span className="text-sm text-gray-700">{l}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-3 px-6 py-4 border-t border-gray-100">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 border border-gray-300 text-gray-700 font-semibold text-sm rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={generate}
            disabled={loading}
            className="flex-1 py-2.5 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-semibold text-sm rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg
                  className="h-4 w-4 animate-spin"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>{" "}
                Generating...
              </>
            ) : (
              "Generate & Download"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Delete Confirm ───────────────────────────────────────────────────────────

function DeleteConfirmModal({
  open,
  desc,
  onClose,
  onConfirm,
}: {
  open: boolean;
  desc: string;
  onClose: () => void;
  onConfirm: () => void;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center">
        <div className="h-12 w-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="h-6 w-6 text-red-500"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </div>
        <h3 className="text-base font-bold text-gray-900 mb-1">
          Delete Expense
        </h3>
        <p className="text-sm text-gray-500 mb-5">{desc}</p>
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 border border-gray-300 text-gray-700 font-semibold text-sm rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white font-semibold text-sm rounded-lg transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Receipt Modal ────────────────────────────────────────────────────────────

function ReceiptModal({
  open,
  onClose,
  label,
  amount,
  date,
  method,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  amount: number;
  date: string;
  method: string;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xs overflow-hidden">
        <div className="h-1 w-full bg-green-500" />
        <div className="p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-base font-bold text-gray-900">
              Payment Receipt
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
          <div className="bg-gray-50 rounded-xl p-4 mb-4 text-center">
            <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">
              Amount Received
            </p>
            <p className="text-2xl font-bold text-green-600">
              {fmtRWF(amount)}
            </p>
          </div>
          <div className="space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Property</span>
              <span className="font-medium text-gray-900 text-right max-w-36 truncate">
                {label}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Date</span>
              <span className="font-medium text-gray-900">{date}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Method</span>
              <span className="font-medium text-gray-900">{method}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Status</span>
              <span className="text-green-600 font-semibold">✅ Confirmed</span>
            </div>
          </div>
          <div className="mt-5 flex gap-2">
            <button
              onClick={onClose}
              className="flex-1 py-2 border border-gray-300 text-gray-700 text-sm font-semibold rounded-lg hover:bg-gray-50 transition-colors"
            >
              Print
            </button>
            <button
              onClick={onClose}
              className="flex-1 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-lg transition-colors"
            >
              Download
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function FinancePage() {
  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState(4); // 0-indexed; 4 = May

  const [allExpenses, setAllExpenses] = useState<Record<string, Expense[]>>(
    () => {
      const init: Record<string, Expense[]> = {};
      Object.entries(MONTH_DATA).forEach(([k, d]) => {
        init[k] = [...d.baseExpenses];
      });
      return init;
    },
  );
  const [nextId, setNextId] = useState(900);
  const [showAdd, setShowAdd] = useState(false);
  const [editExp, setEditExp] = useState<Expense | null>(null);
  const [deleteExp, setDeleteExp] = useState<Expense | null>(null);
  const [receipt, setReceipt] = useState<{
    label: string;
    amount: number;
    date: string;
    method: string;
  } | null>(null);
  const [showDownload, setShowDownload] = useState(false);

  // ── Derived ──────────────────────────────────────────────────────────────
  const monthKey = `${year}-${String(month + 1).padStart(2, "0")}`;
  const monthLabel = `${MONTHS[month]} ${year}`;
  const data = MONTH_DATA[monthKey];
  const expenses = allExpenses[monthKey] ?? [];

  const income = data?.income ?? 0;
  const outstanding = data?.outstanding ?? 0;
  const expTotal = expenses.reduce((s, e) => s + e.amount, 0);
  const netProfit = income - expTotal;
  const profitPct = income > 0 ? Math.round((netProfit / income) * 100) : 0;

  // previous month key for trend
  const prevKey =
    month === 0
      ? `${year - 1}-12`
      : `${year}-${String(month).padStart(2, "0")}`;
  const prevIncome = MONTH_DATA[prevKey]?.income ?? income;
  const prevExpenses =
    MONTH_DATA[prevKey]?.baseExpenses.reduce((s, e) => s + e.amount, 0) ??
    expTotal;

  // YTD sums (Jan through current month)
  let ytdIncome = 0,
    ytdExpenses = 0;
  for (let m = 1; m <= month + 1; m++) {
    const k = `${year}-${String(m).padStart(2, "0")}`;
    ytdIncome += MONTH_DATA[k]?.income ?? 0;
    ytdExpenses +=
      MONTH_DATA[k]?.baseExpenses.reduce((s, e) => s + e.amount, 0) ?? 0;
  }

  // Category breakdown
  const catBreakdown = EXPENSE_CATEGORIES.map(({ key, icon }) => {
    const total = expenses
      .filter((e) => e.category === key)
      .reduce((s, e) => s + e.amount, 0);
    return {
      key,
      icon,
      total,
      pct: expTotal > 0 ? Math.round((total / expTotal) * 100) : 0,
    };
  }).filter((c) => c.total > 0);

  // Property income breakdown for May
  const propBreak = [
    {
      name: "Modern 3 Bed - Kacyiru",
      amount: data?.incomeRows.find((r) => r.id === 1)?.amount ?? 0,
    },
    {
      name: "Office Space - CBD",
      amount: data?.incomeRows.find((r) => r.id === 2)?.amount ?? 0,
    },
    { name: "Studio - Kimihurura", amount: 0, vacant: true },
    {
      name: "4 Bed House - Gisozi",
      amount: data?.incomeRows.find((r) => r.id === 4)?.amount ?? 0,
      partial: true,
    },
  ];

  // ── Handlers ─────────────────────────────────────────────────────────────
  function prevMonth() {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
    } else setMonth(month - 1);
  }
  function nextMonth() {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
    } else setMonth(month + 1);
  }

  function saveExpense(e: Omit<Expense, "id">) {
    if (editExp) {
      setAllExpenses((prev) => ({
        ...prev,
        [monthKey]: (prev[monthKey] ?? []).map((x) =>
          x.id === editExp.id ? { ...e, id: editExp.id } : x,
        ),
      }));
    } else {
      const id = nextId;
      setNextId(id + 1);
      setAllExpenses((prev) => ({
        ...prev,
        [monthKey]: [...(prev[monthKey] ?? []), { ...e, id }],
      }));
    }
    setEditExp(null);
  }

  function confirmDelete() {
    if (!deleteExp) return;
    setAllExpenses((prev) => ({
      ...prev,
      [monthKey]: (prev[monthKey] ?? []).filter((e) => e.id !== deleteExp.id),
    }));
    setDeleteExp(null);
  }

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* ── Top bar ── */}
      <div className="flex items-start justify-between mb-8 gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Finance &amp; Reports
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Track your rental income, expenses and profit
          </p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          {/* Month nav */}
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-sm">
            <button
              onClick={prevMonth}
              className="text-gray-500 hover:text-gray-800 transition-colors"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <span className="text-sm font-semibold text-gray-900 w-28 text-center">
              {monthLabel}
            </span>
            <button
              onClick={nextMonth}
              className="text-gray-500 hover:text-gray-800 transition-colors"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
          <button
            onClick={() => setShowDownload(true)}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
            Download Report
          </button>
          <button
            onClick={() => {
              setEditExp(null);
              setShowAdd(true);
            }}
            className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4v16m8-8H4"
              />
            </svg>
            Add Expense
          </button>
        </div>
      </div>

      {/* ── Hero cards ── */}
      <div className="grid grid-cols-4 gap-5 mb-6">
        <HeroCard
          label="Total Income This Month"
          value={fmtRWF(income)}
          valueColor="text-green-600"
          icon={
            <svg
              className="h-5 w-5 text-green-600"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
              />
            </svg>
          }
          iconBg="bg-green-100"
          sub="From active properties"
          trend={
            income >= prevIncome
              ? `↑ +${fmtRWF(income - prevIncome)} vs last month`
              : `↓ ${fmtRWF(prevIncome - income)} vs last month`
          }
          trendColor={income >= prevIncome ? "text-green-600" : "text-red-500"}
        />
        <HeroCard
          label="Total Expenses This Month"
          value={fmtRWF(expTotal)}
          valueColor="text-amber-600"
          icon={
            <svg
              className="h-5 w-5 text-amber-600"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 14l2 2 4-4M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
              />
            </svg>
          }
          iconBg="bg-amber-100"
          sub="Across all properties"
          trend={
            expTotal >= prevExpenses
              ? `↑ +${fmtRWF(expTotal - prevExpenses)} vs last month`
              : `↓ ${fmtRWF(prevExpenses - expTotal)} vs last month`
          }
          trendColor={
            expTotal >= prevExpenses ? "text-red-500" : "text-green-600"
          }
        />
        <HeroCard
          label="Net Profit This Month"
          value={fmtRWF(netProfit)}
          valueColor={netProfit >= 0 ? "text-green-600" : "text-red-600"}
          icon={
            <svg
              className="h-5 w-5 text-green-600"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
          }
          iconBg="bg-green-100"
          sub="After all expenses"
          trend={`↑ +${profitPct}% profit margin`}
          trendColor="text-green-600"
        />
        <HeroCard
          label="Outstanding Rent"
          value={outstanding > 0 ? fmtRWF(outstanding) : "RWF 0"}
          valueColor={outstanding > 0 ? "text-red-600" : "text-green-600"}
          icon={
            <svg
              className="h-5 w-5 text-green-600"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          }
          iconBg="bg-green-100"
          sub={outstanding > 0 ? "Payment overdue" : "All tenants paid ✅"}
          trend={
            outstanding > 0 ? "⚠️ Follow up required" : "✅ No overdue payments"
          }
          trendColor={outstanding > 0 ? "text-red-500" : "text-green-600"}
        />
      </div>

      {/* ── Profit/Loss indicator ── */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="flex items-center justify-between flex-wrap gap-8">
          <div>
            <p
              className={`text-5xl font-black tracking-tight ${netProfit >= 0 ? "text-green-600" : "text-red-600"}`}
            >
              {netProfit >= 0 ? "PROFIT" : "LOSS"}
            </p>
            <p className="text-sm text-gray-500 mt-1">{monthLabel}</p>
          </div>
          <DonutChart income={income} expensesTotal={expTotal} />
          <div className="text-sm space-y-2.5 min-w-52">
            <div className="flex items-center justify-between gap-10">
              <span className="flex items-center gap-2 text-gray-600">
                <span className="h-2.5 w-2.5 rounded bg-green-500 shrink-0" />
                Income
              </span>
              <span className="font-semibold text-green-600">
                {fmtRWF(income)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-10">
              <span className="flex items-center gap-2 text-gray-600">
                <span className="h-2.5 w-2.5 rounded bg-amber-400 shrink-0" />
                Expenses
              </span>
              <span className="font-semibold text-amber-600">
                {fmtRWF(expTotal)}
              </span>
            </div>
            <div className="border-t border-gray-100 pt-2 flex items-center justify-between gap-10">
              <span className="font-bold text-gray-800">Net</span>
              <span
                className={`font-bold text-base ${netProfit >= 0 ? "text-green-600" : "text-red-600"}`}
              >
                {fmtRWF(netProfit)}
              </span>
            </div>
            <p className="text-xs text-gray-400">
              Platform fee (2%): {fmtRWF(Math.round(income * 0.02))}
            </p>
          </div>
        </div>
      </div>

      {/* ── Charts row ── */}
      <div className="flex gap-5 mb-6">
        {/* Bar chart */}
        <div className="bg-white rounded-xl shadow-sm p-6 flex-1">
          <h2 className="text-base font-bold text-gray-900">
            Income vs Expenses — 2026
          </h2>
          <p className="text-xs text-gray-500 mt-0.5 mb-5">Annual view</p>
          <BarChart currentMonthKey={monthKey} />
          <div className="mt-5 pt-4 border-t border-gray-100 grid grid-cols-3 gap-4">
            <div>
              <p className="text-xs text-gray-500">YTD Income</p>
              <p className="text-sm font-bold text-green-600 mt-0.5">
                {fmtRWF(ytdIncome)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">YTD Expenses</p>
              <p className="text-sm font-bold text-amber-600 mt-0.5">
                {fmtRWF(ytdExpenses)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">YTD Profit</p>
              <p className="text-sm font-bold text-green-700 mt-0.5">
                {fmtRWF(ytdIncome - ytdExpenses)}
              </p>
            </div>
          </div>
        </div>

        {/* Property breakdown */}
        <div className="bg-white rounded-xl shadow-sm p-6 w-80 shrink-0">
          <h2 className="text-base font-bold text-gray-900">
            Income by Property
          </h2>
          <p className="text-xs text-gray-500 mt-0.5 mb-5">
            {monthLabel} breakdown
          </p>
          <div className="space-y-4">
            {propBreak.map(({ name, amount, vacant, partial }) => {
              const pct = income > 0 ? Math.round((amount / income) * 100) : 0;
              return (
                <div key={name}>
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs font-medium text-gray-800 truncate max-w-40">
                      {name}
                    </p>
                    <p
                      className={`text-xs font-bold shrink-0 ${vacant ? "text-gray-400" : "text-green-600"}`}
                    >
                      {vacant ? "Vacant" : fmtRWF(amount)}
                    </p>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${vacant ? "bg-gray-200" : "bg-green-500"}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-gray-400 mt-0.5">
                    {vacant
                      ? "No income this month"
                      : partial
                        ? `${pct}% — Partial month`
                        : `${pct}% of total`}
                  </p>
                </div>
              );
            })}
          </div>
          <div className="border-t border-gray-100 mt-4 pt-3 flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-700">Total</span>
            <span className="text-sm font-bold text-green-600">
              {fmtRWF(income)}
            </span>
          </div>
        </div>
      </div>

      {/* ── Income table ── */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-bold text-gray-900">
            Rent Income — {monthLabel}
          </h2>
          <button className="text-xs font-semibold text-gray-600 border border-gray-300 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors">
            Export CSV
          </button>
        </div>
        {!data ? (
          <p className="text-sm text-gray-400 text-center py-8">
            No data available for this period.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  {[
                    "Property",
                    "Tenant",
                    "Due Date",
                    "Amount",
                    "Method",
                    "Date Received",
                    "Status",
                    "",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left py-2 px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {data.incomeRows.map((row) => (
                  <tr key={row.id} className="hover:bg-gray-50">
                    <td className="py-3 px-3 text-xs font-medium text-gray-900 max-w-36 truncate">
                      {row.property}
                    </td>
                    <td className="py-3 px-3 text-xs text-gray-600 whitespace-nowrap">
                      {row.tenant}
                    </td>
                    <td className="py-3 px-3 text-xs text-gray-600 whitespace-nowrap">
                      {row.dueDate}
                    </td>
                    <td className="py-3 px-3 text-xs font-semibold text-gray-900 whitespace-nowrap">
                      {row.amount > 0 ? (
                        fmtRWF(row.amount)
                      ) : (
                        <span className="text-gray-300">—</span>
                      )}
                    </td>
                    <td className="py-3 px-3 text-xs text-gray-600 whitespace-nowrap">
                      {row.methodIcon} {row.method}
                    </td>
                    <td className="py-3 px-3 text-xs text-gray-600 whitespace-nowrap">
                      {row.dateReceived}
                    </td>
                    <td className="py-3 px-3">
                      <IncomeStatusBadge status={row.status} />
                    </td>
                    <td className="py-3 px-3">
                      {row.status === "received" && (
                        <button
                          onClick={() =>
                            setReceipt({
                              label: row.property,
                              amount: row.amount,
                              date: row.dateReceived,
                              method: row.method,
                            })
                          }
                          className="text-xs text-indigo-600 hover:underline font-medium whitespace-nowrap"
                        >
                          Receipt
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-gray-200 bg-gray-50">
                  <td
                    colSpan={3}
                    className="py-3 px-3 text-xs font-bold text-gray-700"
                  >
                    Total Expected: {fmtRWF(income)}
                  </td>
                  <td className="py-3 px-3 text-xs font-bold text-green-600 whitespace-nowrap">
                    Received: {fmtRWF(income - outstanding)}
                  </td>
                  <td
                    colSpan={3}
                    className="py-3 px-3 text-xs font-bold text-green-600 whitespace-nowrap"
                  >
                    Outstanding: {fmtRWF(outstanding)}
                  </td>
                  <td />
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </div>

      {/* ── Expenses table ── */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-bold text-gray-900">
            Expenses — {monthLabel}
          </h2>
          <button
            onClick={() => {
              setEditExp(null);
              setShowAdd(true);
            }}
            className="flex items-center gap-1.5 text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-white px-3 py-1.5 rounded-lg transition-colors"
          >
            <svg
              className="h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4v16m8-8H4"
              />
            </svg>
            Add Expense
          </button>
        </div>

        {expenses.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-sm text-gray-400">
              No expenses recorded for this month.
            </p>
            <button
              onClick={() => {
                setEditExp(null);
                setShowAdd(true);
              }}
              className="mt-3 text-sm text-amber-600 hover:underline font-medium"
            >
              + Add first expense
            </button>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto mb-5">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100">
                    {[
                      "Property",
                      "Category",
                      "Description",
                      "Date",
                      "Amount",
                      "Receipt",
                      "Actions",
                    ].map((h) => (
                      <th
                        key={h}
                        className="text-left py-2 px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {expenses.map((exp) => (
                    <tr key={exp.id} className="hover:bg-gray-50 group">
                      <td className="py-3 px-3 text-xs text-gray-700 max-w-32 truncate">
                        {exp.property}
                      </td>
                      <td className="py-3 px-3 text-xs whitespace-nowrap">
                        <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full font-medium">
                          {exp.categoryIcon} {exp.category}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-xs text-gray-600 max-w-44 truncate">
                        {exp.description}
                      </td>
                      <td className="py-3 px-3 text-xs text-gray-600 whitespace-nowrap">
                        {exp.date}
                      </td>
                      <td className="py-3 px-3 text-xs font-semibold text-amber-700 whitespace-nowrap">
                        {fmtRWF(exp.amount)}
                      </td>
                      <td className="py-3 px-3">
                        <button className="text-xs text-indigo-600 hover:underline font-medium">
                          View
                        </button>
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => {
                              setEditExp(exp);
                              setShowAdd(true);
                            }}
                            className="text-gray-400 hover:text-indigo-600 transition-colors"
                            title="Edit"
                          >
                            <svg
                              className="h-3.5 w-3.5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth={2}
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                              />
                            </svg>
                          </button>
                          <button
                            onClick={() => setDeleteExp(exp)}
                            className="text-gray-400 hover:text-red-500 transition-colors"
                            title="Delete"
                          >
                            <svg
                              className="h-3.5 w-3.5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth={2}
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-gray-200 bg-amber-50">
                    <td
                      colSpan={4}
                      className="py-3 px-3 text-xs font-bold text-gray-700"
                    >
                      Total Expenses
                    </td>
                    <td className="py-3 px-3 text-sm font-bold text-amber-700">
                      {fmtRWF(expTotal)}
                    </td>
                    <td colSpan={2} />
                  </tr>
                </tfoot>
              </table>
            </div>
            {catBreakdown.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {catBreakdown.map(({ key, icon, total, pct }) => (
                  <span
                    key={key}
                    className="inline-flex items-center gap-1.5 bg-gray-100 text-gray-700 px-3 py-1.5 rounded-full text-xs font-medium"
                  >
                    {icon} {key}:{" "}
                    <span className="font-bold">{fmtRWF(total)}</span>{" "}
                    <span className="text-gray-400">({pct}%)</span>
                  </span>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* ── Annual Summary ── */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <h2 className="text-base font-bold text-gray-900 mb-5">
          2026 Annual Summary (Jan–May)
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                {["Month", "Income", "Expenses", "Net Profit", "Status"].map(
                  (h) => (
                    <th
                      key={h}
                      className="text-left py-2 px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider"
                    >
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {ANNUAL_ROWS.map(({ label, income: inc, expenses: exp }) => {
                const projected = inc === null;
                const net = inc !== null && exp !== null ? inc - exp : null;
                const isCurrent = label === monthLabel;
                return (
                  <tr
                    key={label}
                    className={`hover:bg-gray-50 ${isCurrent ? "bg-indigo-50/40" : ""}`}
                  >
                    <td className="py-3 px-3 text-xs font-medium text-gray-900">
                      {label}
                    </td>
                    <td className="py-3 px-3 text-xs">
                      {projected ? (
                        <span className="text-gray-400 italic">Projected</span>
                      ) : (
                        <span className="text-green-600 font-semibold">
                          {fmtRWF(inc!)}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3 text-xs">
                      {projected ? (
                        <span className="text-gray-300">—</span>
                      ) : (
                        <span className="text-amber-600 font-semibold">
                          {fmtRWF(exp!)}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3 text-xs">
                      {projected ? (
                        <span className="text-gray-400 italic">Projected</span>
                      ) : (
                        <span
                          className={`font-semibold ${net! >= 0 ? "text-green-600" : "text-red-600"}`}
                        >
                          {fmtRWF(net!)}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3">
                      {projected ? (
                        <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-medium">
                          🔮 Projected
                        </span>
                      ) : (
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                          ✅ Profit
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-gray-300 bg-gray-50">
                <td className="py-3 px-3 text-xs font-bold text-gray-900">
                  Total
                </td>
                <td className="py-3 px-3 text-xs font-bold text-green-600">
                  {fmtRWF(8100000)}
                </td>
                <td className="py-3 px-3 text-xs font-bold text-amber-600">
                  {fmtRWF(1010000)}
                </td>
                <td className="py-3 px-3 text-xs font-bold text-green-700">
                  {fmtRWF(7090000)}
                </td>
                <td className="py-3 px-3">
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                    ✅ Profitable
                  </span>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Tax estimate */}
        <div className="mt-5 bg-blue-50 border border-blue-100 rounded-xl p-5 flex items-start gap-3">
          <span className="text-xl shrink-0">💡</span>
          <div>
            <p className="text-sm font-bold text-blue-900">Tax Estimate</p>
            <p className="text-sm text-blue-700 mt-1">
              Estimated annual taxable income:{" "}
              <span className="font-bold">{fmtRWF(7090000)}</span>
            </p>
            <p className="text-xs text-blue-600 mt-1">
              Consult a tax professional for accurate Rwanda tax calculations.
            </p>
            <a
              href="#"
              className="text-xs text-blue-600 hover:text-blue-800 underline font-medium mt-1 block"
            >
              Learn about rental tax in Rwanda →
            </a>
          </div>
        </div>
      </div>

      {/* ── Property Performance ── */}
      <div className="mb-8">
        <h2 className="text-base font-bold text-gray-900 mb-4">
          Performance by Property — {monthLabel}
        </h2>
        <div className="grid grid-cols-4 gap-4">
          {PROPERTY_PERF.map((prop) => {
            const net = prop.income - prop.expenses;
            const roi =
              prop.income > 0 ? Math.round((net / prop.income) * 100) : 0;
            const occupancyPct = Math.round((prop.days / prop.totalDays) * 100);
            return (
              <div
                key={prop.name}
                className="bg-white rounded-xl shadow-sm p-5"
              >
                <p className="text-xs font-bold text-gray-900 leading-tight mb-0.5">
                  {prop.name}
                </p>
                <span className="text-[10px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded font-medium">
                  {prop.type}
                </span>
                <p
                  className={`text-xs font-semibold mt-2.5 mb-3 ${prop.occupied ? "text-green-600" : "text-gray-400"}`}
                >
                  {prop.occupied ? "🟢 Occupied" : "⚪ Vacant"}
                </p>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Income</span>
                    <span className="text-green-600 font-semibold">
                      {fmtRWF(prop.income)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Expenses</span>
                    <span className="text-amber-600 font-semibold">
                      {fmtRWF(prop.expenses)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-gray-100 pt-1 mt-1">
                    <span className="font-semibold text-gray-700">Net</span>
                    <span
                      className={`font-bold ${net >= 0 ? "text-green-600" : "text-red-600"}`}
                    >
                      {fmtRWF(net)}
                    </span>
                  </div>
                  {prop.occupied && (
                    <p className="text-[10px] text-purple-600 font-semibold text-right">
                      {roi}% return
                    </p>
                  )}
                </div>
                <div className="mt-3">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-[10px] text-gray-500">
                      {prop.days}/{prop.totalDays} days occupied
                    </p>
                    <p className="text-[10px] text-gray-500">{occupancyPct}%</p>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-purple-500 rounded-full"
                      style={{ width: `${occupancyPct}%` }}
                    />
                  </div>
                </div>
                <a
                  href="#"
                  className="text-[10px] text-purple-600 hover:underline font-medium mt-3 block"
                >
                  View Details →
                </a>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Modals ── */}
      <AddExpenseModal
        key={editExp?.id ?? "new"}
        open={showAdd}
        onClose={() => {
          setShowAdd(false);
          setEditExp(null);
        }}
        onSave={saveExpense}
        initialData={editExp}
      />
      <DownloadReportModal
        open={showDownload}
        onClose={() => setShowDownload(false)}
      />
      <DeleteConfirmModal
        open={!!deleteExp}
        desc={
          deleteExp
            ? `Are you sure you want to delete "${deleteExp.description}"? This cannot be undone.`
            : ""
        }
        onClose={() => setDeleteExp(null)}
        onConfirm={confirmDelete}
      />
      <ReceiptModal
        open={!!receipt}
        onClose={() => setReceipt(null)}
        label={receipt?.label ?? ""}
        amount={receipt?.amount ?? 0}
        date={receipt?.date ?? ""}
        method={receipt?.method ?? ""}
      />
    </div>
  );
}
