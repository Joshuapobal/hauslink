"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

// ─── Password strength ────────────────────────────────────────────────────────
function calcStrength(pw: string) {
  const checks = {
    "At least 8 characters": pw.length >= 8,
    "One uppercase letter (A-Z)": /[A-Z]/.test(pw),
    "One lowercase letter (a-z)": /[a-z]/.test(pw),
    "One number (0-9)": /[0-9]/.test(pw),
    "One special character (!@#$%^&*)": /[^A-Za-z0-9]/.test(pw),
  };
  const score = Object.values(checks).filter(Boolean).length;
  return { checks, score };
}

const STRENGTH_CONFIG = [
  { label: "", bar: "", text: "" },
  { label: "Weak", bar: "bg-red-500", text: "text-red-600" },
  { label: "Fair", bar: "bg-orange-400", text: "text-orange-600" },
  { label: "Good", bar: "bg-amber-400", text: "text-amber-600" },
  { label: "Strong", bar: "bg-green-500", text: "text-green-600" },
  { label: "Very Strong", bar: "bg-green-700", text: "text-green-700" },
];

// ─── Eye toggle button ────────────────────────────────────────────────────────
function Eye({ show, onToggle }: { show: boolean; onToggle: () => void }) {
  return (
    <button type="button" onClick={onToggle} className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors">
      {show ? (
        <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
        </svg>
      ) : (
        <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      )}
    </button>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ResetPasswordPage() {
  const [step, setStep] = useState<"form" | "success">("form");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  // Countdown: 24m 47s = 1487 seconds
  const [timeLeft, setTimeLeft] = useState(1487);

  useEffect(() => {
    if (step !== "form" || timeLeft <= 0) return;
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [step, timeLeft]);

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const timerStr = `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  const timerRed = timeLeft < 300; // under 5 minutes

  const { checks, score } = calcStrength(newPw);
  const cfg = STRENGTH_CONFIG[score] || STRENGTH_CONFIG[0];
  const passwordsMatch = newPw.length > 0 && confirmPw.length > 0 && newPw === confirmPw;
  const canSubmit = score === 5 && passwordsMatch;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("success");
    }, 1500);
  }

  // ── Success state ───────────────────────────────────────────────────────────
  if (step === "success") {
    return (
      <div className="space-y-6">
        {/* Logo */}
        <div className="flex justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hauslink-logo.png" alt="HausLink" className="h-12 w-auto object-contain" />
        </div>

        {/* Animated checkmark */}
        <div className="flex justify-center">
          <div className="h-20 w-20 rounded-full bg-green-100 flex items-center justify-center" style={{ animation: "popIn 0.4s ease-out" }}>
            <svg className="h-10 w-10 text-green-600" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <style>{`@keyframes popIn { 0% { transform: scale(0.5); opacity: 0; } 100% { transform: scale(1); opacity: 1; } }`}</style>
        </div>

        {/* Heading */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-green-700">Password Updated! 🎉</h1>
          <p className="text-sm text-gray-500 mt-2 leading-relaxed">
            Your password has been successfully changed. You can now log in with your new password.
          </p>
        </div>

        {/* Security notice */}
        <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 flex gap-3">
          <span className="text-blue-500 shrink-0 mt-0.5">🔒</span>
          <p className="text-sm text-blue-700 leading-relaxed">
            For your security, you have been logged out of all other devices. Please log in again on each device.
          </p>
        </div>

        {/* Go to login */}
        <Link
          href="/login"
          className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
        >
          <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
          </svg>
          Go to Login
        </Link>

        <p className="text-center text-xs text-gray-400">
          Didn&apos;t make this change?{" "}
          <Link href="/login" className="font-semibold text-red-500 hover:text-red-600 transition-colors">
            Contact HausLink Support →
          </Link>
        </p>
      </div>
    );
  }

  // ── Form state ───────────────────────────────────────────────────────────────
  return (
    <div className="space-y-6">
      {/* Back link + Logo */}
      <div>
        <Link href="/login" className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-500 transition-colors">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Login
        </Link>
      </div>

      <div className="flex justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hauslink-logo.png" alt="HausLink" className="h-12 w-auto object-contain" />
      </div>

      {/* Key icon */}
      <div className="flex justify-center">
        <div className="h-20 w-20 rounded-full bg-indigo-100 flex items-center justify-center">
          <svg className="h-10 w-10 text-indigo-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
          </svg>
        </div>
      </div>

      {/* Heading */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900">Create New Password</h1>
        <p className="text-sm text-gray-500 mt-2 leading-relaxed">
          Your new password must be different from your previous password.
        </p>
      </div>

      {/* Token info */}
      <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-green-600 text-sm">✅</span>
          <p className="text-xs font-semibold text-green-800">Reset link verified for: <span className="font-bold">joshua@email.com</span></p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-xs text-gray-500">Expires in:</p>
          <p className={`text-sm font-bold font-mono ${timerRed ? "text-red-600" : "text-gray-800"}`}>{timerStr}</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* New password */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
          <div className="relative">
            <input
              type={showNew ? "text" : "password"}
              value={newPw}
              onChange={(e) => setNewPw(e.target.value)}
              placeholder="Enter new password"
              className="w-full pl-4 pr-10 py-2.5 border border-gray-300 rounded-lg text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
            />
            <Eye show={showNew} onToggle={() => setShowNew((v) => !v)} />
          </div>

          {/* Strength bar */}
          {newPw && (
            <div className="mt-2 space-y-1.5">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${i <= score ? cfg.bar : "bg-gray-200"}`} />
                ))}
              </div>
              <p className={`text-xs font-semibold ${cfg.text}`}>{cfg.label}</p>
            </div>
          )}

          {/* Requirements checklist */}
          {newPw && (
            <div className="mt-3 space-y-1">
              {Object.entries(checks).map(([req, ok]) => (
                <p key={req} className={`text-xs flex items-center gap-1.5 transition-colors ${ok ? "text-green-600" : "text-gray-400"}`}>
                  {ok ? "✅" : "❌"} {req}
                </p>
              ))}
            </div>
          )}
        </div>

        {/* Confirm password */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
          <div className="relative">
            <input
              type={showConfirm ? "text" : "password"}
              value={confirmPw}
              onChange={(e) => setConfirmPw(e.target.value)}
              placeholder="Confirm your new password"
              className={`w-full pl-4 pr-10 py-2.5 border rounded-lg text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:border-transparent transition-colors ${
                confirmPw && !passwordsMatch
                  ? "border-red-400 focus:ring-red-400"
                  : confirmPw && passwordsMatch
                  ? "border-green-400 focus:ring-green-400"
                  : "border-gray-300 focus:ring-indigo-400"
              }`}
            />
            <Eye show={showConfirm} onToggle={() => setShowConfirm((v) => !v)} />
          </div>

          {/* Match indicator */}
          {confirmPw && (
            <p className={`text-xs font-semibold mt-1.5 ${passwordsMatch ? "text-green-600" : "text-red-500"}`}>
              {passwordsMatch ? "✅ Passwords match" : "❌ Passwords do not match"}
            </p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={!canSubmit || loading}
          className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold text-white transition-colors ${
            canSubmit && !loading
              ? "bg-indigo-600 hover:bg-indigo-700"
              : "bg-gray-300 cursor-not-allowed text-gray-500"
          }`}
        >
          {loading ? (
            <>
              <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Updating password...
            </>
          ) : (
            "Reset Password"
          )}
        </button>
      </form>
    </div>
  );
}




