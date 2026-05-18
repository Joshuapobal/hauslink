"use client";
import { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";

type Method = "mtn" | "airtel" | "card";

// ─── Progress Bar ─────────────────────────────────────────────────────────────

function ProgressBar() {
  const steps = ["Register", "Verify Email", "Activate Account", "Get Started"];
  return (
    <div className="flex items-center justify-center mb-8">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center">
          <div className="flex flex-col items-center">
            <div className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold ${
              i < 2 ? "bg-green-500 text-white" :
              i === 2 ? "bg-purple-600 text-white" :
              "bg-gray-200 text-gray-400"
            }`}>
              {i < 2 ? "✓" : i + 1}
            </div>
            <span className={`text-[10px] mt-1 whitespace-nowrap ${i === 2 ? "text-purple-600 font-semibold" : "text-gray-400"}`}>
              {s}
            </span>
          </div>
          {i < 3 && <div className={`h-0.5 w-8 mx-1 mb-5 ${i < 2 ? "bg-green-400" : "bg-gray-200"}`} />}
        </div>
      ))}
    </div>
  );
}

// ─── Main content ─────────────────────────────────────────────────────────────

function PaymentContent() {
  const params = useSearchParams();
  const router = useRouter();
  const role = params.get("role") ?? "tenant";
  const isTenant = role === "tenant";
  const amount = isTenant ? 5000 : 10000;

  const [method, setMethod] = useState<Method | null>(null);
  const [phone, setPhone] = useState("");
  const [cardNum, setCardNum] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardName, setCardName] = useState("");
  const [processing, setProcessing] = useState(false);

  const canSubmit =
    method !== null &&
    (method === "card"
      ? cardNum.length > 10 && expiry.length >= 4 && cvv.length >= 3 && cardName.length > 0
      : phone.length === 9);

  function handlePay() {
    if (!canSubmit) return;
    setProcessing(true);
    setTimeout(() => {
      router.push(`/onboarding/payment/success?role=${role}&method=${method}&phone=${phone || "789000000"}`);
    }, 2500);
  }

  // ── Processing state ──────────────────────────────────────────────────────

  if (processing) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center space-y-5 max-w-sm w-full">
          <div className="h-16 w-16 rounded-full border-4 border-purple-200 border-t-purple-600 animate-spin mx-auto" />
          <div>
            <h2 className="text-xl font-bold mb-1" style={{ color: "#1e2a4a" }}>Processing your payment...</h2>
            <p className="text-gray-500 text-sm">Please do not close this window</p>
          </div>
          {(method === "mtn" || method === "airtel") && (
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <p className="text-3xl mb-2">📱</p>
              <p className="font-semibold text-gray-800">+250 {phone}</p>
              <p className="text-sm text-gray-500 mt-1">Check your phone and approve the payment prompt</p>
              <div className="flex justify-center gap-1.5 mt-4">
                {[0, 150, 300].map((d) => (
                  <span key={d} className="h-2 w-2 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: `${d}ms` }} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── Form ──────────────────────────────────────────────────────────────────

  const TENANT_FEATURES = [
    "Full property descriptions", "Landlord contact details",
    "Submit unlimited applications", "Direct landlord messaging",
    "Track your applications live", "Maintenance request tracking",
    "Secure rent payments", "Lease document access", "24/7 customer support",
  ];

  const LANDLORD_FEATURES = [
    "List unlimited properties", "Receive verified tenant applications",
    "Review tenant profiles and documents", "Create tenancy agreements",
    "Collect rent through platform", "Maintenance request management",
    "Financial tracking and reports", "Lifetime landlord account access",
    "Priority landlord support",
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-lg mx-auto">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hauslink-logo.png" alt="" className="h-12 w-auto object-contain" />
        </div>

        <ProgressBar />

        {/* Header */}
        <div className="text-center mb-6">
          <div className="h-16 w-16 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-3 text-2xl">
            {isTenant ? "🔑" : "🏠"}
          </div>
          <h1 className="text-2xl font-bold mb-1" style={{ color: "#1e2a4a" }}>
            {isTenant ? "Activate Your Tenant Account" : "Activate Your Landlord Account"}
          </h1>
          <p className="text-gray-500 text-sm">
            {isTenant
              ? "You are one step away from finding your perfect home in Rwanda"
              : "Complete your registration to start listing properties and finding verified tenants"}
          </p>
        </div>

        {/* Plan card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-5">
          <div className={`h-1.5 ${isTenant ? "bg-purple-600" : ""}`} style={!isTenant ? { backgroundColor: "#1e2a4a" } : {}} />
          <div className="p-5">
            <p className="font-bold text-gray-900 mb-3">{isTenant ? "⭐ Professional Tenant Plan" : "🏠 Landlord Registration"}</p>
            <div className="flex items-baseline gap-2 mb-0.5">
              <span className={`text-3xl font-bold ${isTenant ? "text-green-600" : "text-purple-600"}`}>
                RWF {amount.toLocaleString()}
              </span>
              <span className="text-gray-400 text-sm">{isTenant ? "/month" : "One-time fee"}</span>
            </div>
            <p className={`text-xs font-semibold mb-4 ${isTenant ? "text-gray-400" : "text-green-600"}`}>
              {isTenant ? "Cancel anytime" : "Pay once. Never again."}
            </p>
            <div className="grid grid-cols-1 gap-1.5">
              {(isTenant ? TENANT_FEATURES : LANDLORD_FEATURES).map((f) => (
                <div key={f} className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="text-green-500 shrink-0">✅</span> {f}
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-3">First payment today: RWF {amount.toLocaleString()}</p>
          </div>
        </div>

        {/* Landlord review note */}
        {!isTenant && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-5">
            <p className="text-sm font-semibold text-amber-800 mb-1">⚠️ Account Review Process</p>
            <p className="text-xs text-amber-700 leading-relaxed">
              After payment your account will be reviewed by our team within 24 hours. You will be notified via WhatsApp once approved and can start listing properties.
            </p>
          </div>
        )}

        {/* Payment methods */}
        <div className="mb-5">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">Choose Payment Method</p>
          <div className="space-y-3">

            {/* MTN */}
            <div
              onClick={() => setMethod("mtn")}
              className={`border-2 rounded-xl overflow-hidden cursor-pointer transition-colors ${method === "mtn" ? "border-yellow-400" : "border-gray-200 hover:border-gray-300"}`}
            >
              <div className="bg-yellow-400 px-4 py-2.5 flex items-center justify-between">
                <span className="font-bold text-gray-900 text-sm">MTN Mobile Money</span>
                <span className="text-xs bg-white text-yellow-700 px-2 py-0.5 rounded-full font-semibold">Most Popular</span>
              </div>
              {method === "mtn" && (
                <div className="p-4 bg-yellow-50 space-y-2">
                  <div className="flex rounded-lg border border-gray-300 overflow-hidden">
                    <div className="flex items-center gap-1.5 px-3 py-2 shrink-0 text-sm font-medium text-white" style={{ backgroundColor: "#1e2a4a" }}>
                      🇷🇼 +250
                    </div>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 9))}
                      placeholder="78X XXX XXX"
                      className="flex-1 px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none"
                    />
                  </div>
                  <p className="text-xs text-gray-500">You will receive a payment prompt on your phone</p>
                </div>
              )}
            </div>

            {/* Airtel */}
            <div
              onClick={() => setMethod("airtel")}
              className={`border-2 rounded-xl overflow-hidden cursor-pointer transition-colors ${method === "airtel" ? "border-red-500" : "border-gray-200 hover:border-gray-300"}`}
            >
              <div className="bg-red-600 px-4 py-2.5">
                <span className="font-bold text-white text-sm">Airtel Money</span>
              </div>
              {method === "airtel" && (
                <div className="p-4 bg-red-50">
                  <div className="flex rounded-lg border border-gray-300 overflow-hidden">
                    <div className="flex items-center gap-1.5 px-3 py-2 shrink-0 text-sm font-medium text-white" style={{ backgroundColor: "#1e2a4a" }}>
                      🇷🇼 +250
                    </div>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 9))}
                      placeholder="73X XXX XXX"
                      className="flex-1 px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Card */}
            <div
              onClick={() => setMethod("card")}
              className={`border-2 rounded-xl overflow-hidden cursor-pointer transition-colors ${method === "card" ? "border-blue-500" : "border-gray-200 hover:border-gray-300"}`}
            >
              <div className="px-4 py-2.5 flex items-center justify-between" style={{ backgroundColor: "#1e2a4a" }}>
                <span className="font-bold text-white text-sm">Card Payment</span>
                <span className="text-gray-300 text-xs tracking-widest">VISA  MC</span>
              </div>
              {method === "card" && (
                <div className="p-4 bg-blue-50 space-y-2">
                  <input
                    value={cardNum}
                    onChange={(e) => setCardNum(e.target.value)}
                    placeholder="Card number"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      placeholder="MM/YY"
                      className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none"
                    />
                    <input
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value)}
                      placeholder="CVV"
                      className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none"
                    />
                  </div>
                  <input
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    placeholder="Cardholder name"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none"
                  />
                  <p className="text-xs text-gray-400">🔒 Secured by Stripe</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-gray-100 rounded-xl p-4 mb-5">
          <p className="font-semibold text-gray-900 text-sm mb-3">Payment Summary</p>
          <div className="space-y-1.5 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">{isTenant ? "Monthly subscription" : "Registration fee"}</span>
              <span className="text-gray-800">RWF {amount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Processing fee</span>
              <span className="text-gray-800">RWF 0</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-gray-200 font-bold">
              <span className="text-gray-800">Total today</span>
              <span className={isTenant ? "text-green-600" : "text-purple-600"}>RWF {amount.toLocaleString()}</span>
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-2">
            {isTenant ? "Renews monthly — cancel anytime" : "One-time payment — never charged again"}
          </p>
        </div>

        {/* Submit */}
        <button
          onClick={handlePay}
          disabled={!canSubmit}
          className={`w-full py-3.5 rounded-xl font-bold text-base transition-colors ${
            canSubmit ? "bg-purple-600 text-white hover:bg-purple-700" : "bg-gray-200 text-gray-400 cursor-not-allowed"
          }`}
        >
          {isTenant ? "Activate My Account" : "Complete Registration"}
        </button>
        <p className="text-center text-xs text-gray-400 mt-3">🔒 Secure payment — 256-bit encryption</p>
        <div className="h-10" />
      </div>
    </div>
  );
}

export default function PaymentPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen">
        <div className="h-8 w-8 border-2 border-purple-600 border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <PaymentContent />
    </Suspense>
  );
}




