/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable react/no-unescaped-entities */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect, useCallback } from "react";
import { supabaseClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";

// ─── Types ───────────────────────────────────────────────────────────────────
type PayMethod = "mtn_momo" | "airtel_money" | "bank_transfer" | "card";
type ModalState = "idle" | "form" | "processing" | "success";

interface PaymentSchedule {
  id: string;
  due_date: string;
  amount_due: number;
  status: string;
  payments?: {
    id: string;
    amount_paid: number;
    paid_at: string;
    payment_method: PayMethod;
    transaction_ref: string;
  }[];
}

interface Transaction {
  id: string;
  transaction_ref: string;
  amount_paid: number;
  payment_method: PayMethod;
  paid_at: string;
  payment_schedule: {
    due_date: string;
    agreement: {
      unit: {
        property: {
          name: string;
        };
      };
    };
  };
}

interface PaymentStats {
  paidCount: number;
  totalPaid: number;
  remainingTotal: number;
  upcomingPayment: PaymentSchedule | undefined;
}

// ─── Constants ────────────────────────────────────────────────────────────────
const PAYMENT_METHODS: Array<{
  key: PayMethod;
  label: string;
  icon: string;
  color: string;
}> = [
  { key: "mtn_momo", label: "MTN MoMo", icon: "🟡", color: "bg-yellow-400" },
  { key: "airtel_money", label: "Airtel", icon: "🔴", color: "bg-red-500" },
  { key: "card", label: "Card", icon: "💳", color: "bg-slate-700" },
];

// ─── Helper Functions ─────────────────────────────────────────────────────────
const formatCurrency = (amount: number): string => 
  "RWF " + amount.toLocaleString();

const getMethodIcon = (method: PayMethod) => {
  const icons = {
    mtn_momo: { icon: "🟡", bg: "bg-yellow-100", label: "MTN MoMo" },
    airtel_money: { icon: "🔴", bg: "bg-red-100", label: "Airtel Money" },
    card: { icon: "💳", bg: "bg-blue-100", label: "Card" },
    bank_transfer: { icon: "🏦", bg: "bg-gray-100", label: "Bank Transfer" },
  };
  return icons[method] || icons.bank_transfer;
};

const generateTransactionRef = (): string => 
  `HL-TXN-${Date.now()}-${Math.floor(Math.random() * 10000)}`;

// ─── Receipt Modal Component ─────────────────────────────────────────────────
const ReceiptModal = ({ transaction, onClose }: { transaction: Transaction; onClose: () => void }) => {
  const methodInfo = getMethodIcon(transaction.payment_method);
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm">
        <div className="px-6 py-5 text-center border-b border-gray-100 bg-[#1e2a4a] rounded-t-2xl">
          <img src="/images/hauslink-logo.png" alt="HausLink" className="h-8 w-auto object-contain mx-auto mb-2" />
          <p className="text-white font-bold text-sm">Payment Receipt</p>
          <span className="text-xs bg-green-500/30 text-green-300 px-2 py-0.5 rounded-full font-semibold">Official Receipt</span>
        </div>
        
        <div className="px-6 py-5 space-y-3">
          <ReceiptRow label="Transaction ID" value={transaction.transaction_ref} />
          <ReceiptRow label="Date" value={new Date(transaction.paid_at).toLocaleDateString()} />
          <ReceiptRow label="Payment Method" value={methodInfo.label} />
          <ReceiptRow 
            label="Period" 
            value={new Date(transaction.payment_schedule.due_date).toLocaleDateString('default', { month: 'long', year: 'numeric' })} 
          />
          <div className="flex items-center justify-between border-t border-gray-100 pt-3">
            <span className="text-sm font-bold text-gray-800">Amount Paid</span>
            <span className="text-sm font-extrabold text-green-700">{formatCurrency(transaction.amount_paid)}</span>
          </div>
          <ReceiptRow label="Status" value="Confirmed ✅" valueClassName="text-green-700" />
        </div>
        
        <div className="px-6 pb-5 flex gap-3">
          <button className="flex-1 py-2 bg-green-600 text-white text-sm font-semibold rounded-xl hover:bg-green-700 transition-colors">
            ⬇️ Download
          </button>
          <button 
            onClick={onClose} 
            className="flex-1 py-2 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const ReceiptRow = ({ label, value, valueClassName = "text-gray-800" }: { label: string; value: string; valueClassName?: string }) => (
  <div className="flex items-start justify-between gap-3">
    <span className="text-xs text-gray-500">{label}</span>
    <span className={`text-xs font-semibold ${valueClassName}`}>{value}</span>
  </div>
);

// ─── Payment Modal Component ─────────────────────────────────────────────────
const PaymentModal = ({ 
  schedule, 
  onClose, 
  onSuccess 
}: { 
  schedule: PaymentSchedule; 
  onClose: () => void; 
  onSuccess: () => void;
}) => {
  const [method, setMethod] = useState<PayMethod | null>(null);
  const [phone, setPhone] = useState("");
  const [state, setState] = useState<ModalState>("form");
  const supabase = supabaseClient();

  const handlePayment = async () => {
    if (!method) return;
    setState("processing");

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const transactionRef = generateTransactionRef();
      
      const { error: paymentError } = await supabase
        .from("payments")
        .insert({
          schedule_id: schedule.id,
          tenant_id: user.id,
          amount_paid: schedule.amount_due,
          transaction_ref: transactionRef,
          payment_method: method,
          status: "paid",
          paid_at: new Date().toISOString(),
          mobile_money_number: method.includes("momo") ? phone : null,
        });

      if (paymentError) throw paymentError;

      const { error: updateError } = await supabase
        .from("payment_schedules")
        .update({ status: "paid" })
        .eq("id", schedule.id);

      if (updateError) throw updateError;

      setState("success");
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 2000);
    } catch (error) {
      console.error("Payment failed:", error);
      alert("Payment failed. Please try again.");
      setState("form");
    }
  };

  if (state === "processing") return <ProcessingModal />;
  if (state === "success") return <SuccessModal amount={schedule.amount_due} />;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white">
          <p className="font-bold text-gray-900 text-base">Make a Payment</p>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">✕</button>
        </div>

        <div className="px-6 py-4 space-y-5">
          <div className="bg-gray-50 rounded-2xl px-4 py-3">
            <p className="text-sm font-bold text-gray-900">Rent Payment</p>
            <p className="text-xs text-gray-500">Due: {new Date(schedule.due_date).toLocaleDateString()}</p>
            <p className="text-lg font-extrabold text-gray-900 mt-1">{formatCurrency(schedule.amount_due)}</p>
          </div>

          <div>
            <p className="text-xs font-semibold text-gray-700 mb-2">Payment Method</p>
            <div className="grid grid-cols-2 gap-2">
              {PAYMENT_METHODS.map((m) => (
                <PaymentMethodButton
                  key={m.key}
                  method={m}
                  isSelected={method === m.key}
                  onSelect={() => setMethod(m.key)}
                />
              ))}
            </div>

            {(method === "mtn_momo" || method === "airtel_money") && (
              <PhoneInput value={phone} onChange={setPhone} />
            )}
          </div>
        </div>

        <div className="px-6 pb-6 flex gap-3">
          <button onClick={onClose} className="flex-1 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50">
            Cancel
          </button>
          <button
            onClick={handlePayment}
            disabled={!method || (method.includes("momo") && !phone)}
            className="flex-1 py-3 bg-purple-600 text-white text-sm font-semibold rounded-xl hover:bg-purple-700 disabled:opacity-40 transition-colors"
          >
            Confirm Payment
          </button>
        </div>
      </div>
    </div>
  );
};

