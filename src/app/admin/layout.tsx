'use client';

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { icon: "📊", label: "Dashboard", href: "/admin" },
  { icon: "🏠", label: "Properties", href: "/admin/properties" },
  { icon: "👥", label: "Users", href: "/admin/users" },
  { icon: "📋", label: "Applications", href: "/admin/applications" },
  { icon: "🔑", label: "Tenancies", href: "/admin/tenancies" },
  { icon: "💳", label: "Payments", href: "/admin/payments" },
  { icon: "🔧", label: "Maintenance", href: "/admin/maintenance" },
  { icon: "💬", label: "Messages", href: "/admin/messages" },
  { icon: "📈", label: "Analytics", href: "/admin/analytics" },
  { icon: "🚨", label: "Reports & Flags", href: "/admin/reports" },
  { icon: "⚙️", label: "Settings", href: "/admin/settings" },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname.startsWith(href);
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* ── Sidebar ─────────────────────────────────────────────────────── */}
      <aside
        className="flex flex-col shrink-0 h-screen overflow-y-auto"
        style={{ backgroundColor: "#1e2a4a", width: "260px" }}
      >
        {/* Logo + Badge */}
        <div className="flex flex-col items-center pt-6 pb-4 px-4 border-b border-white/10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hauslink-logo.png"
            alt="HausLink"
            style={{ height: "40px" }}
            className="w-auto object-contain"
          />
          <span className="mt-2 bg-red-600 text-white text-xs font-extrabold tracking-widest px-3 py-0.5 rounded-full">
            ADMIN PANEL
          </span>
        </div>

        {/* Admin avatar + info */}
        <div className="flex flex-col items-center py-5 px-4 border-b border-white/10">
          <div
            className="h-14 w-14 rounded-full flex items-center justify-center text-base font-bold mb-2.5"
            style={{
              backgroundColor: "#0f1a30",
              border: "2.5px solid #d4af37",
              color: "#d4af37",
            }}
          >
            JH
          </div>
          <p className="text-white text-sm font-bold">Joshua Heri</p>
          <p className="text-xs font-semibold mt-0.5" style={{ color: "#d4af37" }}>
            Super Admin
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {NAV.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive(item.href)
                  ? "bg-indigo-600 text-white"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span className="text-base leading-none">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* Bottom buttons */}
        <div className="px-3 pb-5 pt-3 border-t border-white/10 space-y-2">
          <Link
            href="/"
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm text-white/60 border border-white/20 hover:bg-white/10 hover:text-white transition-colors"
          >
            <svg
              className="h-4 w-4 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
            View Live Site
          </Link>
          <button className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-colors">
            <svg
              className="h-4 w-4 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
            Log Out
          </button>
        </div>
      </aside>

      {/* ── Main content ─────────────────────────────────────────────────── */}
      <main className="flex-1 min-w-0 overflow-y-auto bg-gray-50">{children}</main>
    </div>
  );
}




