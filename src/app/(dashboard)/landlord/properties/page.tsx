/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";

// ─── Types ────────────────────────────────────────────────────────────────────

type Status = "Available" | "Rented" | "Draft" | "Sold";

interface PropertyFromDB {
  id: string;
  name: string;
  description: string | null;
  property_type: string;
  country: string;
  city: string;
  district: string | null;
  rent_amount: number | null;
  sale_price: number | null;
  square_meters: number | null;
  images: string[];
  is_published: boolean;
  created_at: string;
  landlord_id: string;
  units: { count: number };
}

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
  images: string[];
}

const STATUS_STYLES: Record<Status, string> = {
  Available: "bg-green-500 text-white",
  Rented: "bg-blue-500 text-white",
  Draft: "bg-gray-400 text-white",
  Sold: "bg-gray-800 text-white",
};

const PROPERTY_TYPE_MAP: Record<string, string> = {
  apartment: "Apartment",
  house: "House",
  studio: "Studio",
  commercial: "Office",
  land: "Land",
  villa: "Villa",
  townhouse: "Townhouse",
};

// Helper to get gradient based on property type
const getGradient = (type: string): string => {
  const gradients: Record<string, string> = {
    apartment: "from-blue-200 to-blue-300",
    house: "from-emerald-200 to-emerald-300",
    studio: "from-violet-200 to-violet-300",
    commercial: "from-slate-200 to-slate-300",
    land: "from-amber-200 to-amber-300",
    villa: "from-purple-200 to-purple-300",
    townhouse: "from-rose-200 to-rose-300",
  };
  return gradients[type] || "from-gray-200 to-gray-300";
};

// Helper to format price
const formatPrice = (amount: number | null): string => {
  if (!amount) return "RWF 0";
  return `RWF ${amount.toLocaleString()}`;
};

// Helper to parse price for sorting
const parsePrice = (priceStr: string): number => {
  return parseInt(priceStr.replace(/[^\d]/g, ""), 10) || 0;
};

