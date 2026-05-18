"use client";

import { useState } from "react";
import Link from "next/link";

export default function ExpiredLinkPage() {
  const [requestLoading, setRequestLoading] = useState(false);
  const [requested, setRequested] = useState(false);

  function handleRequestNew() {
    setRequestLoading(true);
    setTimeout(() => {
      setRequestLoading(false);
      setRequested(true);
    }, 1500);
  }

  if (requested) {
    return (
      <div className="space-y-6">
        {/* Logo */}
        <div className="flex justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hauslink-logo.png" alt="HausLink" className="h-12 w-auto object-contain" />
        </div>

        {/* Animated checkmark */}
        <div className="flex justify-center">
          <div
            className="h-20 w-20 rounded-full bg-green-100 flex items-center justify-center"
            style={{ animation: "popIn 0.4s ease-out" }}
          >
            <svg className="h-10 w-10 text-green-600" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <style>{`@keyframes popIn { 0% { transform: scale(0.5); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }`}</style>
        </div>

        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">New link sent!</h1>
          <p className="text-sm text-gray-500 mt-2 leading-relaxed">
            A fresh reset link has been sent to your email address. Please check your inbox — it expires in 30 minutes.
          </p>
        </div>

        <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 flex gap-3">
          <span className="text-blue-500 shrink-0 mt-0.5">📬</span>
          <p className="text-sm text-blue-700 leading-relaxed">
            <span className="font-semibold">Tip:</span> Check your spam or junk folder if you don&apos;t see it within a few minutes.
          </p>
        </div>

        <Link
          href="/login"
          className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
        >
          Back to Login
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Logo */}
      <div className="flex justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hauslink-logo.png" alt="HausLink" className="h-12 w-auto object-contain" />
      </div>

      {/* Red X icon */}
      <div className="flex justify-center">
        <div className="h-20 w-20 rounded-full bg-red-100 flex items-center justify-center">
          <svg className="h-10 w-10 text-red-500" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
      </div>

      {/* Heading */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-red-600">Link Expired ⏰</h1>
        <p className="text-sm text-gray-500 mt-2 leading-relaxed">
          This password reset link has expired or has already been used. Reset links are only valid for 30 minutes.
        </p>
      </div>

      {/* Option card 1 — Request new link */}
      <div className="border-2 border-indigo-400 rounded-xl p-5 space-y-3 bg-white">
        <div className="flex items-start gap-3">
          <span className="text-2xl shrink-0">🔄</span>
          <div>
            <p className="text-sm font-bold text-gray-900">Request a new reset link</p>
            <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
              We&apos;ll send a fresh link to your registered email address. It will be valid for 30 minutes.
            </p>
          </div>
        </div>
        <button
          onClick={handleRequestNew}
          disabled={requestLoading}
          className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold text-white transition-colors ${
            requestLoading ? "bg-indigo-400 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-700"
          }`}
        >
          {requestLoading ? (
            <>
              <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Sending...
            </>
          ) : (
            "Send New Link"
          )}
        </button>
      </div>

      {/* Option card 2 — Contact support */}
      <div className="border border-gray-200 rounded-xl p-5 space-y-3 bg-white">
        <div className="flex items-start gap-3">
          <span className="text-2xl shrink-0">💬</span>
          <div>
            <p className="text-sm font-bold text-gray-900">Need help? Contact support</p>
            <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
              Our support team is available 24/7 to help you regain access to your account.
            </p>
          </div>
        </div>
        <a
          href="mailto:support@hauslink.rw"
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors border border-gray-200"
        >
          <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          Contact Support
        </a>
      </div>

      {/* Back to login */}
      <div className="text-center">
        <Link href="/login" className="text-sm font-semibold text-indigo-600 hover:text-indigo-500 transition-colors">
          Back to Login →
        </Link>
      </div>
    </div>
  );
}




