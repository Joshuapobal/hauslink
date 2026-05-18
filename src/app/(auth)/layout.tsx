"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// ─── Shared check bullet ─────────────────────────────────────────────────────
function CheckBullet({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: "#22c55e" }}>
        <svg className="h-3 w-3 text-white" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </span>
      <span className="text-gray-300 text-sm leading-relaxed">{text}</span>
    </li>
  );
}

// ─── Shared right panel wrapper ───────────────────────────────────────────────
function RightPanel({ children }: { children: React.ReactNode }) {
  return (
    <div className="hidden lg:flex flex-col w-[46%] px-14 py-16 text-white" style={{ backgroundColor: "#1e2a4a" }}>
      <Link href="/" className="flex items-center gap-3 shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hauslink-logo.png" alt="" width={40} height={40} className="object-contain" />
        <span className="text-xl font-bold">HausLink</span>
      </Link>
      <div className="flex-1 flex flex-col justify-center">{children}</div>
    </div>
  );
}

// ─── Default panel (login / register) ────────────────────────────────────────
function DefaultPanel() {
  const BULLETS = [
    "Verified property listings across Africa",
    "Secure rent payments and receipts",
    "Real-time maintenance tracking",
  ];
  const STATS = [
    { value: "1,200+", label: "Properties" },
    { value: "500+", label: "Tenants" },
    { value: "4.9★", label: "Rating" },
  ];
  return (
    <div className="hidden lg:flex flex-col justify-between w-[46%] px-14 py-16 text-white" style={{ backgroundColor: "#1e2a4a" }}>
      <Link href="/" className="flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hauslink-logo.png" alt="" width={40} height={40} className="object-contain" />
        <span className="text-xl font-bold">HausLink</span>
      </Link>
      <div className="space-y-10">
        <blockquote className="text-2xl font-semibold leading-snug text-white">
          &ldquo;Join thousands of landlords and tenants managing properties smarter with HausLink&rdquo;
        </blockquote>
        <ul className="space-y-4">
          {BULLETS.map((b) => <CheckBullet key={b} text={b} />)}
        </ul>
      </div>
      <div className="flex gap-8 border-t border-white/10 pt-8">
        {STATS.map((s) => (
          <div key={s.label}>
            <p className="text-2xl font-bold" style={{ color: "#22c55e" }}>{s.value}</p>
            <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Forgot password panel ────────────────────────────────────────────────────
function ForgotPanel() {
  return (
    <RightPanel>
      <div className="space-y-10">
        {/* Shield icon */}
        <div className="flex justify-center">
          <div className="h-24 w-24 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(99,102,241,0.15)" }}>
            <svg className="h-12 w-12 text-indigo-300" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Your account is safe with HausLink</h2>
          <p className="text-gray-400 text-sm">We take security seriously so you can reset with confidence.</p>
        </div>

        <ul className="space-y-4">
          {[
            "Reset link expires in 30 minutes for your security",
            "We never store your password in plain text",
            "All data is encrypted with SSL/TLS security",
          ].map((b) => <CheckBullet key={b} text={b} />)}
        </ul>

        {/* Security badge */}
        <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3">
          <svg className="h-5 w-5 text-green-400 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
          </svg>
          <div>
            <p className="text-xs font-bold text-white">HausLink Security</p>
            <p className="text-xs text-gray-400">256-bit SSL encrypted</p>
          </div>
        </div>
      </div>
    </RightPanel>
  );
}

// ─── Reset password panel ─────────────────────────────────────────────────────
function ResetPanel() {
  return (
    <RightPanel>
      <div className="space-y-10">
        {/* Shield with check */}
        <div className="flex justify-center">
          <div className="h-24 w-24 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(34,197,94,0.15)" }}>
            <svg className="h-12 w-12 text-green-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Password security tips</h2>
          <p className="text-gray-400 text-sm">Follow these best practices to keep your account secure.</p>
        </div>

        <ul className="space-y-4">
          {[
            "Use a unique password for HausLink",
            "Mix letters, numbers and symbols",
            "Never share your password with anyone",
            "Enable two-factor authentication",
            "Change your password every 6 months",
          ].map((b) => <CheckBullet key={b} text={b} />)}
        </ul>

        <Link href="/landlord/settings" className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-300 hover:text-white transition-colors">
          Enable 2FA in Settings →
        </Link>
      </div>
    </RightPanel>
  );
}

// ─── Verify email waiting panel ───────────────────────────────────────────────
function VerifyEmailPanel() {
  return (
    <RightPanel>
      <div className="space-y-10">
        <div className="flex justify-center">
          <div className="h-24 w-24 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(99,102,241,0.15)" }}>
            <svg className="h-12 w-12 text-indigo-300" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
            </svg>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white mb-2">One last step…</h2>
          <p className="text-gray-400 text-sm">Verifying your email keeps your account safe and ensures you get important notifications.</p>
        </div>

        <ul className="space-y-4">
          {[
            "Your data is encrypted end-to-end",
            "We never share your email with third parties",
            "Instant notifications for payments and maintenance",
          ].map((b) => <CheckBullet key={b} text={b} />)}
        </ul>

        <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3">
          <svg className="h-5 w-5 text-green-400 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
          </svg>
          <div>
            <p className="text-xs font-bold text-white">HausLink Security</p>
            <p className="text-xs text-gray-400">256-bit SSL encrypted</p>
          </div>
        </div>
      </div>
    </RightPanel>
  );
}

