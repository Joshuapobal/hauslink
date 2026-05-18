"use client";

import { useState } from "react";
import Link from "next/link";

export default function NotFound() {
  const [query, setQuery] = useState("");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    window.location.href = `/properties?q=${encodeURIComponent(query.trim())}`;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* ── NAVBAR ── */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-3 shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/hauslink-logo.png" alt="" width={40} height={40} className="object-contain" />
            <div className="leading-tight">
              <p className="text-lg font-bold text-gray-900 leading-none">HausLink</p>
              <p className="text-[10px] font-medium text-gray-400 tracking-wider uppercase leading-none mt-0.5">
                Connect. Rent. Manage. All-in-One.
              </p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-7">
            {["Features", "Properties", "Pricing", "Support"].map((link) => (
              <Link
                key={link}
                href={link === "Properties" ? "/properties" : `/#${link.toLowerCase()}`}
                className="text-sm text-gray-600 hover:text-indigo-600 transition-colors font-medium"
              >
                {link}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link href="/login" className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors">
              Log in
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 text-sm font-semibold text-white rounded-lg bg-indigo-500 hover:bg-indigo-600 transition-colors"
            >
              Start Free Trial
            </Link>
          </div>
        </div>
      </header>

      {/* ── MAIN CONTENT ── */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        {/* House illustration over giant 404 */}
        <div className="relative flex items-center justify-center mb-8 select-none">
          <span className="text-[140px] sm:text-[180px] font-black text-gray-100 leading-none tracking-tight">
            404
          </span>

          <div className="absolute inset-0 flex items-center justify-center pb-2">
            <div className="flex flex-col items-center" style={{ animation: "floatUp 3s ease-in-out infinite" }}>
              <span className="text-3xl mb-1">😔</span>

              {/* Roof triangle */}
              <div
                className="w-0 h-0"
                style={{
                  borderLeft: "52px solid transparent",
                  borderRight: "52px solid transparent",
                  borderBottom: "42px solid #1e2a4a",
                }}
              />

              {/* House body */}
              <div
                className="w-[104px] h-[84px] bg-white border-2 relative"
                style={{ borderColor: "#1e2a4a", borderTop: "none" }}
              >
                {/* Left window */}
                <div className="absolute top-3 left-2.5 w-5 h-4 rounded-sm bg-indigo-100 border border-indigo-200" />
                {/* Right window */}
                <div className="absolute top-3 right-2.5 w-5 h-4 rounded-sm bg-indigo-100 border border-indigo-200" />
                {/* 404 inside house */}
                <p className="absolute inset-0 flex items-center justify-center text-[11px] font-black text-indigo-600 pt-4">
                  404
                </p>
                {/* Door */}
                <div
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-7 h-10 rounded-t-full"
                  style={{ backgroundColor: "#1e2a4a" }}
                />
              </div>
            </div>
          </div>

          <style>{`
            @keyframes floatUp {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-10px); }
            }
          `}</style>
        </div>

        {/* Heading */}
        <div className="text-center max-w-lg mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold" style={{ color: "#1e2a4a" }}>
            Oops! Page Not Found
          </h1>
          <p className="text-gray-500 mt-3 leading-relaxed">
            The page you are looking for has moved, been removed, or never existed.
          </p>
          <p className="text-sm text-gray-400 mt-1">
            Do not worry — let us help you find what you need.
          </p>
        </div>

        {/* Suggestion cards 2×2 */}
        <div className="w-full max-w-2xl mb-10">
          <p className="text-sm font-semibold text-gray-600 mb-4 text-center">
            Here is where you might want to go:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Card 1 */}
            <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col gap-3">
              <div>
                <span className="text-3xl">🏠</span>
                <p className="font-semibold text-gray-900 text-sm mt-2">Browse Properties</p>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                  Find your perfect rental home in Rwanda and beyond
                </p>
              </div>
              <Link
                href="/properties"
                className="mt-auto block px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors text-center"
              >
                Search Properties →
              </Link>
            </div>

            {/* Card 2 */}
            <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col gap-3">
              <div>
                <span className="text-3xl">📊</span>
                <p className="font-semibold text-gray-900 text-sm mt-2">Your Dashboard</p>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                  Go back to managing your properties and tenancies
                </p>
              </div>
              <Link
                href="/landlord"
                className="mt-auto block px-4 py-2 text-xs font-semibold text-white rounded-lg transition-colors text-center"
                style={{ backgroundColor: "#1e2a4a" }}
              >
                Go to Dashboard →
              </Link>
            </div>

            {/* Card 3 */}
            <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col gap-3">
              <div>
                <span className="text-3xl">💬</span>
                <p className="font-semibold text-gray-900 text-sm mt-2">Contact Support</p>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                  Can not find what you need? Our team is here to help 24/7
                </p>
              </div>
              <a
                href="https://wa.me/250788347887"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto block px-4 py-2 text-xs font-semibold text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors text-center"
              >
                Get Help →
              </a>
            </div>

            {/* Card 4 */}
            <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col gap-3">
              <div>
                <span className="text-3xl">🏡</span>
                <p className="font-semibold text-gray-900 text-sm mt-2">HausLink Home</p>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                  Start fresh from our homepage
                </p>
              </div>
              <Link
                href="/"
                className="mt-auto block px-4 py-2 text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors border border-gray-200 text-center"
              >
                Go Home →
              </Link>
            </div>
          </div>
        </div>

        {/* Search bar */}
        <div className="w-full max-w-2xl mb-10">
          <p className="text-sm text-gray-500 mb-3 text-center">Or search for what you need:</p>
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <span className="absolute inset-y-0 left-3 flex items-center text-gray-400 pointer-events-none">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search properties, help articles..."
                className="w-full pl-9 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors whitespace-nowrap"
            >
              Search
            </button>
          </form>
        </div>

        {/* Fun element */}
        <div className="w-full max-w-2xl bg-gray-50 border border-gray-100 rounded-xl px-6 py-4 text-center">
          <p className="text-sm font-semibold text-gray-600">🏗️ Did you know?</p>
          <p className="text-sm text-gray-400 italic mt-1">
            This page is the only empty property on HausLink that is not for rent!
          </p>
        </div>
      </main>

      {/* ── FOOTER ── */}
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
                <li key={item}>
                  <a href="#" className="hover:text-white transition-colors">{item}</a>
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
    </div>
  );
}




