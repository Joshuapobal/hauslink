/* eslint-disable @typescript-eslint/no-non-null-asserted-optional-chain */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// ============================================
// TYPES
// ============================================

interface UserData {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: "landlord" | "tenant" | "admin" | "property_manager";
  avatarUrl?: string;
}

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
 * Validates email format
 */
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Extracts user data from Supabase user and profile
 */
async function extractUserData(
  supabase: any,
  userId: string,
  email: string,
): Promise<UserData> {
  // Get profile from your profiles table
  const { data: profile } = await supabase
    .from("profiles")
    .select("first_name, last_name, role, avatar_url")
    .eq("id", userId)
    .single();

  // Get auth user metadata as fallback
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
  };
}

// ============================================
// POST /api/auth/login
// ============================================

export async function POST(request: NextRequest) {
  try {
    const { email, password, rememberMe = false } = await request.json();

    // Validation
    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          error: "Email and password are required",
          code: "VALIDATION_ERROR",
        },
        { status: 400 },
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        {
          success: false,
          error: "Please enter a valid email address",
          code: "VALIDATION_ERROR",
        },
        { status: 400 },
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        {
          success: false,
          error: "Password must be at least 6 characters",
          code: "VALIDATION_ERROR",
        },
        { status: 400 },
      );
    }

    // Create Supabase client and sign in
    const supabase = await createSupabaseClient();

    const { data: authData, error: signInError } =
      await supabase.auth.signInWithPassword({
        email: email.toLowerCase().trim(),
        password,
      });

    if (signInError || !authData.user) {
      // Handle specific error types
      if (signInError?.message?.includes("Invalid login credentials")) {
        return NextResponse.json(
          {
            success: false,
            error: "Invalid email or password. Please try again.",
            code: "INVALID_CREDENTIALS",
          },
          { status: 401 },
        );
      }

      if (signInError?.message?.includes("Email not confirmed")) {
        return NextResponse.json(
          {
            success: false,
            error: "Please verify your email before logging in.",
            code: "EMAIL_NOT_CONFIRMED",
          },
          { status: 403 },
        );
      }

      return NextResponse.json(
        {
          success: false,
          error: signInError?.message || "Login failed",
          code: "LOGIN_FAILED",
        },
        { status: 401 },
      );
    }

    // Extract user data from profiles table
    const userData = await extractUserData(
      supabase,
      authData.user.id,
      authData.user.email!,
    );

    // Set session expiry based on rememberMe
    if (rememberMe) {
      // Extend session to 7 days
      const { error: sessionError } = await supabase.auth.setSession({
        access_token: authData.session?.access_token!,
        refresh_token: authData.session?.refresh_token!,
      });

      if (sessionError) {
        console.error("Failed to extend session:", sessionError);
      }
    }

    // Return user data (cookies are automatically set by Supabase)
    return NextResponse.json({
      success: true,
      message: "Login successful",
      user: userData,
      role: userData.role,
    });
  } catch (error: any) {
    console.error("Login API error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred. Please try again later.",
        code: "INTERNAL_SERVER_ERROR",
      },
      { status: 500 },
    );
  }
}

// ============================================
// GET /api/auth/login - Check session
// ============================================

export async function GET(request: NextRequest) {
  try {
    const supabase = await createSupabaseClient();
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) {
      return NextResponse.json(
        {
          success: false,
          error: "Not authenticated",
          code: "NOT_AUTHENTICATED",
        },
        { status: 401 },
      );
    }

    // Get fresh user data from profiles table
    const userData = await extractUserData(supabase, user.id, user.email!);

    return NextResponse.json({
      success: true,
      user: {
        id: userData.id,
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        role: userData.role,
        avatarUrl: userData.avatarUrl,
      },
    });
  } catch (error) {
    console.error("Session check error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to get session",
        code: "SESSION_ERROR",
      },
      { status: 500 },
    );
  }
}

// ============================================
// DELETE /api/auth/login - Logout
// ============================================

export async function DELETE(request: NextRequest) {
  try {
    const supabase = await createSupabaseClient();
    await supabase.auth.signOut();

    // Create response with cleared cookies
    const response = NextResponse.json({
      success: true,
      message: "Logged out successfully",
    });

    // Clear any custom cookies if you have them
    response.cookies.delete("auth_token");
    response.cookies.delete("user_data");
    response.cookies.delete("refresh_token");
    response.cookies.delete("is_authenticated");

    return response;
  } catch (error) {
    console.error("Logout error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to logout",
        code: "LOGOUT_ERROR",
      },
      { status: 500 },
    );
  }
}
