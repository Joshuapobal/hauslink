/* eslint-disable @typescript-eslint/no-explicit-any */
// app/api/auth/logout/route.ts
import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// ============================================
// HELPERS
// ============================================

/**
 * Creates a Supabase server client with cookie handling
 */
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
        set(name: string, value: string, options: any) {
          cookieStore.set({ name, value, ...options });
        },
        remove(name: string, options: any) {
          cookieStore.set({ name, value: "", ...options });
        },
      },
    },
  );
}

/**
 * Clears all Supabase-related cookies from response
 */
function clearSupabaseCookies(response: NextResponse): void {
  // Common Supabase cookie names
  const supabaseCookies = [
    "sb-access-token",
    "sb-refresh-token",
    "sb-provider-token",
    "supabase-auth-token",
    "sb-localhost-auth-token",
  ];

  supabaseCookies.forEach((cookieName) => {
    response.cookies.delete(cookieName);
  });
}

// ============================================
// POST /api/auth/logout
// ============================================

export async function POST(request: NextRequest) {
  try {
    const supabase = await createSupabaseClient();

    // Sign out from Supabase - this will also clear cookies
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Supabase signOut error:", error);
      // Continue anyway - we'll still clear cookies locally
    }

    // Create success response
    const response = NextResponse.json({
      success: true,
      message: "Logged out successfully",
    });

    // Clear all Supabase cookies manually as backup
    clearSupabaseCookies(response);

    // Also clear any custom cookies you might have set
    response.cookies.delete("auth_token");
    response.cookies.delete("user_data");
    response.cookies.delete("refresh_token");
    response.cookies.delete("is_authenticated");

    return response;
  } catch (error: any) {
    console.error("Logout error:", error);

    // Even on error, try to clear cookies
    const response = NextResponse.json(
      {
        success: false,
        error: error.message || "Logout failed",
        code: "LOGOUT_ERROR",
      },
      { status: 500 },
    );

    clearSupabaseCookies(response);

    return response;
  }
}

// ============================================
// GET /api/auth/logout - Simple logout redirect
// ============================================

export async function GET(request: NextRequest) {
  try {
    const supabase = await createSupabaseClient();
    await supabase.auth.signOut();
  } catch (error) {
    console.error("GET logout error:", error);
  }

  const response = NextResponse.redirect(new URL("/login", request.url));

  // Clear all cookies
  clearSupabaseCookies(response);
  response.cookies.delete("auth_token");
  response.cookies.delete("user_data");
  response.cookies.delete("refresh_token");
  response.cookies.delete("is_authenticated");

  return response;
}
