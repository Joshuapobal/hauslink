"use client";
/* eslint-disable react-hooks/immutability */
/* eslint-disable @typescript-eslint/no-explicit-any */
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseClient } from "@/lib/supabase/client";

// ─── Data ────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Features",     href: "#features" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Pricing",      href: "/pricing" },
  { label: "About",        href: "/about" },
  { label: "Contact",      href: "/contact" },
  { label: "FAQ",          href: "#faq" },
];

const FEATURES = [
  {
    color: "bg-blue-100",
    iconColor: "text-blue-600",
    title: "Property Management",
    description:
      "Easily manage property listings, track occupancy, and organize important property documents in one place.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 9.75L12 3l9 6.75V21H3V9.75z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 21V12h6v9" />
      </svg>
    ),
  },
  {
    color: "bg-blue-100",
    iconColor: "text-blue-600",
    title: "Rent Payments",
    description:
      "Send and receive rent payments securely, set up automatic payments, and track payment history.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8v1m0 8v1M9 12H3m18 0h-6" />
      </svg>
    ),
  },
  {
    color: "bg-green-100",
    iconColor: "text-green-600",
    title: "Maintenance Requests",
    description:
      "Submit and track maintenance requests with photos, get real-time updates on progress.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
      </svg>
    ),
  },
  {
    color: "bg-yellow-100",
    iconColor: "text-yellow-600",
    title: "Seamless Communication",
    description:
      "Built-in messaging system for direct communication between tenants and landlords.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    color: "bg-purple-100",
    iconColor: "text-purple-600",
    title: "Property Search",
    description:
      "Find the perfect rental property with advanced search filters and detailed property information.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
      </svg>
    ),
  },
  {
    color: "bg-red-100",
    iconColor: "text-red-600",
    title: "Secure Applications",
    description:
      "Submit and review rental applications securely with document uploads and application tracking.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
];

const TESTIMONIALS = [
  {
    stars: 5,
    quote:
      "HausLink made rent collection effortless. No more chasing tenants — the system handles everything and sends automated reminders. I get payments on time, every time.",
    name: "Grace Wanjiku",
    role: "Property Owner",
    initials: "GW",
  },
  {
    stars: 5,
    quote:
      "Reported a maintenance request through the app on a Sunday and it was resolved in a day! The communication with my landlord has never been this smooth.",
    name: "David Mugisha",
    role: "Kigali, Rwanda",
    initials: "DM",
  },
  {
    stars: 5,
    quote:
      "Managing 23 properties across town used to be chaos. Now everything is organized in one place and my tenants pay via mobile money!",
    name: "Sarah Nakato",
    role: "Property Manager",
    initials: "SK",
  },
];

