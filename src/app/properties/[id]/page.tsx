"use client";

import { useState } from "react";
import Link from "next/link";

// ─── Star component ───────────────────────────────────────────────────────────

function Stars({ count, max = 5 }: { count: number; max?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: max }).map((_, i) => (
        <svg
          key={i}
          className={`h-4 w-4 ${i < count ? "text-yellow-400 fill-yellow-400" : "text-gray-200 fill-gray-200"}`}
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

// ─── Navbar (same as homepage) ────────────────────────────────────────────────

const NAV_LINKS = ["Features", "Testimonials", "Pricing", "FAQ"];

function Navbar() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
        <div className="flex items-center gap-3 shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hauslink-logo.png" alt="" width={48} height={48} className="object-contain" />
          <div className="leading-tight">
            <p className="text-lg font-bold text-gray-900 leading-none">HausLink</p>
            <p className="text-[10px] font-medium text-gray-400 tracking-wider uppercase leading-none mt-0.5">
              Connect. Rent. Manage. All-in-One.
            </p>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a key={link} href={`/#${link.toLowerCase()}`} className="text-sm text-gray-600 hover:text-indigo-600 transition-colors font-medium">
              {link}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3 shrink-0">
          <Link href="/login" className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors">
            Log in
          </Link>
          <Link href="/register" className="px-4 py-2 text-sm font-semibold text-white rounded-lg bg-indigo-500 hover:bg-indigo-600 transition-colors">
            Start Free Trial
          </Link>
        </div>
      </div>
    </header>
  );
}

