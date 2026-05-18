"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import Link from "next/link";

type ListingType = "For Rent" | "For Sale";
type PropStatus = "Available" | "Rented";
type PropBadge = "Price Reduced" | "Just Listed" | null;
type ViewMode = "grid" | "list";

interface Property {
  id: number;
  title: string;
  type: "Apartment" | "Studio" | "House" | "Office" | "Land";
  listing: ListingType;
  status: PropStatus;
  badge: PropBadge;
  price: number;
  oldPrice?: number;
  priceUnit: string;
  beds: number;
  baths: number;
  sqm: number;
  rating: number;
  reviews: number;
  location: string;
  landlord: string;
  landlordInitials: string;
  landlordColor: string;
  savedDaysAgo: number;
  savedLabel: string;
  availableFrom: string;
  imageBg: string;
}

const BASE_PROPERTIES: Property[] = [
  {
    id: 1, title: "Modern 3 Bed Apartment - Kacyiru",
    type: "Apartment", listing: "For Rent", status: "Available", badge: null,
    price: 450000, priceUnit: "/month",
    beds: 3, baths: 2, sqm: 85, rating: 4.9, reviews: 12,
    location: "Kacyiru, Kigali",
    landlord: "Mr. Jean Baptiste", landlordInitials: "JB", landlordColor: "#6d28d9",
    savedDaysAgo: 3, savedLabel: "3 days ago", availableFrom: "1 Jun 2026",
    imageBg: "#c7d2fe",
  },
  {
    id: 2, title: "Executive Studio - Kimihurura",
    type: "Studio", listing: "For Rent", status: "Available", badge: "Price Reduced",
    price: 280000, oldPrice: 320000, priceUnit: "/month",
    beds: 1, baths: 1, sqm: 42, rating: 4.7, reviews: 8,
    location: "Kimihurura, Kigali",
    landlord: "Ms. Grace Wanjiku", landlordInitials: "GW", landlordColor: "#0d9488",
    savedDaysAgo: 7, savedLabel: "1 week ago", availableFrom: "Now",
    imageBg: "#a7f3d0",
  },
  {
    id: 3, title: "4 Bed Family House - Gisozi",
    type: "House", listing: "For Rent", status: "Available", badge: "Just Listed",
    price: 850000, priceUnit: "/month",
    beds: 4, baths: 3, sqm: 180, rating: 4.8, reviews: 6,
    location: "Gisozi, Kigali",
    landlord: "Ms. Sarah Nakato", landlordInitials: "SN", landlordColor: "#db2777",
    savedDaysAgo: 2, savedLabel: "2 days ago", availableFrom: "1 Jul 2026",
    imageBg: "#fde68a",
  },
  {
    id: 4, title: "Cosy 2 Bed - Remera",
    type: "Apartment", listing: "For Rent", status: "Rented", badge: null,
    price: 320000, priceUnit: "/month",
    beds: 2, baths: 1, sqm: 65, rating: 4.5, reviews: 20,
    location: "Remera, Kigali",
    landlord: "Mr. Patrick Habimana", landlordInitials: "PH", landlordColor: "#b45309",
    savedDaysAgo: 14, savedLabel: "2 weeks ago", availableFrom: "Rented",
    imageBg: "#e5e7eb",
  },
  {
    id: 5, title: "Office Space - CBD Kigali",
    type: "Office", listing: "For Rent", status: "Available", badge: null,
    price: 1200000, priceUnit: "/month",
    beds: 0, baths: 2, sqm: 120, rating: 4.6, reviews: 4,
    location: "CBD, Kigali",
    landlord: "Mr. Jean Baptiste", landlordInitials: "JB", landlordColor: "#6d28d9",
    savedDaysAgo: 5, savedLabel: "5 days ago", availableFrom: "Now",
    imageBg: "#ddd6fe",
  },
  {
    id: 6, title: "2 Bed Apartment for Sale - Nyarutarama",
    type: "Apartment", listing: "For Sale", status: "Available", badge: "Just Listed",
    price: 45000000, priceUnit: "",
    beds: 2, baths: 2, sqm: 95, rating: 4.9, reviews: 3,
    location: "Nyarutarama, Kigali",
    landlord: "Ms. Alice Uwase", landlordInitials: "AU", landlordColor: "#0284c7",
    savedDaysAgo: 0, savedLabel: "Today", availableFrom: "Now",
    imageBg: "#bfdbfe",
  },
  {
    id: 7, title: "Studio - Kimironko",
    type: "Studio", listing: "For Rent", status: "Available", badge: null,
    price: 180000, priceUnit: "/month",
    beds: 1, baths: 1, sqm: 35, rating: 4.3, reviews: 15,
    location: "Kimironko, Kigali",
    landlord: "Mr. David Mugisha", landlordInitials: "DM", landlordColor: "#16a34a",
    savedDaysAgo: 21, savedLabel: "3 weeks ago", availableFrom: "1 Aug 2026",
    imageBg: "#d1fae5",
  },
];