const STATS = [
  { value: "1,200+", label: "Active Properties" },
  { value: "500+",   label: "Happy Tenants" },
  { value: "4.9★",  label: "User Rating" },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5 mb-3">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const [user, setUser] = useState<any>(null);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const supabase = supabaseClient();

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const { data: { user }, error } = await supabase.auth.getUser();
      
      if (error || !user) {
        setLoading(false);
        return;
      }

      setUser(user);

      // Fetch user profile to get role (but don't auto-redirect)
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .maybeSingle();

      if (profile) {
        setUserRole(profile.role);
      }
    } catch (error) {
      console.error("Error checking user:", error);
    } finally {
      setLoading(false);
    }
  };

  const getDashboardLink = () => {
    if (userRole === "tenant") return "/tenant";
    if (userRole === "landlord") return "/landlord";
    if (userRole === "admin") return "/admin/dashboard";
    if (userRole === "property_manager") return "/property-manager/dashboard";
    return "/dashboard";
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">

      {/* ── NAVBAR ── */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">

        {/* ── Desktop row (md+): logo | nav links | auth ── */}
        <div className="hidden md:flex max-w-7xl mx-auto px-6 h-16 items-center justify-between gap-6">
          {/* Logo */}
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

          {/* Center nav */}
          <nav className="flex items-center gap-7">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-sm text-gray-600 hover:text-indigo-600 transition-colors font-medium"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Auth - Show different buttons if user is logged in */}
          <div className="flex items-center gap-3 shrink-0">
            {user ? (
              <>
                <Link
                  href={getDashboardLink()}
                  className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
                >
                  Dashboard
                </Link>
                <button
                  onClick={async () => {
                    await supabase.auth.signOut();
                    setUser(null);
                    setUserRole(null);
                    router.push('/');
                    router.refresh();
                  }}
                  className="text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors">
                  Log in
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 text-sm font-semibold text-white rounded-lg bg-indigo-500 hover:bg-indigo-600 transition-colors"
                >
                  Start Free Trials
                </Link>
              </>
            )}
          </div>
        </div>

        {/* ── Mobile row 1 (below md): logo + auth buttons ── */}
        <div className="flex md:hidden items-center justify-between px-4 h-14">
          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/hauslink-logo.png" alt="" width={36} height={36} className="object-contain" />
            <p className="text-base font-bold text-gray-900">HausLink</p>
          </div>

          {/* Auth */}
          <div className="flex items-center gap-2 shrink-0">
            {user ? (
              <>
                <Link href={getDashboardLink()} className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors">
                  Dashboard
                </Link>
                <button
                  onClick={async () => {
                    await supabase.auth.signOut();
                    setUser(null);
                    setUserRole(null);
                    router.push('/');
                    router.refresh();
                  }}
                  className="text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors">
                  Log in
                </Link>
                <Link
                  href="/register"
                  className="px-3 py-1.5 text-xs font-semibold text-white rounded-lg bg-indigo-500 hover:bg-indigo-600 transition-colors"
                >
                  Free Trial
                </Link>
              </>
            )}
          </div>
        </div>

        {/* ── Mobile row 2 (below md): horizontal scrollable nav pills ── */}
        <div
          className="flex md:hidden border-t border-gray-100 overflow-x-auto [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" } as React.CSSProperties}
        >
          <div className="inline-flex items-center gap-1 px-4 h-10">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="shrink-0 text-[13px] font-medium text-gray-600 px-3 py-1.5 rounded-md whitespace-nowrap hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* ── HERO ── */}
      <section
        className="flex-1 flex items-center"
        style={{ backgroundColor: "#1e2a4a" }}
      >
        <div className="w-full max-w-7xl mx-auto px-4 py-8 md:px-6 md:py-20 grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center">
          {/* Left text — full width on mobile, 3/5 on desktop */}
          <div className="lg:col-span-3 space-y-5 md:space-y-6">
            <h1 className="text-[36px] leading-tight sm:text-5xl lg:text-6xl font-bold text-white">
              Find Homes. Manage Properties.{" "}
              <span style={{ color: "#22c55e" }}>All-in-HausLink.</span>
            </h1>
            <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-xl">
              Built for both landlords and tenants, HausLink simplifies property management across the continent — from rental search to payment, communication, and maintenance.
            </p>
            {/* Buttons: stacked full-width on mobile, inline on sm+ */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                href={user ? getDashboardLink() : "/register"}
                className="w-full sm:w-auto text-center px-6 py-3 text-sm font-semibold text-white bg-indigo-500 hover:bg-indigo-600 rounded-lg transition-colors"
              >
                {user ? "Go to Dashboard" : "I'm a Landlord"}
              </Link>
              <Link
                href={user ? getDashboardLink() : "/register"}
                className="w-full sm:w-auto text-center px-6 py-3 text-sm font-semibold text-white bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
              >
                {user ? "Go to Dashboard" : "I'm a Tenant"}
              </Link>
            </div>
          </div>

          {/* Right image — hidden on mobile, shown on lg+ */}
          <div className="hidden lg:block lg:col-span-2">
            <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/easy-rent-payments-on-the-go-with-HausLink.png"
                alt=""
                className="w-full h-52 object-cover"
              />
              <div className="px-5 py-4">
                <p className="text-gray-400 text-sm italic text-center">
                  Easy rent payments on the go with HausLink
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="bg-white py-14 md:py-20 px-4 md:px-6 scroll-mt-24 md:scroll-mt-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 md:mb-14">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              The Renting Riddle, Solved.
            </h2>
            <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto">
              Everything you need for house searching and property management, all in one platform.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {FEATURES.map((feature) => {
              const inner = (
                <>
                  <div className={`inline-flex items-center justify-center h-12 w-12 rounded-xl ${feature.color} ${feature.iconColor} mb-4`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-base font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
                </>
              );
              return feature.title === "Property Search" ? (
                <Link
                  key={feature.title}
                  href={user ? "/properties" : "/register"}
                  className="block border border-gray-100 rounded-2xl p-4 md:p-6 hover:shadow-md transition-shadow"
                >
                  {inner}
                </Link>
              ) : (
                <div
                  key={feature.title}
                  className="border border-gray-100 rounded-2xl p-4 md:p-6 hover:shadow-md transition-shadow"
                >
                  {inner}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section
        id="testimonials"
        className="py-14 md:py-20 px-4 md:px-6 scroll-mt-24 md:scroll-mt-16"
        style={{ backgroundColor: "#f8fafc" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 md:mb-14">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Loved by Landlords &amp; Tenants
            </h2>
            <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto">
              See how HausLink is transforming property management across East Africa
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-gray-100">
                <StarRating count={t.stars} />
                <p className="text-gray-600 text-sm leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div
                    className="h-10 w-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                    style={{ backgroundColor: "#6366f1" }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-14 md:py-20 px-4 md:px-6 text-center" style={{ backgroundColor: "#1e2a4a" }}>
        <div className="max-w-3xl mx-auto space-y-5 md:space-y-6">
          <p className="text-4xl">🏠</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
            Ready to simplify your rental experience?
          </h2>
          <p className="text-gray-300 text-base md:text-lg">
            Join thousands of tenants and landlords who are already experiencing fast, easy, and direct solutions with HausLink.
          </p>
          {/* Buttons: stacked full-width on mobile, inline centered on sm+ */}
          <div className="flex flex-col sm:flex-row sm:justify-center gap-3 pt-2">
            <Link
              href={user ? "/properties" : "/register"}
              className="w-full sm:w-auto text-center px-6 py-3 text-sm font-semibold text-white bg-indigo-500 hover:bg-indigo-600 rounded-lg transition-colors"
            >
              Start House Hunting
            </Link>
            <Link
              href={user ? getDashboardLink() : "/register"}
              className="w-full sm:w-auto text-center px-6 py-3 text-sm font-semibold text-white bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
            >
              {user ? "Go to Dashboard" : "Manage Properties"}
            </Link>
          </div>

          {/* Stats — 3 across on all screen sizes */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-700">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-xl md:text-2xl font-bold" style={{ color: "#22c55e" }}>
                  {stat.value}
                </p>
                <p className="text-gray-400 text-xs md:text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-gray-950 text-gray-400 py-12 md:py-14 px-4 md:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {/* Col 1 — Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 justify-center sm:justify-start">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/hauslink-logo.png" alt="" width={36} height={36} className="object-contain" />
              <span className="text-white font-bold text-lg">HausLink</span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed text-center sm:text-left">
              The smart property management platform across Africa. Connecting landlords and tenants through technology.
            </p>
          </div>

          {/* Col 2 — Navigation */}
          <div className="text-center sm:text-left">
            <h4 className="text-white font-semibold text-sm mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Features",         href: "#features" },
                { label: "About",            href: "/about" },
                { label: "Contact",          href: "/contact" },
                { label: "Pricing",          href: "/pricing" },
                { label: "Terms of Service", href: "/terms" },
                { label: "Privacy Policy",   href: "/privacy" },
              ].map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="hover:text-white transition-colors">{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Support */}
          <div className="text-center sm:text-left">
            <h4 className="text-white font-semibold text-sm mb-4">Support &amp; Contact</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">WhatsApp Support</a></li>
              <li><a href="mailto:support@hauslink.com" className="hover:text-white transition-colors">support@hauslink.com</a></li>
              <li><a href="tel:+250788347887" className="hover:text-white transition-colors">+250 788 347 887</a></li>
              <li>Kigali, Rwanda</li>
            </ul>
          </div>

          {/* Col 4 — Social */}
          <div className="text-center sm:text-left">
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
    </div>
  );
}