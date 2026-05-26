/* eslint-disable @typescript-eslint/no-explicit-any */
// app/api/user/route.ts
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
 * Extracts user data from Supabase user and profile
 */
async function extractUserData(supabase: any, userId: string, email: string) {
  // Get profile from your profiles table
  const { data: profile } = await supabase
    .from("profiles")
    .select("first_name, last_name, role, avatar_url, email_confirmed")
    .eq("id", userId)
    .single();

  // Get auth user for email confirmation status
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return {
    id: userId,
    email: email,
    firstName: profile?.first_name || user?.user_metadata?.first_name || "",
    lastName: profile?.last_name || user?.user_metadata?.last_name || "",
    role: profile?.role || user?.user_metadata?.role || "tenant",
    avatarUrl: profile?.avatar_url || user?.user_metadata?.avatar_url,
    emailConfirmed: user?.email_confirmed_at !== null,
  };
}

// ============================================
// GET /api/user
// ============================================

export async function GET(request: NextRequest) {
  try {
    const supabase = await createSupabaseClient();

    // Get the authenticated user from Supabase
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { success: false, error: "Not authenticated" },
        { status: 401 },
      );
    }

    // Get full user data including profile
    const userData = await extractUserData(supabase, user.id, user.email!);

    // Optional: Check if email is verified
    if (!userData.emailConfirmed) {
      return NextResponse.json(
        {
          success: false,
          error: "Email not verified. Please check your inbox.",
          code: "EMAIL_NOT_CONFIRMED",
        },
        { status: 403 },
      );
    }

    return NextResponse.json({
      success: true,
      user: {
        id: userData.id,
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        role: userData.role,
        avatarUrl: userData.avatarUrl,
        emailConfirmed: userData.emailConfirmed,
      },
    });
  } catch (error) {
    console.error("User API error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to get user" },
      { status: 500 },
    );
  }
}
