/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { useEffect, useRef, useState, ReactNode } from "react";

// ─── Animated Counter ─────────────────────────────────────────────────────────

function AnimatedCounter({ target }: { target: number }) {
  const [count, setCount] = useState(0);
  const started = useRef(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let frame: number;
          const duration = 1500;
          const t0 = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - t0) / duration, 1);
            const eased = 1 - (1 - p) ** 3;
            setCount(Math.round(eased * target));
            if (p < 1) frame = requestAnimationFrame(tick);
          };
          frame = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
}

// ─── Fade In on scroll ────────────────────────────────────────────────────────

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}

// ─── LinkedIn Icon ────────────────────────────────────────────────────────────

function LinkedInIcon() {
  return (
    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <img
            src="/images/hauslink-logo.png"
            alt="HausLink Logo"
            width={48}
            height={48}
            className="object-contain"
          />
          <div className="leading-tight">
            <p className="text-lg font-bold text-gray-900 leading-none">HausLink</p>
            <p className="text-[10px] font-medium text-gray-400 tracking-wider uppercase leading-none mt-0.5">
              Connect. Rent. Manage. All-in-One.
            </p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          <Link href={"/#features"} className="text-sm text-gray-600 hover:text-indigo-600 transition-colors font-medium">
            Features
          </Link>
          <Link
            href="/#testimonials"
            className="text-sm text-gray-600 hover:text-indigo-600 transition-colors font-medium"
          >
            Testimonials
          </Link>
          <Link
            href="/pricing"
            className="text-sm text-gray-600 hover:text-indigo-600 transition-colors font-medium"
          >
            Pricing
          </Link>
          <Link
            href="/#faq"
            className="text-sm text-gray-600 hover:text-indigo-600 transition-colors font-medium"
          >
            FAQ
          </Link>
          <Link href="/about" className="text-sm text-indigo-600 font-semibold">
            About
          </Link>
          <Link
            href="/contact"
            className="text-sm text-gray-600 hover:text-indigo-600 transition-colors font-medium"
          >
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/login"
            className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors"
          >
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
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 py-14 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img
              src="/images/hauslink-logo.png"
              alt="HausLink Logo"
              width={36}
              height={36}
              className="object-contain"
            />
            <span className="text-white font-bold text-lg">HausLink</span>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">
            The smart property management platform across Africa. Connecting landlords and tenants
            through technology.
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
                <Link href={item.href} className="hover:text-white transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-4">Support &amp; Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-white transition-colors">
                WhatsApp Support
              </a>
            </li>
            <li>
              <a href="mailto:support@hauslink.com" className="hover:text-white transition-colors">
                support@hauslink.com
              </a>
            </li>
            <li>
              <a href="tel:+250788347887" className="hover:text-white transition-colors">
                +250 788 347 887
              </a>
            </li>
            <li>Kigali, Rwanda</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-4">Language &amp; Social</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Language
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Facebook
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Twitter
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-gray-800 text-center text-xs text-gray-600">
        © {new Date().getFullYear()} HausLink. All rights reserved.
      </div>
    </footer>
  );
}

// ─── Partner Data ─────────────────────────────────────────────────────────────

type PartnerGroup = "local" | "international";

interface Partner {
  id: string;
  name: string;
  category: string;
  group: PartnerGroup;
  badgeClass: string;
  desc: string;
  logo: ReactNode;
}

