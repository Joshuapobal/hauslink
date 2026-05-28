// app/landlord/properties/[id]/page.tsx
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import UnitsList from "@/components/UnitsList"; // ✅ IMPORT THE CLIENT COMPONENT

// ============================================
// TYPES
// ============================================

interface PropertyDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

interface Property {
  id: string;
  name: string;
  description: string | null;
  property_type: string;
  country: string;
  city: string;
  district: string | null;
  sector: string | null;
  street: string | null;
  plot_number: string | null;
  latitude: number | null;
  longitude: number | null;
  google_maps_url: string | null;
  nearby_landmarks: string[];
  total_units: number;
  total_floors: number;
  year_built: number | null;
  parking_spots: number;
  has_elevator: boolean;
  has_generator: boolean;
  has_security: boolean;
  has_water_tank: boolean;
  is_published: boolean;
  is_featured: boolean;
  amenities: {
    water: boolean;
    electricity: boolean;
    internet: boolean;
    security: boolean;
    parking: boolean;
    furnished: boolean;
    ac: boolean;
    swimming_pool: boolean;
    gym: boolean;
    solar: boolean;
  };
  landlord_id: string;
  created_at: string;
  updated_at: string;
}

// ============================================
// CREATE SUPABASE CLIENT (READ ONLY)
// ============================================

async function createSupabaseClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
      },
    },
  );
}

// ============================================
// FORMAT DATE
// ============================================

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// ============================================
// FORMAT CURRENCY
// ============================================

function formatCurrency(amount: number) {
  return `RWF ${amount.toLocaleString()}`;
}

// ============================================
// MAIN PAGE COMPONENT (Server Component)
// ============================================

