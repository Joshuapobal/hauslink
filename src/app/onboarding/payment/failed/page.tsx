"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

function FailedContent() {
  const params = useSearchParams();
  const role = params.get("role") ?? "tenant";

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-10 px-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hauslink-logo.png" alt="" className="h-12 w-auto object-contain" />
        </div>

        {/* Red X */}
        <div className="flex justify-center mb-5">
          <div className="h-20 w-20 rounded-full bg-red-100 flex items-center justify-center">
            <svg className="h-10 w-10 text-red-600" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
        </div>

        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-red-600 mb-2">Payment Failed ❌</h1>
          <p className="text-gray-500 text-sm">We could not process your payment. No money has been charged.</p>
        </div>

        {/* Reasons */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
          <p className="text-sm font-semibold text-red-800 mb-2">Possible reasons:</p>
          <ul className="space-y-1.5 text-sm text-red-700">
            <li className="flex items-start gap-2"><span className="shrink-0">•</span>Insufficient MoMo balance</li>
            <li className="flex items-start gap-2"><span className="shrink-0">•</span>Payment prompt not approved within 2 minutes</li>
            <li className="flex items-start gap-2"><span className="shrink-0">•</span>Card declined by your bank</li>
            <li className="flex items-start gap-2"><span className="shrink-0">•</span>Network timeout</li>
          </ul>
        </div>

        {/* Options */}
        <div className="space-y-3">
          {/* Try Again */}
          <div className="bg-white rounded-xl border-2 border-purple-600 p-5">
            <p className="text-lg mb-1">🔄</p>
            <p className="font-bold text-gray-900 mb-1">Try Again</p>
            <p className="text-sm text-gray-500 mb-4">Use the same or a different payment method</p>
            <Link
              href={`/onboarding/payment?role=${role}`}
              className="block w-full text-center py-2.5 rounded-lg bg-purple-600 text-white font-semibold text-sm hover:bg-purple-700 transition-colors"
            >
              Try Again
            </Link>
          </div>

          {/* Get Help */}
          <div className="bg-white rounded-xl border-2 border-gray-200 p-5">
            <p className="text-lg mb-1">💬</p>
            <p className="font-bold text-gray-900 mb-1">Get Help</p>
            <p className="text-sm text-gray-500 mb-1">Contact our support team</p>
            <p className="text-sm font-semibold text-green-700 mb-4">WhatsApp: +250 788 347 887</p>
            <a
              href="https://wa.me/250788347887"
              target="_blank"
              rel="noreferrer"
              className="block w-full text-center py-2.5 rounded-lg border border-gray-300 text-gray-700 font-semibold text-sm hover:bg-gray-50 transition-colors"
            >
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PaymentFailedPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="h-8 w-8 border-2 border-red-500 border-t-transparent rounded-full animate-spin" /></div>}>
      <FailedContent />
    </Suspense>
  );
}




