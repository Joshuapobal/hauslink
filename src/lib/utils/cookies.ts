// lib/utils/cookies.ts
import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

export interface UserData {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: "landlord" | "tenant" | "admin" | "property_manager";
  avatarUrl?: string;
}

interface SessionData {
  access_token: string;
  refresh_token?: string;
  expires_at?: number;
}

// ============================================
// COOKIE MANAGEMENT
// ============================================

export async function setAuthCookiesFromApi(
  response: NextResponse,
  userData: UserData,
  session: SessionData,
  rememberMe: boolean = false,
): Promise<void> {
  const maxAge = rememberMe ? 60 * 60 * 24 * 7 : 60 * 60 * 24;

  response.cookies.set("auth_token", session.access_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge,
    path: "/",
  });

  const userDataEncoded = Buffer.from(JSON.stringify(userData)).toString(
    "base64",
  );
  response.cookies.set("user_data", userDataEncoded, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge,
    path: "/",
  });

  if (session.refresh_token) {
    response.cookies.set("refresh_token", session.refresh_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 30,
      path: "/",
    });
  }

  response.cookies.set("is_authenticated", "true", {
    httpOnly: false,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge,
    path: "/",
  });
}

export function clearAuthCookies(response: NextResponse): void {
  response.cookies.delete("auth_token");
  response.cookies.delete("user_data");
  response.cookies.delete("refresh_token");
  response.cookies.delete("is_authenticated");
}

// ============================================
// JWT VERIFICATION - USING SUPABASE CLIENT
// ============================================

/**
 * Gets the authenticated user from the request cookies
 * Uses Supabase's built-in verification (handles ES256 correctly)
 */
export async function getAuthenticatedUser(
  request: NextRequest,
): Promise<UserData | null> {
  try {
    // Create a Supabase client with the request cookies
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) {
            return request.cookies.get(name)?.value;
          },
          set() {}, // Read-only for this use case
          remove() {},
        },
      },
    );

    // Get the user from Supabase (this verifies the token correctly)
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) {
      console.error("Auth error:", error?.message);
      return null;
    }

    // Try to get user data from cookie first (faster), then from user metadata
    let userData: UserData | null = null;

    // Check if we have user_data cookie
    const userDataCookie = request.cookies.get("user_data")?.value;
    if (userDataCookie) {
      try {
        userData = JSON.parse(Buffer.from(userDataCookie, "base64").toString());
      } catch (e) {
        console.error("Failed to parse user_data cookie:", e);
      }
    }

    // If no cookie data, build from Supabase user
    if (!userData) {
      userData = {
        id: user.id,
        email: user.email!,
        firstName: user.user_metadata?.first_name || "",
        lastName: user.user_metadata?.last_name || "",
        role: user.user_metadata?.role || "tenant",
        avatarUrl: user.user_metadata?.avatar_url,
      };
    }

    return userData;
  } catch (error) {
    console.error("Error getting authenticated user:", error);
    return null;
  }
}

/**
 * Gets the raw auth token from cookies
 */
export function getAuthToken(request: NextRequest): string | null {
  return request.cookies.get("auth_token")?.value || null;
}

/**
 * Server-side function to get user data (for Server Components)
 */
export async function getServerAuthUser(): Promise<UserData | null> {
  try {
    const { cookies } = await import("next/headers");
    const cookieStore = await cookies();

    const supabase = createServerClient(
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

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error || !user) {
      return null;
    }

    return {
      id: user.id,
      email: user.email!,
      firstName: user.user_metadata?.first_name || "",
      lastName: user.user_metadata?.last_name || "",
      role: user.user_metadata?.role || "tenant",
      avatarUrl: user.user_metadata?.avatar_url,
    };
  } catch (error) {
    console.error("Server auth error:", error);
    return null;
  }
}

/**
 * Checks if user is authenticated (server-side)
 */
export async function isAuthenticated(request: NextRequest): Promise<boolean> {
  const user = await getAuthenticatedUser(request);
  return user !== null;
}

/**
 * Checks if user has admin role
 */
export async function isAdmin(request: NextRequest): Promise<boolean> {
  const user = await getAuthenticatedUser(request);
  return user?.role === "admin";
}

/**
 * Middleware helper to protect routes
 */
export async function protectRoute(
  request: NextRequest,
): Promise<UserData | null> {
  const user = await getAuthenticatedUser(request);
  if (!user) return null;
  return user;
}

/**
 * Middleware helper to protect admin-only routes
 */
export async function protectAdminRoute(
  request: NextRequest,
): Promise<UserData | null> {
  const user = await getAuthenticatedUser(request);
  if (!user || user.role !== "admin") return null;
  return user;
}