// ─── Verify success panel ─────────────────────────────────────────────────────
function VerifySuccessPanel() {
  return (
    <RightPanel>
      <div className="space-y-10">
        <div className="flex justify-center">
          <div className="h-24 w-24 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(34,197,94,0.15)" }}>
            <svg className="h-12 w-12 text-green-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Welcome to HausLink!</h2>
          <p className="text-gray-400 text-sm">Your account is now fully verified. Here&apos;s what you can do next.</p>
        </div>

        <ul className="space-y-4">
          {[
            "Browse 1,200+ verified rental listings",
            "Apply for properties with one click",
            "Pay rent securely via Mobile Money or card",
            "Track maintenance requests in real time",
          ].map((b) => <CheckBullet key={b} text={b} />)}
        </ul>

        <div className="flex gap-8 border-t border-white/10 pt-8">
          {[
            { value: "1,200+", label: "Properties" },
            { value: "4.9★", label: "Rating" },
            { value: "500+", label: "Tenants" },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-2xl font-bold" style={{ color: "#22c55e" }}>{s.value}</p>
              <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </RightPanel>
  );
}

// ─── Already verified panel ───────────────────────────────────────────────────
function AlreadyVerifiedPanel() {
  return (
    <RightPanel>
      <div className="space-y-10">
        <div className="flex justify-center">
          <div className="h-24 w-24 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(59,130,246,0.15)" }}>
            <svg className="h-12 w-12 text-blue-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Your account is active</h2>
          <p className="text-gray-400 text-sm">You verified your email and have full access to all HausLink features.</p>
        </div>

        <ul className="space-y-4">
          {[
            "Verified listings only — no scams",
            "Secure online payments via MTN and Airtel",
            "24/7 customer support via WhatsApp",
          ].map((b) => <CheckBullet key={b} text={b} />)}
        </ul>
      </div>
    </RightPanel>
  );
}

// ─── Expired link panel ───────────────────────────────────────────────────────
function ExpiredPanel() {
  return (
    <RightPanel>
      <div className="space-y-10">
        {/* Clock icon */}
        <div className="flex justify-center">
          <div className="h-24 w-24 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(251,191,36,0.15)" }}>
            <svg className="h-12 w-12 text-amber-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Why do links expire?</h2>
          <p className="text-gray-400 text-sm">Expiring links is an industry best-practice to keep you safe.</p>
        </div>

        <div className="space-y-4">
          {[
            { icon: "🔒", title: "Security", desc: "Expired links prevent unauthorized access to your account." },
            { icon: "🛡️", title: "Protection", desc: "Even if intercepted, the link becomes useless after 30 minutes." },
            { icon: "🔄", title: "Fresh start", desc: "Request a new link anytime you need it — it only takes seconds." },
          ].map((card) => (
            <div key={card.title} className="bg-white/5 border border-white/10 rounded-xl px-4 py-3">
              <p className="text-sm font-bold text-white">{card.icon} {card.title}</p>
              <p className="text-xs text-gray-400 mt-0.5">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </RightPanel>
  );
}

// ─── Layout ───────────────────────────────────────────────────────────────────
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  let rightPanel: React.ReactNode;
  if (pathname?.includes("verify-email/success")) {
    rightPanel = <VerifySuccessPanel />;
  } else if (pathname?.includes("verify-email/already-verified")) {
    rightPanel = <AlreadyVerifiedPanel />;
  } else if (pathname?.includes("verify-email/expired")) {
    rightPanel = <ExpiredPanel />;
  } else if (pathname?.includes("verify-email")) {
    rightPanel = <VerifyEmailPanel />;
  } else if (pathname?.includes("forgot-password")) {
    rightPanel = <ForgotPanel />;
  } else if (pathname?.includes("reset-password")) {
    rightPanel = <ResetPanel />;
  } else {
    rightPanel = <DefaultPanel />;
  }

  return (
    <div className="min-h-screen flex">
      {/* Left: form panel */}
      <div className="flex-1 flex items-center justify-center bg-white px-6 py-12 overflow-y-auto">
        <div className="w-full max-w-md">{children}</div>
      </div>
      {/* Right: dynamic panel */}
      {rightPanel}
    </div>
  );
}




