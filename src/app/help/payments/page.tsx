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
    q: "My MoMo payment was deducted but not confirmed",
    a: "This happens when the network times out after deduction. Wait 10 minutes — if not confirmed, contact MTN on 100 with your transaction ID. HausLink will also auto-verify within 30 minutes. If still unresolved, contact us on WhatsApp: +250 788 347 887.",
  },
  {
    q: "I approved the MoMo prompt but payment shows as failed",
    a: "Check your MoMo balance was sufficient including the transaction fee. If balance was enough, the payment may have timed out. Try again or use Airtel Money or card as an alternative.",
  },
  {
    q: "How do I get a payment receipt?",
    a: "Receipts are automatically sent to your email and WhatsApp after every successful payment. You can also download receipts from your Payments page in your dashboard.",
  },
  {
    q: "I was charged twice for the same payment",
    a: "Contact us immediately on WhatsApp +250 788 347 887 with both transaction IDs. We will refund the duplicate charge within 24 hours.",
  },
  {
    q: "Can I pay rent in advance?",
    a: "Yes. Go to Payments in your tenant dashboard and select the future month you want to pay. You can pay up to 3 months in advance.",
  },
  {
    q: "What payment methods does HausLink accept?",
    a: "MTN Mobile Money, Airtel Money, Visa and Mastercard. Bank transfers are available for landlords receiving rent.",
  },
];

export default function PaymentHelpPage() {
  const [open, setOpen] = useState<number | null>(null);
  const [search, setSearch] = useState("");

  const filtered = ISSUES.filter(
    (item) =>
      search.trim() === "" ||
      item.q.toLowerCase().includes(search.toLowerCase()) ||
      item.a.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />

      {/* Hero */}
      <section className="py-20 px-6 text-center" style={{ backgroundColor: "#1e2a4a" }}>
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-900/60 text-indigo-300 text-sm font-medium border border-indigo-700/50 mb-6">
            💳 Payment Help
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
            Solving Payment Issues
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed max-w-xl mx-auto">
            Everything you need to know about payments on HausLink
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

          {/* Search */}
          <div className="mb-10">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search payment help..."
              className="w-full px-5 py-3.5 text-sm text-black bg-white border border-gray-200 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>

          {/* Accordion */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Common Payment Issues</h2>

          {filtered.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <p className="text-lg mb-1">No results found</p>
              <p className="text-sm">Try a different search term or contact our support team below.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((item, i) => (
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
                      <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 rounded-xl p-4">
                        {item.a}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Contact support card */}
          <div className="mt-12 rounded-2xl p-8 text-center" style={{ backgroundColor: "#1e2a4a" }}>
            <h3 className="text-xl font-bold text-white mb-2">Still having payment issues?</h3>
            <p className="text-gray-400 text-sm mb-6">Our team is available Mon–Sat, 8 AM–8 PM (EAT)</p>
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
                href="mailto:finance@hauslink.com"
                className="px-5 py-2.5 bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded-xl text-sm transition-colors"
              >
                📧 finance@hauslink.com
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