// ─── Footer (same as homepage) ────────────────────────────────────────────────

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
            {["Features", "Pricing", "Testimonials", "Terms of Service"].map((item) => (
              <li key={item}><a href="#" className="hover:text-white transition-colors">{item}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold text-sm mb-4">Support &amp; Contact</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">WhatsApp Support</a></li>
            <li><a href="mailto:support@hauslink.com" className="hover:text-white transition-colors">support@hauslink.com</a></li>
            <li><a href="tel:+250788347887" className="hover:text-white transition-colors">+250 788 347 887</a></li>
            <li>Kigali, Rwanda</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold text-sm mb-4">Language &amp; Social</h4>
          <ul className="space-y-2 text-sm">
            {["Language", "Facebook", "Twitter", "Instagram"].map((item) => (
              <li key={item}><a href="#" className="hover:text-white transition-colors">{item}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-gray-800 text-center text-xs text-gray-600">
        © {new Date().getFullYear()} HausLink. All rights reserved.
      </div>
    </footer>
  );
}

// ─── Photo gallery colours (simulate different "photos") ─────────────────────

const PHOTO_COLORS = [
  "from-slate-300 to-slate-400",
  "from-stone-300 to-stone-400",
  "from-zinc-300 to-zinc-400",
  "from-neutral-300 to-neutral-400",
  "from-gray-300 to-gray-400",
];

// ─── REVIEW DATA ─────────────────────────────────────────────────────────────

const REVIEWS = [
  {
    initials: "GW",
    avatarBg: "bg-purple-100",
    avatarText: "text-purple-700",
    name: "Grace Wanjiku",
    stars: 5,
    date: "March 2026",
    body: "Excellent apartment in a great location. The landlord is very responsive and the building is very well maintained. Would highly recommend to anyone looking for a quality home in Kacyiru.",
  },
  {
    initials: "DM",
    avatarBg: "bg-green-100",
    avatarText: "text-green-700",
    name: "David Mugisha",
    stars: 5,
    date: "January 2026",
    body: "I lived here for 1 year and it was a wonderful experience. Very secure building, clean common areas and the water and electricity are always available.",
  },
  {
    initials: "SN",
    avatarBg: "bg-purple-100",
    avatarText: "text-purple-700",
    name: "Sarah Nakato",
    stars: 4,
    date: "November 2025",
    body: "Great apartment overall. The only minor issue was parking can be tight sometimes but everything else is perfect.",
  },
];

const RATING_BREAKDOWN = [
  { stars: 5, count: 8, total: 12 },
  { stars: 4, count: 3, total: 12 },
  { stars: 3, count: 1, total: 12 },
  { stars: 2, count: 0, total: 12 },
  { stars: 1, count: 0, total: 12 },
];

// ─── SIMILAR PROPERTIES ───────────────────────────────────────────────────────

const SIMILAR = [
  { id: "2", name: "2 Bed Apartment - Kimihurura", price: "RWF 320,000/mo", beds: 2, baths: 1, bg: "from-blue-200 to-blue-300" },
  { id: "3", name: "3 Bed House - Gisozi", price: "RWF 520,000/mo", beds: 3, baths: 2, bg: "from-emerald-200 to-emerald-300" },
  { id: "4", name: "Studio Apartment - Kacyiru", price: "RWF 180,000/mo", beds: 1, baths: 1, bg: "from-violet-200 to-violet-300" },
];

// ─── COST BREAKDOWN ───────────────────────────────────────────────────────────

const DEPOSIT_BY_DURATION: Record<string, string> = {
  "6 months": "RWF 450,000",
  "1 year": "RWF 450,000",
  "2 years": "RWF 900,000",
  "Flexible": "RWF 450,000",
};
const MOVE_IN_TOTAL: Record<string, string> = {
  "6 months": "RWF 900,000",
  "1 year": "RWF 900,000",
  "2 years": "RWF 1,350,000",
  "Flexible": "RWF 900,000",
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function PropertyDetailPage() {
  const [activePhoto, setActivePhoto] = useState(0);
  const [saved, setSaved] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [leaseDuration, setLeaseDuration] = useState("1 year");
  const [moveInDate, setMoveInDate] = useState("");

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 font-sans">
      <Navbar />

      {/* ── Breadcrumb ───────────────────────────────────────────────────────── */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-2.5 flex items-center gap-1.5 text-sm">
          <Link href="/" className="text-gray-500 hover:text-indigo-600 transition-colors">Home</Link>
          <svg className="h-3.5 w-3.5 text-gray-300 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
          <Link href="/properties" className="text-gray-500 hover:text-indigo-600 transition-colors">Properties</Link>
          <svg className="h-3.5 w-3.5 text-gray-300 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-gray-900 font-medium truncate">3 Bed Apartment - Kacyiru</span>
        </div>
      </div>

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-6 py-6">

          {/* ── Photo Gallery ────────────────────────────────────────────────── */}
          <div className="mb-6">
            {/* Main photo */}
            <div className="relative rounded-2xl overflow-hidden mb-2" style={{ height: "520px" }}>
              <div className={`w-full h-full bg-gradient-to-br ${PHOTO_COLORS[activePhoto]} flex items-center justify-center`}>
                <svg className="h-20 w-20 text-white/40" fill="none" stroke="currentColor" strokeWidth={1} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>

              {/* Featured badge */}
              <div className="absolute top-4 left-4">
                <span className="bg-yellow-400 text-yellow-900 text-xs font-extrabold px-3 py-1 rounded-full tracking-wide">
                  ✦ Featured
                </span>
              </div>

              {/* Photo counter */}
              <div className="absolute top-4 right-20 bg-black/50 text-white text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-sm">
                {activePhoto + 1} / {PHOTO_COLORS.length}
              </div>

              {/* Heart + Share */}
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                <button
                  onClick={() => setSaved((v) => !v)}
                  className="h-10 w-10 rounded-full bg-white shadow-md flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
                  aria-label={saved ? "Unsave" : "Save"}
                >
                  <svg
                    className={`h-5 w-5 transition-colors ${saved ? "text-red-500 fill-red-500" : "text-gray-600"}`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
                <button
                  className="h-10 w-10 rounded-full bg-white shadow-md flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
                  aria-label="Share"
                >
                  <svg className="h-5 w-5 text-gray-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                </button>
              </div>

              {/* Prev/Next arrows */}
              <button
                onClick={() => setActivePhoto((p) => (p - 1 + PHOTO_COLORS.length) % PHOTO_COLORS.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/80 shadow flex items-center justify-center hover:bg-white transition-colors"
              >
                <svg className="h-5 w-5 text-gray-700" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={() => setActivePhoto((p) => (p + 1) % PHOTO_COLORS.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/80 shadow flex items-center justify-center hover:bg-white transition-colors"
              >
                <svg className="h-5 w-5 text-gray-700" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-2">
              {PHOTO_COLORS.map((color, i) => (
                <button
                  key={i}
                  onClick={() => setActivePhoto(i)}
                  className={`flex-1 rounded-xl overflow-hidden transition-all ${
                    activePhoto === i ? "ring-2 ring-indigo-500 ring-offset-1" : "opacity-70 hover:opacity-100"
                  }`}
                  style={{ height: "110px" }}
                >
                  <div className={`w-full h-full bg-gradient-to-br ${color} flex items-center justify-center`}>
                    <svg className="h-6 w-6 text-white/50" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* ── Two-column Layout ────────────────────────────────────────────── */}
          <div className="flex gap-6 items-start">

            {/* ── LEFT COLUMN ─────────────────────────────────────────────── */}
            <div className="flex-[13] min-w-0 space-y-6">

              {/* Property Header */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">For Rent</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2 leading-tight">
                  Modern 3 Bedroom Apartment — Kacyiru
                </h1>
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-3">
                  <span className="flex items-center gap-1.5">
                    <svg className="h-4 w-4 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    Kacyiru, Kigali, Rwanda
                  </span>
                  <div className="flex items-center gap-1.5">
                    <Stars count={5} />
                    <span className="font-semibold text-gray-900">4.9</span>
                    <span className="text-gray-400">(12 reviews)</span>
                  </div>
                </div>
                <div className="flex flex-wrap items-baseline gap-2 mb-1">
                  <span className="text-3xl font-extrabold text-green-600">RWF 450,000</span>
                  <span className="text-gray-500 text-sm">/month</span>
                </div>
                <p className="text-xs text-gray-400">Listed 3 days ago</p>
              </div>

              {/* Quick Specs */}
              <div className="bg-white rounded-2xl border border-gray-200 p-5">
                <div className="flex flex-wrap gap-3">
                  {[
                    { icon: "🛏", label: "3 Bedrooms" },
                    { icon: "🚿", label: "2 Bathrooms" },
                    { icon: "📐", label: "85 sqm" },
                    { icon: "🏢", label: "Apartment" },
                  ].map((spec) => (
                    <div key={spec.label} className="flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5">
                      <span className="text-lg">{spec.icon}</span>
                      <span className="text-sm font-semibold text-gray-700">{spec.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-3">About this property</h2>
                <div className={`relative text-sm text-gray-600 leading-relaxed space-y-3 ${!showMore ? "max-h-[96px] overflow-hidden" : ""}`}>
                  <p>
                    This modern 3-bedroom apartment is located in the heart of Kacyiru, one of Kigali&apos;s most sought after neighbourhoods. The apartment features spacious rooms with plenty of natural light, making it perfect for a small family or working professionals.
                  </p>
                  <p>
                    The property is situated on the 3rd floor of a secure residential building with 24/7 security and controlled access. Underground parking is available for one vehicle.
                  </p>
                  <p>
                    Located just 5 minutes from Kigali Convention Centre, 10 minutes from downtown Kigali, and close to excellent schools, restaurants and shopping centres.
                  </p>
                  {!showMore && (
                    <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-white to-transparent" />
                  )}
                </div>
                <button
                  onClick={() => setShowMore((v) => !v)}
                  className="mt-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
                >
                  {showMore ? "Show less ↑" : "Show more ↓"}
                </button>
              </div>

              {/* Amenities */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Amenities &amp; Features</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    "24/7 Security Guard",
                    "Covered Parking (1 space)",
                    "Water — Always Available",
                    "Electricity Backup Generator",
                    "High-Speed WiFi Internet",
                    "Private Garden/Terrace",
                    "Modern Kitchen (fitted)",
                    "Air Conditioning",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2.5">
                      <div className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                        <svg className="h-3 w-3 text-green-600" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-sm text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Availability */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Availability</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    {
                      icon: (
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      ),
                      label: "Available From",
                      value: "1 June 2026",
                    },
                    {
                      icon: (
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      ),
                      label: "Minimum Lease",
                      value: "6 months",
                    },
                    {
                      icon: (
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      ),
                      label: "Maximum Lease",
                      value: "2 years",
                    },
                    {
                      icon: (
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                        </svg>
                      ),
                      label: "Pet Policy",
                      value: "No pets allowed",
                    },
                    {
                      icon: (
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                        </svg>
                      ),
                      label: "Smoking",
                      value: "No smoking",
                    },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-3 bg-gray-50 rounded-xl p-3 border border-gray-100">
                      <div className="h-8 w-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-medium">{item.label}</p>
                        <p className="text-sm font-semibold text-gray-900 mt-0.5">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Location */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Location &amp; Neighbourhood</h2>

                {/* Map placeholder */}
                <div
                  className="w-full rounded-xl bg-gradient-to-br from-blue-50 to-teal-50 border border-gray-200 flex flex-col items-center justify-center gap-3 mb-4"
                  style={{ height: "360px" }}
                >
                  <div className="h-14 w-14 rounded-full bg-white shadow-md flex items-center justify-center">
                    <svg className="h-7 w-7 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-sm font-bold text-gray-700">Kacyiru, Kigali, Rwanda</p>
                  <p className="text-xs text-gray-400">Interactive map available after application</p>
                </div>

                {/* Nearby */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    { name: "Kigali Convention Centre", dist: "0.5 km" },
                    { name: "UTC Shopping Mall", dist: "1.2 km" },
                    { name: "Kacyiru Hospital", dist: "0.8 km" },
                    { name: "Kimihurura Primary School", dist: "1.5 km" },
                  ].map((place) => (
                    <div key={place.name} className="flex items-center gap-2 text-sm">
                      <svg className="h-4 w-4 text-red-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">{place.name}</span>
                      <span className="text-gray-400 ml-auto shrink-0">{place.dist}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reviews */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <h2 className="text-lg font-bold text-gray-900">Tenant Reviews</h2>
                  <div className="flex items-center gap-1.5">
                    <Stars count={5} />
                    <span className="text-sm font-bold text-gray-900">4.9</span>
                    <span className="text-sm text-gray-400">(12 reviews)</span>
                  </div>
                </div>

                {/* Rating breakdown */}
                <div className="space-y-2 mb-6">
                  {RATING_BREAKDOWN.map((row) => (
                    <div key={row.stars} className="flex items-center gap-2">
                      <span className="text-xs text-gray-500 w-10 shrink-0">{row.stars} star</span>
                      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-yellow-400 rounded-full transition-all"
                          style={{ width: row.total > 0 ? `${(row.count / row.total) * 100}%` : "0%" }}
                        />
                      </div>
                      <span className="text-xs text-gray-500 w-14 shrink-0 text-right">{row.count} review{row.count !== 1 ? "s" : ""}</span>
                    </div>
                  ))}
                </div>

                {/* Review cards */}
                <div className="space-y-4 mb-4">
                  {REVIEWS.map((r) => (
                    <div key={r.name} className="border border-gray-100 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2.5">
                          <div className={`h-9 w-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${r.avatarBg} ${r.avatarText}`}>
                            {r.initials}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-gray-900">{r.name}</p>
                            <p className="text-xs text-gray-400">{r.date}</p>
                          </div>
                        </div>
                        <Stars count={r.stars} />
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">{r.body}</p>
                    </div>
                  ))}
                </div>

                <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors">
                  View all 12 reviews →
                </button>
              </div>

            </div>{/* end left column */}

            {/* ── RIGHT COLUMN (sticky) ───────────────────────────────────── */}
            <div className="hidden lg:block w-[360px] shrink-0">
              <div className="sticky top-[88px] space-y-4">

                {/* Application Card */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-5">
                  {/* Price */}
                  <div className="mb-1">
                    <span className="text-2xl font-extrabold text-green-600">RWF 450,000</span>
                    <span className="text-sm text-gray-500 ml-1">/ month</span>
                  </div>
                  <p className="text-xs text-gray-500 mb-1">RWF 450,000 deposit</p>
                  <p className="text-xs text-green-600 font-semibold mb-4">✅ Available from 1 June 2026</p>

                  <hr className="border-gray-100 mb-4" />

                  {/* Move-in date */}
                  <div className="mb-3">
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Preferred move-in date</label>
                    <input
                      type="date"
                      value={moveInDate}
                      onChange={(e) => setMoveInDate(e.target.value)}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                  </div>

                  {/* Lease duration */}
                  <div className="mb-4">
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Lease duration</label>
                    <select
                      value={leaseDuration}
                      onChange={(e) => setLeaseDuration(e.target.value)}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    >
                      <option className="text-black">6 months</option>
                      <option className="text-black">1 year</option>
                      <option className="text-black">2 years</option>
                      <option className="text-black">Flexible</option>
                    </select>
                  </div>

                  {/* Apply button */}
                  <Link
                    href="/properties/1/apply"
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors mb-2"
                  >
                    Apply for This Property
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>

                  {/* Schedule viewing */}
                  <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors mb-2">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Schedule a Viewing
                  </button>

                  {/* Save to Favourites */}
                  <button
                    onClick={() => setSaved((v) => !v)}
                    className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
                      saved
                        ? "border-red-300 text-red-600 bg-red-50 hover:bg-red-100"
                        : "border-gray-300 text-gray-600 bg-white hover:bg-gray-50"
                    }`}
                  >
                    <svg
                      className={`h-4 w-4 transition-colors ${saved ? "text-red-500 fill-red-500" : "text-gray-500"}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    {saved ? "Saved to Favourites" : "Save to Favourites"}
                  </button>

                  <hr className="border-gray-100 my-4" />

                  {/* Cost breakdown */}
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Cost Breakdown</p>
                    <div className="space-y-1.5 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Monthly rent</span>
                        <span className="font-medium text-gray-900">RWF 450,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Security deposit</span>
                        <span className="font-medium text-gray-900">{DEPOSIT_BY_DURATION[leaseDuration]}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Agency fee</span>
                        <span className="font-medium text-green-600">RWF 0</span>
                      </div>
                      <div className="text-xs text-green-600 -mt-0.5">(No agency fee)</div>
                      <div className="border-t border-gray-200 pt-2 mt-2 flex justify-between">
                        <span className="font-bold text-gray-900">Move-in total</span>
                        <span className="font-extrabold text-gray-900">{MOVE_IN_TOTAL[leaseDuration]}</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                      First month rent + deposit required at lease signing
                    </p>
                  </div>
                </div>

                {/* Landlord Card */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
                  <p className="text-xs font-medium text-gray-500 mb-3">Listed by</p>
                  <div className="flex items-start gap-3 mb-4">
                    <div className="h-12 w-12 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-base font-bold shrink-0">
                      JB
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">Mr. Jean Baptiste</p>
                      <p className="text-xs text-green-600 font-semibold">Verified Landlord ✅</p>
                      <p className="text-xs text-gray-500 mt-0.5">Member since January 2024</p>
                      <p className="text-xs text-green-600 font-semibold mt-0.5">Response rate: 98%</p>
                      <p className="text-xs text-gray-400">Usually responds within 2 hours</p>
                    </div>
                  </div>

                  <Link
                    href="/messages"
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors mb-2"
                  >
                    💬 Message Landlord
                  </Link>
                  <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors">
                    📞 Request Call Back
                  </button>

                  {/* Safety tip */}
                  <div className="mt-4 bg-blue-50 border border-blue-100 rounded-xl p-3 flex gap-2.5">
                    <span className="text-base shrink-0">🛡️</span>
                    <p className="text-xs text-blue-800 leading-relaxed">
                      Never transfer money before signing a lease agreement. All payments on HausLink are protected.
                    </p>
                  </div>
                </div>

              </div>
            </div>{/* end right column */}

          </div>{/* end two-column */}

          {/* ── Similar Properties ──────────────────────────────────────────── */}
          <section className="mt-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Similar Properties You May Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {SIMILAR.map((prop) => (
                <div key={prop.id} className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                  {/* Placeholder image */}
                  <div className={`h-44 w-full bg-gradient-to-br ${prop.bg} flex items-center justify-center`}>
                    <svg className="h-10 w-10 text-white/50" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-bold text-gray-900 mb-1">{prop.name}</h3>
                    <p className="text-sm font-extrabold text-green-600 mb-1">{prop.price}</p>
                    <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                      <span>🛏 {prop.beds} bed</span>
                      <span>🚿 {prop.baths} bath</span>
                    </div>
                    <Link
                      href={`/properties/${prop.id}`}
                      className="w-full flex items-center justify-center py-2 rounded-lg text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>{/* end max-w container */}
      </main>

      <Footer />
    </div>
  );
}