const PaymentMethodButton = ({ 
  method, 
  isSelected, 
  onSelect 
}: { 
  method: typeof PAYMENT_METHODS[0]; 
  isSelected: boolean; 
  onSelect: () => void;
}) => (
  <button
    onClick={onSelect}
    className={`rounded-xl border-2 overflow-hidden transition-all ${isSelected ? "border-purple-600 shadow-md" : "border-gray-200"}`}
  >
    <div className={`${method.color} px-3 py-2 text-white text-xs font-bold`}>{method.label}</div>
    <div className="px-3 py-2 text-center text-2xl">{method.icon}</div>
  </button>
);

const PhoneInput = ({ value, onChange }: { value: string; onChange: (value: string) => void }) => (
  <div className="mt-4">
    <label className="text-xs font-semibold text-gray-700 block mb-1.5">Phone Number</label>
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="78X XXX XXX"
      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-purple-400"
    />
  </div>
);

const ProcessingModal = () => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-8 text-center">
      <div className="inline-block h-14 w-14 rounded-full border-4 border-indigo-600 border-t-transparent animate-spin mb-4" />
      <p className="text-lg font-bold text-gray-900 mb-1">Processing payment...</p>
      <p className="text-sm text-gray-500">Please do not close this window</p>
    </div>
  </div>
);

const SuccessModal = ({ amount }: { amount: number }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-8 text-center">
      <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <svg className="h-9 w-9 text-green-600" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <p className="text-xl font-extrabold text-gray-900 mb-1">Payment Successful! 🎉</p>
      <p className="text-sm text-gray-500">{formatCurrency(amount)} paid</p>
    </div>
  </div>
);

// ─── Stats Card Component ────────────────────────────────────────────────────
const StatsCard = ({ title, value, subtitle, icon, iconBg }: any) => (
  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
    <div className={`h-9 w-9 ${iconBg} rounded-xl flex items-center justify-center mb-3`}>
      {icon}
    </div>
    <p className="text-xl font-extrabold text-gray-900">{value}</p>
    <p className="text-xs font-semibold text-gray-700 mt-0.5">{title}</p>
    {subtitle && <p className="text-xs text-gray-400">{subtitle}</p>}
  </div>
);

