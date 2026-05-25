/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import Link from "next/link";
import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

// ─── Change Email Modal ───────────────────────────────────────────────────────

function ChangeEmailModal({ 
  onClose, 
  currentEmail, 
  onEmailChanged 
}: { 
  onClose: () => void; 
  currentEmail: string;
  onEmailChanged: (newEmail: string) => void;
}) {
  const [newEmail, setNewEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleUpdateEmail = async () => {
    if (!newEmail) {
      setError("Please enter a new email address");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newEmail)) {
      setError("Please enter a valid email address");
      return;
    }

    if (!password) {
      setError("Please enter your password to confirm");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/user/email", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ newEmail, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        const errorCode = data.code;
        
        switch (errorCode) {
          case 'INVALID_PASSWORD':
            setError("Incorrect password. Please try again.");
            break;
          case 'EMAIL_TAKEN':
            setError("This email is already registered. Please use a different email.");
            break;
          case 'VALIDATION_ERROR':
            setError(data.error || "Please check your input.");
            break;
          default:
            setError(data.error || "Failed to update email. Please try again.");
        }
        return;
      }

      // Success
      onEmailChanged(newEmail);
      onClose();
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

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
            <span className="font-semibold text-gray-700">{currentEmail}</span>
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

          {error && (
            <div className="p-2.5 rounded-lg bg-red-50 border border-red-200">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <div className="flex gap-3 pt-1">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 rounded-lg text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleUpdateEmail}
              disabled={isLoading}
              className="flex-1 py-2.5 rounded-lg text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Updating...
                </>
              ) : (
                "Update Email"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main Page Content ─────────────────────────────────────────────────────

function VerifyEmailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [countdown, setCountdown] = useState(60);
  const [showToast, setShowToast] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Get email from URL params or localStorage
  useEffect(() => {
    const emailParam = searchParams.get('email');
    const verified = searchParams.get('verified');
    
    if (emailParam) {
      setEmail(emailParam);
    } else {
      // Try to get from localStorage (set during registration)
      const storedEmail = localStorage.getItem('pendingVerificationEmail');
      if (storedEmail) {
        setEmail(storedEmail);
      }
    }
    
    if (verified === 'true') {
      setSuccessMessage('Email verified successfully! Redirecting to login...');
      setTimeout(() => {
        router.push('/login?verified=true&email=' + encodeURIComponent(emailParam || ''));
      }, 3000);
    }
  }, [searchParams, router]);

  // Countdown timer
  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  async function handleResend() {
    setIsLoading(true);
    setError("");
    
    try {
      const response = await fetch("/api/auth/resend-verification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        const errorCode = data.code;
        
        switch (errorCode) {
          case 'EMAIL_NOT_FOUND':
            setError("No account found with this email address.");
            break;
          case 'ALREADY_VERIFIED':
            setError("This email is already verified. Please login.");
            setTimeout(() => router.push('/login'), 2000);
            break;
          case 'TOO_MANY_REQUESTS':
            setError("Too many requests. Please wait a few minutes.");
            break;
          default:
            setError(data.error || "Failed to resend verification email.");
        }
        return;
      }
      
      // Success
      setShowToast(true);
      setCountdown(60);
      setTimeout(() => setShowToast(false), 3500);
      
    } catch (err) {
      setError("Network error. Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  }

  function handleEmailChanged(newEmail: string) {
    setEmail(newEmail);
    localStorage.setItem('pendingVerificationEmail', newEmail);
    setSuccessMessage(`Verification email sent to ${newEmail}. Please check your inbox.`);
    setTimeout(() => setSuccessMessage(""), 5000);
  }

  return (
    <>
      {showModal && (
        <ChangeEmailModal 
          onClose={() => setShowModal(false)} 
          currentEmail={email || "your@email.com"}
          onEmailChanged={handleEmailChanged}
        />
      )}

      {/* Success toast */}
      {showToast && (
        <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-5 py-3.5 rounded-xl shadow-xl text-sm flex items-center gap-3 max-w-xs animate-in slide-in-from-top-2">
          <span>✅</span>
          <p className="font-medium">Verification email resent to {email}!</p>
        </div>
      )}

      {/* Error toast */}
      {error && (
        <div className="fixed top-4 right-4 z-50 bg-red-600 text-white px-5 py-3.5 rounded-xl shadow-xl text-sm flex items-center gap-3 max-w-xs">
          <span>❌</span>
          <p className="font-medium">{error}</p>
          <button onClick={() => setError("")} className="ml-2 text-white/80 hover:text-white">
            ×
          </button>
        </div>
      )}

      {/* Success message */}
      {successMessage && (
        <div className="fixed top-4 right-4 z-50 bg-blue-600 text-white px-5 py-3.5 rounded-xl shadow-xl text-sm flex items-center gap-3 max-w-xs">
          <span>ℹ️</span>
          <p className="font-medium">{successMessage}</p>
        </div>
      )}

      <div className="space-y-7">
        {/* Logo */}
        <div className="flex justify-center">
          <img
            src="/images/hauslink-logo.png"
            alt="HausLink"
            height={48}
            className="h-12 w-auto object-contain"
          />
        </div>

        {/* Animated envelope icon */}
        <div className="flex justify-center">
          <div className="h-20 w-20 rounded-full bg-indigo-100 flex items-center justify-center animate-bounce">
            <svg
              className="h-10 w-10 text-indigo-600"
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
          <p className="text-lg font-bold text-indigo-600">{email || "loading..."}</p>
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
              `Make sure ${email || "your email"} is correct`,
              "Allow up to 2 minutes for delivery",
              "Add noreply@hauslink.com to your contacts",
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
                disabled={isLoading}
                className="text-sm font-semibold text-indigo-600 hover:text-indigo-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isLoading ? (
                  <>
                    <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Sending...
                  </>
                ) : (
                  "Resend verification email"
                )}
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

// ─── Loading fallback ────────────────────────────────────────────────────────

function VerifyEmailLoading() {
  return (
    <div className="space-y-7">
      <div className="flex justify-center">
        <div className="h-12 w-12 bg-gray-200 rounded-full animate-pulse" />
      </div>
      <div className="flex justify-center">
        <div className="h-20 w-20 bg-gray-200 rounded-full animate-pulse" />
      </div>
      <div className="text-center space-y-3">
        <div className="h-8 w-48 bg-gray-200 rounded mx-auto animate-pulse" />
        <div className="h-4 w-64 bg-gray-200 rounded mx-auto animate-pulse" />
        <div className="h-6 w-48 bg-gray-200 rounded mx-auto animate-pulse" />
      </div>
    </div>
  );
}

// ─── Main Export ─────────────────────────────────────────────────────────────

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<VerifyEmailLoading />}>
      <VerifyEmailContent />
    </Suspense>
  );
}