export default async function LandlordPropertyDetailPage({
  params,
}: PropertyDetailPageProps) {
  const { id } = await params;

  const supabase = await createSupabaseClient();

  // Check authentication
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect(`/login?redirect=/landlord/properties/${id}`);
  }

  // Fetch property
  const { data: property, error } = await supabase
    .from("properties")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !property) {
    notFound();
  }

  // Check if user owns this property
  if (property.landlord_id !== user.id) {
    redirect("/landlord/properties");
  }

  // Fetch ALL units for this property
  const { data: units, error: unitsError } = await supabase
    .from("units")
    .select("*")
    .eq("property_id", id)
    .order("unit_number", { ascending: true });

  if (unitsError) {
    console.error("Error fetching units:", unitsError);
  }

  console.log(`📊 Property ${id} has ${units?.length || 0} units`);

  // Get landlord profile info
  const { data: landlord } = await supabase
    .from("profiles")
    .select("full_name, email, phone_number")
    .eq("id", property.landlord_id)
    .single();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Breadcrumb */}
        <div className="mb-6">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Link href="/landlord/" className="hover:text-indigo-600">
              Dashboard
            </Link>
            <span>/</span>
            <Link href="/landlord/properties" className="hover:text-indigo-600">
              Properties
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-medium truncate">
              {property.name}
            </span>
          </div>
        </div>

        {/* Header with Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {property.name}
            </h1>
            <p className="text-gray-500 mt-1">
              {property.city}, {property.country}
              {property.district && ` • ${property.district}`}
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href={`/landlord/properties/${id}/edit`}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2"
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
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
              Edit Property
            </Link>
            <Link
              href="/landlord/properties"
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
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
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              Back to Properties
            </Link>
          </div>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <p className="text-sm text-gray-500 mb-1">Status</p>
            <span
              className={`inline-flex px-2 py-1 rounded-full text-sm font-medium ${
                property.is_published
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {property.is_published ? "Published" : "Unpublished"}
            </span>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <p className="text-sm text-gray-500 mb-1">Featured</p>
            <span
              className={`inline-flex px-2 py-1 rounded-full text-sm font-medium ${
                property.is_featured
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              {property.is_featured ? "Featured" : "Standard"}
            </span>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <p className="text-sm text-gray-500 mb-1">Property Type</p>
            <p className="font-semibold text-gray-900 capitalize">
              {property.property_type}
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <p className="text-sm text-gray-500 mb-1">Last Updated</p>
            <p className="font-semibold text-gray-900">
              {formatDate(property.updated_at)}
            </p>
          </div>
        </div>

        {/* ✅ UNITS SECTION - USING THE CLIENT COMPONENT */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-6">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Units</h2>
              <p className="text-sm text-gray-500 mt-0.5">
                {units?.length || 0} unit{units?.length !== 1 ? 's' : ''} in this property
              </p>
            </div>
            <Link
              href={`/landlord/properties/${id}/units/new`}
              className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-indigo-600 border border-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Add Unit
            </Link>
          </div>

          {/* ✅ Use the Client Component here - NO inline buttons! */}
          <UnitsList units={units || []} propertyId={id} />
        </div>

        {/* Two Column Layout - Rest of your page remains the same */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Description */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                Description
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {property.description || "No description provided."}
              </p>
            </div>

            {/* Location Details */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                Location Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Street</p>
                  <p className="font-medium text-gray-900">
                    {property.street || "Not specified"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Plot Number</p>
                  <p className="font-medium text-gray-900">
                    {property.plot_number || "Not specified"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Sector</p>
                  <p className="font-medium text-gray-900">
                    {property.sector || "Not specified"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Coordinates</p>
                  <p className="font-medium text-gray-900">
                    {property.latitude && property.longitude
                      ? `${property.latitude}, ${property.longitude}`
                      : "Not specified"}
                  </p>
                </div>
              </div>
              {property.google_maps_url && (
                <div className="mt-4">
                  <a
                    href={property.google_maps_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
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
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                    View on Google Maps
                  </a>
                </div>
              )}
            </div>

            {/* Property Specs */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                Property Specifications
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Total Units</p>
                  <p className="text-xl font-bold text-gray-900">
                    {property.total_units}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Floors</p>
                  <p className="text-xl font-bold text-gray-900">
                    {property.total_floors}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Parking Spots</p>
                  <p className="text-xl font-bold text-gray-900">
                    {property.parking_spots}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Year Built</p>
                  <p className="text-xl font-bold text-gray-900">
                    {property.year_built || "—"}
                  </p>
                </div>
              </div>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                Amenities
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {property.amenities &&
                  Object.entries(property.amenities).map(
                    ([key, value]) =>
                      value && (
                        <div key={key} className="flex items-center gap-2">
                          <svg
                            className="h-4 w-4 text-green-500"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          <span className="text-gray-700 capitalize">
                            {key.replace(/_/g, " ")}
                          </span>
                        </div>
                      ),
                  )}
              </div>
            </div>

            {/* Features */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                Features
              </h2>
              <div className="flex flex-wrap gap-3">
                {property.has_elevator && (
                  <div className="flex items-center gap-2">
                    <svg
                      className="h-4 w-4 text-green-500"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-gray-700">Elevator</span>
                  </div>
                )}
                {property.has_generator && (
                  <div className="flex items-center gap-2">
                    <svg
                      className="h-4 w-4 text-green-500"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-gray-700">Generator</span>
                  </div>
                )}
                {property.has_security && (
                  <div className="flex items-center gap-2">
                    <svg
                      className="h-4 w-4 text-green-500"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-gray-700">24/7 Security</span>
                  </div>
                )}
                {property.has_water_tank && (
                  <div className="flex items-center gap-2">
                    <svg
                      className="h-4 w-4 text-green-500"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-gray-700">Water Tank</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Landlord Info */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                Property Owner
              </h2>
              <div className="flex items-center gap-3 mb-3">
                <div className="h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center">
                  <span className="text-indigo-600 font-bold text-lg">
                    {landlord?.full_name?.charAt(0) || "?"}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">
                    {landlord?.full_name || "Unknown"}
                  </p>
                  <p className="text-sm text-gray-500">
                    {landlord?.email || "No email"}
                  </p>
                </div>
              </div>
              {landlord?.phone_number && (
                <p className="text-sm text-gray-600 flex items-center gap-2">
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
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  {landlord.phone_number}
                </p>
              )}
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                Quick Actions
              </h2>
              <div className="space-y-3">
                <Link
                  href={`/landlord/properties/${id}/edit`}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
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
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                  Edit Property
                </Link>
                <Link
                  href={`/landlord/properties/${id}/units/new`}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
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
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                  Add Unit
                </Link>
              </div>
            </div>

            {/* Dates */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                Important Dates
              </h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Created:</span>
                  <span className="text-gray-900">
                    {formatDate(property.created_at)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Last Modified:</span>
                  <span className="text-gray-900">
                    {formatDate(property.updated_at)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}