function fmtPrice(n: number) {
  return n.toLocaleString("en-RW");
}

// ─── Small reusables ─────────────────────────────────────────────────────────

function StatCard({ icon, bg, value, label, sub }: { icon: React.ReactNode; bg: string; value: string; label: string; sub: string }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-5 flex items-center gap-4">
      <div className={`${bg} rounded-xl p-3 shrink-0`}>{icon}</div>
      <div>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
        <p className="text-sm font-semibold text-gray-700">{label}</p>
        <p className="text-xs text-gray-500 mt-0.5">{sub}</p>
      </div>
    </div>
  );
}

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${on ? "bg-green-500" : "bg-gray-300"}`}
    >
      <span
        className="inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform"
        style={{ transform: on ? "translateX(18px)" : "translateX(2px)" }}
      />
    </button>
  );
}

function ListingBadge({ listing }: { listing: ListingType }) {
  return (
    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${listing === "For Rent" ? "bg-green-500 text-white" : "bg-blue-500 text-white"}`}>
      {listing}
    </span>
  );
}

function StatusBadge({ badge, status }: { badge: PropBadge; status: PropStatus }) {
  if (status === "Rented") return <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-700 text-white">Rented ❌</span>;
  if (badge === "Price Reduced") return <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-500 text-white">Price Reduced 🔥</span>;
  if (badge === "Just Listed") return <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-600 text-white">Just Listed ✨</span>;
  return null;
}

function AvailabilityRow({ prop }: { prop: Property }) {
  if (prop.status === "Rented") return <p className="text-xs text-red-500 font-medium">❌ Property is now rented</p>;
  if (prop.availableFrom === "Now") return <p className="text-xs text-green-600 font-medium">✅ Available now</p>;
  const isLater = prop.savedDaysAgo >= 10;
  return (
    <p className={`text-xs font-medium ${isLater ? "text-amber-600" : "text-green-600"}`}>
      {isLater ? "⏰" : "✅"} Available from {prop.availableFrom}
    </p>
  );
}

// ─── Grid Card ───────────────────────────────────────────────────────────────

