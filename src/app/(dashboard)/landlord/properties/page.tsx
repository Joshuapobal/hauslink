"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

// ─── Types ────────────────────────────────────────────────────────────────────

type Status = "Available" | "Rented" | "Draft" | "Sold";

interface Property {
  id: string;
  name: string;
  location: string;
  type: string;
  status: Status;
  price: string;
  priceLabel: string;
  beds: number;
  baths: number;
  sqm: number;
  views: number;
  enquiries: number;
  applications: number;
  published: string;
  publishedSort: number;
  gradient: string;
  tenant?: string;
  leaseEnds?: string;
  nextPayment?: string;
  nextPaymentAmount?: string;
  isDraft?: boolean;
}

// ─── Static data ──────────────────────────────────────────────────────────────

const INITIAL_PROPERTIES: Property[] = [
  {
    id: "p1",
    name: "Modern 3 Bed Apartment - Kacyiru",
    location: "Kacyiru, Kigali",
    type: "Apartment",
    status: "Rented",
    price: "RWF 450,000",
    priceLabel: "/month",
    beds: 3,
    baths: 2,
    sqm: 85,
    views: 247,
    enquiries: 12,
    applications: 5,
    published: "15 Jan 2026",
    publishedSort: 20260115,
    gradient: "from-slate-200 to-slate-300",
    tenant: "Joshua Heri",
    leaseEnds: "31 Dec 2026",
    nextPayment: "1 Jun 2026",
    nextPaymentAmount: "RWF 450,000",
  },
  {
    id: "p2",
    name: "Executive Studio - Kimihurura",
    location: "Kimihurura, Kigali",
    type: "Studio",
    status: "Available",
    price: "RWF 280,000",
    priceLabel: "/month",
    beds: 1,
    baths: 1,
    sqm: 42,
    views: 134,
    enquiries: 8,
    applications: 3,
    published: "1 Feb 2026",
    publishedSort: 20260201,
    gradient: "from-emerald-200 to-emerald-300",
  },
  {
    id: "p3",
    name: "4 Bed Family House - Gisozi",
    location: "Gisozi, Kigali",
    type: "House",
    status: "Available",
    price: "RWF 850,000",
    priceLabel: "/month",
    beds: 4,
    baths: 3,
    sqm: 180,
    views: 89,
    enquiries: 4,
    applications: 1,
    published: "10 Mar 2026",
    publishedSort: 20260310,
    gradient: "from-amber-200 to-amber-300",
  },
  {
    id: "p4",
    name: "Office Space - CBD Kigali",
    location: "CBD, Kigali",
    type: "Office",
    status: "Rented",
    price: "RWF 1,200,000",
    priceLabel: "/month",
    beds: 0,
    baths: 2,
    sqm: 120,
    views: 312,
    enquiries: 15,
    applications: 7,
    published: "5 Nov 2025",
    publishedSort: 20251105,
    gradient: "from-blue-200 to-blue-300",
    tenant: "ABC Company Ltd",
    leaseEnds: "30 Jun 2026",
    nextPayment: "1 Jun 2026",
    nextPaymentAmount: "RWF 1,200,000",
  },
  {
    id: "p5",
    name: "Cosy 2 Bed Apartment - Remera",
    location: "Remera, Kigali",
    type: "Apartment",
    status: "Available",
    price: "RWF 320,000",
    priceLabel: "/month",
    beds: 2,
    baths: 1,
    sqm: 65,
    views: 56,
    enquiries: 3,
    applications: 1,
    published: "20 Apr 2026",
    publishedSort: 20260420,
    gradient: "from-violet-200 to-violet-300",
  },
  {
    id: "p6",
    name: "Land Plot - Nyagatare",
    location: "Nyagatare, Rwanda",
    type: "Land",
    status: "Draft",
    price: "RWF 25,000,000",
    priceLabel: " (For Sale)",
    beds: 0,
    baths: 0,
    sqm: 2000,
    views: 0,
    enquiries: 0,
    applications: 0,
    published: "Draft since: 14 May 2026",
    publishedSort: 20260514,
    gradient: "from-stone-200 to-stone-300",
    isDraft: true,
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

const STATUS_STYLES: Record<Status, string> = {
  Available: "bg-green-500 text-white",
  Rented: "bg-blue-500 text-white",
  Draft: "bg-gray-400 text-white",
  Sold: "bg-gray-800 text-white",
};

function parsePrice(price: string): number {
  return parseInt(price.replace(/[^\d]/g, ""), 10) || 0;
}

// ─── Property Card (Grid View) ────────────────────────────────────────────────

function PropertyCard({
  prop,
  menuOpen,
  onMenuToggle,
  onDelete,
  onPause,
}: {
  prop: Property;
  menuOpen: boolean;
  onMenuToggle: () => void;
  onDelete: () => void;
  onPause: () => void;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow">
      {/* Image area */}
      <div className={`relative h-48 bg-gradient-to-br ${prop.gradient} flex items-center justify-center`}>
        <svg className="h-12 w-12 text-white/40" fill="none" stroke="currentColor" strokeWidth={1} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>

        {/* Status badge */}
        <span className={`absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full ${STATUS_STYLES[prop.status]}`}>
          {prop.status}
        </span>

        {/* Type badge */}
        <span className="absolute top-3 right-10 text-xs font-semibold px-2.5 py-1 rounded-full text-white" style={{ backgroundColor: "#1e2a4a" }}>
          {prop.type}
        </span>

        {/* Three-dot menu */}
        <div className="absolute top-2.5 right-2.5">
          <button
            onClick={(e) => { e.stopPropagation(); onMenuToggle(); }}
            className="h-7 w-7 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow text-gray-700 transition-colors"
          >
            <span className="text-lg leading-none">⋮</span>
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-8 w-48 bg-white rounded-xl shadow-xl border border-gray-100 z-20 py-1 overflow-hidden">
              {[
                { icon: "✏️", label: "Edit Listing" },
                { icon: "👁", label: "Preview Listing" },
                { icon: "📋", label: "Duplicate Listing" },
                { icon: "⏸️", label: "Pause Listing", action: onPause },
                { icon: "🗑️", label: "Delete Listing", action: onDelete, danger: true },
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={(e) => { e.stopPropagation(); item.action ? item.action() : undefined; }}
                  className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-sm transition-colors text-left ${
                    item.danger ? "text-red-600 hover:bg-red-50" : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span>{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* View count */}
        <div className="absolute bottom-2.5 left-3 text-xs text-white/90 font-medium bg-black/30 px-2 py-0.5 rounded-full backdrop-blur-sm">
          👁 {prop.views} views
        </div>
      </div>

      {/* Card body */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-sm font-bold text-gray-900 mb-1 leading-snug">{prop.name}</h3>
        <p className="text-xs text-gray-500 flex items-center gap-1 mb-2">
          <svg className="h-3 w-3 shrink-0 text-red-400" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          {prop.location}
        </p>
        <p className="text-sm font-extrabold text-green-600 mb-2">
          {prop.price}<span className="text-xs font-normal text-gray-400">{prop.priceLabel}</span>
        </p>
        <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
          {prop.beds > 0 && <span>🛏 {prop.beds}</span>}
          {prop.baths > 0 && <span>🚿 {prop.baths}</span>}
          <span>📐 {prop.sqm}sqm</span>
        </div>

        {/* Performance row */}
        <div className="bg-gray-50 rounded-lg px-3 py-2 flex items-center justify-between text-xs text-gray-600 mb-3">
          <span>👁 {prop.views} views</span>
          <span className="text-gray-300">·</span>
          <span>💬 {prop.enquiries} enquiries</span>
          <span className="text-gray-300">·</span>
          <span>📋 {prop.applications} apps</span>
        </div>

        {/* Tenant info (if rented) */}
        {prop.tenant && (
          <div className="border-l-4 border-green-500 bg-green-50 rounded-r-lg px-3 py-2 mb-3 text-xs space-y-0.5">
            <p className="font-semibold text-gray-800">🔑 Rented to: {prop.tenant}</p>
            <p className="text-gray-500">Lease ends: {prop.leaseEnds}</p>
            <p className="text-gray-500">Next payment: {prop.nextPayment} — {prop.nextPaymentAmount}</p>
          </div>
        )}

        {/* Draft CTA */}
        {prop.isDraft && (
          <div className="mb-3">
            <Link href="/landlord/properties/add" className="text-xs font-semibold text-amber-600 hover:text-amber-700 transition-colors">
              Complete and publish →
            </Link>
          </div>
        )}

        {/* Spacer */}
        <div className="flex-1" />

        {/* Card footer */}
        <div className="border-t border-gray-100 pt-3 flex items-center justify-between mt-2">
          <p className={`text-xs ${prop.isDraft ? "text-gray-400 italic" : "text-gray-400"}`}>
            {prop.isDraft ? "Draft — Not published" : `Published ${prop.published}`}
          </p>
          <div className="flex gap-1.5">
            <Link
              href="/landlord/properties/add"
              className="px-3 py-1.5 text-xs font-semibold text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Edit
            </Link>
            <Link
              href="/properties/1"
              className="px-3 py-1.5 text-xs font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              View
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function LandlordPropertiesPage() {
  const [properties, setProperties] = useState<Property[]>(INITIAL_PROPERTIES);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [deleteModal, setDeleteModal] = useState<{ open: boolean; id: string; name: string; applications: number }>({
    open: false, id: "", name: "", applications: 0,
  });
  const [pauseModal, setPauseModal] = useState<{ open: boolean; id: string; name: string }>({
    open: false, id: "", name: "",
  });
  const pageRef = useRef<HTMLDivElement>(null);

  // Close menu on outside click
  useEffect(() => {
    function handleClick() { setOpenMenuId(null); }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Derived: filter + sort
  const filtered = properties
    .filter((p) => {
      const matchSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchStatus = statusFilter === "all" || p.status === statusFilter;
      const matchType = typeFilter === "all" || p.type === typeFilter;
      return matchSearch && matchStatus && matchType;
    })
    .sort((a, b) => {
      if (sortBy === "newest") return b.publishedSort - a.publishedSort;
      if (sortBy === "oldest") return a.publishedSort - b.publishedSort;
      if (sortBy === "price_high") return parsePrice(b.price) - parsePrice(a.price);
      if (sortBy === "price_low") return parsePrice(a.price) - parsePrice(b.price);
      if (sortBy === "views") return b.views - a.views;
      return 0;
    });

  const counts = {
    total: properties.length,
    available: properties.filter((p) => p.status === "Available").length,
    rented: properties.filter((p) => p.status === "Rented").length,
    draft: properties.filter((p) => p.status === "Draft").length,
  };

  function handleDelete() {
    setProperties((prev) => prev.filter((p) => p.id !== deleteModal.id));
    setDeleteModal({ open: false, id: "", name: "", applications: 0 });
  }

  const anyModalOpen = deleteModal.open || pauseModal.open;

  return (
    <div ref={pageRef} className="p-6 min-h-screen bg-gray-50 space-y-6">

      {/* ── Top bar ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-gray-900">My Properties</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage all your property listings</p>
        </div>
        <Link
          href="/landlord/properties/add"
          className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Add New Property
        </Link>
      </div>

      {/* ── Stats row ─────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          {
            label: "Total Listings",
            value: counts.total,
            sub: "All your properties",
            iconBg: "bg-blue-100",
            iconColor: "text-blue-600",
            icon: (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            ),
          },
          {
            label: "Available",
            value: counts.available,
            sub: "Ready for tenants",
            iconBg: "bg-green-100",
            iconColor: "text-green-600",
            icon: (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ),
          },
          {
            label: "Rented",
            value: counts.rented,
            sub: "Currently occupied",
            iconBg: "bg-purple-100",
            iconColor: "text-purple-600",
            icon: (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
            ),
          },
          {
            label: "Draft",
            value: counts.draft,
            sub: "Not yet published",
            iconBg: "bg-gray-100",
            iconColor: "text-gray-500",
            icon: (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            ),
          },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-4">
            <div className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 ${stat.iconBg} ${stat.iconColor}`}>
              {stat.icon}
            </div>
            <div className="min-w-0">
              <p className="text-xs text-gray-500 font-medium">{stat.label}</p>
              <p className="text-xl font-extrabold text-gray-900 leading-tight">{stat.value}</p>
              <p className="text-xs text-gray-400">{stat.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Filter & search bar ───────────────────────────────────────────────── */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 flex flex-wrap items-center gap-3">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px]">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search your properties..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm text-black placeholder-gray-400 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>

        {/* Status filter */}
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 text-sm text-black bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <option className="text-black" value="all">All Status</option>
          <option className="text-black" value="Available">Available</option>
          <option className="text-black" value="Rented">Rented</option>
          <option className="text-black" value="Draft">Draft</option>
          <option className="text-black" value="Sold">Sold</option>
        </select>

        {/* Type filter */}
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="px-3 py-2 text-sm text-black bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <option className="text-black" value="all">All Types</option>
          <option className="text-black" value="Apartment">Apartment</option>
          <option className="text-black" value="House">House</option>
          <option className="text-black" value="Studio">Studio</option>
          <option className="text-black" value="Office">Office</option>
          <option className="text-black" value="Land">Land</option>
        </select>

        {/* Sort */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-3 py-2 text-sm text-black bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <option className="text-black" value="newest">Newest First</option>
          <option className="text-black" value="oldest">Oldest First</option>
          <option className="text-black" value="price_high">Price High to Low</option>
          <option className="text-black" value="price_low">Price Low to High</option>
          <option className="text-black" value="views">Most Views</option>
        </select>

        {/* View toggle */}
        <div className="flex items-center bg-gray-100 rounded-lg p-1 gap-0.5 ml-auto">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded-md transition-colors ${viewMode === "grid" ? "bg-white shadow text-indigo-600" : "text-gray-400 hover:text-gray-600"}`}
            title="Grid view"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-2 rounded-md transition-colors ${viewMode === "list" ? "bg-white shadow text-indigo-600" : "text-gray-400 hover:text-gray-600"}`}
            title="List view"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Results count */}
      {(searchQuery || statusFilter !== "all" || typeFilter !== "all") && (
        <p className="text-xs text-gray-500 -mt-2">
          Showing {filtered.length} of {properties.length} properties
        </p>
      )}

      {/* ── Empty state ───────────────────────────────────────────────────────── */}
      {filtered.length === 0 && (
        <div className="bg-white rounded-xl border border-gray-200 py-20 flex flex-col items-center text-center">
          <div className="h-20 w-20 rounded-full bg-gray-100 flex items-center justify-center mb-4">
            <svg className="h-10 w-10 text-gray-300" fill="none" stroke="currentColor" strokeWidth={1} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">
            {properties.length === 0 ? "You have not listed any properties yet" : "No properties match your search"}
          </h3>
          <p className="text-sm text-gray-500 mb-6 max-w-xs">
            {properties.length === 0
              ? "Start earning rental income by listing your first property on HausLink"
              : "Try adjusting your filters or search term"}
          </p>
          {properties.length === 0 && (
            <Link
              href="/landlord/properties/add"
              className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Add Your First Property
            </Link>
          )}
        </div>
      )}

      {/* ── Grid view ─────────────────────────────────────────────────────────── */}
      {viewMode === "grid" && filtered.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((prop) => (
            <PropertyCard
              key={prop.id}
              prop={prop}
              menuOpen={openMenuId === prop.id}
              onMenuToggle={() => setOpenMenuId((prev) => (prev === prop.id ? null : prop.id))}
              onDelete={() => { setDeleteModal({ open: true, id: prop.id, name: prop.name, applications: prop.applications }); setOpenMenuId(null); }}
              onPause={() => { setPauseModal({ open: true, id: prop.id, name: prop.name }); setOpenMenuId(null); }}
            />
          ))}
        </div>
      )}

      {/* ── List view ─────────────────────────────────────────────────────────── */}
      {viewMode === "list" && filtered.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  {["Property", "Type", "Status", "Price", "Performance", "Tenant", "Actions"].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-500 px-4 py-3 whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((prop) => (
                  <tr key={prop.id} className="hover:bg-gray-50 transition-colors">
                    {/* Property */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className={`h-12 w-16 rounded-lg bg-gradient-to-br ${prop.gradient} flex items-center justify-center shrink-0`}>
                          <svg className="h-5 w-5 text-white/50" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-gray-900 truncate max-w-[200px]">{prop.name}</p>
                          <p className="text-xs text-gray-400 flex items-center gap-1">
                            <svg className="h-3 w-3 text-red-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                            </svg>
                            {prop.location}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Type */}
                    <td className="px-4 py-3">
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full text-white" style={{ backgroundColor: "#1e2a4a" }}>
                        {prop.type}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_STYLES[prop.status]}`}>
                        {prop.status}
                      </span>
                    </td>

                    {/* Price */}
                    <td className="px-4 py-3">
                      <p className="text-sm font-bold text-green-600 whitespace-nowrap">{prop.price}</p>
                      <p className="text-xs text-gray-400">{prop.priceLabel}</p>
                    </td>

                    {/* Performance */}
                    <td className="px-4 py-3">
                      <div className="text-xs text-gray-600 space-y-0.5">
                        <p>👁 {prop.views} views</p>
                        <p>📋 {prop.applications} apps</p>
                      </div>
                    </td>

                    {/* Tenant */}
                    <td className="px-4 py-3">
                      {prop.tenant ? (
                        <p className="text-sm font-medium text-gray-800">{prop.tenant}</p>
                      ) : (
                        <span className="text-gray-400 text-sm">—</span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <Link href="/properties/1" className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors whitespace-nowrap">
                          👁 View
                        </Link>
                        <Link href="/landlord/properties/add" className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors whitespace-nowrap">
                          ✏️ Edit
                        </Link>
                        <div className="relative">
                          <button
                            onClick={(e) => { e.stopPropagation(); setOpenMenuId((prev) => prev === prop.id + "_list" ? null : prop.id + "_list"); }}
                            className="px-2.5 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                          >
                            ⋮ More
                          </button>
                          {openMenuId === prop.id + "_list" && (
                            <div className="absolute right-0 top-8 w-44 bg-white rounded-xl shadow-xl border border-gray-100 z-20 py-1 overflow-hidden">
                              <button
                                onClick={(e) => { e.stopPropagation(); setPauseModal({ open: true, id: prop.id, name: prop.name }); setOpenMenuId(null); }}
                                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 text-left"
                              >
                                ⏸️ Pause Listing
                              </button>
                              <button
                                onClick={(e) => { e.stopPropagation(); setDeleteModal({ open: true, id: prop.id, name: prop.name, applications: prop.applications }); setOpenMenuId(null); }}
                                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 text-left"
                              >
                                🗑️ Delete
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── Tips banner ───────────────────────────────────────────────────────── */}
      <div className="rounded-xl bg-indigo-50 border border-indigo-100 px-5 py-4 flex items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="text-xl shrink-0">💡</span>
          <div>
            <p className="text-sm font-bold text-indigo-900">Properties with 10+ photos get 3× more views</p>
            <p className="text-xs text-indigo-600 mt-0.5">Add more photos to your listings to attract more tenants</p>
          </div>
        </div>
        <Link
          href="/landlord/properties/add"
          className="shrink-0 text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors whitespace-nowrap"
        >
          Improve Your Listings →
        </Link>
      </div>

      {/* ── Modals backdrop ───────────────────────────────────────────────────── */}
      {anyModalOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4"
          onClick={() => { setDeleteModal({ open: false, id: "", name: "", applications: 0 }); setPauseModal({ open: false, id: "", name: "" }); }}
        >
          {/* ── Delete Modal ─────────────────────────────────────────────────── */}
          {deleteModal.open && (
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
              <div className="flex flex-col items-center text-center mb-5">
                <div className="h-14 w-14 rounded-full bg-red-100 flex items-center justify-center mb-3">
                  <svg className="h-7 w-7 text-red-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900">Delete this listing?</h3>
                <p className="text-sm font-semibold text-gray-700 mt-1">{deleteModal.name}</p>
                <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                  This action cannot be undone. The listing will be permanently removed from HausLink. Any active applications will be cancelled.
                </p>
              </div>

              {deleteModal.applications > 0 && (
                <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 mb-5 flex items-start gap-2.5">
                  <span className="text-red-500 shrink-0 mt-0.5">⚠️</span>
                  <p className="text-sm text-red-700">
                    This property has <strong>{deleteModal.applications} active applications</strong>. Deleting it will notify all applicants that the listing is no longer available.
                  </p>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => setDeleteModal({ open: false, id: "", name: "", applications: 0 })}
                  className="flex-1 px-4 py-2.5 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  className="flex-1 px-4 py-2.5 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors"
                >
                  Yes, Delete Permanently
                </button>
              </div>
            </div>
          )}

          {/* ── Pause Modal ──────────────────────────────────────────────────── */}
          {pauseModal.open && (
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
              <div className="flex flex-col items-center text-center mb-5">
                <div className="h-14 w-14 rounded-full bg-amber-100 flex items-center justify-center mb-3">
                  <svg className="h-7 w-7 text-amber-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900">Pause this listing?</h3>
                <p className="text-sm font-semibold text-gray-700 mt-1">{pauseModal.name}</p>
                <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                  The listing will be hidden from search results but all data will be saved. You can unpause it at any time.
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setPauseModal({ open: false, id: "", name: "" })}
                  className="flex-1 px-4 py-2.5 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setPauseModal({ open: false, id: "", name: "" })}
                  className="flex-1 px-4 py-2.5 text-sm font-bold text-white bg-amber-500 hover:bg-amber-600 rounded-xl transition-colors"
                >
                  Yes, Pause Listing
                </button>
              </div>
            </div>
          )}
        </div>
      )}

    </div>
  );
}
