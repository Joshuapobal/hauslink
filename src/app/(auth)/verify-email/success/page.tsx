"use client";

import Link from "next/link";

// ─── Confetti ─────────────────────────────────────────────────────────────────

const CONFETTI = Array.from({ length: 40 }, (_, i) => ({
  color: [
    "bg-purple-500",
    "bg-green-500",
    "bg-amber-400",
    "bg-blue-500",
    "bg-pink-400",
    "bg-indigo-400",
  ][i % 6],
  left: `${((i * 100) / 40).toFixed(1)}%`,
  delay: `${(i * 0.07).toFixed(2)}s`,
  dur: `${(0.9 + (i % 8) * 0.12).toFixed(2)}s`,
}));

function Confetti() {
  return (
    <div className="fixed inset-x-0 top-0 pointer-events-none overflow-hidden h-screen z-10">
      <style>{`
        @keyframes confettiFall {
          0%   { transform: translateY(-30px) rotate(0deg) scale(1); opacity: 1; }
          70%  { opacity: 0.9; }
          100% { transform: translateY(100vh) rotate(540deg) scale(0.4); opacity: 0; }
        }
      `}</style>
      {CONFETTI.map((p, i) => (
        <span
          key={i}
          className={`absolute top-0 h-2.5 w-2.5 rounded-sm ${p.color}`}
          style={{
            left: p.left,
            animation: `confettiFall ${p.dur} ease-in ${p.delay} both`,
          }}
        />
      ))}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function VerifyEmailSuccessPage() {
  return (
    <>
      <Confetti />

      <div className="space-y-6 relative z-20">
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

        {/* Checkmark */}
        <div className="flex justify-center">
          <div className="h-20 w-20 rounded-full bg-green-100 flex items-center justify-center">
            <svg
              className="h-10 w-10 text-green-600"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        {/* Heading */}
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-bold text-green-700">Email Verified! 🎉</h1>
          <p className="text-lg font-semibold" style={{ color: "#1e2a4a" }}>
            Welcome to HausLink, Joshua!
          </p>
          <p className="text-sm text-gray-500 leading-relaxed">
            Your account has been successfully verified. You now have full access to the
            platform.
          </p>
        </div>

        {/* Account summary card */}
        <div className="border border-green-200 rounded-2xl p-5 bg-green-50 space-y-3">
          <p className="font-semibold text-gray-900 text-sm">Your Account is Ready ✅</p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
            {[
              { label: "Name", value: "Joshua Heri" },
              { label: "Email", value: "joshua@email.com ✅" },
              { label: "Account Type", value: "Tenant" },
              { label: "Member Since", value: "15 May 2026" },
              { label: "Account Status", value: "Active 🟢" },
            ].map((row) => (
              <div key={row.label}>
                <p className="text-gray-400 font-medium">{row.label}</p>
                <p className="text-gray-800 font-semibold">{row.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Next step */}
        <div className="space-y-3">
          <Link
            href="/onboarding/payment?role=tenant"
            className="flex items-center justify-center gap-3 w-full py-4 rounded-xl bg-purple-600 hover:bg-purple-700 transition-colors font-bold text-white text-base"
          >
            Activate Your Account →
          </Link>
          <p className="text-center text-xs text-gray-500">
            Pay RWF 5,000/month to unlock full platform access
          </p>
          <p className="text-center text-xs text-gray-400">Takes less than 2 minutes</p>
        </div>
      </div>
    </>
  );
}




