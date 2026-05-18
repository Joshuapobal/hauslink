"use client";

import Link from "next/link";
import { useState } from "react";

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
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-4">
          <div className="bg-gray-50 rounded-lg px-4 py-3 text-sm text-gray-500">
            Current email:{" "}
            <span className="font-semibold text-gray-700">joshua@email.com</span>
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

export default function VerifyEmailExpiredPage() {
  const [showModal, setShowModal] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);

  function handleSendNew() {
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setSent(true);
    }, 1500);
  }

  return (
    <>
      {showModal && <ChangeEmailModal onClose={() => setShowModal(false)} />}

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

        {/* Clock icon */}
        <div className="flex justify-center">
          <div className="h-20 w-20 rounded-full bg-amber-100 flex items-center justify-center">
            <svg
              className="h-10 w-10 text-amber-500"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>

        {/* Heading */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-gray-900">Verification Link Expired</h1>
          <p className="text-sm text-gray-500 leading-relaxed">
            Your email verification link has expired. Verification links are valid for{" "}
            <span className="font-semibold text-gray-700">30 minutes</span> for your security.
          </p>
        </div>

        {/* Explanation card */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 space-y-3">
          <p className="text-sm font-semibold text-amber-900">Why do links expire?</p>
          <div className="space-y-2">
            {[
              { icon: "🔒", text: "Expired links prevent unauthorized access to your account" },
              { icon: "🛡️", text: "Even if intercepted, the link becomes useless after 30 minutes" },
              { icon: "🔄", text: "Request a new link anytime — it only takes seconds" },
            ].map((item) => (
              <div key={item.text} className="flex items-start gap-2.5 text-sm text-amber-800">
                <span className="shrink-0">{item.icon}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action cards */}
        <div className="space-y-3">
          {sent ? (
            <div className="flex items-center gap-3 p-4 rounded-xl bg-green-50 border border-green-200">
              <span className="text-2xl">✅</span>
              <div>
                <p className="text-sm font-bold text-green-800">New link sent!</p>
                <p className="text-xs text-green-600">Check your inbox at joshua@email.com</p>
              </div>
            </div>
          ) : (
            <button
              onClick={handleSendNew}
              disabled={isSending}
              className="w-full flex items-center gap-4 p-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed text-left"
            >
              <span className="text-2xl">{isSending ? "⏳" : "📧"}</span>
              <div className="flex-1">
                <p className="text-sm font-bold text-white">
                  {isSending ? "Sending new link…" : "Send a New Verification Link"}
                </p>
                <p className="text-xs text-indigo-200 leading-relaxed">
                  We&apos;ll send a fresh link to joshua@email.com
                </p>
              </div>
              {!isSending && (
                <span className="text-white text-sm font-semibold opacity-75">→</span>
              )}
            </button>
          )}

          <button
            onClick={() => setShowModal(true)}
            className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors border border-gray-200 text-left"
            style={{ backgroundColor: "#1e2a4a" }}
          >
            <span className="text-2xl">✏️</span>
            <div className="flex-1">
              <p className="text-sm font-bold text-white">Use a Different Email</p>
              <p className="text-xs text-gray-400 leading-relaxed">
                Update your email address and receive a new link
              </p>
            </div>
            <span className="text-gray-400 text-sm font-semibold">→</span>
          </button>
        </div>

        {/* WhatsApp support */}
        <div className="text-center">
          <p className="text-xs text-gray-400 mb-2">Still having trouble?</p>
          <a
            href="https://wa.me/250788347887"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-green-600 hover:text-green-500 transition-colors"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.556 4.116 1.527 5.845L.057 23.535a.563.563 0 00.687.687l5.69-1.47A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.6a9.558 9.558 0 01-4.962-1.383l-.356-.212-3.69.952.977-3.578-.232-.368A9.541 9.541 0 012.4 12C2.4 6.698 6.698 2.4 12 2.4S21.6 6.698 21.6 12 17.302 21.6 12 21.6z" />
            </svg>
            Chat with Support on WhatsApp
          </a>
        </div>

        {/* Bottom links */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <Link href="/login" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
            ← Back to Login
          </Link>
          <Link href="/register" className="text-sm font-medium text-indigo-600 hover:text-indigo-500 transition-colors">
            Create new account →
          </Link>
        </div>
      </div>
    </>
  );
}