// ─── Main Page Component ─────────────────────────────────────────────────────
export default function TenantPaymentsPage() {
  const [loading, setLoading] = useState(true);
  const [paymentSchedules, setPaymentSchedules] = useState<PaymentSchedule[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [selectedSchedule, setSelectedSchedule] = useState<PaymentSchedule | null>(null);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [activeAgreement, setActiveAgreement] = useState<any>(null);
  const router = useRouter();
  const supabase = supabaseClient();

  const fetchPaymentData = useCallback(async () => {
    try {
      setLoading(true);
      
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) {
        router.push("/login");
        return;
      }

      const { data: agreement } = await supabase
        .from("tenant_agreements")
        .select("id, rent_amount, start_date, end_date")
        .eq("tenant_id", user.id)
        .eq("status", "active")
        .maybeSingle();

      if (!agreement) {
        setActiveAgreement(null);
        setPaymentSchedules([]);
        setTransactions([]);
        return;
      }

      setActiveAgreement(agreement);

      const [{ data: schedules }, { data: payments }] = await Promise.all([
        supabase
          .from("payment_schedules")
          .select(`
            id,
            due_date,
            amount_due,
            status,
            payments (
              id,
              amount_paid,
              paid_at,
              payment_method,
              transaction_ref
            )
          `)
          .eq("agreement_id", agreement.id)
          .order("due_date", { ascending: true }),
        supabase
          .from("payments")
          .select(`
            id,
            transaction_ref,
            amount_paid,
            payment_method,
            paid_at,
            payment_schedule:schedule_id (
              due_date,
              agreement:agreement_id (
                unit:unit_id (
                  property:property_id (
                    name
                  )
                )
              )
            )
          `)
          .eq("tenant_id", user.id)
          .eq("status", "paid")
          .order("paid_at", { ascending: false })
      ]);

      if (schedules) setPaymentSchedules(schedules);
      if (payments) {
        const formattedTx = payments.map((p: any) => ({ ...p, payment_schedule: p.payment_schedule }));
        setTransactions(formattedTx);
      }
    } catch (error) {
      console.error("Error fetching payment data:", error);
    } finally {
      setLoading(false);
    }
  }, [supabase, router]);

  useEffect(() => {
    fetchPaymentData();
  }, [fetchPaymentData]);

  const stats: PaymentStats = {
    paidCount: paymentSchedules.filter(p => p.status === "paid").length,
    totalPaid: paymentSchedules.filter(p => p.status === "paid").reduce((sum, p) => sum + p.amount_due, 0),
    remainingTotal: paymentSchedules.filter(p => p.status !== "paid").reduce((sum, p) => sum + p.amount_due, 0),
    upcomingPayment: paymentSchedules.find(p => p.status !== "paid"),
  };

  if (loading) {
    return (
      <div className="p-6 flex justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500" />
      </div>
    );
  }

  if (!activeAgreement) {
    return <NoActiveTenancy />;
  }

  return (
    <div className="p-6 space-y-6 min-h-screen bg-[#f8fafc]">
      {selectedSchedule && (
        <PaymentModal
          schedule={selectedSchedule}
          onClose={() => setSelectedSchedule(null)}
          onSuccess={fetchPaymentData}
        />
      )}
      {selectedTransaction && (
        <ReceiptModal
          transaction={selectedTransaction}
          onClose={() => setSelectedTransaction(null)}
        />
      )}

      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Payments</h1>
          <p className="text-sm text-gray-500 mt-1">Track your rent payments and upcoming dues</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <StatsCard
          title="Total Paid"
          value={formatCurrency(stats.totalPaid)}
          subtitle={`${stats.paidCount} payments made`}
          icon={<svg className="h-5 w-5 text-green-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>}
          iconBg="bg-green-100"
        />
        <StatsCard
          title="Next Payment Due"
          value={stats.upcomingPayment ? new Date(stats.upcomingPayment.due_date).toLocaleDateString() : "N/A"}
          subtitle={stats.upcomingPayment ? formatCurrency(stats.upcomingPayment.amount_due) : undefined}
          icon={<svg className="h-5 w-5 text-blue-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
          </svg>}
          iconBg="bg-blue-100"
        />
        <StatsCard
          title="Payment Streak"
          value={`${stats.paidCount} months`}
          subtitle="Always on time 🎉"
          icon={<svg className="h-5 w-5 text-purple-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>}
          iconBg="bg-purple-100"
        />
        <StatsCard
          title="Remaining"
          value={formatCurrency(stats.remainingTotal)}
          subtitle="For this lease term"
          icon={<svg className="h-5 w-5 text-orange-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>}
          iconBg="bg-orange-100"
        />
      </div>

      {stats.upcomingPayment && (
        <UpcomingPaymentAlert payment={stats.upcomingPayment} onPay={() => setSelectedSchedule(stats.upcomingPayment!)} />
      )}

      <PaymentScheduleTable 
        schedules={paymentSchedules} 
        onViewReceipt={(payment) => setSelectedTransaction(payment)}
        onPay={(schedule) => setSelectedSchedule(schedule)}
      />

      <TransactionHistory 
        transactions={transactions} 
        onViewReceipt={(tx) => setSelectedTransaction(tx)}
      />
    </div>
  );
}

// ─── Sub-components ──────────────────────────────────────────────────────────
const NoActiveTenancy = () => (
  <div className="p-6 text-center">
    <div className="bg-amber-50 border border-amber-200 rounded-xl p-8">
      <h2 className="text-xl font-bold text-gray-900 mb-2">No Active Tenancy</h2>
      <p className="text-gray-600">You don't have an active lease agreement.</p>
      <Link href="/properties" className="mt-4 inline-block px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
        Browse Properties
      </Link>
    </div>
  </div>
);

const UpcomingPaymentAlert = ({ payment, onPay }: { payment: PaymentSchedule; onPay: () => void }) => (
  <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex items-center gap-5">
    <div className="h-12 w-12 bg-amber-100 rounded-2xl flex items-center justify-center shrink-0">
      <svg className="h-7 w-7 text-amber-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
      </svg>
    </div>
    <div className="flex-1">
      <p className="text-xs font-semibold text-amber-600 uppercase tracking-wider">Next Payment Due</p>
      <p className="text-lg font-extrabold text-gray-900">
        {formatCurrency(payment.amount_due)} due on {new Date(payment.due_date).toLocaleDateString()}
      </p>
    </div>
    <button onClick={onPay} className="px-5 py-3 bg-purple-600 text-white text-sm font-bold rounded-xl hover:bg-purple-700 shrink-0 transition-colors">
      Pay Now
    </button>
  </div>
);

const PaymentScheduleTable = ({ 
  schedules, 
  onViewReceipt, 
  onPay 
}: { 
  schedules: PaymentSchedule[];
  onViewReceipt: (payment: any) => void;
  onPay: (schedule: PaymentSchedule) => void;
}) => (
  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
    <div className="px-6 py-4 border-b border-gray-100">
      <h2 className="text-base font-bold text-gray-900">Payment Schedule</h2>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-100 bg-gray-50">
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500">Due Date</th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500">Amount</th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500">Status</th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {schedules.map((schedule) => {
            const isPaid = schedule.status === "paid";
            return (
              <tr key={schedule.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm font-semibold text-gray-800">
                  {new Date(schedule.due_date).toLocaleDateString('default', { month: 'long', year: 'numeric' })}
                </td>
                <td className="px-4 py-3 text-sm font-bold text-gray-900">{formatCurrency(schedule.amount_due)}</td>
                <td className="px-4 py-3">
                  {isPaid ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-700">✅ Paid</span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-700">⏳ Pending</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  {isPaid && schedule.payments?.[0] ? (
                    <button onClick={() => onViewReceipt(schedule.payments?.[0])} className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                      Receipt
                    </button>
                  ) : (
                    <button onClick={() => onPay(schedule)} className="px-3 py-1.5 text-xs font-bold text-white bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors">
                      Pay Now
                    </button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  </div>
);

const TransactionHistory = ({ 
  transactions, 
  onViewReceipt 
}: { 
  transactions: Transaction[];
  onViewReceipt: (transaction: Transaction) => void;
}) => (
  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
    <h2 className="text-base font-bold text-gray-900 mb-4">Transaction History</h2>
    <div className="space-y-3">
      {transactions.length === 0 ? (
        <p className="text-center text-gray-500 py-8">No transactions yet</p>
      ) : (
        transactions.map((tx) => {
          const methodInfo = getMethodIcon(tx.payment_method);
          return (
            <div key={tx.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
              <div className={`h-11 w-11 ${methodInfo.bg} rounded-2xl flex items-center justify-center text-lg shrink-0`}>
                {methodInfo.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-gray-900">Monthly Rent Payment</p>
                <p className="text-xs text-gray-500">{new Date(tx.paid_at).toLocaleDateString()}</p>
                <p className="text-xs text-gray-400 font-mono">{tx.transaction_ref}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-base font-extrabold text-green-700">{formatCurrency(tx.amount_paid)}</p>
                <button onClick={() => onViewReceipt(tx)} className="text-xs font-semibold text-purple-600 hover:text-purple-500 transition-colors">
                  Receipt →
                </button>
              </div>
            </div>
          );
        })
      )}
    </div>
  </div>
);