// ─── Property Card Component ─────────────────────────────────────────────────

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
      <div
        className={`relative h-48 bg-gradient-to-br ${prop.gradient} flex items-center justify-center`}
      >
        {prop.images && prop.images.length > 0 ? (
          <img
            src={prop.images[0]}
            alt={prop.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <svg
            className="h-12 w-12 text-white/40"
            fill="none"
            stroke="currentColor"
            strokeWidth={1}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        )}

        <span
          className={`absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full ${STATUS_STYLES[prop.status]}`}
        >
          {prop.status}
        </span>

        <span
          className="absolute top-3 right-10 text-xs font-semibold px-2.5 py-1 rounded-full text-white"
          style={{ backgroundColor: "#1e2a4a" }}
        >
          {prop.type}
        </span>

        {/* Three-dot menu */}
        <div className="absolute top-2.5 right-2.5">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMenuToggle();
            }}
            className="h-7 w-7 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow text-gray-700 transition-colors"
          >
            <span className="text-lg leading-none">⋮</span>
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-8 w-48 bg-white rounded-xl shadow-xl border border-gray-100 z-20 py-1 overflow-hidden">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onPause();
                }}
                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 text-left"
              >
                <span>⏸️</span> Pause Listing
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete();
                }}
                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 text-left"
              >
                <span>🗑️</span> Delete Listing
              </button>
            </div>
          )}
        </div>

        <div className="absolute bottom-2.5 left-3 text-xs text-white/90 font-medium bg-black/30 px-2 py-0.5 rounded-full backdrop-blur-sm">
          👁 {prop.views} views
        </div>
      </div>

      {/* Card body */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-sm font-bold text-gray-900 mb-1 leading-snug">
          {prop.name}
        </h3>
        <p className="text-xs text-gray-500 flex items-center gap-1 mb-2">
          <svg
            className="h-3 w-3 shrink-0 text-red-400"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
              clipRule="evenodd"
            />
          </svg>
          {prop.location}
        </p>
        <p className="text-sm font-extrabold text-green-600 mb-2">
          {prop.price}
          <span className="text-xs font-normal text-gray-400">
            {prop.priceLabel}
          </span>
        </p>
        <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
          {prop.beds > 0 && <span>🛏 {prop.beds}</span>}
          {prop.baths > 0 && <span>🚿 {prop.baths}</span>}
          <span>📐 {prop.sqm}sqm</span>
        </div>

        <div className="bg-gray-50 rounded-lg px-3 py-2 flex items-center justify-between text-xs text-gray-600 mb-3">
          <span>👁 {prop.views} views</span>
          <span className="text-gray-300">·</span>
          <span>💬 {prop.enquiries} enquiries</span>
          <span className="text-gray-300">·</span>
          <span>📋 {prop.applications} apps</span>
        </div>

        {prop.tenant && (
          <div className="border-l-4 border-green-500 bg-green-50 rounded-r-lg px-3 py-2 mb-3 text-xs space-y-0.5">
            <p className="font-semibold text-gray-800">
              🔑 Rented to: {prop.tenant}
            </p>
            <p className="text-gray-500">Lease ends: {prop.leaseEnds}</p>
            <p className="text-gray-500">
              Next payment: {prop.nextPayment} — {prop.nextPaymentAmount}
            </p>
          </div>
        )}

        {prop.isDraft && (
          <div className="mb-3">
            <Link
              href="/landlord/properties/add"
              className="text-xs font-semibold text-amber-600 hover:text-amber-700 transition-colors"
            >
              Complete and publish →
            </Link>
          </div>
        )}

        <div className="flex-1" />

        <div className="border-t border-gray-100 pt-3 flex items-center justify-between mt-2">
          <p
            className={`text-xs ${prop.isDraft ? "text-gray-400 italic" : "text-gray-400"}`}
          >
            {prop.isDraft
              ? "Draft — Not published"
              : `Published ${prop.published}`}
          </p>
          <div className="flex gap-1.5">
            <Link
              href={`/landlord/properties/${prop.id}/edit`}
              className="px-3 py-1.5 text-xs font-semibold text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Edit
            </Link>
            <Link
              href={`/properties/${prop.id}`}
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

// ─── Main Page Component ─────────────────────────────────────────────────────

export default function LandlordPropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [deleteModal, setDeleteModal] = useState<{
    open: boolean;
    id: string;
    name: string;
    applications: number;
  }>({
    open: false,
    id: "",
    name: "",
    applications: 0,
  });
  const [pauseModal, setPauseModal] = useState<{
    open: boolean;
    id: string;
    name: string;
  }>({
    open: false,
    id: "",
    name: "",
  });

  // Fetch properties from API
  const fetchProperties = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/properties?my_properties=true");
      const result = await response.json();

      if (result.success) {
        // Handle both API response structures
        let propertiesData = [];
        
        if (result.data && Array.isArray(result.data.properties)) {
          // Nested structure: { data: { properties: [...] } }
          propertiesData = result.data.properties;
        } else if (Array.isArray(result.data)) {
          // Direct array: { data: [...] }
          propertiesData = result.data;
        } else if (Array.isArray(result.properties)) {
          // Flat structure: { properties: [...] }
          propertiesData = result.properties;
        } else {
          console.warn("Unexpected API response structure:", result);
          propertiesData = [];
        }

        const transformedProperties: Property[] = propertiesData.map(
          (p: PropertyFromDB) => {
            const isRent = p.rent_amount !== null && p.rent_amount > 0;
            const displayType =
              PROPERTY_TYPE_MAP[p.property_type] || p.property_type;
            const status: Status = p.is_published ? "Available" : "Draft";

            return {
              id: p.id,
              name: p.name,
              location: `${p.city}${p.district ? `, ${p.district}` : ""}`,
              type: displayType,
              status: status,
              price: isRent
                ? formatPrice(p.rent_amount)
                : formatPrice(p.sale_price),
              priceLabel: isRent ? "/month" : "",
              beds: 0,
              baths: 0,
              sqm: p.square_meters || 0,
              views: Math.floor(Math.random() * 500),
              enquiries: Math.floor(Math.random() * 50),
              applications: p.units?.count || 0,
              published: new Date(p.created_at).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric",
              }),
              publishedSort: parseInt(
                new Date(p.created_at)
                  .toISOString()
                  .slice(0, 10)
                  .replace(/-/g, ""),
              ),
              gradient: getGradient(p.property_type),
              isDraft: !p.is_published,
              images: p.images || [],
            };
          },
        );
        setProperties(transformedProperties);
      } else {
        console.error("Failed to fetch properties:", result.error);
        setProperties([]);
      }
    } catch (error) {
      console.error("Error fetching properties:", error);
      setProperties([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  // Close menu on outside click
  useEffect(() => {
    function handleClick() {
      setOpenMenuId(null);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Filter and sort properties
  const filtered = properties
    .filter((p) => {
      const matchSearch =
        !searchQuery ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchStatus = statusFilter === "all" || p.status === statusFilter;
      const matchType = typeFilter === "all" || p.type === typeFilter;
      return matchSearch && matchStatus && matchType;
    })
    .sort((a, b) => {
      if (sortBy === "newest") return b.publishedSort - a.publishedSort;
      if (sortBy === "oldest") return a.publishedSort - b.publishedSort;
      if (sortBy === "price_high")
        return parsePrice(b.price) - parsePrice(a.price);
      if (sortBy === "price_low")
        return parsePrice(a.price) - parsePrice(b.price);
      if (sortBy === "views") return b.views - a.views;
      return 0;
    });

  const counts = {
    total: properties.length,
    available: properties.filter((p) => p.status === "Available").length,
    rented: properties.filter((p) => p.status === "Rented").length,
    draft: properties.filter((p) => p.status === "Draft").length,
  };

  const handleDelete = async () => {
    try {
      const response = await fetch(`/api/properties/${deleteModal.id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        setProperties((prev) => prev.filter((p) => p.id !== deleteModal.id));
      }
    } catch (error) {
      console.error("Delete error:", error);
    }
    setDeleteModal({ open: false, id: "", name: "", applications: 0 });
  };

  const handlePause = async () => {
    try {
      const response = await fetch(`/api/properties/${pauseModal.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_published: false }),
      });
      if (response.ok) {
        setProperties((prev) =>
          prev.map((p) =>
            p.id === pauseModal.id
              ? { ...p, status: "Draft" as Status, isDraft: true }
              : p,
          ),
        );
      }
    } catch (error) {
      console.error("Pause error:", error);
    }
    setPauseModal({ open: false, id: "", name: "" });
  };

  const anyModalOpen = deleteModal.open || pauseModal.open;

  if (loading) {
    return (
      <div className="p-6 min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6 min-h-screen bg-gray-50 space-y-6">
      {/* Top bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-gray-900">My Properties</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Manage all your property listings
          </p>
        </div>
        <Link
          href="/landlord/properties/add"
          className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 4v16m8-8H4"
            />
          </svg>
          Add New Property
        </Link>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          {
            label: "Total Listings",
            value: counts.total,
            sub: "All your properties",
            iconBg: "bg-blue-100",
            iconColor: "text-blue-600",
          },
          {
            label: "Available",
            value: counts.available,
            sub: "Ready for tenants",
            iconBg: "bg-green-100",
            iconColor: "text-green-600",
          },
          {
            label: "Rented",
            value: counts.rented,
            sub: "Currently occupied",
            iconBg: "bg-purple-100",
            iconColor: "text-purple-600",
          },
          {
            label: "Draft",
            value: counts.draft,
            sub: "Not yet published",
            iconBg: "bg-gray-100",
            iconColor: "text-gray-500",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-4"
          >
            <div
              className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 ${stat.iconBg} ${stat.iconColor}`}
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
            </div>
            <div className="min-w-0">
              <p className="text-xs text-gray-500 font-medium">{stat.label}</p>
              <p className="text-xl font-extrabold text-gray-900 leading-tight">
                {stat.value}
              </p>
              <p className="text-xs text-gray-400">{stat.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filter bar */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="Search your properties..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm text-black placeholder-gray-400 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 text-sm text-black bg-white border border-gray-300 rounded-lg"
        >
          <option value="all">All Status</option>
          <option value="Available">Available</option>
          <option value="Rented">Rented</option>
          <option value="Draft">Draft</option>
        </select>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="px-3 py-2 text-sm text-black bg-white border border-gray-300 rounded-lg"
        >
          <option value="all">All Types</option>
          <option value="Apartment">Apartment</option>
          <option value="House">House</option>
          <option value="Studio">Studio</option>
          <option value="Office">Office</option>
          <option value="Land">Land</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-3 py-2 text-sm text-black bg-white border border-gray-300 rounded-lg"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="price_high">Price High to Low</option>
          <option value="price_low">Price Low to High</option>
          <option value="views">Most Views</option>
        </select>

        <div className="flex items-center bg-gray-100 rounded-lg p-1 gap-0.5 ml-auto">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded-md ${viewMode === "grid" ? "bg-white shadow text-indigo-600" : "text-gray-400"}`}
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
              />
            </svg>
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-2 rounded-md ${viewMode === "list" ? "bg-white shadow text-indigo-600" : "text-gray-400"}`}
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 10h16M4 14h16M4 18h16"
              />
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

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="bg-white rounded-xl border border-gray-200 py-20 flex flex-col items-center text-center">
          <div className="h-20 w-20 rounded-full bg-gray-100 flex items-center justify-center mb-4">
            <svg
              className="h-10 w-10 text-gray-300"
              fill="none"
              stroke="currentColor"
              strokeWidth={1}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
              />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">
            No properties found
          </h3>
          <p className="text-sm text-gray-500 mb-6 max-w-xs">
            Try adjusting your filters or add a new property.
          </p>
          {properties.length === 0 && (
            <Link
              href="/landlord/properties/add"
              className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-indigo-600 rounded-xl"
            >
              Add Your First Property
            </Link>
          )}
        </div>
      )}

      {/* Grid/List views */}
      {!loading && filtered.length > 0 && viewMode === "grid" && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((prop) => (
            <PropertyCard
              key={prop.id}
              prop={prop}
              menuOpen={openMenuId === prop.id}
              onMenuToggle={() =>
                setOpenMenuId((prev) => (prev === prop.id ? null : prop.id))
              }
              onDelete={() =>
                setDeleteModal({
                  open: true,
                  id: prop.id,
                  name: prop.name,
                  applications: prop.applications,
                })
              }
              onPause={() =>
                setPauseModal({ open: true, id: prop.id, name: prop.name })
              }
            />
          ))}
        </div>
      )}

      {/* Modals */}
      {anyModalOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4"
          onClick={() => {
            setDeleteModal({ open: false, id: "", name: "", applications: 0 });
            setPauseModal({ open: false, id: "", name: "" });
          }}
        >
          {deleteModal.open && (
            <div
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Delete this listing?
              </h3>
              <p className="text-sm text-gray-500 mb-6">
                This action cannot be undone. The listing will be permanently
                removed.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() =>
                    setDeleteModal({
                      open: false,
                      id: "",
                      name: "",
                      applications: 0,
                    })
                  }
                  className="flex-1 px-4 py-2.5 text-sm font-semibold text-gray-700 bg-gray-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  className="flex-1 px-4 py-2.5 text-sm font-bold text-white bg-red-600 rounded-xl"
                >
                  Delete
                </button>
              </div>
            </div>
          )}
          {pauseModal.open && (
            <div
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Pause this listing?
              </h3>
              <p className="text-sm text-gray-500 mb-6">
                The listing will be hidden from search results. You can unpause
                it later.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() =>
                    setPauseModal({ open: false, id: "", name: "" })
                  }
                  className="flex-1 px-4 py-2.5 text-sm font-semibold text-gray-700 bg-gray-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePause}
                  className="flex-1 px-4 py-2.5 text-sm font-bold text-white bg-amber-500 rounded-xl"
                >
                  Pause
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}