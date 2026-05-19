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
    icon: "👤",
    title: "Create Your Landlord Account",
    body: "Register and pay the RWF 10,000 one-time registration fee. Wait for admin approval — typically under 24 hours.",
  },
  {
    icon: "🏠",
    title: "Go to My Properties",
    body: "Click My Properties in your dashboard sidebar, then click Add New Property in the top right corner.",
  },
  {
    icon: "📝",
    title: "Fill in Property Details",
    body: "Add title, description, property type, price, bedrooms, bathrooms, and size.",
    tip: "Detailed descriptions get 3× more enquiries",
  },
  {
    icon: "📍",
    title: "Add Your Location",
    body: "Set the city, neighbourhood, and exact address. Add nearby landmarks for easier discovery by tenants.",
  },
  {
    icon: "📸",
    title: "Upload Great Photos",
    body: "Upload up to 10 clear photos. Include all rooms, the exterior, and parking.",
    tip: "Listings with 8+ photos get 5× more views",
  },
  {
    icon: "✅",
    title: "Submit for Review",
    body: "HausLink reviews all listings within 24 hours before publishing. You will be notified by email when your listing goes live.",
  },
];

const TIPS = [
  { icon: "💰", title: "Price it right", body: "Research similar properties in your area and price competitively." },
  { icon: "📸", title: "Great photos first", body: "Clear, bright photos are the single biggest factor in getting enquiries." },
  { icon: "📝", title: "Detailed description", body: "Include all amenities, rules, and unique features in your listing." },
  { icon: "⚡", title: "Respond quickly", body: "Landlords who respond within 1 hour get 60% more confirmed viewings." },
  { icon: "✅", title: "Accurate amenities", body: "Only list what is genuinely included — dishonesty leads to bad reviews." },
  { icon: "🔄", title: "Update availability", body: "Change your listing status promptly when a unit is taken or becomes available." },
];

export default function ListingsPage() {
  const [openTip, setOpenTip] = useState<number | null>(null);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />

      {/* Hero */}
      <section className="py-20 px-6 text-center" style={{ backgroundColor: "#1e2a4a" }}>
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-900/60 text-indigo-300 text-sm font-medium border border-indigo-700/50 mb-6">
            🏠 Listing Guide
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
            How to List Your Property on HausLink
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed max-w-xl mx-auto">
            Follow these steps to create a listing that attracts great tenants fast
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
          <h2 className="text-2xl font-bold text-gray-900 mb-8">How to Create a Perfect Listing</h2>

          <div className="space-y-5 mb-14">
            {STEPS.map((step, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 flex gap-5">
                {/* Step circle */}
                <div className="shrink-0 flex flex-col items-center gap-2">
                  <div className="h-10 w-10 rounded-full bg-purple-600 text-white text-sm font-bold flex items-center justify-center">
                    {i + 1}
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className="w-0.5 flex-1 min-h-[24px] bg-purple-100" />
                  )}
                </div>
                {/* Content */}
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
          <h2 className="text-2xl font-bold text-gray-900 mb-6">💡 Tips for a Successful Listing</h2>
          <div className="space-y-3 mb-14">
            {TIPS.map((tip, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
                <button
                  className="w-full flex items-center justify-between px-6 py-4 text-left gap-4"
                  onClick={() => setOpenTip(openTip === i ? null : i)}
                >
                  <span className="flex items-center gap-3">
                    <span className="text-xl">{tip.icon}</span>
                    <span className="text-sm font-semibold text-gray-900">{tip.title}</span>
                  </span>
                  <span className={`text-gray-400 shrink-0 text-lg transition-transform duration-200 ${openTip === i ? "rotate-180" : ""}`}>
                    ⌄
                  </span>
                </button>
                {openTip === i && (
                  <div className="px-6 pb-4">
                    <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 rounded-xl p-4">{tip.body}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Pricing */}
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Listing Pricing</h2>
          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 mb-12">
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-50">
                <div>
                  <p className="font-semibold text-gray-900 text-sm">Standard Listing</p>
                  <p className="text-xs text-gray-500 mt-0.5">Visible to all tenants searching in your area</p>
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">Free ✅</span>
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="font-semibold text-gray-900 text-sm">Featured Listing</p>
                  <p className="text-xs text-gray-500 mt-0.5">Pinned at the top of search results — 5× more views</p>
                </div>
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-bold">RWF 25,000/mo</span>
              </div>
            </div>
            <Link
              href="/pricing"
              className="mt-5 block text-center text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
            >
              Learn about featured listings →
            </Link>
          </div>

          {/* Contact card */}
          <div className="rounded-2xl p-8 text-center" style={{ backgroundColor: "#1e2a4a" }}>
            <h3 className="text-xl font-bold text-white mb-2">Need help with your listing?</h3>
            <p className="text-gray-400 text-sm mb-6">Our team is happy to help you get your first property live</p>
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
