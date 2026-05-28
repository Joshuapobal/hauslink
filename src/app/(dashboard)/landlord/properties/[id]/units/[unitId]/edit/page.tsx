/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { supabaseClient } from "@/lib/supabase/client";

// ============================================
// TYPES
// ============================================

interface Property {
  id: string;
  name: string;
  city: string;
  district: string | null;
}

interface Unit {
  id: string;
  property_id: string;
  unit_number: string;
  floor_number: number | null;
  bedrooms: number;
  bathrooms: number;
  square_meters: number | null;
  rent_amount: number;
  deposit_amount: number | null;
  service_fee: number;
  is_available: boolean;
  is_occupied: boolean;
  available_from: string | null;
  features: string[];
  images: string[];
}

// ============================================
// UTILITIES
// ============================================

const inputCls =
  "w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent";

const selectCls =
  "w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent appearance-none";

const labelCls = "block text-sm font-medium text-gray-700 mb-1.5";

const AVAILABLE_FEATURES = [
  "Furnished",
  "Air Conditioning",
  "Balcony",
  "Parking",
  "Security",
  "Internet Ready",
  "Water Heater",
  "Built-in Wardrobe",
];

// ============================================
// MAIN COMPONENT
// ============================================

export default function EditUnitPage() {
  const router = useRouter();
  const params = useParams();
  const propertyId = params?.id as string;
  const unitId = params?.unitId as string;
  
  const supabase = supabaseClient();
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [property, setProperty] = useState<Property | null>(null);
  const [unit, setUnit] = useState<Unit | null>(null);
  
  // Form state
  const [unitNumber, setUnitNumber] = useState("");
  const [floorNumber, setFloorNumber] = useState("");
  const [bedrooms, setBedrooms] = useState(1);
  const [bathrooms, setBathrooms] = useState(1);
  const [squareMeters, setSquareMeters] = useState("");
  const [rentAmount, setRentAmount] = useState("");
  const [depositAmount, setDepositAmount] = useState("");
  const [serviceFee, setServiceFee] = useState("");
  const [isAvailable, setIsAvailable] = useState(true);
  const [isOccupied, setIsOccupied] = useState(false);
  const [availableFrom, setAvailableFrom] = useState("");
  const [features, setFeatures] = useState<string[]>([]);
  const [images, setImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);

  // Fetch property and unit data
  useEffect(() => {
    async function fetchData() {
      if (!propertyId || !unitId) {
        setError("Missing required information");
        setLoading(false);
        return;
      }
      
      try {
        // Fetch property details
        const { data: propertyData, error: propertyError } = await supabase
          .from("properties")
          .select("id, name, city, district")
          .eq("id", propertyId)
          .single();
        
        if (propertyError) throw propertyError;
        setProperty(propertyData);
        
        // Fetch unit details
        const { data: unitData, error: unitError } = await supabase
          .from("units")
          .select("*")
          .eq("id", unitId)
          .single();
        
        if (unitError) throw unitError;
        
        // Populate form with unit data
        setUnit(unitData);
        setUnitNumber(unitData.unit_number || "");
        setFloorNumber(unitData.floor_number?.toString() || "");
        setBedrooms(unitData.bedrooms || 1);
        setBathrooms(unitData.bathrooms || 1);
        setSquareMeters(unitData.square_meters?.toString() || "");
        setRentAmount(unitData.rent_amount?.toString() || "");
        setDepositAmount(unitData.deposit_amount?.toString() || "");
        setServiceFee(unitData.service_fee?.toString() || "");
        setIsAvailable(unitData.is_available ?? true);
        setIsOccupied(unitData.is_occupied ?? false);
        setAvailableFrom(unitData.available_from || "");
        setFeatures(unitData.features || []);
        setImages(unitData.images || []);
        
      } catch (err: any) {
        console.error("Error fetching data:", err);
        setError(err.message || "Failed to load unit data");
      } finally {
        setLoading(false);
      }
    }
    
    fetchData();
  }, [propertyId, unitId, supabase]);

  const toggleFeature = (feature: string) => {
    setFeatures(prev => 
      prev.includes(feature) 
        ? prev.filter(f => f !== feature)
        : [...prev, feature]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    // Validate
    if (!unitNumber.trim()) {
      setError("Unit number is required");
      return;
    }
    
    if (!rentAmount || parseInt(rentAmount) <= 0) {
      setError("Valid rent amount is required");
      return;
    }
    
    setSaving(true);
    
    try {
      const updateData = {
        unit_number: unitNumber.trim(),
        floor_number: floorNumber ? parseInt(floorNumber) : null,
        bedrooms: bedrooms,
        bathrooms: bathrooms,
        square_meters: squareMeters ? parseFloat(squareMeters) : null,
        rent_amount: parseInt(rentAmount),
        deposit_amount: depositAmount ? parseInt(depositAmount) : null,
        service_fee: serviceFee ? parseInt(serviceFee) : 0,
        is_available: isAvailable,
        is_occupied: isOccupied,
        available_from: availableFrom || null,
        features: features,
        images: images,
        updated_at: new Date().toISOString(),
      };
      
      const { error: updateError } = await supabase
        .from("units")
        .update(updateData)
        .eq("id", unitId);
      
      if (updateError) throw updateError;
      
      // Success - redirect to property details
      router.push(`/landlord/properties/${propertyId}?unit-updated=true`);
      
    } catch (err: any) {
      console.error("Update unit error:", err);
      setError(err.message || "Failed to update unit");
    } finally {
      setSaving(false);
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
    setError(null);
    
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      
      if (!file.type.startsWith('image/')) {
        setError(`${file.name} is not an image file`);
        continue;
      }
      
      if (file.size > 5 * 1024 * 1024) {
        setError(`${file.name} exceeds 5MB limit`);
        continue;
      }
      
      try {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;
        const filePath = `units/${propertyId}/${fileName}`;
        
        const { error: uploadError } = await supabase.storage
          .from('property-images')
          .upload(filePath, file);
        
        if (uploadError) throw uploadError;
        
        const { data: { publicUrl } } = supabase.storage
          .from('property-images')
          .getPublicUrl(filePath);
        
        setImages(prev => [...prev, publicUrl]);
      } catch (err) {
        console.error("Upload error:", err);
        setError(`Failed to upload ${file.name}`);
      }
    }
    
    setUploading(false);
    e.target.value = '';
  };
  
  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };
  
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-500">Loading unit data...</p>
        </div>
      </div>
    );
  }
  
  if (error || !unit || !property) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
            <div className="text-red-500 text-5xl mb-4">⚠️</div>
            <h2 className="text-lg font-bold text-gray-900 mb-2">Error</h2>
            <p className="text-sm text-gray-500 mb-4">{error || "Unit not found"}</p>
            <Link
              href={`/landlord/properties/${propertyId}`}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-lg"
            >
              Back to Property
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-sm flex-wrap">
        <Link href="/landlord" className="text-gray-400 hover:text-gray-600">
          Dashboard
        </Link>
        <span className="text-gray-300">/</span>
        <Link href="/landlord/properties" className="text-gray-400 hover:text-gray-600">
          Properties
        </Link>
        <span className="text-gray-300">/</span>
        <Link href={`/landlord/properties/${propertyId}`} className="text-gray-400 hover:text-gray-600 truncate max-w-[150px]">
          {property.name}
        </Link>
        <span className="text-gray-300">/</span>
        <span className="font-semibold text-gray-800">Edit Unit {unit.unit_number}</span>
      </nav>
      
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          {/* Header */}
          <div className="mb-6 pb-4 border-b border-gray-100">
            <h1 className="text-xl font-bold text-gray-900">Edit Unit</h1>
            <p className="text-sm text-gray-500 mt-1">
              Editing Unit {unit.unit_number} • {property.city}{property.district ? `, ${property.district}` : ''}
            </p>
          </div>
          
          {/* Error Alert */}
          {error && (
            <div className="mb-6 p-3 rounded-lg bg-red-50 border border-red-200">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Unit Number */}
            <div>
              <label className={labelCls}>
                Unit Number <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={unitNumber}
                onChange={(e) => setUnitNumber(e.target.value)}
                placeholder="e.g., 101, A1, Ground Floor"
                className={inputCls}
                required
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {/* Floor Number */}
              <div>
                <label className={labelCls}>Floor Number</label>
                <input
                  type="number"
                  value={floorNumber}
                  onChange={(e) => setFloorNumber(e.target.value)}
                  placeholder="e.g., 1, 2, 3"
                  className={inputCls}
                  min="0"
                />
              </div>
              
              {/* Square Meters */}
              <div>
                <label className={labelCls}>Size (m²)</label>
                <input
                  type="number"
                  value={squareMeters}
                  onChange={(e) => setSquareMeters(e.target.value)}
                  placeholder="e.g., 120"
                  className={inputCls}
                  min="0"
                  step="1"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {/* Bedrooms */}
              <div>
                <label className={labelCls}>Bedrooms</label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setBedrooms(Math.max(0, bedrooms - 1))}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-300 hover:bg-gray-50"
                  >
                    −
                  </button>
                  <span className="w-12 text-center text-sm font-semibold">{bedrooms}</span>
                  <button
                    type="button"
                    onClick={() => setBedrooms(bedrooms + 1)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-300 hover:bg-gray-50"
                  >
                    +
                  </button>
                </div>
              </div>
              
              {/* Bathrooms */}
              <div>
                <label className={labelCls}>Bathrooms</label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setBathrooms(Math.max(0, bathrooms - 0.5))}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-300 hover:bg-gray-50"
                  >
                    −
                  </button>
                  <span className="w-12 text-center text-sm font-semibold">{bathrooms}</span>
                  <button
                    type="button"
                    onClick={() => setBathrooms(bathrooms + 0.5)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-300 hover:bg-gray-50"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
            
            {/* Pricing */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>
                  Monthly Rent (RWF) <span className="text-red-500">*</span>
                </label>
                <div className="flex rounded-lg border border-gray-300 overflow-hidden focus-within:ring-2 focus-within:ring-indigo-400">
                  <div className="flex items-center px-3 py-2.5 text-sm font-semibold text-white" style={{ backgroundColor: "#1e2a4a" }}>
                    RWF
                  </div>
                  <input
                    type="number"
                    value={rentAmount}
                    onChange={(e) => setRentAmount(e.target.value)}
                    placeholder="450,000"
                    className="flex-1 px-3 py-2.5 text-sm text-black focus:outline-none"
                    min="0"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className={labelCls}>Security Deposit (RWF)</label>
                <div className="flex rounded-lg border border-gray-300 overflow-hidden focus-within:ring-2 focus-within:ring-indigo-400">
                  <div className="flex items-center px-3 py-2.5 text-sm font-semibold text-white" style={{ backgroundColor: "#1e2a4a" }}>
                    RWF
                  </div>
                  <input
                    type="number"
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                    placeholder="900,000"
                    className="flex-1 px-3 py-2.5 text-sm text-black focus:outline-none"
                    min="0"
                  />
                </div>
              </div>
            </div>
            
            {/* Service Fee */}
            <div>
              <label className={labelCls}>Service Fee (RWF/month)</label>
              <div className="flex rounded-lg border border-gray-300 overflow-hidden focus-within:ring-2 focus-within:ring-indigo-400">
                <div className="flex items-center px-3 py-2.5 text-sm font-semibold text-white" style={{ backgroundColor: "#1e2a4a" }}>
                  RWF
                </div>
                <input
                  type="number"
                  value={serviceFee}
                  onChange={(e) => setServiceFee(e.target.value)}
                  placeholder="0"
                  className="flex-1 px-3 py-2.5 text-sm text-black focus:outline-none"
                  min="0"
                />
              </div>
            </div>
            
            {/* Status */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Availability Status</label>
                <select
                  value={isAvailable ? "available" : "unavailable"}
                  onChange={(e) => setIsAvailable(e.target.value === "available")}
                  className={selectCls}
                >
                  <option value="available">Available</option>
                  <option value="unavailable">Not Available</option>
                </select>
              </div>
              
              <div>
                <label className={labelCls}>Occupancy Status</label>
                <select
                  value={isOccupied ? "occupied" : "vacant"}
                  onChange={(e) => setIsOccupied(e.target.value === "occupied")}
                  className={selectCls}
                >
                  <option value="vacant">Vacant</option>
                  <option value="occupied">Occupied</option>
                </select>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Available From</label>
                <input
                  type="date"
                  value={availableFrom}
                  onChange={(e) => setAvailableFrom(e.target.value)}
                  className={inputCls}
                />
              </div>
            </div>
            
            {/* Features */}
            <div>
              <label className={labelCls}>Features & Amenities</label>
              <div className="grid grid-cols-2 gap-2">
                {AVAILABLE_FEATURES.map((feature) => (
                  <button
                    key={feature}
                    type="button"
                    onClick={() => toggleFeature(feature)}
                    className={`flex items-center gap-2 rounded-lg border-2 px-3 py-2 text-sm font-medium transition-colors ${
                      features.includes(feature)
                        ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                        : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                    }`}
                  >
                    <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                      features.includes(feature) ? "border-indigo-500 bg-indigo-500" : "border-gray-300"
                    }`}>
                      {features.includes(feature) && (
                        <svg className="h-2.5 w-2.5 text-white" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </span>
                    {feature}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Photos */}
            <div>
              <label className={labelCls}>Unit Photos</label>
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
                      {uploading ? "Uploading..." : "Click or drag photos here"}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">JPG or PNG. Max 5MB each. Up to 10 photos.</p>
                  </div>
                </div>
              </div>
              
              {images.length > 0 && (
                <div className="mt-4 grid grid-cols-4 gap-3">
                  {images.map((img, index) => (
                    <div key={index} className="relative group">
                      <img src={img} alt={`Unit ${index + 1}`} className="h-24 w-full object-cover rounded-lg border" />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <svg className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {/* Form Actions */}
            <div className="flex gap-3 pt-4 border-t border-gray-100">
              <Link
                href={`/landlord/properties/${propertyId}`}
                className="flex-1 px-4 py-2.5 text-center text-sm font-semibold text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={saving}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? (
                  <>
                    <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Saving...
                  </>
                ) : (
                  "Save Changes"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}