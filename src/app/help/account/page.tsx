"use client";

import Link from "next/link";
import { useState } from "react";

function Navbar() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hauslink-logo.png" alt="" width={48} height={48} className="object-contain" />
          <div className="leading-tight">
            <p className="text-lg font-bold text-gray-900 leading-none">HausLink</p>
            <p className="text-[10px] font-medium text-gray-400 tracking-wider uppercase leading-none mt-0.5">
              Connect. Rent. Manage. All-in-One.
            </p>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-7">
          <a href="/#features" className="text-sm text-gray-600 hover:text-indigo-600 transition-colors font-medium">Features</a>
          <a href="/#testimonials" className="text-sm text-gray-600 hover:text-indigo-600 transition-colors font-medium">Testimonials</a>
          <Link href="/pricing" className="text-sm text-gray-600 hover:text-indigo-600 transition-colors font-medium">Pricing</Link>
          <a href="/#faq" className="text-sm text-gray-600 hover:text-indigo-600 transition-colors font-medium">FAQ</a>
          <Link href="/about" className="text-sm text-gray-600 hover:text-indigo-600 transition-colors font-medium">About</Link>
          <Link href="/contact" className="text-sm text-indigo-600 font-semibold">Contact</Link>
        </nav>
        <div className="flex items-center gap-3 shrink-0">
          <Link href="/login" className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors">Log in</Link>
          <Link href="/register" className="px-4 py-2 text-sm font-semibold text-white rounded-lg bg-indigo-500 hover:bg-indigo-600 transition-colors">
            Start Free Trial
          </Link>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 py-14 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/hauslink-logo.png" alt="" width={36} height={36} className="object-contain" />
            <span className="text-white font-bold text-lg">HausLink</span>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">
            The smart property management platform across Africa. Connecting landlords and tenants through technology.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold text-sm mb-4">Navigation</h4>
          <ul className="space-y-2 text-sm">
            {[
              { label: "Features", href: "/#features" },
              { label: "About", href: "/about" },
              { label: "Contact", href: "/contact" },
              { label: "Pricing", href: "/pricing" },
              { label: "Terms of Service", href: "/terms" },
              { label: "Privacy Policy", href: "/privacy" },
            ].map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="hover:text-white transition-colors">{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold text-sm mb-4">Support &amp; Contact</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="https://wa.me/250788347887" className="hover:text-white transition-colors">WhatsApp Support</a></li>
            <li><a href="mailto:support@hauslink.com" className="hover:text-white transition-colors">support@hauslink.com</a></li>
            <li><a href="tel:+250788347887" className="hover:text-white transition-colors">+250 788 347 887</a></li>
            <li>Kigali, Rwanda</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold text-sm mb-4">Language &amp; Social</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Language</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Facebook</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-gray-800 text-center text-xs text-gray-600">
        © {new Date().getFullYear()} HausLink. All rights reserved.
      </div>
    </footer>
  );
}

const ISSUES = [
  {
    q: "I forgot my password",
    a: "Go to /forgot-password and enter your registered email address. You will receive a password reset link within 2 minutes. The link expires in 30 minutes — if it expires, simply request a new one.",
    action: { label: "Reset Password", href: "/forgot-password" },
  },
  {
    q: "I cannot log in to my account",
    a: "Double-check your email and password are correct — passwords are case-sensitive. Try the Forgot Password flow if you are unsure of your password. If you see an 'account suspended' message, contact our support team immediately.",
    action: null,
  },
  {
    q: "I did not receive my verification email",
    a: "Check your spam or junk folder first. Add support@hauslink.com to your contacts to prevent future emails landing in spam. You can also request a new verification email from the /verify-email page.",
    action: { label: "Resend Verification", href: "/verify-email" },
  },
  {
    q: "How do I change my email address?",
    a: "Go to Settings → Profile Information. Update your email address and verify the new address using the confirmation link we send. Your old email stays active until the new one is confirmed.",
    action: null,
  },
  {
    q: "How do I delete my account?",
    a: "Go to Settings → Delete Account and follow the confirmation steps. Please note: account deletion is permanent and removes all your data including your property listings, payment history, and messages. This action cannot be undone.",
    action: null,
  },
  {
    q: "My account was suspended",
    a: "Account suspensions happen when our team identifies a violation of community standards or terms of service. Contact support@hauslink.com with your account email to request a review. We respond to suspension appeals within 24 hours.",
    action: { label: "Email Support", href: "mailto:support@hauslink.com" },
  },
];

const SECURITY_TIPS = [
  { icon: "🔐", title: "Use a strong password", body: "At least 12 characters with a mix of letters, numbers, and symbols. Never reuse passwords from other sites." },
  { icon: "📱", title: "Enable two-factor authentication", body: "Go to Settings → Security to enable 2FA. This adds an extra layer of protection even if your password is compromised." },
  { icon: "🤫", title: "Never share your login details", body: "HausLink staff will never ask for your password. If someone asks — report it to us immediately." },
  { icon: "🖥️", title: "Log out on shared devices", body: "Always log out from your HausLink account when using a shared, public, or borrowed device." },
];

export default function AccountHelpPage() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />

      {/* Hero */}
      <section className="py-20 px-6 text-center" style={{ backgroundColor: "#1e2a4a" }}>
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-900/60 text-indigo-300 text-sm font-medium border border-indigo-700/50 mb-6">
            🔒 Account Help
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
            Managing Your HausLink Account
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed max-w-xl mx-auto">
            Login issues, password resets, and account security — all covered here
          </p>
        </div>
      </section>

      {/* Content */}
      <main className="flex-1 py-14 px-6 bg-gray-50">
        <div className="max-w-3xl mx-auto">

          {/* Back link */}
          <Link href="/contact" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 transition-colors mb-8">
            ← Back to Contact
          </Link>

          {/* Common issues accordion */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Common Account Issues</h2>

          <div className="space-y-3 mb-14">
            {ISSUES.map((item, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
                <button
                  className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  <span className="text-sm font-semibold text-gray-900">{item.q}</span>
                  <span className={`text-gray-400 shrink-0 text-lg transition-transform duration-200 ${open === i ? "rotate-180" : ""}`}>
                    ⌄
                  </span>
                </button>
                {open === i && (
                  <div className="px-6 pb-5">
                    <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 rounded-xl p-4 mb-3">
                      {item.a}
                    </p>
                    {item.action && (
                      <Link
                        href={item.action.href}
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg transition-colors"
                      >
                        {item.action.label} →
                      </Link>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Account security section */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">🛡️ Account Security Tips</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
            {SECURITY_TIPS.map((tip, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{tip.icon}</span>
                  <h3 className="font-semibold text-gray-900 text-sm">{tip.title}</h3>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">{tip.body}</p>
              </div>
            ))}
          </div>

          {/* Contact card */}
          <div className="rounded-2xl p-8 text-center" style={{ backgroundColor: "#1e2a4a" }}>
            <h3 className="text-xl font-bold text-white mb-2">Still having account trouble?</h3>
            <p className="text-gray-400 text-sm mb-6">Our support team will help you regain access quickly</p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="https://wa.me/250788347887"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl text-sm transition-colors"
              >
                💬 WhatsApp: +250 788 347 887
              </a>
              <a
                href="mailto:support@hauslink.com"
                className="px-5 py-2.5 bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded-xl text-sm transition-colors"
              >
                📧 support@hauslink.com
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