const PARTNERS: Partner[] = [
  {
    id: "mtn",
    name: "MTN Rwanda",
    category: "Payment Partner",
    group: "local",
    badgeClass: "bg-green-100 text-green-700",
    desc: "Rwanda's leading Mobile Money provider powering instant rent payments on HausLink",
    logo: (
      <div className="h-16 w-16 rounded-full bg-yellow-400 flex items-center justify-center">
        <span className="font-black text-gray-900 text-sm tracking-tight">MTN</span>
      </div>
    ),
  },
  {
    id: "airtel",
    name: "Airtel Rwanda",
    category: "Payment Partner",
    group: "local",
    badgeClass: "bg-green-100 text-green-700",
    desc: "Airtel Money integration giving tenants a second trusted mobile payment option",
    logo: (
      <div className="h-16 w-16 rounded-full bg-red-600 flex items-center justify-center">
        <span className="font-bold text-white text-sm">Airtel</span>
      </div>
    ),
  },
  {
    id: "bk",
    name: "Bank of Kigali",
    category: "Banking Partner",
    group: "local",
    badgeClass: "bg-blue-100 text-blue-700",
    desc: "Rwanda's largest commercial bank — trusted partner for landlord payment settlements",
    logo: (
      <div className="h-16 w-16 rounded-full bg-gray-900 flex items-center justify-center">
        <span className="font-bold text-white text-xl">BK</span>
      </div>
    ),
  },
  {
    id: "rdb",
    name: "Rwanda Dev Board",
    category: "Government Partner",
    group: "local",
    badgeClass: "bg-purple-100 text-purple-700",
    desc: "Official Rwanda government body supporting innovation and digital services",
    logo: (
      <div className="h-16 w-16 rounded-full bg-green-700 flex items-center justify-center">
        <span className="font-bold text-white text-lg">RDB</span>
      </div>
    ),
  },
  {
    id: "stripe",
    name: "Stripe",
    category: "Card Processing",
    group: "international",
    badgeClass: "bg-indigo-100 text-indigo-700",
    desc: "World-class payment infrastructure securing all Visa and Mastercard transactions on the platform",
    logo: (
      <div className="h-16 w-16 rounded-full bg-indigo-600 flex items-center justify-center">
        <span className="font-bold text-white text-2xl">S</span>
      </div>
    ),
  },
  {
    id: "google",
    name: "Google Cloud & Maps",
    category: "Infrastructure",
    group: "international",
    badgeClass: "bg-blue-100 text-blue-700",
    desc: "Google Cloud powers our infrastructure and Google Maps provides property location services",
    logo: (
      <div className="h-16 w-16 rounded-full border-2 border-gray-100 overflow-hidden relative flex items-center justify-center bg-white">
        <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
          <div className="bg-blue-500" />
          <div className="bg-red-500" />
          <div className="bg-green-500" />
          <div className="bg-yellow-400" />
        </div>
        <span className="relative z-10 font-black text-white text-2xl drop-shadow">G</span>
      </div>
    ),
  },
  {
    id: "cloudflare",
    name: "Cloudflare",
    category: "Security & CDN",
    group: "international",
    badgeClass: "bg-orange-100 text-orange-700",
    desc: "Enterprise-grade DDoS protection, SSL security and global content delivery for fast loading across Africa",
    logo: (
      <div className="h-16 w-16 rounded-full bg-orange-500 flex items-center justify-center">
        <span className="font-bold text-white text-xl">CF</span>
      </div>
    ),
  },
  {
    id: "visa",
    name: "Visa & Mastercard",
    category: "Card Networks",
    group: "international",
    badgeClass: "bg-gray-100 text-gray-600",
    desc: "Accepted card networks enabling international tenants and landlords to transact securely",
    logo: (
      <div className="h-16 w-16 rounded-full border-2 border-gray-100 bg-white flex flex-col items-center justify-center gap-1">
        <span className="font-black text-blue-700 text-xs italic leading-none tracking-tight">
          VISA
        </span>
        <div className="flex -space-x-1.5">
          <div className="h-4 w-4 rounded-full bg-red-600" />
          <div className="h-4 w-4 rounded-full bg-orange-400" />
        </div>
      </div>
    ),
  },
];

// ─── Partners Section ─────────────────────────────────────────────────────────

