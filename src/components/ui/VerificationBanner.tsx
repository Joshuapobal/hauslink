"use client";

import Link from "next/link";
import { useState } from "react";

interface Props {
  email?: string;
}

export default function VerificationBanner({ email = "your email" }: Props) {
  const [dismissed, setDismissed] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);

  if (dismissed) return null;

  function handleResend() {
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 3000);
  }

  return (
    <>
      {toastVisible && (
        <div className="fixed top-4 right-4 z-50 bg-gray-900 text-white px-5 py-3.5 rounded-xl shadow-xl text-sm flex items-center gap-3 max-w-xs">
          <span>✅</span>
          <p>Verification email sent! Check your inbox.</p>
        </div>
      )}

      <div className="bg-amber-50 border-b border-amber-200 px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-base shrink-0">⚠️</span>
            <div>
              <p className="text-sm font-semibold text-amber-900">
                Please verify your email address to access all features.
              </p>
              <p className="text-xs text-amber-700 mt-0.5">We sent a link to {email}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleResend}
              className="px-3 py-1.5 text-xs font-semibold text-amber-800 bg-amber-200 hover:bg-amber-300 rounded-lg transition-colors"
            >
              Resend Email
            </button>
            <Link
              href="/verify-email"
              className="px-3 py-1.5 text-xs font-semibold text-white bg-amber-600 hover:bg-amber-700 rounded-lg transition-colors"
            >
              Verify Now →
            </Link>
            <button
              onClick={() => setDismissed(true)}
              className="ml-1 text-amber-500 hover:text-amber-800 transition-colors"
              aria-label="Dismiss"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
