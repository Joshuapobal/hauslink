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

const STEPS = [
  {
    icon: "⭐",
    title: "Upgrade to Professional",
    body: "Pay RWF 5,000/month to unlock the ability to submit rental applications on HausLink.",
  },
  {
    icon: "🪪",
    title: "Upload Your National ID",
    body: "Go to Settings and upload your National ID for identity verification.",
    tip: "Verified tenants get 2× faster responses from landlords",
  },
  {
    icon: "🔍",
    title: "Find Your Property",
    body: "Browse available properties at hauslink.com/properties. Use filters to narrow by location, price, and room count.",
  },
  {
    icon: "📋",
    title: "Click Apply",
    body: "On the property detail page, click Apply for This Property to begin your application.",
  },
  {
    icon: "✏️",
    title: "Fill Your Application",
    body: "Complete your personal information and employment details. Write a strong personal message to the landlord explaining why you are a great tenant.",
  },
  {
    icon: "📊",
    title: "Track Your Application",
    body: "Go to My Applications in your dashboard to see real-time status updates. You will also receive email and WhatsApp notifications.",
  },
];

const TIPS = [
  { icon: "💬", text: "Write a personal message to the landlord — it dramatically increases your chances." },
  { icon: "🪪", text: "Upload a verified National ID to build landlord trust before they even meet you." },
  { icon: "⏰", text: "Apply early — properties on HausLink are often first come, first served." },
  { icon: "⚡", text: "Respond quickly to landlord messages — slow replies lose bookings." },
  { icon: "🏘️", text: "Apply to multiple properties at once to maximise your chances of finding the right home." },
];

const STATUSES = [
  {
    label: "Pending",
    color: "bg-gray-100 text-gray-600",
    dot: "bg-gray-400",
    desc: "Your application has been submitted and is waiting for the landlord to open it.",
  },
  {
    label: "Under Review",
    color: "bg-blue-100 text-blue-700",
    dot: "bg-blue-500",
    desc: "The landlord has viewed your application and is considering it.",
  },
  {
    label: "Approved",
    color: "bg-green-100 text-green-700",
    dot: "bg-green-500",
    desc: "Congratulations — the landlord has accepted your application. Check your messages to arrange next steps.",
  },
  {
    label: "Rejected",
    color: "bg-red-100 text-red-700",
    dot: "bg-red-500",
    desc: "The landlord has declined your application. Keep browsing — there are plenty more properties available.",
  },
  {
    label: "Withdrawn",
    color: "bg-yellow-100 text-yellow-700",
    dot: "bg-yellow-500",
    desc: "You cancelled this application. You can re-apply if the property is still available.",
  },
];

export default function ApplicationsPage() {
  const [openTip, setOpenTip] = useState<number | null>(null);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />

      {/* Hero */}
      <section className="py-20 px-6 text-center" style={{ backgroundColor: "#1e2a4a" }}>
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-900/60 text-indigo-300 text-sm font-medium border border-indigo-700/50 mb-6">
            📋 Application Guide
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
            How to Apply for a Property on HausLink
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed max-w-xl mx-auto">
            Follow these steps to submit a strong application and secure your next home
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

          {/* Steps */}
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Step-by-Step Application Guide</h2>

          <div className="space-y-5 mb-14">
            {STEPS.map((step, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 flex gap-5">
                <div className="shrink-0 flex flex-col items-center gap-2">
                  <div className="h-10 w-10 rounded-full bg-purple-600 text-white text-sm font-bold flex items-center justify-center">
                    {i + 1}
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className="w-0.5 flex-1 min-h-[24px] bg-purple-100" />
                  )}
                </div>
                <div className="pt-1.5 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">{step.icon}</span>
                    <h3 className="font-semibold text-gray-900">{step.title}</h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{step.body}</p>
                  {step.tip && (
                    <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 bg-amber-50 border border-amber-200 rounded-lg">
                      <span className="text-amber-500 text-xs">💡</span>
                      <span className="text-xs text-amber-700 font-medium">{step.tip}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Tips */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">💡 Tips for a Successful Application</h2>
          <div className="space-y-3 mb-14">
            {TIPS.map((tip, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
                <button
                  className="w-full flex items-center justify-between px-6 py-4 text-left gap-4"
                  onClick={() => setOpenTip(openTip === i ? null : i)}
                >
                  <span className="flex items-center gap-3">
                    <span className="text-xl">{tip.icon}</span>
                    <span className="text-sm font-semibold text-gray-900">{tip.text.split(" — ")[0]}</span>
                  </span>
                  <span className={`text-gray-400 shrink-0 text-lg transition-transform duration-200 ${openTip === i ? "rotate-180" : ""}`}>
                    ⌄
                  </span>
                </button>
                {openTip === i && (
                  <div className="px-6 pb-4">
                    <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 rounded-xl p-4">{tip.text}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Application statuses */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Understanding Application Statuses</h2>
          <div className="space-y-3 mb-12">
            {STATUSES.map((status) => (
              <div key={status.label} className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5 flex items-start gap-4">
                <span className={`mt-0.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold shrink-0 ${status.color}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                  {status.label}
                </span>
                <p className="text-sm text-gray-600 leading-relaxed">{status.desc}</p>
              </div>
            ))}
          </div>

          {/* Contact card */}
          <div className="rounded-2xl p-8 text-center" style={{ backgroundColor: "#1e2a4a" }}>
            <h3 className="text-xl font-bold text-white mb-2">Need help with your application?</h3>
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
