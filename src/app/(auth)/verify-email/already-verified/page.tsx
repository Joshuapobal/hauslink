"use client";

import Link from "next/link";

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AlreadyVerifiedPage() {
  return (
    <div className="space-y-7">
      {/* Logo */}
      <div className="flex justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hauslink-logo.png"
          alt=""
          height={48}
          className="h-12 w-auto object-contain"
        />
      </div>

      {/* Info icon */}
      <div className="flex justify-center">
        <div className="h-20 w-20 rounded-full bg-blue-100 flex items-center justify-center">
          <svg
            className="h-10 w-10 text-blue-600"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
          </svg>
        </div>
      </div>

      {/* Heading */}
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold text-gray-900">Already Verified!</h1>
        <p className="text-sm text-gray-500 leading-relaxed">
          Great news — your email address has already been verified. Your account is fully active.
        </p>
      </div>

      {/* Verification date card */}
      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 space-y-3">
        <p className="text-sm font-semibold text-blue-900">Your Account Status</p>
        <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
          {[
            { label: "Email", value: "joshua@email.com" },
            { label: "Verified On", value: "15 May 2026" },
            { label: "Account Type", value: "Tenant" },
            { label: "Status", value: "Active 🟢" },
          ].map((row) => (
            <div key={row.label}>
              <p className="text-blue-500 font-medium">{row.label}</p>
              <p className="text-blue-900 font-semibold">{row.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* What to do */}
      <div className="space-y-3">
        <p className="text-sm font-semibold text-gray-800">Where would you like to go?</p>

        <Link
          href="/tenant"
          className="group flex items-center gap-4 p-4 rounded-xl hover:bg-opacity-90 transition-colors"
          style={{ backgroundColor: "#1e2a4a" }}
        >
          <span className="text-2xl">📊</span>
          <div className="flex-1">
            <p className="text-sm font-bold text-white">Go to Dashboard</p>
            <p className="text-xs text-gray-400 leading-relaxed">
              Manage your account and rental activity
            </p>
          </div>
          <span className="text-gray-400 text-sm font-semibold group-hover:text-white">→</span>
        </Link>

        <Link
          href="/properties"
          className="group flex items-center gap-4 p-4 rounded-xl bg-purple-600 hover:bg-purple-700 transition-colors"
        >
          <span className="text-2xl">🔍</span>
          <div className="flex-1">
            <p className="text-sm font-bold text-white">Browse Properties</p>
            <p className="text-xs text-purple-200 leading-relaxed">
              Find verified rental listings across Rwanda
            </p>
          </div>
          <span className="text-white text-sm font-semibold opacity-75 group-hover:opacity-100">→</span>
        </Link>
      </div>

      {/* Bottom link */}
      <div className="flex items-center justify-between pt-2 border-t border-gray-100">
        <Link href="/login" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
          ← Back to Login
        </Link>
        <Link
          href="/contact"
          className="text-sm font-medium text-indigo-600 hover:text-indigo-500 transition-colors"
        >
          Need help? Contact Support →
        </Link>
      </div>
    </div>
  );
}




