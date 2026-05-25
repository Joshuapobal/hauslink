"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client (use env variables in production)
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// ─── Constants ────────────────────────────────────────────────────────────────

const PROPERTY_TYPES = [
  { label: "Apartment", emoji: "🏢", value: "apartment" },
  { label: "House", emoji: "🏠", value: "house" },
  { label: "Studio", emoji: "🏨", value: "studio" },
  { label: "Office", emoji: "🏗️", value: "commercial" },
  { label: "Land", emoji: "🌳", value: "land" },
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

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function AddPropertyPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  // Navigation
  const [step, setStep] = useState(1);

  // Step 1
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [propertyType, setPropertyType] = useState<string | null>(null);
  const [listingType, setListingType] = useState<"rent" | "sale" | null>(null);
  const [monthlyRent, setMonthlyRent] = useState("");
  const [securityDeposit, setSecurityDeposit] = useState("");
  const [salePrice, setSalePrice] = useState("");
  const [bedrooms, setBedrooms] = useState(1);
  const [bathrooms, setBathrooms] = useState(1);
  const [size, setSize] = useState("");
  const [availableFrom, setAvailableFrom] = useState("");
  const [amenities, setAmenities] = useState<string[]>([]);

  // Step 2
  const [country, setCountry] = useState("RW");
  const [city, setCity] = useState("");
  const [neighbourhood, setNeighbourhood] = useState("");
  const [address, setAddress] = useState("");
  const [landmarks, setLandmarks] = useState("");

  // Step 3 - Images
  const [images, setImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);

  const toggleAmenity = (a: string) =>
    setAmenities((prev) => (prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]));

  // Image upload function
  const uploadImage = async (file: File): Promise<string | null> => {
    try {
      const userRes = await fetch("/api/user");
      const userData = await userRes.json();
      
      if (!userData.success) {
        throw new Error("Not authenticated");
      }

      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = `properties/${userData.user.id}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('property-images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('property-images')
        .getPublicUrl(filePath);

      return publicUrl;
    } catch (err) {
      console.error("Upload error:", err);
      return null;
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (images.length + files.length > 10) {
      setError("Maximum 10 photos allowed");
      return;
    }

    setUploading(true);
    setError("");

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setError(`${file.name} is not an image file`);
        continue;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError(`${file.name} exceeds 5MB limit`);
        continue;
      }

      const imageUrl = await uploadImage(file);
      if (imageUrl) {
        setImages(prev => [...prev, imageUrl]);
      }
    }

    setUploading(false);
    e.target.value = '';
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handlePublish = async () => {
    // Validate required fields
    if (!title) {
      setError("Property title is required");
      return;
    }
    if (!propertyType) {
      setError("Property type is required");
      return;
    }
    if (!listingType) {
      setError("Listing type is required");
      return;
    }
    if (listingType === "rent" && !monthlyRent) {
      setError("Monthly rent is required");
      return;
    }
    if (listingType === "sale" && !salePrice) {
      setError("Sale price is required");
      return;
    }
    if (!city) {
      setError("City is required");
      return;
    }
    if (!neighbourhood) {
      setError("Neighbourhood is required");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const userRes = await fetch("/api/user");
      const userData = await userRes.json();
      
      if (!userData.success) {
        router.push("/login");
        return;
      }

      const propertyData = {
        name: title,
        description: description || null,
        property_type: propertyType.toLowerCase(),
        country: country,
        city: city,
        district: neighbourhood,
        street: address || null,
        nearby_landmarks: landmarks ? [landmarks] : [],
        rent_amount: listingType === "rent" ? parseInt(monthlyRent) : null,
        deposit_amount: securityDeposit ? parseInt(securityDeposit) : null,
        square_meters: size ? parseInt(size) : null,  // ✅ Keep this if you added the column
        amenities: amenities.reduce((acc, a) => ({ ...acc, [a.toLowerCase().replace(/ /g, "_")]: true }), {}),
        images: images,
        is_published: true,
        available_from: availableFrom || null,
        landlord_id: userData.user.id,
      };

      const response = await fetch("/api/properties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(propertyData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to create property");
      }

      router.push("/landlord/properties?success=true");
      
    } catch (err: any) {
      console.error("Publish error:", err);
      setError(err.message || "Failed to publish property. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveDraft = async () => {
    setLoading(true);
    setError("");

    try {
      const userRes = await fetch("/api/user");
      const userData = await userRes.json();
      
      if (!userData.success) {
        router.push("/login");
        return;
      }

      const propertyData = {
        name: title || "Untitled Property",
        description: description || null,
        property_type: propertyType?.toLowerCase() || "apartment",
        country: country,
        city: city || "Kigali",
        district: neighbourhood || null,
        street: address || null,
        nearby_landmarks: landmarks ? [landmarks] : [],
        rent_amount: listingType === "rent" && monthlyRent ? parseInt(monthlyRent) : null,
        deposit_amount: securityDeposit ? parseInt(securityDeposit) : null,
        square_meters: size ? parseInt(size) : null,
        amenities: amenities.reduce((acc, a) => ({ ...acc, [a.toLowerCase().replace(/ /g, "_")]: true }), {}),
        images: images,
        is_published: false,
        available_from: availableFrom || null,
        landlord_id: userData.user.id,
      };

      const response = await fetch("/api/properties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(propertyData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to save draft");
      }

      router.push("/landlord/properties?draft=true");
      
    } catch (err: any) {
      console.error("Save draft error:", err);
      setError(err.message || "Failed to save draft. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getPropertyTypeLabel = (value: string | null) => {
    if (!value) return null;
    const found = PROPERTY_TYPES.find(t => t.value === value.toLowerCase());
    return found?.label || value;
  };

  // ── Step 1 content (keep the UI, just remove from API call) ─────────────────
  const step1 = (
    <div className="space-y-8">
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

      <div>
        <SectionHeading>Property Type</SectionHeading>
        <div className="grid grid-cols-5 gap-3">
          {PROPERTY_TYPES.map((t) => (
            <button
              key={t.label}
              type="button"
              onClick={() => setPropertyType(t.value)}
              className={`flex flex-col items-center gap-2 rounded-xl border-2 py-4 px-2 transition-colors ${
                propertyType === t.value
                  ? "border-indigo-500 bg-indigo-50"
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
            >
              <span className="text-2xl leading-none">{t.emoji}</span>
              <span className={`text-xs font-semibold ${propertyType === t.value ? "text-indigo-700" : "text-gray-600"}`}>
                {t.label}
              </span>
            </button>
          ))}
        </div>
      </div>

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
              <span className={`text-sm font-semibold ${listingType === opt.value ? "text-indigo-700" : "text-gray-700"}`}>
                {opt.label}
              </span>
            </button>
          ))}
        </div>
      </div>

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
            </div>
          ) : (
            <div>
              <Label required>Sale Price (RWF)</Label>
              <RwfInput value={salePrice} onChange={setSalePrice} placeholder="50,000,000" />
            </div>
          )}
        </div>
      )}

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
                <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                  selected ? "border-indigo-500 bg-indigo-500" : "border-gray-300"
                }`}>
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

  // ── Step 2, Step 3, Step 4 remain the same (omitted for brevity, but keep your existing code) ──
  // ... (keep your existing step2, step3, step4 here) ...

  const step2 = (
    <div className="space-y-5">
      <SectionHeading>Property Location</SectionHeading>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label>Country</Label>
          <div className="relative">
            <select value={country} onChange={(e) => setCountry(e.target.value)} className={selectCls}>
              <option value="RW">🇷🇼 Rwanda</option>
              <option value="KE">🇰🇪 Kenya</option>
              <option value="UG">🇺🇬 Uganda</option>
              <option value="TZ">🇹🇿 Tanzania</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-400">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        <div>
          <Label required>City</Label>
          <div className="relative">
            <select value={city} onChange={(e) => setCity(e.target.value)} className={selectCls}>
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
        <Label>Full Address</Label>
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
    </div>
  );

  const step3 = (
    <div className="space-y-8">
      <div>
        <SectionHeading>Property Photos</SectionHeading>

        <div className="relative">
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageUpload}
            disabled={uploading}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          <div className="flex h-48 w-full flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 transition-colors hover:border-indigo-400 hover:bg-indigo-50/30">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-gray-700">
                {uploading ? "Uploading..." : "Drag and drop photos here or click to browse"}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">Upload up to 10 photos. JPG or PNG. Max 5MB each.</p>
            </div>
          </div>
        </div>

        {images.length > 0 && (
          <div className="mt-4">
            <p className="text-sm font-medium text-gray-700 mb-3">Uploaded Photos ({images.length}/10)</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {images.map((img, index) => (
                <div key={index} className="relative group">
                  <img src={img} alt={`Property photo ${index + 1}`} className="h-32 w-full object-cover rounded-lg border border-gray-200" />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <svg className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div>
        <SectionHeading>Property Documents (optional)</SectionHeading>
        <div className="flex h-32 w-full flex-col items-center justify-center gap-2.5 rounded-xl border-2 border-dashed border-gray-200 bg-gray-50">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-400">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">Upload property documents</p>
            <p className="text-xs text-gray-400 mt-0.5">Title deed, lease agreement template (PDF only)</p>
          </div>
          <p className="text-xs text-gray-400">You can add documents after creating the property</p>
        </div>
      </div>
    </div>
  );

  const step4 = (
    <div className="space-y-6">
      <SectionHeading>Review Your Listing</SectionHeading>

      {error && (
        <div className="p-3 rounded-lg bg-red-50 border border-red-200">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      <div className="rounded-xl border border-gray-200 overflow-hidden">
        <div className="bg-gray-50 px-5 py-4 border-b border-gray-200 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-gray-900">{title || "Untitled Property"}</h3>
            {propertyType && (
              <span className="inline-block mt-1.5 text-xs font-medium bg-indigo-100 text-indigo-700 px-2.5 py-0.5 rounded-full">
                {getPropertyTypeLabel(propertyType)}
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
          <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <span className="text-sm text-gray-500">Price</span>
            <span className="text-sm font-bold text-green-600">
              {listingType === "rent"
                ? monthlyRent
                  ? `RWF ${parseInt(monthlyRent).toLocaleString()}`
                  : "—"
                : salePrice
                ? `RWF ${parseInt(salePrice).toLocaleString()}`
                : "—"}
            </span>
          </div>

          <div className="flex items-start justify-between py-3 border-b border-gray-100">
            <span className="text-sm text-gray-500">Location</span>
            <span className="text-sm font-medium text-gray-800 text-right">
              {[neighbourhood, city].filter(Boolean).join(", ") || "—"}
            </span>
          </div>

          <div className="flex items-center justify-between py-3 border-b border-gray-100">
            <span className="text-sm text-gray-500">Specifications</span>
            <div className="flex items-center gap-4 text-sm font-medium text-gray-800">
              <span>{bedrooms} bed</span>
              <span>{bathrooms} bath</span>
              {size && <span>{size} m²</span>}
            </div>
          </div>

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

          {images.length > 0 && (
            <div className="py-3">
              <p className="text-sm text-gray-500 mb-2.5">Photos ({images.length})</p>
              <div className="flex gap-2 overflow-x-auto">
                {images.slice(0, 4).map((img, i) => (
                  <img key={i} src={img} alt={`Preview ${i}`} className="h-16 w-16 object-cover rounded-lg border" />
                ))}
                {images.length > 4 && (
                  <div className="h-16 w-16 rounded-lg bg-gray-100 flex items-center justify-center text-xs text-gray-500">
                    +{images.length - 4}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={handleSaveDraft}
          disabled={loading}
          className="flex-1 py-3 rounded-lg text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save as Draft"}
        </button>
        <button
          type="button"
          onClick={handlePublish}
          disabled={loading}
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold text-white bg-indigo-500 hover:bg-indigo-600 transition-colors disabled:opacity-50"
        >
          {loading ? (
            <>
              <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Publishing...
            </>
          ) : (
            <>
              <span>🚀</span>
              Publish Listing
            </>
          )}
        </button>
      </div>
    </div>
  );

  const stepContent = [step1, step2, step3, step4][step - 1];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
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
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 px-6 py-5">
          <StepIndicator current={step} />
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          {stepContent}
        </div>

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