function PartnersSection() {
  const [activeTab, setActiveTab] = useState<"all" | PartnerGroup>("all");

  const displayed =
    activeTab === "all" ? PARTNERS : PARTNERS.filter((p) => p.group === activeTab);

  return (
    <section className="py-20 px-6" style={{ backgroundColor: "#f8fafc" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">Our Partners</h2>
          <p className="text-gray-500 text-lg">
            Working together to build a better rental market
          </p>
        </div>

        {/* Tab buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {(
            [
              { key: "all", label: "All Partners" },
              { key: "local", label: "🇷🇼 Local Partners" },
              { key: "international", label: "🌍 International Partners" },
            ] as { key: "all" | PartnerGroup; label: string }[]
          ).map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                activeTab === tab.key
                  ? "bg-indigo-600 text-white shadow-md"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-indigo-300 hover:text-indigo-600"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Partner cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {displayed.map((partner) => (
            <div
              key={partner.id}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-0.5 transition-all flex flex-col items-center text-center"
            >
              <div className="mb-4">{partner.logo}</div>
              <p className="font-bold text-gray-900 text-sm mb-1.5">{partner.name}</p>
              <span
                className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold mb-3 ${partner.badgeClass}`}
              >
                {partner.category}
              </span>
              <p className="text-gray-500 text-xs leading-relaxed">{partner.desc}</p>
            </div>
          ))}
        </div>

        {/* Trust message */}
        <div className="mt-10 rounded-2xl bg-gray-100 border border-gray-200 px-6 py-4 text-center">
          <p className="text-gray-600 text-sm leading-relaxed">
            🔒 All HausLink integrations are official, verified partnerships. Your payments and
            data are protected by industry-leading security standards.
          </p>
        </div>
      </div>
    </section>
  );
}

// ─── Team Member Avatar Component ─────────────────────────────────────────────

function TeamAvatar({ imagePath, name, fallbackInitials }: { imagePath?: string; name: string; fallbackInitials: string }) {
  const [imageError, setImageError] = useState(false);
  
  if (imagePath && !imageError) {
    return (
      <img
        src={imagePath}
        alt={name}
        className="h-20 w-20 rounded-full object-cover border-2 border-white shadow-md"
        onError={() => setImageError(true)}
      />
    );
  }
  
  return (
    <div className="h-20 w-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-xl font-bold flex items-center justify-center mb-4 shrink-0 shadow-md">
      {fallbackInitials}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />

      {/* ── HERO ── */}
      <section className="py-24 px-6 text-center" style={{ backgroundColor: "#1e2a4a" }}>
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-900/60 text-purple-300 text-sm font-medium border border-purple-700/50 mb-6">
            🏠 Our Story
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Connecting Landlords and
            <br className="hidden sm:block" />
            Tenants Across East Africa
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed max-w-2xl mx-auto mb-12">
            HausLink was built to solve a real problem — finding and managing rental properties in
            Rwanda is harder than it should be. We are here to change that.
          </p>

          <div className="flex flex-wrap justify-center gap-12 pt-8 border-t border-gray-700">
            <div className="text-center">
              <p className="text-4xl font-bold text-white">
                <AnimatedCounter target={1200} />+
              </p>
              <p className="text-gray-400 text-sm mt-1">Properties Listed</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-white">
                <AnimatedCounter target={500} />+
              </p>
              <p className="text-gray-400 text-sm mt-1">Happy Tenants</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-white">4.9 ⭐</p>
              <p className="text-gray-400 text-sm mt-1">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── MISSION ── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <div className="space-y-5">
              <p className="text-purple-600 font-semibold text-sm uppercase tracking-wider">
                Our Mission
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold leading-tight"
                style={{ color: "#1e2a4a" }}
              >
                Making Renting Simple,
                <br />
                Safe and Transparent
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  In Rwanda and across East Africa, the rental market has traditionally been
                  fragmented, opaque and stressful for both landlords and tenants. Finding a
                  property meant endless phone calls, unreliable listings and no visibility into
                  the process.
                </p>
                <p>
                  HausLink changes that by bringing the entire rental journey — from discovery to
                  payment — onto one trusted, easy-to-use platform.
                </p>
                <p>
                  We believe every tenant deserves to find a quality home with confidence, and
                  every landlord deserves tools that make managing their properties effortless and
                  profitable.
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={150}>
            <div className="space-y-4">
              <div className="border-l-4 border-green-500 pl-5 py-4 bg-green-50 rounded-r-xl">
                <p className="font-bold text-gray-900 mb-1">🎯 For Tenants</p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Browse verified listings, contact landlords directly, apply securely and manage
                  your entire tenancy in one place.
                </p>
              </div>
              <div className="border-l-4 border-purple-500 pl-5 py-4 bg-purple-50 rounded-r-xl">
                <p className="font-bold text-gray-900 mb-1">🏢 For Landlords</p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  List properties, find qualified tenants, collect rent and track your portfolio
                  performance with powerful dashboard tools.
                </p>
              </div>
              <div className="border-l-4 border-blue-500 pl-5 py-4 bg-blue-50 rounded-r-xl">
                <p className="font-bold text-gray-900 mb-1">🌍 For East Africa</p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Built specifically for the Rwandan and East African market with Mobile Money,
                  local languages and regional property norms.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── STORY ── */}
      <section className="py-20 px-6" style={{ backgroundColor: "#f8fafc" }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">Our Story</h2>
            <p className="text-gray-500 text-lg">How HausLink came to be</p>
          </div>

          <div className="relative">
            <div className="absolute left-22 top-0 bottom-0 w-px bg-purple-200 hidden sm:block" />
            <div className="space-y-12">
              {[
                {
                  year: "2024",
                  title: "The Problem Identified",
                  desc: "Our founder experienced firsthand the frustration of finding rental properties in Kigali. Listings were scattered across WhatsApp groups, social media and unreliable websites. There was no single trusted platform for the Rwandan rental market.",
                },
                {
                  year: "Early 2025",
                  title: "Research & Planning",
                  desc: "Six months of research interviewing over 100 landlords and tenants across Kigali, Huye and Musanze. The same problems kept surfacing — lack of transparency, no secure payments, poor communication tools, and no maintenance tracking.",
                },
                {
                  year: "Mid 2025",
                  title: "Building HausLink",
                  desc: "Development began on a platform built specifically for Rwanda and East Africa — with MTN Mobile Money, Airtel Money, local property categories and bilingual support from day one.",
                },
                {
                  year: "2026",
                  title: "Launch",
                  desc: "HausLink launched in Kigali with its first 50 verified landlords and 200 properties. Within 3 months the platform had connected over 150 landlords with 300 tenants across Rwanda.",
                },
                {
                  year: "Today",
                  title: "Growing Across East Africa",
                  desc: "HausLink now serves landlords and tenants in Rwanda, Uganda and Kenya with plans to expand across the continent. Our mission remains the same — make renting simple, safe and transparent for everyone.",
                },
              ].map((item, i) => (
                <FadeIn key={item.year} delay={i * 100}>
                  <div className="flex gap-6 sm:gap-10 items-start">
                    <div className="shrink-0 w-16 sm:w-24 text-right pt-0.5">
                      <span className="text-purple-600 font-bold text-sm sm:text-base">
                        {item.year}
                      </span>
                    </div>
                    <div className="relative flex-1 pb-2">
                      <div className="absolute left-[-1.6rem] top-1.5 h-3 w-3 rounded-full bg-purple-500 border-2 border-white shadow hidden sm:block" />
                      <p className="font-bold text-gray-900 mb-1">{item.title}</p>
                      <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
              What We Stand For
            </h2>
            <p className="text-gray-500 text-lg">The values that guide everything we build</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                emoji: "🛡️",
                title: "Trust & Safety",
                desc: "Every landlord is verified. Every listing is reviewed. Every payment is secured. Trust is our foundation.",
                iconBg: "bg-gray-900",
              },
              {
                emoji: "💡",
                title: "Transparency",
                desc: "No hidden fees. No surprises. Clear pricing, honest communication and full visibility into every step of the rental process.",
                iconBg: "bg-purple-600",
              },
              {
                emoji: "🌍",
                title: "Built for Africa",
                desc: "Designed from the ground up for East African users — Mobile Money first, local languages, and understanding of local rental culture.",
                iconBg: "bg-green-600",
              },
              {
                emoji: "⚡",
                title: "Simplicity",
                desc: "Renting should not be complicated. We obsess over making every feature simple enough for anyone to use on their first day.",
                iconBg: "bg-blue-600",
              },
              {
                emoji: "🤝",
                title: "Community",
                desc: "We are not just a platform — we are building a community where landlords and tenants treat each other with respect and fairness.",
                iconBg: "bg-amber-500",
              },
              {
                emoji: "📈",
                title: "Empowerment",
                desc: "We give landlords the tools to build real income from their properties and tenants the confidence to find their perfect home.",
                iconBg: "bg-teal-600",
              },
            ].map((v, i) => (
              <FadeIn key={v.title} delay={i * 80}>
                <div className="border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow h-full">
                  <div
                    className={`inline-flex items-center justify-center h-12 w-12 rounded-xl text-white text-xl mb-4 ${v.iconBg}`}
                  >
                    {v.emoji}
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{v.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="py-20 px-6" style={{ backgroundColor: "#f8fafc" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
              The Team Behind HausLink
            </h2>
            <p className="text-gray-500 text-lg">
              Meet the people building Africa&apos;s most trusted property platform
            </p>
          </div>

          {/* Row 1 — 3 cards with real images */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
            {[
              {
                name: "HERI Joshua",
                role: "CEO & Founder",
                badgeClass: "bg-purple-100 text-purple-700",
                avatarBg: "bg-gray-900",
                location: "Kigali, Rwanda 🇷🇼",
                company: "AfriPrime Holdings Group Ltd | African Pioneers Hub",
                bio: "Visionary entrepreneur and founder of AfriPrime Holdings Group Ltd and African Pioneers Hub. Joshua built HausLink to revolutionise property management across Africa — connecting landlords and tenants through technology that works for everyone.",
                imagePath: "/images/team/heri.jpg",
                fallbackInitials: "JH",
              },
              {
                name: "Jocelyne IRAGUHA",
                role: "Head of Product",
                badgeClass: "bg-blue-100 text-blue-700",
                avatarBg: "bg-green-600",
                location: "Kigali, Rwanda 🇷🇼",
                company: null,
                bio: "Drives the product vision and delivery of HausLink, building intuitive, scalable solutions for landlords and tenants. Jocelyne brings proven experience leading digital products from concept to market — ensuring HausLink remains simple, powerful and user-first at every stage.",
                imagePath: "/images/team/jocelyne.jpg",
                fallbackInitials: "JI",
              },
              {
                name: "Josue HABIYAREMYE",
                role: "Lead Developer",
                badgeClass: "bg-indigo-100 text-indigo-700",
                avatarBg: "bg-blue-700",
                location: "Kigali, Rwanda 🇷🇼",
                company: null,
                bio: "The technical backbone of HausLink. Josue architects and builds the platform's core systems — from secure payment processing and database design to the responsive interfaces that landlords and tenants use every day.",
                imagePath: "/images/team/josue.jpg",
                fallbackInitials: "JH",
              },
            ].map((member, i) => (
              <FadeIn key={member.name} delay={i * 100}>
                <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all text-center flex flex-col items-center h-full">
                  <TeamAvatar 
                    imagePath={member.imagePath || undefined}
                    name={member.name}
                    fallbackInitials={member.fallbackInitials}
                  />
                  <p className="font-bold text-gray-900 text-base leading-snug mb-1">
                    {member.name}
                  </p>
                  <span
                    className={`inline-block px-3 py-0.5 rounded-full text-xs font-semibold mb-2 ${member.badgeClass}`}
                  >
                    {member.role}
                  </span>
                  <p className="text-gray-400 text-xs mb-1">{member.location}</p>
                  {member.company && (
                    <p className="text-gray-400 text-xs italic mb-3 leading-snug">
                      {member.company}
                    </p>
                  )}
                  {!member.company && <div className="mb-3" />}
                  <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-5">
                    {member.bio}
                  </p>
                  <a
                    href="#"
                    aria-label="LinkedIn"
                    className="inline-flex items-center justify-center h-8 w-8 rounded-lg bg-gray-100 hover:bg-purple-100 text-gray-500 hover:text-purple-600 transition-colors"
                  >
                    <LinkedInIcon />
                  </a>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Row 2 — 2 cards centered with real image for Marius */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {[
              {
                name: "Fabrice ISHIMWE",
                role: "Project Manager & Head of Operations",
                badgeClass: "bg-amber-100 text-amber-700",
                avatarBg: "bg-amber-500",
                location: "Kigali, Rwanda 🇷🇼",
                bio: "Keeps HausLink running smoothly from end to end. Fabrice oversees project delivery, operational processes, landlord onboarding and quality assurance — ensuring every feature ships on time and every user experience meets HausLink's high standards.",
                imagePath: null,
                fallbackInitials: "FI",
              },
              {
                name: "Marius Kevin IKUZWE",
                role: "Finance Manager",
                badgeClass: "bg-green-100 text-green-700",
                avatarBg: "bg-teal-600",
                location: "Kigali, Rwanda 🇷🇼",
                bio: "Manages HausLink's financial operations, reporting and compliance. Marius ensures every franc collected through the platform is accounted for accurately — giving landlords, tenants and investors full confidence in HausLink's financial integrity.",
                imagePath: "/images/team/marius.jpg",
                fallbackInitials: "MK",
              },
            ].map((member, i) => (
              <FadeIn key={member.name} delay={i * 100}>
                <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all text-center flex flex-col items-center h-full">
                  <TeamAvatar 
                    imagePath={member.imagePath || undefined}
                    name={member.name}
                    fallbackInitials={member.fallbackInitials}
                  />
                  <p className="font-bold text-gray-900 text-base leading-snug mb-1">
                    {member.name}
                  </p>
                  <span
                    className={`inline-block px-3 py-0.5 rounded-full text-xs font-semibold mb-2 ${member.badgeClass}`}
                  >
                    {member.role}
                  </span>
                  <p className="text-gray-400 text-xs mb-3">{member.location}</p>
                  <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-5">
                    {member.bio}
                  </p>
                  <a
                    href="#"
                    aria-label="LinkedIn"
                    className="inline-flex items-center justify-center h-8 w-8 rounded-lg bg-gray-100 hover:bg-purple-100 text-gray-500 hover:text-purple-600 transition-colors"
                  >
                    <LinkedInIcon />
                  </a>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Hiring banner */}
          <div className="mt-12 rounded-2xl bg-purple-50 border border-purple-100 p-8 text-center">
            <p className="text-2xl font-bold text-gray-900 mb-2">🚀 Join the HausLink Team</p>
            <p className="text-gray-600 mb-6 max-w-xl mx-auto">
              We are a growing team passionate about transforming property management across
              Africa. If you share our vision we want to hear from you.
            </p>
            <Link
              href="/contact"
              className="inline-block px-6 py-3 text-sm font-semibold text-white bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors"
            >
              Get in Touch →
            </Link>
          </div>
        </div>
      </section>

      {/* ── NUMBERS ── */}
      <section className="py-20 px-6 text-white text-center" style={{ backgroundColor: "#1e2a4a" }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">HausLink by the Numbers</h2>
          <p className="text-gray-400 text-lg mb-12">Growing every day</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {(
              [
                {
                  display: (
                    <>
                      <AnimatedCounter target={1200} />+
                    </>
                  ),
                  label: "Properties listed",
                },
                {
                  display: (
                    <>
                      <AnimatedCounter target={500} />+
                    </>
                  ),
                  label: "Active tenants",
                },
                {
                  display: <AnimatedCounter target={374} />,
                  label: "Verified landlords",
                },
                {
                  display: (
                    <>
                      RWF <AnimatedCounter target={89} />M+
                    </>
                  ),
                  label: "Rent processed monthly",
                },
                {
                  display: <>3 Countries</>,
                  label: "Rwanda, Uganda, Kenya",
                },
                {
                  display: <>4.9 / 5 ⭐</>,
                  label: "Average user rating",
                },
              ] as { display: ReactNode; label: string }[]
            ).map((stat) => (
              <div
                key={stat.label}
                className="bg-white/5 rounded-2xl p-8 border border-white/10"
              >
                <p className="text-3xl sm:text-4xl font-bold text-white mb-2">{stat.display}</p>
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRESS & RECOGNITION ── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
              Press &amp; Recognition
            </h2>
            <p className="text-gray-500 text-lg">What people are saying about HausLink</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                outlet: "The New Times",
                quote:
                  "HausLink is transforming how Kigali residents find and manage rental properties in the city",
                date: "January 2026",
              },
              {
                outlet: "KT Press",
                quote:
                  "The Rwandan startup making property management accessible to everyone through mobile money integration",
                date: "March 2026",
              },
              {
                outlet: "East African Business Week",
                quote:
                  "One of East Africa's most promising property tech startups to watch in 2026",
                date: "April 2026",
              },
            ].map((item, i) => (
              <FadeIn key={item.outlet} delay={i * 100}>
                <div className="border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow h-full flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-10 w-10 rounded-lg bg-gray-100 flex items-center justify-center shrink-0">
                      <svg
                        className="h-5 w-5 text-gray-500"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l4 4v10a2 2 0 01-2 2z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 12h6M9 16h4"
                        />
                      </svg>
                    </div>
                    <p className="font-bold text-gray-900">{item.outlet}</p>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed italic flex-1 mb-4">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <p className="text-xs text-gray-400">{item.date}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── PARTNERS ── */}
      <PartnersSection />

      {/* ── CONTACT CTA ── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <FadeIn>
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                  Want to Know More?
                </h2>
                <p className="text-gray-500 text-lg">We would love to hear from you</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-xl bg-purple-100 flex items-center justify-center text-lg shrink-0">
                    📧
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">
                      Email us
                    </p>
                    <a
                      href="mailto:hello@hauslink.com"
                      className="text-gray-900 font-medium hover:text-purple-600 transition-colors"
                    >
                      hello@hauslink.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-xl bg-green-100 flex items-center justify-center text-lg shrink-0">
                    💬
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">
                      WhatsApp
                    </p>
                    <a
                      href="tel:+250788347887"
                      className="text-gray-900 font-medium hover:text-green-600 transition-colors"
                    >
                      +250 788 347 887
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-xl bg-blue-100 flex items-center justify-center text-lg shrink-0">
                    📍
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">
                      Visit us
                    </p>
                    <p className="text-gray-900 font-medium">Kigali, Rwanda</p>
                  </div>
                </div>
              </div>

              <Link
                href="/contact"
                className="inline-block px-6 py-3 text-sm font-semibold text-white bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors"
              >
                Contact Us →
              </Link>
            </div>
          </FadeIn>

          {/* Right */}
          <FadeIn delay={150}>
            <div
              className="rounded-2xl p-8 space-y-5"
              style={{ backgroundColor: "#1e2a4a" }}
            >
              <p className="text-2xl font-bold text-white">🚀 Ready to Get Started?</p>
              <p className="text-gray-300 leading-relaxed">
                Join thousands of landlords and tenants already using HausLink
              </p>
              <div className="space-y-3">
                <Link
                  href="/register"
                  className="block w-full text-center px-6 py-3 text-sm font-semibold text-white bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors"
                >
                  I&apos;m a Tenant — Sign Up Free
                </Link>
                <Link
                  href="/register"
                  className="block w-full text-center px-6 py-3 text-sm font-semibold text-green-400 border border-green-500 hover:bg-green-900/30 rounded-lg transition-colors"
                >
                  I&apos;m a Landlord — List Free
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </div>
  );
}