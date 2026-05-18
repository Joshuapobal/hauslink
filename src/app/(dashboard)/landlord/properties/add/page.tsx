"use client";

import { useState } from "react";
import Link from "next/link";

// ─── Constants ────────────────────────────────────────────────────────────────

const PROPERTY_TYPES = [
  { label: "Apartment", emoji: "🏢" },
  { label: "House", emoji: "🏠" },
  { label: "Studio", emoji: "🏨" },
  { label: "Office", emoji: "🏗️" },
  { label: "Land", emoji: "🌳" },
];

const AMENITIES = [
  "Parking",
  "Security Guard",
  "Water 24/7",
  "Electricity Backup",
  "Internet/WiFi",
  "Garden",
  "Swimming Pool",
  "Furnished",
];

const CITIES = ["Kigali", "Huye", "Musanze", "Rubavu", "Nyagatare", "Muhanga", "Other"];

const STEPS = [
  { n: 1, label: "Property Details" },
  { n: 2, label: "Location" },
  { n: 3, label: "Photos & Documents" },
  { n: 4, label: "Review & Publish" },
];

// ─── Shared styles ────────────────────────────────────────────────────────────

const inputCls =
  "w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent";

const selectCls =
  "w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent appearance-none";

// ─── Atoms ───────────────────────────────────────────────────────────────────

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-widest">{children}</h3>
      <div className="mt-2 h-px bg-gray-100" />
    </div>
  );
}

function Label({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className="block text-sm font-medium text-gray-700 mb-1.5">
      {children}
      {required && <span className="text-red-400 ml-0.5">*</span>}
    </label>
  );
}

function RwfInput({
  value,
  onChange,
  placeholder = "0",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="flex rounded-lg border border-gray-300 overflow-hidden focus-within:ring-2 focus-within:ring-indigo-400 focus-within:border-transparent">
      <div
        className="flex shrink-0 select-none items-center px-3 py-2.5 text-sm font-semibold text-white"
        style={{ backgroundColor: "#1e2a4a" }}
      >
        RWF
      </div>
      <input
        type="text"
        inputMode="numeric"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))}
        className="flex-1 px-3 py-2.5 text-sm text-black placeholder-gray-400 bg-white focus:outline-none"
      />
    </div>
  );
}

function Stepper({
  label,
  value,
  min = 0,
  onChange,
}: {
  label: string;
  value: number;
  min?: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <Label>{label}</Label>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 transition-colors font-medium text-lg leading-none"
        >
          −
        </button>
        <div className="w-14 text-center text-sm font-semibold text-gray-900 border border-gray-300 rounded-lg py-2">
          {value}
        </div>
        <button
          type="button"
          onClick={() => onChange(value + 1)}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 transition-colors font-medium text-lg leading-none"
        >
          +
        </button>
      </div>
    </div>
  );
}

// ─── Step indicator ───────────────────────────────────────────────────────────

