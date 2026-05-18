"use client";

import { useState } from "react";
import Link from "next/link";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Property {
  id: number;
  title: string;
  location: string;
  price: number;
  period: string | null;
  listingType: "rent" | "sale";
  beds: number;
  baths: number;
  sqm: number;
  featured?: boolean;
  landlord: { initials: string; name: string };
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const PROPERTIES: Property[] = [
  { id: 1, title: "Modern 3 Bed Apartment", location: "Kacyiru, Kigali", price: 450000, period: "/month", listingType: "rent", beds: 3, baths: 2, sqm: 85, featured: true, landlord: { initials: "JK", name: "John Kayitesi" } },
  { id: 2, title: "Cosy Studio Apartment", location: "Kimihurura, Kigali", price: 180000, period: "/month", listingType: "rent", beds: 1, baths: 1, sqm: 35, featured: false, landlord: { initials: "GW", name: "Grace Wanjiku" } },
  { id: 3, title: "4 Bedroom Family House", location: "Gisozi, Kigali", price: 850000, period: "/month", listingType: "rent", beds: 4, baths: 3, sqm: 180, featured: true, landlord: { initials: "DM", name: "David Mugisha" } },
  { id: 4, title: "Office Space CBD", location: "Nyarugenge, Kigali", price: 1200000, period: "/month", listingType: "rent", beds: 0, baths: 2, sqm: 120, featured: false, landlord: { initials: "AN", name: "Alice Nkurunziza" } },
  { id: 5, title: "2 Bed Apartment for Sale", location: "Remera, Kigali", price: 45000000, period: null, listingType: "sale", beds: 2, baths: 1, sqm: 70, featured: false, landlord: { initials: "PM", name: "Peter Mugabo" } },
  { id: 6, title: "Executive Studio", location: "Kimironko, Kigali", price: 220000, period: "/month", listingType: "rent", beds: 1, baths: 1, sqm: 42, featured: false, landlord: { initials: "SN", name: "Sarah Nakato" } },
];

const PROP_TYPE_COUNTS: Record<string, number> = { Apartment: 24, House: 18, Studio: 12, Office: 8, Land: 6 };
const FILTER_AMENITIES = ["Parking", "WiFi", "Security", "Furnished", "Garden", "Pool", "Water 24/7", "Backup Power"];
const BEDROOM_PILLS = ["Any", "1", "2", "3", "4+"];
const BATHROOM_PILLS = ["Any", "1", "2", "3+"];
const NAV_LINKS = ["Features", "Testimonials", "Pricing", "FAQ"];

// ─── Navbar ───────────────────────────────────────────────────────────────────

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

// ─── Footer ───────────────────────────────────────────────────────────────────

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

// ─── Property card ────────────────────────────────────────────────────────────

function PropertyCard({
  property,
  viewMode,
  saved,
  onToggleSave,
}: {
  property: Property;
  viewMode: "grid" | "list";
  saved: boolean;
  onToggleSave: () => void;
}) {
  const isRent = property.listingType === "rent";

  const imagePlaceholder = (
    <div className="relative w-full h-full bg-gray-200 flex items-center justify-center text-gray-300">
      <svg className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth={1} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 9.75L12 3l9 6.75V21H3V9.75z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 21V12h6v9" />
      </svg>

      {/* Listing type badge — top left */}
      <span className={`absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-xs font-bold ${isRent ? "bg-green-500 text-white" : "bg-blue-500 text-white"}`}>
        {isRent ? "For Rent" : "For Sale"}
      </span>

      {/* Featured badge — top center */}
      {property.featured && (
        <span className="absolute top-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-400 text-amber-900 whitespace-nowrap">
          ⭐ Featured
        </span>
      )}

      {/* Heart — top right */}
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onToggleSave(); }}
        className="absolute top-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-sm hover:scale-110 transition-transform"
        aria-label="Save property"
      >
        <svg
          className={`h-4 w-4 transition-colors ${saved ? "text-red-500" : "text-gray-400"}`}
          fill={saved ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </button>
    </div>
  );

  const specs = (
    <div className="flex items-center gap-4 text-xs text-gray-500">
      <span className="flex items-center gap-1">
        <svg className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 12v6h18v-6M3 12V8a2 2 0 012-2h4m8 0h2a2 2 0 012 2v4M7 6v2" />
        </svg>
        {property.beds} {property.beds === 1 ? "bed" : "beds"}
      </span>
      <span className="flex items-center gap-1">
        <svg className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16h16M4 16a2 2 0 01-2-2V6a2 2 0 012-2h4v6h8V4h4a2 2 0 012 2v8a2 2 0 01-2 2" />
        </svg>
        {property.baths} {property.baths === 1 ? "bath" : "baths"}
      </span>
      <span className="flex items-center gap-1">
        <svg className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
        </svg>
        {property.sqm} m²
      </span>
    </div>
  );

  const cardBottom = (
    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
      <div className="flex items-center gap-2">
        <div className="h-7 w-7 rounded-full bg-indigo-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
          {property.landlord.initials}
        </div>
        <span className="text-xs text-gray-400 truncate max-w-[90px]">{property.landlord.name}</span>
      </div>
      <button className="px-3 py-1.5 text-xs font-semibold text-white bg-indigo-500 hover:bg-indigo-600 rounded-lg transition-colors">
        View Details
      </button>
    </div>
  );

  if (viewMode === "list") {
    return (
      <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex">
        <div className="relative w-48 shrink-0 h-auto min-h-[160px]">
          {imagePlaceholder}
        </div>
        <div className="flex-1 p-4 flex flex-col justify-between min-w-0">
          <div className="space-y-1.5">
            <h3 className="text-sm font-bold text-gray-900 truncate">{property.title}</h3>
            <p className="flex items-center gap-1 text-xs text-gray-400">
              <svg className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {property.location}
            </p>
            <p className="text-base font-bold text-green-600">
              RWF {property.price.toLocaleString()}
              {property.period && <span className="text-xs font-normal text-gray-400">{property.period}</span>}
            </p>
            {specs}
          </div>
          {cardBottom}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col">
      <div className="relative h-48 shrink-0">
        {imagePlaceholder}
      </div>
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="text-sm font-bold text-gray-900 leading-snug">{property.title}</h3>
        <p className="flex items-center gap-1 text-xs text-gray-400">
          <svg className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {property.location}
        </p>
        <p className="text-lg font-bold text-green-600 leading-none">
          RWF {property.price.toLocaleString()}
          {property.period && <span className="text-sm font-normal text-gray-400">{property.period}</span>}
        </p>
        {specs}
        <div className="flex-1" />
        {cardBottom}
      </div>
    </div>
  );
}

// ─── Select with chevron ──────────────────────────────────────────────────────

function HeroSelect({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      <select className="appearance-none bg-white pr-7 pl-1 py-1 text-sm text-black font-medium focus:outline-none cursor-pointer">
        {children}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center text-gray-400">
        <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function PropertiesPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [savedProps, setSavedProps] = useState<Set<number>>(new Set());
  const [selectedBedrooms, setSelectedBedrooms] = useState("Any");
  const [selectedBathrooms, setSelectedBathrooms] = useState("Any");
  const [selectedPropTypes, setSelectedPropTypes] = useState<string[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const toggleSave = (id: number) => {
    setSavedProps((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const togglePropType = (t: string) =>
    setSelectedPropTypes((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));

  const toggleAmenity = (a: string) =>
    setSelectedAmenities((prev) => (prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]));

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />

      {/* ── Search hero ── */}
      <section className="px-6 py-12" style={{ backgroundColor: "#1e2a4a" }}>
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-white mb-2">Find Your Perfect Home</h1>
          <p className="text-gray-300 mb-8">Browse verified properties across Rwanda</p>

          {/* Search bar */}
          <div className="bg-white rounded-xl p-2 flex flex-wrap items-center gap-1 shadow-lg">
            {/* Location input */}
            <div className="relative flex-1 min-w-[180px] flex items-center">
              <svg className="absolute left-3 h-4 w-4 text-gray-400 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
              </svg>
              <input
                type="text"
                placeholder="Enter city or neighbourhood..."
                className="w-full pl-9 pr-3 py-2.5 text-sm text-black placeholder-gray-500 bg-white focus:outline-none"
              />
            </div>

            <div className="hidden sm:block h-8 w-px bg-gray-200 shrink-0" />

            <HeroSelect>
              <option>All Types</option>
              <option>Apartment</option>
              <option>House</option>
              <option>Studio</option>
              <option>Office</option>
              <option>Land</option>
            </HeroSelect>

            <div className="hidden sm:block h-8 w-px bg-gray-200 shrink-0" />

            <HeroSelect>
              <option>For Rent</option>
              <option>For Sale</option>
            </HeroSelect>

            <div className="hidden sm:block h-8 w-px bg-gray-200 shrink-0" />

            <HeroSelect>
              <option>Any Price</option>
              <option>Under 200K</option>
              <option>200K – 500K</option>
              <option>500K – 1M</option>
              <option>Above 1M</option>
            </HeroSelect>

            <Link
              href="/properties"
              className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-indigo-500 hover:bg-indigo-600 rounded-lg transition-colors shrink-0"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
              </svg>
              Search
            </Link>
          </div>
        </div>
      </section>

      {/* ── Main: sidebar + results ── */}
      <main className="flex-1 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 py-8 flex gap-6 items-start">

          {/* ── Filter sidebar ── */}
          <aside className="w-[280px] shrink-0 sticky top-20">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-gray-800">Filters</h2>
                <button
                  type="button"
                  onClick={() => { setSelectedPropTypes([]); setSelectedAmenities([]); setMinPrice(""); setMaxPrice(""); setSelectedBedrooms("Any"); setSelectedBathrooms("Any"); }}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-500"
                >
                  Clear All
                </button>
              </div>

              {/* Property Type */}
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Property Type</h3>
                <div className="space-y-2">
                  {Object.entries(PROP_TYPE_COUNTS).map(([type, count]) => (
                    <label key={type} className="flex items-center justify-between cursor-pointer group">
                      <div className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={selectedPropTypes.includes(type)}
                          onChange={() => togglePropType(type)}
                          className="h-4 w-4 rounded border-gray-300 accent-indigo-500"
                        />
                        <span className="text-sm text-gray-700 group-hover:text-gray-900">{type}</span>
                      </div>
                      <span className="text-xs text-gray-400">({count})</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Listing Type */}
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Listing Type</h3>
                <div className="space-y-2">
                  {["For Rent", "For Sale"].map((opt) => (
                    <label key={opt} className="flex items-center gap-2.5 cursor-pointer">
                      <input type="radio" name="listingType" className="h-4 w-4 border-gray-300 accent-indigo-500" />
                      <span className="text-sm text-gray-700">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Price Range (RWF)</h3>
                <div className="grid grid-cols-2 gap-2 mb-3">
                  {/* Min */}
                  <div className="flex rounded-lg border border-gray-300 overflow-hidden focus-within:ring-1 focus-within:ring-indigo-400">
                    <div className="px-2 py-2 text-xs font-semibold text-white shrink-0 flex items-center" style={{ backgroundColor: "#1e2a4a" }}>RWF</div>
                    <input
                      type="text"
                      inputMode="numeric"
                      placeholder="Min"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value.replace(/\D/g, ""))}
                      className="flex-1 min-w-0 px-2 py-2 text-xs text-black placeholder-gray-400 bg-white focus:outline-none"
                    />
                  </div>
                  {/* Max */}
                  <div className="flex rounded-lg border border-gray-300 overflow-hidden focus-within:ring-1 focus-within:ring-indigo-400">
                    <div className="px-2 py-2 text-xs font-semibold text-white shrink-0 flex items-center" style={{ backgroundColor: "#1e2a4a" }}>RWF</div>
                    <input
                      type="text"
                      inputMode="numeric"
                      placeholder="Max"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value.replace(/\D/g, ""))}
                      className="flex-1 min-w-0 px-2 py-2 text-xs text-black placeholder-gray-400 bg-white focus:outline-none"
                    />
                  </div>
                </div>
                <input type="range" min={0} max={2000000} className="w-full accent-indigo-500 h-1.5" />
              </div>

              {/* Bedrooms */}
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Bedrooms</h3>
                <div className="flex gap-1.5 flex-wrap">
                  {BEDROOM_PILLS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setSelectedBedrooms(p)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                        selectedBedrooms === p
                          ? "bg-indigo-500 border-indigo-500 text-white"
                          : "border-gray-300 text-gray-600 hover:border-indigo-400 hover:text-indigo-600"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bathrooms */}
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Bathrooms</h3>
                <div className="flex gap-1.5 flex-wrap">
                  {BATHROOM_PILLS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setSelectedBathrooms(p)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                        selectedBathrooms === p
                          ? "bg-indigo-500 border-indigo-500 text-white"
                          : "border-gray-300 text-gray-600 hover:border-indigo-400 hover:text-indigo-600"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Amenities */}
              <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Amenities</h3>
                <div className="grid grid-cols-2 gap-y-2 gap-x-3">
                  {FILTER_AMENITIES.map((a) => (
                    <label key={a} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedAmenities.includes(a)}
                        onChange={() => toggleAmenity(a)}
                        className="h-4 w-4 rounded border-gray-300 accent-indigo-500 shrink-0"
                      />
                      <span className="text-xs text-gray-700 leading-tight">{a}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Apply */}
              <button
                type="button"
                className="w-full py-2.5 rounded-lg text-sm font-semibold text-white bg-indigo-500 hover:bg-indigo-600 transition-colors"
              >
                Apply Filters
              </button>
            </div>
          </aside>

          {/* ── Results area ── */}
          <div className="flex-1 min-w-0 space-y-5">
            {/* Results top bar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-gray-500 font-medium">
                <span className="text-gray-800 font-bold">68</span> properties found in Kigali
              </p>

              <div className="flex items-center gap-3">
                {/* Sort */}
                <div className="relative">
                  <select className="appearance-none pl-3 pr-8 py-2 text-xs font-medium text-black bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 cursor-pointer">
                    <option>Sort by: Newest First</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Most Popular</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center text-gray-400">
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                {/* View toggle */}
                <div className="flex rounded-lg border border-gray-200 overflow-hidden bg-white">
                  <button
                    type="button"
                    onClick={() => setViewMode("grid")}
                    className={`flex h-9 w-9 items-center justify-center transition-colors ${viewMode === "grid" ? "bg-indigo-500 text-white" : "text-gray-400 hover:bg-gray-50"}`}
                    aria-label="Grid view"
                  >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("list")}
                    className={`flex h-9 w-9 items-center justify-center transition-colors ${viewMode === "list" ? "bg-indigo-500 text-white" : "text-gray-400 hover:bg-gray-50"}`}
                    aria-label="List view"
                  >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Property cards */}
            <div className={viewMode === "grid" ? "grid grid-cols-1 xl:grid-cols-2 gap-5" : "space-y-4"}>
              {PROPERTIES.map((p) => (
                <PropertyCard
                  key={p.id}
                  property={p}
                  viewMode={viewMode}
                  saved={savedProps.has(p.id)}
                  onToggleSave={() => toggleSave(p.id)}
                />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-1 pt-4">
              <button className="flex items-center gap-1 px-3 py-2 text-sm text-gray-500 hover:text-gray-800 transition-colors">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
                Previous
              </button>

              {[1, 2, 3].map((page) => (
                <button
                  key={page}
                  className={`h-9 w-9 rounded-lg text-sm font-semibold transition-colors ${
                    page === 1 ? "bg-indigo-500 text-white" : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {page}
                </button>
              ))}

              <span className="px-1 text-gray-400 text-sm">…</span>

              <button className="h-9 w-9 rounded-lg text-sm font-semibold text-gray-600 hover:bg-gray-100 transition-colors">
                8
              </button>

              <button className="flex items-center gap-1 px-3 py-2 text-sm text-gray-500 hover:text-gray-800 transition-colors">
                Next
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}




