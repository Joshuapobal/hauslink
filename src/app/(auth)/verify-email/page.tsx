"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const DEMO_EMAIL = "joshua@email.com";

// ─── Change Email Modal ───────────────────────────────────────────────────────

function ChangeEmailModal({ onClose }: { onClose: () => void }) {
  const [newEmail, setNewEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-bold text-gray-900">Update Email Address</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-4">
          <div className="bg-gray-50 rounded-lg px-4 py-3 text-sm text-gray-500">
            Current email:{" "}
            <span className="font-semibold text-gray-700">{DEMO_EMAIL}</span>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              New Email Address
            </label>
            <input
              type="email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder="Enter correct email"
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Confirm with your password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <div className="flex gap-3 pt-1">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 rounded-lg text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={onClose}
              className="flex-1 py-2.5 rounded-lg text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
            >
              Update Email
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function VerifyEmailPage() {
  const [countdown, setCountdown] = useState(60);
  const [showToast, setShowToast] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  function handleResend() {
    setShowToast(true);
    setCountdown(60);
    setTimeout(() => setShowToast(false), 3500);
  }

  return (
    <>
      {showModal && <ChangeEmailModal onClose={() => setShowModal(false)} />}

      {/* Success toast */}
      {showToast && (
        <div className="fixed top-4 right-4 z-50 bg-gray-900 text-white px-5 py-3.5 rounded-xl shadow-xl text-sm flex items-center gap-3 max-w-xs">
          <span>✅</span>
          <p className="font-medium">Verification email resent!</p>
        </div>
      )}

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

        {/* Animated envelope icon */}
        <div className="flex justify-center">
          <div className="h-20 w-20 rounded-full bg-purple-100 flex items-center justify-center animate-bounce">
            <svg
              className="h-10 w-10 text-purple-600"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
              />
            </svg>
          </div>
        </div>

        {/* Heading */}
        <div className="text-center space-y-3">
          <h1 className="text-2xl font-bold text-gray-900">Check Your Email 📧</h1>
          <p className="text-sm text-gray-500">We have sent a verification link to:</p>
          <p className="text-lg font-bold text-indigo-600">{DEMO_EMAIL}</p>
          <p className="text-sm text-gray-500 leading-relaxed">
            Click the link in the email to verify your account and get full access to HausLink.
          </p>
        </div>

        {/* Resend card */}
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-4">
          <p className="text-sm font-semibold text-gray-800">Didn&apos;t receive the email?</p>

          <ul className="space-y-2">
            {[
              "Check your spam or junk folder",
              `Make sure ${DEMO_EMAIL} is correct`,
              "Allow up to 2 minutes for delivery",
            ].map((tip) => (
              <li key={tip} className="flex items-start gap-2.5 text-sm text-gray-600">
                <span className="h-5 w-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                  ✓
                </span>
                {tip}
              </li>
            ))}
          </ul>

          <div className="pt-1">
            {countdown > 0 ? (
              <p className="text-sm text-gray-400">
                Resend in{" "}
                <span className="font-semibold text-gray-600">{countdown}s</span>
              </p>
            ) : (
              <button
                onClick={handleResend}
                className="text-sm font-semibold text-indigo-600 hover:text-indigo-500 transition-colors"
              >
                Resend verification email
              </button>
            )}
          </div>
        </div>

        {/* Wrong email */}
        <div className="text-center">
          <button
            onClick={() => setShowModal(true)}
            className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
          >
            Wrong email address?
          </button>
        </div>

        {/* Bottom links */}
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
    </>
  );
}




