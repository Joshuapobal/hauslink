"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";

interface Props {
  email?: string;
}

export default function VerificationBanner({ email = "" }: Props) {
  const [dismissed, setDismissed] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [isVerified, setIsVerified] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check if email is verified
  useEffect(() => {
    async function checkVerification() {
      if (!email) {
        setIsLoading(false);
        return;
      }

      try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        
        if (user) {
          // Check if email is confirmed
          const emailConfirmed = user.email_confirmed_at !== null;
          setIsVerified(emailConfirmed);
        } else {
          setIsVerified(false);
        }
      } catch (error) {
        console.error("Error checking verification:", error);
        setIsVerified(false);
      } finally {
        setIsLoading(false);
      }
    }

    checkVerification();
  }, [email]);

  async function handleResend() {
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email: email,
      });

      if (error) {
        console.error("Resend error:", error);
        // Show error toast instead
        setToastVisible(true);
        setTimeout(() => setToastVisible(false), 3000);
      } else {
        setToastVisible(true);
        setTimeout(() => setToastVisible(false), 3000);
      }
    } catch (error) {
      console.error("Resend error:", error);
      setToastVisible(true);
      setTimeout(() => setToastVisible(false), 3000);
    }
  }

  // Don't show if dismissed or loading or verified
  if (dismissed || isLoading || isVerified) return null;

  // Don't show if no email
  if (!email || email === "your email") return null;

  return (
    <>
      {/* Toast Notification */}
      {toastVisible && (
        <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-top-2 fade-in duration-200">
          <div className="bg-gray-900 text-white px-5 py-3.5 rounded-xl shadow-xl text-sm flex items-center gap-3 max-w-xs">
            <span className="text-green-400">✅</span>
            <p>Verification email sent! Check your inbox.</p>
          </div>
        </div>
      )}

      {/* Banner */}
      <div className="bg-amber-50 border-b border-amber-200 px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-base shrink-0">⚠️</span>
            <div>
              <p className="text-sm font-semibold text-amber-900">
                Please verify your email address to access all features.
              </p>
              <p className="text-xs text-amber-700 mt-0.5">
                We sent a link to <span className="font-mono">{email}</span>
              </p>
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
              className="ml-1 p-1 text-amber-500 hover:text-amber-800 transition-colors rounded-lg hover:bg-amber-100"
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

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-in {
          animation: slideIn 0.2s ease-out;
        }
      `}</style>
    </>
  );
}