"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);

  // Countdown timer — only active on step 2
  useEffect(() => {
    if (step !== 2) return;
    if (countdown <= 0) { setCanResend(true); return; }
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [step, countdown]);

  function validateEmail(val: string) {
    if (!val) return "Email is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return "Please enter a valid email address";
    return "";
  }

  function handleBlur() {
    setEmailError(validateEmail(email));
  }

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const err = validateEmail(email);
    if (err) { setEmailError(err); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(2);
      setCountdown(60);
      setCanResend(false);
    }, 1500);
  }

  function handleResend() {
    setResendLoading(true);
    setTimeout(() => {
      setResendLoading(false);
      setCountdown(60);
      setCanResend(false);
    }, 1500);
  }

  // ── Step 1 ──────────────────────────────────────────────────────────────────
  if (step === 1) {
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

        {/* Icon */}
        <div className="flex justify-center">
          <div className="h-20 w-20 rounded-full bg-indigo-100 flex items-center justify-center">
            <svg className="h-10 w-10 text-indigo-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
            </svg>
          </div>
        </div>

        {/* Heading */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Forgot your password?</h1>
          <p className="text-sm text-gray-500 mt-2 leading-relaxed">
            No worries! Enter your email address and we will send you a reset link.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSend} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-3 flex items-center text-gray-400 pointer-events-none">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); if (emailError) setEmailError(""); }}
                onBlur={handleBlur}
                placeholder="Enter your registered email"
                className={`w-full pl-9 pr-4 py-2.5 border rounded-lg text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-colors ${emailError ? "border-red-400 focus:ring-red-400" : "border-gray-300"}`}
              />
            </div>
            {emailError && <p className="text-xs text-red-500 mt-1">{emailError}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold text-white transition-colors ${loading ? "bg-indigo-400 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-700"}`}
          >
            {loading ? (
              <>
                <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Sending...
              </>
            ) : (
              "Send Reset Link"
            )}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500">
          Remember your password?{" "}
          <Link href="/login" className="font-semibold text-indigo-600 hover:text-indigo-500">
            Log in →
          </Link>
        </p>
      </div>
    );
  }

  // ── Step 2 — Email sent ─────────────────────────────────────────────────────
  return (
    <div className="space-y-6">
      {/* Logo */}
      <div className="flex justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hauslink-logo.png" alt="HausLink" className="h-12 w-auto object-contain" />
      </div>

      {/* Animated envelope icon */}
      <div className="flex justify-center">
        <div className="h-20 w-20 rounded-full bg-green-100 flex items-center justify-center animate-bounce">
          <svg className="h-10 w-10 text-green-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
          </svg>
        </div>
      </div>

      {/* Heading */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900">Check your email! 📧</h1>
        <p className="text-sm text-gray-500 mt-2">We have sent a password reset link to:</p>
        <p className="text-base font-bold text-indigo-600 mt-1">{email}</p>
        <p className="text-xs text-gray-400 mt-1.5">The link will expire in 30 minutes.</p>
      </div>

      {/* Info tip */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 flex gap-3">
        <span className="text-blue-500 shrink-0 mt-0.5">📬</span>
        <p className="text-sm text-blue-700 leading-relaxed">
          <span className="font-semibold">Tip:</span> Check your spam or junk folder if you do not see the email within a few minutes.
        </p>
      </div>

      {/* Open email app button */}
      <a
        href="mailto:"
        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
      >
        <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        Open Email App
      </a>

      {/* Resend + countdown */}
      <div className="text-center space-y-2">
        {canResend ? (
          <button
            onClick={handleResend}
            disabled={resendLoading}
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-500 transition-colors disabled:opacity-50"
          >
            {resendLoading ? "Sending..." : "Resend email →"}
          </button>
        ) : (
          <p className="text-sm text-gray-400">
            Didn&apos;t receive it?{" "}
            <span className="font-semibold text-gray-600">Resend in {countdown}s</span>
          </p>
        )}

        <div>
          <button
            onClick={() => { setStep(1); setEmailError(""); }}
            className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
          >
            Try a different email →
          </button>
        </div>

        <div>
          <Link href="/login" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
            Back to Login →
          </Link>
        </div>
      </div>
    </div>
  );
}




