// app/(dashboard)/landlord/properties/[id]/edit/page.tsx
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import EditPropertyWrapper from "@/components/landlord/EditPropertyWrapper";

// ============================================
// METADATA
// ============================================

export async function generateMetadata({
  params,
}: EditPropertyPageProps): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `Edit Property | Hauslink`,
    description: `Edit your property listing details`,
  };
}

// ============================================
// TYPES
// ============================================

interface EditPropertyPageProps {
  params: Promise<{
    id: string;
  }>;
}

// ============================================
// READ-ONLY SUPABASE CLIENT (for auth check only)
// ============================================

async function createReadOnlySupabaseClient() {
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
// MAIN PAGE COMPONENT
// ============================================

export default async function EditPropertyPage({
  params,
}: EditPropertyPageProps) {
  const { id } = await params;

  // Create read-only Supabase client for auth only
  const supabase = await createReadOnlySupabaseClient();

  // Check if user is authenticated
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect(`/login?redirect=/landlord/properties/${id}/edit`);
  }

  // Get user role from profiles table
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  // Check if user is landlord or admin
  if (profile?.role !== "landlord" && profile?.role !== "admin") {
    redirect("/dashboard");
  }

  // Verify property exists and user owns it (quick check)
  const { data: property, error: propertyError } = await supabase
    .from("properties")
    .select("id, landlord_id")
    .eq("id", id)
    .single();

  if (propertyError || !property) {
    notFound();
  }

  if (profile?.role !== "admin" && property.landlord_id !== user.id) {
    redirect("/landlord/properties");
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Edit Property
              </h1>
              <p className="text-gray-600 mt-2">
                Update your property listing details
              </p>
            </div>
            <Link
              href={`/landlord/properties/${id}`}
              className="px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors inline-flex items-center gap-1"
            >
              ← Back to Property
            </Link>
          </div>
        </div>

        {/* Edit Form - Client Component with API fetching */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6">
            <EditPropertyWrapper propertyId={id} />
          </div>
        </div>
      </div>
    </div>
  );
}