function StepIndicator({ current }: { current: number }) {
  return (
    <div className="flex items-start">
      {STEPS.map((s, idx) => {
        const done = s.n < current;
        const active = s.n === current;
        return (
          <div key={s.n} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-2 shrink-0">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-colors ${
                  done
                    ? "bg-green-500 text-white"
                    : active
                    ? "bg-indigo-500 text-white"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                {done ? (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  s.n
                )}
              </div>
              <span
                className={`text-xs font-medium whitespace-nowrap ${
                  active ? "text-indigo-600" : done ? "text-green-600" : "text-gray-400"
                }`}
              >
                {s.label}
              </span>
            </div>
            {idx < STEPS.length - 1 && (
              <div className={`flex-1 h-0.5 mx-3 mb-5 transition-colors ${done ? "bg-green-400" : "bg-gray-200"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AddPropertyPage() {
  // Navigation
  const [step, setStep] = useState(1);

  // Step 1
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [propertyType, setPropertyType] = useState<string | null>(null);
  const [listingType, setListingType] = useState<"rent" | "sale" | null>(null);
  const [monthlyRent, setMonthlyRent] = useState("");
  const [securityDeposit, setSecurityDeposit] = useState("");
  const [paymentPeriod, setPaymentPeriod] = useState("Monthly");
  const [salePrice, setSalePrice] = useState("");
  const [bedrooms, setBedrooms] = useState(1);
  const [bathrooms, setBathrooms] = useState(1);
  const [size, setSize] = useState("");
  const [availableFrom, setAvailableFrom] = useState("");
  const [amenities, setAmenities] = useState<string[]>([]);

  // Step 2
  const [city, setCity] = useState("");
  const [neighbourhood, setNeighbourhood] = useState("");
  const [address, setAddress] = useState("");
  const [landmarks, setLandmarks] = useState("");

  const toggleAmenity = (a: string) =>
    setAmenities((prev) => (prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]));

  // ── Step 1 content ──────────────────────────────────────────────────────────
  const step1 = (
    <div className="space-y-8">
      {/* Basic Information */}
      <div>
        <SectionHeading>Basic Information</SectionHeading>
        <div className="space-y-4">
          <div>
            <Label required>Property Title</Label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Modern 3 Bedroom Apartment in Kacyiru"
              className={inputCls}
            />
          </div>
          <div>
            <Label>Property Description</Label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your property in detail..."
              className={inputCls + " resize-none"}
            />
          </div>
        </div>
      </div>

      {/* Property Type */}
      <div>
        <SectionHeading>Property Type</SectionHeading>
        <div className="grid grid-cols-5 gap-3">
          {PROPERTY_TYPES.map((t) => (
            <button
              key={t.label}
              type="button"
              onClick={() => setPropertyType(t.label)}
              className={`flex flex-col items-center gap-2 rounded-xl border-2 py-4 px-2 transition-colors ${
                propertyType === t.label
                  ? "border-indigo-500 bg-indigo-50"
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
            >
              <span className="text-2xl leading-none">{t.emoji}</span>
              <span
                className={`text-xs font-semibold ${
                  propertyType === t.label ? "text-indigo-700" : "text-gray-600"
                }`}
              >
                {t.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Listing Type */}
      <div>
        <SectionHeading>Listing Type</SectionHeading>
        <div className="grid grid-cols-2 gap-3">
          {(
            [
              { value: "rent", emoji: "🔑", label: "For Rent" },
              { value: "sale", emoji: "💰", label: "For Sale" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setListingType(opt.value)}
              className={`flex items-center gap-3 rounded-xl border-2 p-4 transition-colors ${
                listingType === opt.value
                  ? "border-indigo-500 bg-indigo-50"
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
            >
              <span className="text-2xl leading-none">{opt.emoji}</span>
              <span
                className={`text-sm font-semibold ${
                  listingType === opt.value ? "text-indigo-700" : "text-gray-700"
                }`}
              >
                {opt.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Pricing */}
      {listingType && (
        <div>
          <SectionHeading>Pricing</SectionHeading>
          {listingType === "rent" ? (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label required>Monthly Rent (RWF)</Label>
                <RwfInput value={monthlyRent} onChange={setMonthlyRent} placeholder="450,000" />
              </div>
              <div>
                <Label>Security Deposit (RWF)</Label>
                <RwfInput value={securityDeposit} onChange={setSecurityDeposit} placeholder="900,000" />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <Label>Payment Period</Label>
                <div className="relative">
                  <select
                    value={paymentPeriod}
                    onChange={(e) => setPaymentPeriod(e.target.value)}
                    className={selectCls}
                  >
                    <option>Monthly</option>
                    <option>Yearly</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-400">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <Label required>Sale Price (RWF)</Label>
              <RwfInput value={salePrice} onChange={setSalePrice} placeholder="50,000,000" />
            </div>
          )}
        </div>
      )}

      {/* Specifications */}
      <div>
        <SectionHeading>Property Specifications</SectionHeading>
        <div className="grid grid-cols-2 gap-x-6 gap-y-5">
          <Stepper label="Bedrooms" value={bedrooms} min={0} onChange={setBedrooms} />
          <Stepper label="Bathrooms" value={bathrooms} min={0} onChange={setBathrooms} />
          <div>
            <Label>Size (m²)</Label>
            <input
              type="text"
              inputMode="numeric"
              value={size}
              onChange={(e) => setSize(e.target.value.replace(/\D/g, ""))}
              placeholder="e.g. 120"
              className={inputCls}
            />
          </div>
          <div>
            <Label>Available From</Label>
            <input
              type="date"
              value={availableFrom}
              onChange={(e) => setAvailableFrom(e.target.value)}
              className={inputCls}
            />
          </div>
        </div>
      </div>

      {/* Amenities */}
      <div>
        <SectionHeading>Amenities</SectionHeading>
        <div className="grid grid-cols-2 gap-2.5">
          {AMENITIES.map((a) => {
            const selected = amenities.includes(a);
            return (
              <button
                key={a}
                type="button"
                onClick={() => toggleAmenity(a)}
                className={`flex items-center gap-2.5 rounded-lg border-2 px-4 py-2.5 text-sm font-medium transition-colors ${
                  selected
                    ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                    : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                }`}
              >
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                    selected ? "border-indigo-500 bg-indigo-500" : "border-gray-300"
                  }`}
                >
                  {selected && (
                    <svg className="h-2.5 w-2.5 text-white" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </span>
                {a}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  // ── Step 2 content ──────────────────────────────────────────────────────────
  const step2 = (
    <div className="space-y-5">
      <SectionHeading>Property Location</SectionHeading>

      <div className="grid grid-cols-2 gap-4">
        {/* Country */}
        <div>
          <Label>Country</Label>
          <div className="relative">
            <select className={selectCls} defaultValue="Rwanda">
              <option>🇷🇼 Rwanda</option>
              <option>🇰🇪 Kenya</option>
              <option>🇺🇬 Uganda</option>
              <option>🇹🇿 Tanzania</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-400">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* City */}
        <div>
          <Label required>City</Label>
          <div className="relative">
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className={selectCls}
            >
              <option value="">Select city…</option>
              {CITIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-400">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div>
        <Label required>Neighbourhood / District</Label>
        <input
          type="text"
          value={neighbourhood}
          onChange={(e) => setNeighbourhood(e.target.value)}
          placeholder="e.g. Kacyiru, Kimihurura, Nyamirambo"
          className={inputCls}
        />
      </div>

      <div>
        <Label required>Full Address</Label>
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Street name and number"
          className={inputCls}
        />
      </div>

      <div>
        <Label>Nearby Landmarks</Label>
        <textarea
          rows={3}
          value={landmarks}
          onChange={(e) => setLandmarks(e.target.value)}
          placeholder="e.g. Near Kigali Convention Centre, 500m from UTC"
          className={inputCls + " resize-none"}
        />
      </div>

      {/* Map placeholder */}
      <div>
        <Label>Map Location</Label>
        <div className="h-[400px] w-full rounded-xl bg-gray-200 flex flex-col items-center justify-center gap-3 text-gray-400">
          <svg className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <p className="text-sm font-medium">Map preview will appear here</p>
        </div>
        <p className="mt-2 text-xs text-gray-400 text-center">
          Exact location pin will be set after publishing
        </p>
      </div>
    </div>
  );

  // ── Step 3 content ──────────────────────────────────────────────────────────
  const step3 = (
    <div className="space-y-8">
      {/* Photos */}
      <div>
        <SectionHeading>Property Photos</SectionHeading>

        {/* Drop zone */}
        <div className="flex h-48 w-full flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 transition-colors hover:border-indigo-400 hover:bg-indigo-50/30 cursor-pointer">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-gray-700">Drag and drop photos here</p>
            <p className="text-xs text-gray-400 mt-0.5">or click to browse files</p>
          </div>
          <p className="text-xs text-gray-400">Upload up to 10 photos. JPG or PNG. Max 5MB each.</p>
          <button
            type="button"
            className="px-4 py-2 text-sm font-semibold text-white bg-indigo-500 hover:bg-indigo-600 rounded-lg transition-colors"
          >
            Choose Photos
          </button>
        </div>

        {/* Placeholder thumbnails */}
        <div className="mt-4 flex gap-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="relative h-24 w-[120px] shrink-0 rounded-lg bg-gray-200 flex items-center justify-center text-gray-300">
              <svg className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth={1} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <button
                type="button"
                className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-gray-500 text-white hover:bg-red-500 transition-colors text-xs leading-none"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Documents */}
      <div>
        <SectionHeading>Property Documents (optional)</SectionHeading>
        <div className="flex h-32 w-full flex-col items-center justify-center gap-2.5 rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 cursor-pointer hover:border-gray-300 transition-colors">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-400">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">Upload property documents</p>
            <p className="text-xs text-gray-400 mt-0.5">Title deed, lease agreement template (PDF only)</p>
          </div>
          <button
            type="button"
            className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Choose Document
          </button>
        </div>
      </div>
    </div>
  );

  // ── Step 4 content ──────────────────────────────────────────────────────────
  const step4 = (
    <div className="space-y-6">
      <SectionHeading>Review Your Listing</SectionHeading>

      <div className="rounded-xl border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="bg-gray-50 px-5 py-4 border-b border-gray-200 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-gray-900">
              {title || "Untitled Property"}
            </h3>
            {propertyType && (
              <span className="inline-block mt-1.5 text-xs font-medium bg-indigo-100 text-indigo-700 px-2.5 py-0.5 rounded-full">
                {propertyType}
              </span>
            )}
          </div>
          {listingType && (
            <span className={`shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full ${listingType === "rent" ? "bg-blue-100 text-blue-700" : "bg-green-100 text-green-700"}`}>
              {listingType === "rent" ? "For Rent" : "For Sale"}
            </span>
          )}
        </div>

        <div className="p-5 space-y-4">
          {/* Price */}
          <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <span className="text-sm text-gray-500">Price</span>
            <span className="text-sm font-bold text-green-600">
              {listingType === "rent"
                ? monthlyRent
                  ? `RWF ${parseInt(monthlyRent).toLocaleString()} / ${paymentPeriod}`
                  : "—"
                : salePrice
                ? `RWF ${parseInt(salePrice).toLocaleString()}`
                : "—"}
            </span>
          </div>

          {/* Location */}
          <div className="flex items-start justify-between py-3 border-b border-gray-100">
            <span className="text-sm text-gray-500">Location</span>
            <span className="text-sm font-medium text-gray-800 text-right">
              {[neighbourhood, city, "Rwanda"].filter(Boolean).join(", ") || "—"}
            </span>
          </div>

          {/* Specs */}
          <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <span className="text-sm text-gray-500">Specifications</span>
            <div className="flex items-center gap-4 text-sm font-medium text-gray-800">
              <span>{bedrooms} bed</span>
              <span>{bathrooms} bath</span>
              {size && <span>{size} m²</span>}
            </div>
          </div>

          {/* Amenities */}
          {amenities.length > 0 && (
            <div className="py-3 border-b border-gray-100">
              <p className="text-sm text-gray-500 mb-2.5">Amenities</p>
              <div className="flex flex-wrap gap-1.5">
                {amenities.map((a) => (
                  <span key={a} className="text-xs font-medium bg-green-100 text-green-700 px-2.5 py-1 rounded-full">
                    {a}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Photos */}
          <div className="flex items-center justify-between py-3">
            <span className="text-sm text-gray-500">Photos</span>
            <span className="text-sm font-medium text-gray-400 italic">No photos uploaded yet</span>
          </div>
        </div>
      </div>

      {/* Publish actions */}
      <div className="flex gap-3">
        <button
          type="button"
          className="flex-1 py-3 rounded-lg text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
        >
          Save as Draft
        </button>
        <button
          type="button"
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold text-white bg-indigo-500 hover:bg-indigo-600 transition-colors"
        >
          <span>🚀</span>
          Publish Listing
        </button>
      </div>
    </div>
  );

  // ── Render ──────────────────────────────────────────────────────────────────

  const stepContent = [step1, step2, step3, step4][step - 1];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm">
        <Link href="/landlord" className="text-gray-400 hover:text-gray-600 transition-colors">
          Dashboard
        </Link>
        <svg className="h-3.5 w-3.5 text-gray-300" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
        <Link href="/landlord/properties" className="text-gray-400 hover:text-gray-600 transition-colors">
          My Properties
        </Link>
        <svg className="h-3.5 w-3.5 text-gray-300" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
        <span className="font-semibold text-gray-800">Add New Property</span>
      </nav>

      <div className="max-w-3xl mx-auto space-y-4">
        {/* Step indicator */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 px-6 py-5">
          <StepIndicator current={step} />
        </div>

        {/* Step content */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          {stepContent}
        </div>

        {/* Navigation bar */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 px-6 py-4 flex items-center justify-between gap-4">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s - 1)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>
          ) : (
            <div />
          )}

          <span className="text-sm text-gray-400 font-medium">Step {step} of 4</span>

          {step < 4 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-indigo-500 hover:bg-indigo-600 transition-colors"
            >
              Save & Continue
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          ) : (
            <div />
          )}
        </div>
      </div>
    </div>
  );
}