function GridCard({ prop, onRemove, inCompare, onToggleCompare, removing }: {
  prop: Property; onRemove: () => void; inCompare: boolean; onToggleCompare: () => void; removing: boolean;
}) {
  return (
    <div
      className="bg-white rounded-xl shadow-sm overflow-hidden flex flex-col"
      style={{ transition: "opacity 0.3s, transform 0.3s", opacity: removing ? 0 : 1, transform: removing ? "scale(0.95)" : "scale(1)" }}
    >
      <div className="relative h-44" style={{ backgroundColor: prop.imageBg }}>
        <div className="absolute top-2 left-2 flex flex-wrap gap-1">
          <ListingBadge listing={prop.listing} />
          <StatusBadge badge={prop.badge} status={prop.status} />
        </div>
        <button onClick={onRemove} className="absolute top-2 right-2 bg-white rounded-full p-1.5 shadow hover:scale-110 transition-transform">
          <svg className="h-4 w-4 text-red-500" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </button>
        <div className="absolute bottom-2 left-2">
          <span className="text-[10px] bg-white/90 text-gray-600 px-2 py-0.5 rounded-full font-medium">Saved {prop.savedLabel}</span>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col gap-2">
        <h3 className="text-sm font-bold text-gray-900 leading-tight">{prop.title}</h3>
        <p className="text-xs text-gray-500">📍 {prop.location}</p>

        <div>
          {prop.oldPrice && (
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-gray-400 line-through">RWF {fmtPrice(prop.oldPrice)}</span>
              <span className="text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded font-semibold">
                ↓ {Math.round((1 - prop.price / prop.oldPrice) * 100)}% reduced
              </span>
            </div>
          )}
          <p className="text-base font-bold text-green-600">
            RWF {fmtPrice(prop.price)}<span className="text-xs font-normal text-gray-500">{prop.priceUnit}</span>
          </p>
        </div>

        <p className="text-xs text-gray-600">
          {prop.beds > 0 && <span>🛏 {prop.beds}{"  "}</span>}
          <span>🚿 {prop.baths}{"  "}</span>
          <span>📐 {prop.sqm}sqm</span>
        </p>

        <p className="text-xs text-gray-500">⭐ {prop.rating} ({prop.reviews} reviews)</p>
        <AvailabilityRow prop={prop} />

        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-full flex items-center justify-center text-white text-[9px] font-bold shrink-0" style={{ backgroundColor: prop.landlordColor }}>
            {prop.landlordInitials}
          </div>
          <span className="text-xs text-gray-700 truncate">{prop.landlord}</span>
          <span className="text-[10px] text-green-600 font-semibold shrink-0">Verified ✅</span>
        </div>

        <label className="flex items-center gap-1.5 cursor-pointer mt-auto pt-1">
          <input type="checkbox" checked={inCompare} onChange={onToggleCompare} className="h-3.5 w-3.5 accent-indigo-600" />
          <span className="text-[10px] text-gray-500">Add to compare</span>
        </label>
      </div>

      <div className="border-t border-gray-100 px-4 py-3 flex items-center justify-between">
        <span className="text-[10px] text-gray-400">❤️ Saved {prop.savedLabel}</span>
        <div className="flex gap-1.5">
          {prop.status === "Rented" ? (
            <Link href="/properties" className="text-xs font-semibold text-indigo-600 hover:underline">Find Similar →</Link>
          ) : (
            <Link href={`/properties/${prop.id}/apply`} className="text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 px-3 py-1.5 rounded-lg transition-colors">Apply Now</Link>
          )}
          <Link href={`/properties/${prop.id}`} className="text-xs font-semibold text-gray-600 border border-gray-300 hover:border-gray-400 px-3 py-1.5 rounded-lg transition-colors">View Details</Link>
        </div>
      </div>
    </div>
  );
}

// ─── List Row ─────────────────────────────────────────────────────────────────

