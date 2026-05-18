"use client";

import { useState } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6 py-20">
      <style>{`
        @keyframes wiggle {
          0%, 100% { transform: rotate(-8deg); }
          50% { transform: rotate(8deg); }
        }
        @keyframes spinCW {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spinCCW {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
      `}</style>

      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 mb-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hauslink-logo.png" alt="HausLink" className="h-10 w-auto object-contain" />
        <span className="text-lg font-bold text-gray-900">HausLink</span>
      </Link>

      {/* 500 backdrop + wrench icon */}
      <div className="relative flex items-center justify-center mb-8 select-none">
        <span className="text-[130px] sm:text-[160px] font-black text-gray-100 leading-none tracking-tight">
          500
        </span>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            {/* Gear top-right */}
            <span
              className="absolute -top-4 -right-6 text-3xl"
              style={{ display: "inline-block", animation: "spinCW 3s linear infinite" }}
            >
              ⚙️
            </span>
            {/* Gear bottom-left */}
            <span
              className="absolute -bottom-4 -left-6 text-2xl"
              style={{ display: "inline-block", animation: "spinCCW 2s linear infinite" }}
            >
              ⚙️
            </span>

            {/* Main amber circle */}
            <div
              className="h-24 w-24 rounded-full bg-amber-100 flex items-center justify-center"
              style={{ animation: "wiggle 2.5s ease-in-out infinite" }}
            >
              <span className="text-5xl">🔧</span>
            </div>
          </div>
        </div>
      </div>

      {/* Heading */}
      <div className="text-center max-w-md mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Something Went Wrong 🔧</h1>
        <p className="text-gray-500 mt-3 leading-relaxed">
          Our team has been notified and is working to fix this issue.
        </p>
        <p className="text-sm text-gray-400 mt-1">This is temporary — please try again.</p>
      </div>

      {/* Error details toggle */}
      <div className="w-full max-w-md mb-8">
        <button
          onClick={() => setShowDetails((v) => !v)}
          className="text-xs text-gray-400 hover:text-gray-600 transition-colors underline underline-offset-2"
        >
          {showDetails ? "Hide error details ↑" : "Show error details ↓"}
        </button>

        {showDetails && (
          <div className="mt-3 bg-gray-100 rounded-xl p-4 border border-gray-200 space-y-2">
            <p className="text-xs font-mono text-gray-700 break-all leading-relaxed">
              Error: {error.message || "An unexpected error occurred"}
            </p>
            {error.digest && (
              <p className="text-xs font-mono text-gray-400 break-all">
                Digest: {error.digest}
              </p>
            )}
            <p className="text-xs text-gray-400 italic pt-1 border-t border-gray-200">
              This information helps our team diagnose the issue.
            </p>
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md mb-10">
        <button
          onClick={reset}
          className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Try Again
        </button>
        <Link
          href="/"
          className="flex-1 flex items-center justify-center py-3 text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 rounded-lg transition-colors border border-gray-200 text-center"
        >
          Go to Homepage
        </Link>
      </div>

      {/* Support box */}
      <div className="w-full max-w-md bg-amber-50 border border-amber-200 rounded-xl p-5 space-y-3">
        <p className="text-sm font-bold text-amber-900 text-center">Still having issues?</p>

        <a
          href="mailto:support@hauslink.com"
          className="flex items-center justify-center gap-2 text-sm text-amber-800 hover:text-amber-900 transition-colors"
        >
          <span>📧</span>
          <span>support@hauslink.com</span>
        </a>

        <a
          href="https://wa.me/250788347887"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 text-sm text-amber-800 hover:text-amber-900 transition-colors"
        >
          <span>💬</span>
          <span>WhatsApp: +250 788 347 887</span>
        </a>

        <p className="text-xs text-amber-600 text-center">Our team is available 24/7</p>
      </div>
    </div>
  );
}




