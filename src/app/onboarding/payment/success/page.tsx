"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

const METHOD_LABEL: Record<string, string> = {
  mtn: "MTN Mobile Money",
  airtel: "Airtel Money",
  card: "Visa Card",
};

function SuccessContent() {
  const params = useSearchParams();
  const role = params.get("role") ?? "tenant";
  const method = params.get("method") ?? "mtn";
  const isTenant = role === "tenant";
  const amount = isTenant ? "RWF 5,000" : "RWF 10,000";

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-md mx-auto">

        {/* Logo */}
        <div className="flex justify-center mb-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hauslink-logo.png" alt="" className="h-12 w-auto object-contain" />
        </div>

        {/* Checkmark */}
        <style>{`@keyframes scaleIn { from{transform:scale(0);opacity:0} to{transform:scale(1);opacity:1} }`}</style>
        <div className="flex justify-center mb-5">
          <div
            className="h-20 w-20 rounded-full bg-green-100 flex items-center justify-center"
            style={{ animation: "scaleIn 0.4s cubic-bezier(0.34,1.56,0.64,1) both" }}
          >
            <svg className="h-10 w-10 text-green-600" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        <div className="text-center mb-6">
          <h1 className={`text-2xl font-bold mb-1 ${isTenant ? "text-green-600" : "text-green-600"}`}>
            {isTenant ? "Payment Successful! 🎉" : "Payment Received! 🎉"}
          </h1>
          <p className="font-semibold mb-1" style={{ color: "#1e2a4a" }}>
            {isTenant ? "Welcome to HausLink, Joshua!" : "Thank you for joining HausLink"}
          </p>
          <p className="text-sm text-gray-500">
            {isTenant
              ? "Your tenant account is now active. Start finding your perfect home."
              : "Your registration is complete. Account review in progress."}
          </p>
        </div>

        {/* Receipt */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-5">
          <p className="font-semibold text-gray-900 text-sm mb-3 flex items-center gap-2">
            🧾 Transaction Receipt
          </p>
          <div className="space-y-2 text-sm">
            {[
              { label: "Transaction ID", value: "#HL-SUB-2026-00341" },
              { label: "Amount",         value: amount              },
              { label: "Method",         value: METHOD_LABEL[method] ?? "MTN Mobile Money" },
              { label: "Date",           value: "15 May 2026"       },
              ...(isTenant
                ? [{ label: "Next renewal", value: "15 June 2026" }]
                : [{ label: "Type",         value: "One-time payment" }]),
              { label: "Status",         value: "✅ Confirmed"      },
            ].map((row) => (
              <div key={row.label} className="flex justify-between">
                <span className="text-gray-500">{row.label}</span>
                <span className={`font-medium ${row.label === "Status" ? "text-green-600" : "text-gray-800"}`}>{row.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tenant: action cards */}
        {isTenant && (
          <>
            <p className="font-semibold text-gray-800 text-sm mb-3">What would you like to do first?</p>
            <div className="space-y-3 mb-6">
              <Link href="/properties" className="flex items-center gap-4 p-4 rounded-xl bg-purple-600 hover:bg-purple-700 transition-colors">
                <span className="text-2xl">🔍</span>
                <div className="flex-1">
                  <p className="font-bold text-white text-sm">Browse Properties</p>
                  <p className="text-xs text-purple-200">Find your perfect rental now</p>
                </div>
                <span className="text-white font-semibold">→</span>
              </Link>
              <Link href="/settings" className="flex items-center gap-4 p-4 rounded-xl hover:opacity-90 transition-opacity" style={{ backgroundColor: "#1e2a4a" }}>
                <span className="text-2xl">👤</span>
                <div className="flex-1">
                  <p className="font-bold text-white text-sm">Complete Your Profile</p>
                  <p className="text-xs text-gray-400">Add details to strengthen your applications</p>
                </div>
                <span className="text-gray-400 font-semibold">→</span>
              </Link>
              <Link href="/tenant" className="flex items-center gap-4 p-4 rounded-xl bg-green-600 hover:bg-green-700 transition-colors">
                <span className="text-2xl">📊</span>
                <div className="flex-1">
                  <p className="font-bold text-white text-sm">Go to Dashboard</p>
                  <p className="text-xs text-green-200">View your tenant dashboard</p>
                </div>
                <span className="text-white font-semibold">→</span>
              </Link>
            </div>
          </>
        )}

        {/* Landlord: pending notice */}
        {!isTenant && (
          <>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-5">
              <div className="flex justify-center mb-3">
                <div className="h-12 w-12 rounded-full bg-amber-100 flex items-center justify-center text-2xl">⏳</div>
              </div>
              <h3 className="font-bold text-amber-800 text-center text-base mb-1">Account Under Review ⏳</h3>
              <p className="text-xs text-amber-700 text-center mb-4 leading-relaxed">
                Our team is reviewing your National ID and account details. This usually takes less than 24 hours.
              </p>
              <div className="space-y-2 mb-4">
                <p className="text-xs font-semibold text-amber-800">While you wait you can:</p>
                {[
                  "Explore the platform",
                  "Set up your profile and preferences",
                  "Prepare your property photos and listing details",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2 text-xs text-amber-700">
                    <span className="text-green-500 shrink-0 mt-0.5">✅</span> {item}
                  </div>
                ))}
              </div>
              <p className="text-xs font-semibold text-amber-800 mb-2">We will notify you via:</p>
              <p className="text-xs text-amber-700">📱 WhatsApp: +250 78X XXX XXX</p>
              <p className="text-xs text-amber-700">📧 Email: joshua@email.com</p>
            </div>

            <Link
              href="/landlord"
              className="block w-full text-center py-3.5 rounded-xl font-bold text-white text-sm bg-purple-600 hover:bg-purple-700 transition-colors mb-3"
            >
              Go to My Dashboard
            </Link>
            <Link
              href="/onboarding/pending"
              className="block w-full text-center py-2 text-sm text-purple-600 font-medium hover:underline"
            >
              View detailed status →
            </Link>
          </>
        )}

        <div className="h-6" />
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen">
        <div className="h-8 w-8 border-2 border-green-500 border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <SuccessContent />
    </Suspense>
  );
}