function ListRow({ prop, onRemove, inCompare, onToggleCompare, removing }: {
  prop: Property; onRemove: () => void; inCompare: boolean; onToggleCompare: () => void; removing: boolean;
}) {
  return (
    <div
      className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-4"
      style={{ transition: "opacity 0.3s, transform 0.3s", opacity: removing ? 0 : 1, transform: removing ? "translateX(-10px)" : "none" }}
    >
      <div className="h-20 w-28 rounded-lg shrink-0 relative overflow-hidden flex items-end pb-1 pl-1" style={{ backgroundColor: prop.imageBg }}>
        <div className="flex flex-col gap-0.5 items-start">
          <ListingBadge listing={prop.listing} />
          {(prop.badge || prop.status === "Rented") && <StatusBadge badge={prop.badge} status={prop.status} />}
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-bold text-gray-900 truncate">{prop.title}</h3>
        <p className="text-xs text-gray-500">📍 {prop.location}</p>
        <div className="flex items-center gap-3 mt-1 flex-wrap">
          {prop.beds > 0 && <span className="text-xs text-gray-600">🛏 {prop.beds}</span>}
          <span className="text-xs text-gray-600">🚿 {prop.baths}</span>
          <span className="text-xs text-gray-600">📐 {prop.sqm}sqm</span>
          <span className="text-xs text-gray-500">⭐ {prop.rating}</span>
        </div>
        <div className="flex items-center gap-2 mt-1 flex-wrap">
          <AvailabilityRow prop={prop} />
          <span className="text-[10px] text-gray-400">• ❤️ Saved {prop.savedLabel}</span>
        </div>
      </div>

      <div className="shrink-0 flex flex-col items-end gap-2">
        <div className="text-right">
          {prop.oldPrice && <p className="text-xs text-gray-400 line-through">RWF {fmtPrice(prop.oldPrice)}</p>}
          <p className="text-sm font-bold text-green-600">RWF {fmtPrice(prop.price)}<span className="text-xs font-normal text-gray-500">{prop.priceUnit}</span></p>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap justify-end">
          <label className="flex items-center gap-1 cursor-pointer">
            <input type="checkbox" checked={inCompare} onChange={onToggleCompare} className="h-3.5 w-3.5 accent-indigo-600" />
            <span className="text-[10px] text-gray-500">Compare</span>
          </label>
          {prop.status === "Rented" ? (
            <Link href="/properties" className="text-xs font-semibold text-indigo-600 hover:underline">Find Similar →</Link>
          ) : (
            <Link href={`/properties/${prop.id}/apply`} className="text-xs text-white bg-indigo-600 hover:bg-indigo-700 px-2.5 py-1 rounded-lg font-semibold transition-colors">Apply</Link>
          )}
          <Link href={`/properties/${prop.id}`} className="text-xs text-gray-600 border border-gray-300 hover:border-gray-400 px-2.5 py-1 rounded-lg font-semibold transition-colors">View</Link>
          <button onClick={onRemove} className="p-1.5 rounded-full hover:bg-red-50 text-red-500 hover:text-red-600 transition-colors">
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Alerts Section ───────────────────────────────────────────────────────────

function AlertsSection({ alerts, onToggleAlert, delivery, onToggleDelivery }: {
  alerts: Record<string, boolean>;
  onToggleAlert: (k: string) => void;
  delivery: Record<string, boolean>;
  onToggleDelivery: (k: string) => void;
}) {
  const alertTypes = [
    { key: "price", label: "Price changes" },
    { key: "availability", label: "Availability changes" },
    { key: "photos", label: "New photos added" },
    { key: "similar", label: "Similar properties listed" },
  ];
  const deliveryTypes = [
    { key: "hauslink", label: "HausLink notifications" },
    { key: "email", label: "Email" },
    { key: "whatsapp", label: "WhatsApp" },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center gap-2 mb-1">
        <span className="text-lg">🔔</span>
        <h2 className="text-base font-bold text-gray-900">Property Alerts</h2>
      </div>
      <p className="text-sm text-gray-500 mb-5">Get notified when saved properties change</p>
      <div className="space-y-3 mb-6">
        {alertTypes.map(({ key, label }) => (
          <div key={key} className="flex items-center justify-between">
            <span className="text-sm text-gray-700">{label}</span>
            <Toggle on={alerts[key]} onToggle={() => onToggleAlert(key)} />
          </div>
        ))}
      </div>
      <div className="border-t border-gray-100 pt-4">
        <p className="text-sm font-semibold text-gray-700 mb-3">Notify me via:</p>
        <div className="space-y-2">
          {deliveryTypes.map(({ key, label }) => (
            <label key={key} className="flex items-center gap-2.5 cursor-pointer">
              <input type="checkbox" checked={delivery[key]} onChange={() => onToggleDelivery(key)} className="h-4 w-4 rounded border-gray-300 accent-indigo-600" />
              <span className="text-sm text-gray-700">{label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Compare Section ──────────────────────────────────────────────────────────

function CompareSection({ allProperties, compareIds, onToggleCompare, showComp, onShowComp }: {
  allProperties: Property[];
  compareIds: Set<number>;
  onToggleCompare: (id: number) => void;
  showComp: boolean;
  onShowComp: (v: boolean) => void;
}) {
  const selected = allProperties.filter((p) => compareIds.has(p.id));
  const canCompare = selected.length >= 2;

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-base font-bold text-gray-900 mb-1">Compare Properties</h2>
      <p className="text-sm text-gray-500 mb-5">Select up to 3 properties to compare side by side</p>

      <div className="grid grid-cols-3 gap-2 mb-4">
        {[0, 1, 2].map((i) => {
          const prop = selected[i];
          return (
            <div key={i} className="border-2 border-dashed border-gray-200 rounded-lg p-2 min-h-20 flex flex-col items-center justify-center text-center">
              {prop ? (
                <>
                  <div className="w-full h-8 rounded mb-1.5" style={{ backgroundColor: prop.imageBg }} />
                  <p className="text-[10px] font-semibold text-gray-800 leading-tight line-clamp-2">{prop.title.split(" - ")[1] ?? prop.title}</p>
                  <p className="text-[10px] text-green-600 font-bold mt-0.5">RWF {fmtPrice(prop.price)}{prop.priceUnit}</p>
                  <button onClick={() => onToggleCompare(prop.id)} className="mt-1 text-[9px] text-red-400 hover:text-red-600">Remove</button>
                </>
              ) : (
                <p className="text-[10px] text-gray-400">+ Add property</p>
              )}
            </div>
          );
        })}
      </div>

      <button
        onClick={() => onShowComp(!showComp)}
        disabled={!canCompare}
        className={`w-full py-2 rounded-lg text-sm font-semibold transition-colors ${canCompare ? "bg-indigo-600 hover:bg-indigo-700 text-white" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}
      >
        {showComp ? "Hide Comparison" : "Compare Selected"}
      </button>

      {showComp && canCompare && (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left py-2 px-2 text-gray-500 font-medium w-20">Feature</th>
                {selected.map((p) => (
                  <th key={p.id} className="text-left py-2 px-2 text-gray-900 font-semibold">{p.title.split(" - ")[1] ?? p.title}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {[
                { label: "Price", fn: (p: Property) => `RWF ${fmtPrice(p.price)}${p.priceUnit}` },
                { label: "Beds", fn: (p: Property) => p.beds === 0 ? "N/A" : String(p.beds) },
                { label: "Baths", fn: (p: Property) => String(p.baths) },
                { label: "Size", fn: (p: Property) => `${p.sqm}sqm` },
                { label: "Rating", fn: (p: Property) => `${p.rating} ⭐` },
                { label: "Available", fn: (p: Property) => p.availableFrom },
              ].map(({ label, fn }) => (
                <tr key={label} className="hover:bg-gray-50">
                  <td className="py-1.5 px-2 text-gray-500 font-medium">{label}</td>
                  {selected.map((p) => <td key={p.id} className="py-1.5 px-2 text-gray-800">{fn(p)}</td>)}
                </tr>
              ))}
              <tr>
                <td className="py-1.5 px-2 text-gray-500 font-medium">Action</td>
                {selected.map((p) => (
                  <td key={p.id} className="py-1.5 px-2">
                    <Link href={`/properties/${p.id}/apply`} className="text-white bg-indigo-600 hover:bg-indigo-700 px-2 py-1 rounded font-semibold">Apply</Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <svg className="h-24 w-24 text-gray-200 mb-6" fill="none" stroke="currentColor" strokeWidth={1} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
      <h2 className="text-xl font-bold text-gray-700 mb-2">No Saved Properties Yet</h2>
      <p className="text-sm text-gray-500 max-w-xs mb-6">Browse properties and tap the ❤️ heart icon to save your favourites</p>
      <Link href="/properties" className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-colors">
        Browse Properties
      </Link>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function SavedPropertiesPage() {
  const [view, setView] = useState<ViewMode>("grid");
  const [savedIds, setSavedIds] = useState<Set<number>>(() => new Set(BASE_PROPERTIES.map((p) => p.id)));
  const [removingId, setRemovingId] = useState<number | null>(null);
  const [toast, setToast] = useState<{ id: number; propId: number; title: string; countdown: number } | null>(null);
  const [undoId, setUndoId] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [typeFilter, setTypeFilter] = useState("All Types");
  const [sortBy, setSortBy] = useState("Recently Saved");
  const [compareIds, setCompareIds] = useState<Set<number>>(new Set());
  const [showComp, setShowComp] = useState(false);
  const [compareWarn, setCompareWarn] = useState(false);
  const [alerts, setAlerts] = useState({ price: true, availability: true, photos: false, similar: true });
  const [delivery, setDelivery] = useState({ hauslink: true, email: true, whatsapp: false });

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const warnTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function startRemove(id: number) {
    const prop = BASE_PROPERTIES.find((p) => p.id === id);
    if (!prop) return;
    setRemovingId(id);
    setTimeout(() => {
      setSavedIds((prev) => { const n = new Set(prev); n.delete(id); return n; });
      setCompareIds((prev) => { const n = new Set(prev); n.delete(id); return n; });
      setRemovingId(null);
      setUndoId(id);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      setToast({ id: Date.now(), propId: id, title: prop.title, countdown: 5 });
      toastTimerRef.current = setTimeout(() => { setToast(null); setUndoId(null); }, 5000);
    }, 300);
  }

  function doUndo() {
    if (undoId === null) return;
    setSavedIds((prev) => new Set([...prev, undoId]));
    setUndoId(null);
    setToast(null);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
  }

  function toggleCompare(id: number) {
    setCompareIds((prev) => {
      if (prev.has(id)) { const n = new Set(prev); n.delete(id); return n; }
      if (prev.size >= 3) {
        if (warnTimerRef.current) clearTimeout(warnTimerRef.current);
        setCompareWarn(true);
        warnTimerRef.current = setTimeout(() => setCompareWarn(false), 3000);
        return prev;
      }
      return new Set([...prev, id]);
    });
  }

  useEffect(() => {
    if (!toast) return;
    const intervalId = setInterval(() => {
      setToast((prev) => {
        if (!prev) return null;
        if (prev.countdown <= 1) { clearInterval(intervalId); return null; }
        return { ...prev, countdown: prev.countdown - 1 };
      });
    }, 1000);
    return () => clearInterval(intervalId);
  }, [toast?.id]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (warnTimerRef.current) clearTimeout(warnTimerRef.current);
    };
  }, []);

  const properties = useMemo(() => BASE_PROPERTIES.filter((p) => savedIds.has(p.id)), [savedIds]);

  const filtered = useMemo(() => {
    let list = [...properties];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.title.toLowerCase().includes(q) || p.location.toLowerCase().includes(q));
    }
    if (statusFilter === "Available") list = list.filter((p) => p.status === "Available");
    else if (statusFilter === "Rented") list = list.filter((p) => p.status === "Rented");
    else if (statusFilter === "Price Reduced") list = list.filter((p) => p.badge === "Price Reduced");
    if (typeFilter !== "All Types") list = list.filter((p) => p.type === typeFilter);
    if (sortBy === "Price Low to High") list.sort((a, b) => a.price - b.price);
    else if (sortBy === "Price High to Low") list.sort((a, b) => b.price - a.price);
    else list.sort((a, b) => a.savedDaysAgo - b.savedDaysAgo);
    return list;
  }, [properties, search, statusFilter, typeFilter, sortBy]);

  const rentedProperties = properties.filter((p) => p.status === "Rented");

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Top bar */}
      <div className="flex items-start justify-between mb-8 gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Saved Properties</h1>
          <p className="text-sm text-gray-500 mt-1">Properties you have bookmarked</p>
        </div>
        <Link
          href="/properties"
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
          </svg>
          Browse More Properties
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-5 mb-6">
        <StatCard
          icon={<svg className="h-5 w-5 text-red-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>}
          bg="bg-red-50" value="7" label="Total Saved" sub="Your wishlist"
        />
        <StatCard
          icon={<svg className="h-5 w-5 text-green-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>}
          bg="bg-green-50" value="5" label="Available Now" sub="Ready to apply"
        />
        <StatCard
          icon={<svg className="h-5 w-5 text-blue-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
          bg="bg-blue-50" value="2" label="Recently Added" sub="Added this week"
        />
      </div>

      {/* Alerts + Compare */}
      <div className="grid grid-cols-2 gap-5 mb-6">
        <AlertsSection
          alerts={alerts}
          onToggleAlert={(k) => setAlerts((prev) => ({ ...prev, [k]: !prev[k as keyof typeof prev] }))}
          delivery={delivery}
          onToggleDelivery={(k) => setDelivery((prev) => ({ ...prev, [k]: !prev[k as keyof typeof prev] }))}
        />
        <CompareSection
          allProperties={properties}
          compareIds={compareIds}
          onToggleCompare={toggleCompare}
          showComp={showComp}
          onShowComp={setShowComp}
        />
      </div>

      {/* Filter bar */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-5">
        <div className="flex flex-wrap gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search saved properties..."
            className="flex-1 min-w-48 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400">
            {["All Status", "Available", "Rented", "Price Reduced", "New Photos"].map((o) => <option key={o}>{o}</option>)}
          </select>
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400">
            {["All Types", "Apartment", "House", "Studio", "Office", "Land"].map((o) => <option key={o}>{o}</option>)}
          </select>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400">
            {["Recently Saved", "Price Low to High", "Price High to Low", "Newest Listed"].map((o) => <option key={o}>{o}</option>)}
          </select>
          <div className="flex border border-gray-300 rounded-lg overflow-hidden">
            <button
              onClick={() => setView("grid")}
              className={`px-3 py-2 text-sm transition-colors ${view === "grid" ? "bg-indigo-600 text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`}
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
            <button
              onClick={() => setView("list")}
              className={`px-3 py-2 text-sm transition-colors ${view === "list" ? "bg-indigo-600 text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`}
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Cards */}
      {savedIds.size === 0 ? (
        <EmptyState />
      ) : filtered.length === 0 ? (
        <div className="text-center py-12 text-gray-500 text-sm bg-white rounded-xl shadow-sm">
          No properties match your filters.{" "}
          <button
            onClick={() => { setSearch(""); setStatusFilter("All Status"); setTypeFilter("All Types"); }}
            className="text-indigo-600 hover:underline font-medium"
          >
            Clear filters
          </button>
        </div>
      ) : view === "grid" ? (
        <div className="grid grid-cols-3 gap-5">
          {filtered.map((prop) => (
            <GridCard
              key={prop.id}
              prop={prop}
              onRemove={() => startRemove(prop.id)}
              inCompare={compareIds.has(prop.id)}
              onToggleCompare={() => toggleCompare(prop.id)}
              removing={removingId === prop.id}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((prop) => (
            <ListRow
              key={prop.id}
              prop={prop}
              onRemove={() => startRemove(prop.id)}
              inCompare={compareIds.has(prop.id)}
              onToggleCompare={() => toggleCompare(prop.id)}
              removing={removingId === prop.id}
            />
          ))}
        </div>
      )}

      {/* Rented notice */}
      {rentedProperties.length > 0 && (
        <div className="mt-8">
          <h2 className="text-sm font-bold text-gray-700 mb-3">⚠️ No Longer Available ({rentedProperties.length})</h2>
          <div className="space-y-2">
            {rentedProperties.map((prop) => (
              <div key={prop.id} className="bg-gray-50 border border-gray-200 rounded-xl px-5 py-4 flex items-center justify-between flex-wrap gap-3">
                <div>
                  <p className="text-sm font-semibold text-gray-700">{prop.title} is now rented</p>
                  <Link href="/properties" className="text-xs text-indigo-600 hover:underline font-medium">Find similar properties nearby →</Link>
                </div>
                <button onClick={() => startRemove(prop.id)} className="text-xs text-gray-400 hover:text-gray-600 font-medium">
                  Remove from saved
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 bg-gray-900 text-white px-5 py-3.5 rounded-xl shadow-2xl flex items-center gap-4 z-50">
          <div>
            <p className="text-sm font-semibold">Removed from saved properties</p>
            <p className="text-xs text-gray-400 mt-0.5 truncate max-w-52">{toast.title}</p>
          </div>
          <button onClick={doUndo} className="text-indigo-400 hover:text-indigo-300 text-sm font-bold whitespace-nowrap shrink-0">
            Undo ({toast.countdown}s)
          </button>
        </div>
      )}

      {/* Compare limit warning */}
      {compareWarn && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-amber-600 text-white px-5 py-3 rounded-xl shadow-xl text-sm font-semibold z-50">
          You can compare up to 3 properties at a time
        </div>
      )}
    </div>
  );
}
