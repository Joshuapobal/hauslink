/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable react-hooks/immutability */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/purity */
"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { supabaseClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";

// ─── Types ───────────────────────────────────────────────────────────────────
interface SavedProperty {
  id: string;
  saved_at: string;
  notes?: string;
  unit: {
    id: string;
    unit_number: string;
    rent_amount: number;
    bedrooms: number;
    bathrooms: number;
    square_meters: number;
    property: {
      id: string;
      name: string;
      city: string;
      district: string;
      landlord: {
        id: string;
        full_name: string;
      };
    };
  };
}

// ─── Helper Functions ─────────────────────────────────────────────────────────
const formatCurrency = (amount: number) => {
  return "RWF " + amount.toLocaleString();
};

const formatSavedDate = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 14) return "1 week ago";
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  return date.toLocaleDateString();
};

const getInitials = (name: string) => {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
};

// ─── Components ───────────────────────────────────────────────────────────────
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

function SavedPropertyCard({ 
  saved, 
  onRemove, 
  removing 
}: { 
  saved: SavedProperty; 
  onRemove: () => void; 
  removing: boolean;
}) {
  const property = saved.unit.property;
  const isAvailable = true; // You can check against tenant_agreements if needed
  const savedLabel = formatSavedDate(saved.saved_at);
  
  return (
    <div
      className="bg-white rounded-xl shadow-sm overflow-hidden flex flex-col"
      style={{ 
        transition: "opacity 0.3s, transform 0.3s", 
        opacity: removing ? 0 : 1, 
        transform: removing ? "scale(0.95)" : "scale(1)" 
      }}
    >
      <div className="relative h-44 bg-indigo-100">
        <div className="absolute top-2 left-2">
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-500 text-white">
            For Rent
          </span>
        </div>
        <button 
          onClick={onRemove} 
          className="absolute top-2 right-2 bg-white rounded-full p-1.5 shadow hover:scale-110 transition-transform"
        >
          <svg className="h-4 w-4 text-red-500" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </button>
        <div className="absolute bottom-2 left-2">
          <span className="text-[10px] bg-white/90 text-gray-600 px-2 py-0.5 rounded-full font-medium">
            Saved {savedLabel}
          </span>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col gap-2">
        <h3 className="text-sm font-bold text-gray-900 leading-tight">
          {property.name} - Unit {saved.unit.unit_number}
        </h3>
        <p className="text-xs text-gray-500">📍 {property.city}, {property.district || ""}</p>

        <p className="text-base font-bold text-green-600">
          {formatCurrency(saved.unit.rent_amount)}<span className="text-xs font-normal text-gray-500">/month</span>
        </p>

        <p className="text-xs text-gray-600">
          🛏 {saved.unit.bedrooms} • 🚿 {saved.unit.bathrooms} • 📐 {saved.unit.square_meters || 0}sqm
        </p>

        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-full bg-purple-600 flex items-center justify-center text-white text-[9px] font-bold shrink-0">
            {getInitials(property.landlord?.full_name || "Unknown")}
          </div>
          <span className="text-xs text-gray-700 truncate">{property.landlord?.full_name || "Landlord"}</span>
          <span className="text-[10px] text-green-600 font-semibold shrink-0">Verified ✅</span>
        </div>

        <p className={`text-xs font-medium ${isAvailable ? "text-green-600" : "text-amber-600"}`}>
          {isAvailable ? "✅ Available now" : "⏰ Check availability"}
        </p>
      </div>

      <div className="border-t border-gray-100 px-4 py-3 flex items-center justify-between">
        <span className="text-[10px] text-gray-400">❤️ Saved {savedLabel}</span>
        <div className="flex gap-1.5">
          <Link 
            href={`/properties/${saved.unit.id}`} 
            className="text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 px-3 py-1.5 rounded-lg transition-colors"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <svg className="h-24 w-24 text-gray-200 mb-6" fill="none" stroke="currentColor" strokeWidth={1} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
      <h2 className="text-xl font-bold text-gray-700 mb-2">No Saved Properties Yet</h2>
      <p className="text-sm text-gray-500 max-w-xs mb-6">Browse properties and save your favourites to see them here.</p>
      <Link href="/properties" className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-colors">
        Browse Properties
      </Link>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function SavedPropertiesPage() {
  const [loading, setLoading] = useState(true);
  const [savedProperties, setSavedProperties] = useState<SavedProperty[]>([]);
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ id: string; title: string; countdown: number } | null>(null);
  const [undoId, setUndoId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("recent");
  const [profile, setProfile] = useState<any>(null);
  
  const router = useRouter();
  const supabase = supabaseClient();

  const fetchSavedProperties = useCallback(async () => {
    try {
      setLoading(true);
      
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) {
        router.push("/login");
        return;
      }

      // Get user profile
      const { data: profileData } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();
      
      if (!profileData) {
        router.push("/login");
        return;
      }
      setProfile(profileData);

      // Fetch saved listings
      const { data: savedData, error: savedError } = await supabase
        .from("saved_listings")
        .select(`
          id,
          saved_at:created_at,
          notes,
          unit:unit_id (
            id,
            unit_number,
            rent_amount,
            bedrooms,
            bathrooms,
            square_meters,
            property:property_id (
              id,
              name,
              city,
              district,
              landlord:landlord_id (
                id,
                full_name
              )
            )
          )
        `)
        .eq("tenant_id", user.id)
        .order("created_at", { ascending: false });

      if (savedError) throw savedError;

      setSavedProperties(savedData || []);
    } catch (error) {
      console.error("Error fetching saved properties:", error);
    } finally {
      setLoading(false);
    }
  }, [supabase, router]);

  useEffect(() => {
    fetchSavedProperties();
  }, [fetchSavedProperties]);

  const removeSavedProperty = async (id: string, propertyName: string) => {
    setRemovingId(id);
    
    // Optimistically remove from UI
    const originalProperties = [...savedProperties];
    setSavedProperties(prev => prev.filter(p => p.id !== id));

    // Show undo toast
    setToast({ id, title: propertyName, countdown: 5 });
    
    // Auto-delete after 5 seconds if not undone
    const timeoutId = setTimeout(async () => {
      const { error } = await supabase
        .from("saved_listings")
        .delete()
        .eq("id", id);

      if (error) {
        console.error("Error removing saved property:", error);
        // Restore on error
        setSavedProperties(originalProperties);
      }
      setToast(null);
      setUndoId(null);
      setRemovingId(null);
    }, 5000);

    // Store timeout ID to cancel on undo
    (window as any).undoTimeoutId = timeoutId;
  };

  const undoRemove = async () => {
    if (!undoId) return;
    
    // Clear auto-delete timeout
    if ((window as any).undoTimeoutId) {
      clearTimeout((window as any).undoTimeoutId);
    }
    
    // Refetch to restore
    await fetchSavedProperties();
    setToast(null);
    setUndoId(null);
    setRemovingId(null);
  };

  // Filter and sort properties
  const filteredProperties = useMemo(() => {
    let list = [...savedProperties];
    
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(p => 
        p.unit.property.name.toLowerCase().includes(q) ||
        p.unit.property.city.toLowerCase().includes(q)
      );
    }
    
    if (sortBy === "price_low") {
      list.sort((a, b) => a.unit.rent_amount - b.unit.rent_amount);
    } else if (sortBy === "price_high") {
      list.sort((a, b) => b.unit.rent_amount - a.unit.rent_amount);
    } else {
      // recent - already sorted by created_at desc
    }
    
    return list;
  }, [savedProperties, search, sortBy]);

  const totalSaved = savedProperties.length;
  const availableNow = savedProperties.length; // You can add availability logic
  const recentlyAdded = savedProperties.filter(p => {
    const daysOld = (Date.now() - new Date(p.saved_at).getTime()) / (1000 * 60 * 60 * 24);
    return daysOld <= 7;
  }).length;

  if (loading) {
    return (
      <div className="p-8 flex justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500" />
      </div>
    );
  }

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
          bg="bg-red-50" value={totalSaved.toString()} label="Total Saved" sub="Your wishlist"
        />
        <StatCard
          icon={<svg className="h-5 w-5 text-green-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>}
          bg="bg-green-50" value={availableNow.toString()} label="Available Now" sub="Ready to apply"
        />
        <StatCard
          icon={<svg className="h-5 w-5 text-blue-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
          bg="bg-blue-50" value={recentlyAdded.toString()} label="Recently Added" sub="Added this week"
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
            className="flex-1 min-w-48 px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)} 
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            <option value="recent">Recently Saved</option>
            <option value="price_low">Price Low to High</option>
            <option value="price_high">Price High to Low</option>
          </select>
        </div>
      </div>

      {/* Cards */}
      {savedProperties.length === 0 ? (
        <EmptyState />
      ) : filteredProperties.length === 0 ? (
        <div className="text-center py-12 text-gray-500 text-sm bg-white rounded-xl shadow-sm">
          No properties match your search.{" "}
          <button
            onClick={() => setSearch("")}
            className="text-indigo-600 hover:underline font-medium"
          >
            Clear search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-5">
          {filteredProperties.map((saved) => (
            <SavedPropertyCard
              key={saved.id}
              saved={saved}
              onRemove={() => removeSavedProperty(saved.id, saved.unit.property.name)}
              removing={removingId === saved.id}
            />
          ))}
        </div>
      )}

      {/* Undo Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 bg-gray-900 text-white px-5 py-3.5 rounded-xl shadow-2xl flex items-center gap-4 z-50">
          <div>
            <p className="text-sm font-semibold">Removed from saved properties</p>
            <p className="text-xs text-gray-400 mt-0.5 truncate max-w-52">{toast.title}</p>
          </div>
          <button 
            onClick={undoRemove} 
            className="text-indigo-400 hover:text-indigo-300 text-sm font-bold whitespace-nowrap shrink-0"
          >
            Undo ({toast.countdown}s)
          </button>
        </div>
      )}
    </div>
  );
}