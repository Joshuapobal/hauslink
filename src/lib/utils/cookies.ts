/* eslint-disable @typescript-eslint/no-explicit-any */
import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import { SignJWT, jwtVerify, JWTPayload } from 'jose';

// ─────────────────────────────────────────────────────────────────────────────
// Constants & Types
// ─────────────────────────────────────────────────────────────────────────────

export const TOKEN_NAMES = {
  ACCESS_TOKEN: 'hauslink_access_token',
  REFRESH_TOKEN: 'hauslink_refresh_token',
  USER: 'hauslink_user',
  SUPABASE_ACCESS: 'sb-access-token',
  SUPABASE_REFRESH: 'sb-refresh-token',
} as const;

export type UserRole = 'landlord' | 'tenant' | 'admin';

export interface TokenPayload extends JWTPayload {
  sub: string;
  email: string;
  role: UserRole;
  userId: string;
  exp?: number;
  iat?: number;
}

export interface UserData {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role: UserRole;
  avatarUrl?: string;
}

export interface AuthTokens {
  access_token: string;
  refresh_token?: string;
  user?: UserData;
  rememberMe?: boolean;
}

export interface TokenRefreshResult {
  success: boolean;
  accessToken?: string;
  error?: string;
  errorCode?: TokenErrorCode;
}

export type TokenErrorCode = 
  | 'INVALID_TOKEN'
  | 'TOKEN_EXPIRED'
  | 'REFRESH_FAILED'
  | 'NO_TOKEN';

// JWT Secret
const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'your-super-secret-key-change-this-in-production'
);

// Cookie options
const getCookieOptions = (maxAge: number, httpOnly: boolean = true) => ({
  httpOnly,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  maxAge,
  path: '/',
});

// ─────────────────────────────────────────────────────────────────────────────
// JWT TOKEN FUNCTIONS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Create a new JWT token
 */
export async function createToken(payload: TokenPayload): Promise<string> {
  try {
    const token = await new SignJWT(payload)
      .setProtectedHeader({ alg: 'HS256' })
      .setIssuedAt()
      .setExpirationTime('1h')
      .sign(JWT_SECRET);
    
    return token;
  } catch (error) {
    console.error('Failed to create token:', error);
    throw new Error('Token creation failed');
  }
}

/**
 * Create a refresh token with longer expiry
 */
export async function createRefreshToken(payload: TokenPayload): Promise<string> {
  try {
    const token = await new SignJWT(payload)
      .setProtectedHeader({ alg: 'HS256' })
      .setIssuedAt()
      .setExpirationTime('7d')
      .sign(JWT_SECRET);
    
    return token;
  } catch (error) {
    console.error('Failed to create refresh token:', error);
    throw new Error('Refresh token creation failed');
  }
}

/**
 * Verify and decode a JWT token
 */
export async function verifyToken(token: string): Promise<TokenPayload | null> {
  if (!token) return null;
  
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    // Cast the payload to TokenPayload since we know our token structure
    return {
      sub: payload.sub as string,
      email: payload.email as string,
      role: payload.role as UserRole,
      userId: payload.userId as string,
      exp: payload.exp,
      iat: payload.iat,
    };
  } catch (error: any) {
    if (error.code === 'ERR_JWT_EXPIRED') {
      console.debug('Token expired');
    } else if (error.code === 'ERR_JWS_INVALID') {
      console.debug('Invalid token signature');
    } else {
      console.error('Token verification failed:', error.message);
    }
    return null;
  }
}

/**
 * Check if token is expired
 */
export async function isTokenExpired(token: string): Promise<boolean> {
  const payload = await verifyToken(token);
  if (!payload) return true;
  
  const exp = payload.exp;
  if (!exp) return true;
  
  return Date.now() >= exp * 1000;
}

/**
 * Get token expiration time
 */
export async function getTokenExpiry(token: string): Promise<Date | null> {
  const payload = await verifyToken(token);
  if (!payload?.exp) return null;
  
  return new Date(payload.exp * 1000);
}

// ─────────────────────────────────────────────────────────────────────────────
// COOKIE SETTERS (Server-side)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Set authentication cookies
 */
export function setAuthCookies(
  response: NextResponse,
  tokens: AuthTokens
): NextResponse {
  const maxAge = tokens.rememberMe ? 60 * 60 * 24 * 7 : 60 * 60;

  // Access token - HTTP-only
  response.cookies.set(
    TOKEN_NAMES.ACCESS_TOKEN,
    tokens.access_token,
    getCookieOptions(maxAge, true)
  );

  // Refresh token - HTTP-only, longer expiry
  if (tokens.refresh_token) {
    response.cookies.set(
      TOKEN_NAMES.REFRESH_TOKEN,
      tokens.refresh_token,
      getCookieOptions(60 * 60 * 24 * 7, true)
    );
  }

  // User data - NOT HTTP-only (frontend accessible)
  if (tokens.user) {
    response.cookies.set(
      TOKEN_NAMES.USER,
      JSON.stringify(tokens.user),
      getCookieOptions(maxAge, false)
    );
  }

  return response;
}

/**
 * Set auth cookies from an API route (full setup)
 */
export async function setAuthCookiesFromApi(
  response: NextResponse,
  user: UserData,
  supabaseSession: { access_token?: string; refresh_token?: string } | null,
  rememberMe: boolean = false
): Promise<NextResponse> {
  // Create JWT tokens
  const tokenPayload: TokenPayload = {
    sub: user.id,
    email: user.email,
    role: user.role,
    userId: user.id,
  };

  const [accessToken, refreshToken] = await Promise.all([
    createToken(tokenPayload),
    createRefreshToken(tokenPayload),
  ]);

  const maxAge = rememberMe ? 60 * 60 * 24 * 7 : 60 * 60;

  // Set access token
  response.cookies.set(
    TOKEN_NAMES.ACCESS_TOKEN,
    accessToken,
    getCookieOptions(maxAge, true)
  );

  // Set refresh token
  response.cookies.set(
    TOKEN_NAMES.REFRESH_TOKEN,
    refreshToken,
    getCookieOptions(60 * 60 * 24 * 7, true)
  );

  // Set user data
  response.cookies.set(
    TOKEN_NAMES.USER,
    JSON.stringify(user),
    getCookieOptions(maxAge, false)
  );

  // Set Supabase session tokens if available
  if (supabaseSession?.access_token) {
    response.cookies.set(
      TOKEN_NAMES.SUPABASE_ACCESS,
      supabaseSession.access_token,
      getCookieOptions(maxAge, true)
    );
  }
  
  if (supabaseSession?.refresh_token) {
    response.cookies.set(
      TOKEN_NAMES.SUPABASE_REFRESH,
      supabaseSession.refresh_token,
      getCookieOptions(60 * 60 * 24 * 7, true)
    );
  }

  return response;
}

// ─────────────────────────────────────────────────────────────────────────────
// COOKIE GETTERS (Server-side)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Get access token from cookies (server-side)
 */
export async function getAccessToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(TOKEN_NAMES.ACCESS_TOKEN)?.value || null;
}

/**
 * Get refresh token from cookies (server-side)
 */
export async function getRefreshToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(TOKEN_NAMES.REFRESH_TOKEN)?.value || null;
}

/**
 * Get user data from cookies (server-side)
 */
export async function getUserFromCookie(): Promise<UserData | null> {
  const cookieStore = await cookies();
  const userCookie = cookieStore.get(TOKEN_NAMES.USER);
  
  if (!userCookie?.value) return null;
  
  try {
    return JSON.parse(userCookie.value);
  } catch {
    console.error('Failed to parse user cookie');
    return null;
  }
}

/**
 * Get access token from request (for middleware)
 */
export function getAccessTokenFromRequest(request: NextRequest): string | null {
  return request.cookies.get(TOKEN_NAMES.ACCESS_TOKEN)?.value || null;
}

/**
 * Get user from request (for middleware)
 */
export function getUserFromRequest(request: NextRequest): UserData | null {
  const userCookie = request.cookies.get(TOKEN_NAMES.USER);
  
  if (!userCookie?.value) return null;
  
  try {
    return JSON.parse(userCookie.value);
  } catch {
    return null;
  }
}

/**
 * Get all auth tokens from cookies
 */
export async function getAllAuthTokens() {
  const cookieStore = await cookies();
  return {
    accessToken: cookieStore.get(TOKEN_NAMES.ACCESS_TOKEN)?.value || null,
    refreshToken: cookieStore.get(TOKEN_NAMES.REFRESH_TOKEN)?.value || null,
    user: await getUserFromCookie(),
  };
}

/**
 * Check if any auth cookies exist
 */
export async function hasAuthCookies(): Promise<boolean> {
  const cookieStore = await cookies();
  return !!cookieStore.get(TOKEN_NAMES.ACCESS_TOKEN)?.value;
}

// ─────────────────────────────────────────────────────────────────────────────
// COOKIE CLEARERS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Clear all authentication cookies
 */
export function clearAuthCookies(response: NextResponse): NextResponse {
  response.cookies.delete(TOKEN_NAMES.ACCESS_TOKEN);
  response.cookies.delete(TOKEN_NAMES.REFRESH_TOKEN);
  response.cookies.delete(TOKEN_NAMES.USER);
  response.cookies.delete(TOKEN_NAMES.SUPABASE_ACCESS);
  response.cookies.delete(TOKEN_NAMES.SUPABASE_REFRESH);
  return response;
}

/**
 * Clear auth cookies on client-side (for logout)
 */
export function clearClientAuthCookies(): void {
  if (typeof window === 'undefined') return;
  
  const clearCookie = (name: string) => {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
  };
  
  clearCookie(TOKEN_NAMES.ACCESS_TOKEN);
  clearCookie(TOKEN_NAMES.REFRESH_TOKEN);
  clearCookie(TOKEN_NAMES.USER);
  clearCookie(TOKEN_NAMES.SUPABASE_ACCESS);
  clearCookie(TOKEN_NAMES.SUPABASE_REFRESH);
}

// ─────────────────────────────────────────────────────────────────────────────
// AUTHENTICATION VALIDATION
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Verify if the current request has valid authentication
 */
export async function isAuthenticated(request?: NextRequest): Promise<boolean> {
  const token = request 
    ? getAccessTokenFromRequest(request)
    : await getAccessToken();
  
  if (!token) return false;
  
  const payload = await verifyToken(token);
  return payload !== null;
}

/**
 * Get authenticated user from request
 */
export async function getAuthenticatedUser(request?: NextRequest): Promise<UserData | null> {
  const token = request
    ? getAccessTokenFromRequest(request)
    : await getAccessToken();
  
  if (!token) return null;
  
  const payload = await verifyToken(token);
  if (!payload) return null;
  
  // Get user data from cookie
  const user = request 
    ? getUserFromRequest(request)
    : await getUserFromCookie();
  
  // Fallback to token data if cookie user not found
  if (!user) {
    return {
      id: payload.userId,
      email: payload.email,
      role: payload.role,
    };
  }
  
  return user;
}

/**
 * Get authenticated user with guaranteed token validation
 */
export async function requireAuth(request?: NextRequest): Promise<UserData> {
  const user = await getAuthenticatedUser(request);
  if (!user) {
    throw new Error('Unauthorized');
  }
  return user;
}

// ─────────────────────────────────────────────────────────────────────────────
// TOKEN REFRESH
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Refresh the access token using refresh token
 */
export async function refreshAccessToken(refreshTokenValue: string): Promise<TokenRefreshResult> {
  if (!refreshTokenValue) {
    return { success: false, error: 'No refresh token provided', errorCode: 'NO_TOKEN' };
  }
  
  try {
    const payload = await verifyToken(refreshTokenValue);
    if (!payload) {
      return { success: false, error: 'Invalid refresh token', errorCode: 'INVALID_TOKEN' };
    }
    
    // Check if refresh token is expired
    const isExpired = await isTokenExpired(refreshTokenValue);
    if (isExpired) {
      return { success: false, error: 'Refresh token expired', errorCode: 'TOKEN_EXPIRED' };
    }
    
    // Create new access token
    const newAccessToken = await createToken({
      sub: payload.sub,
      email: payload.email,
      role: payload.role,
      userId: payload.userId,
    });
    
    return { success: true, accessToken: newAccessToken };
  } catch (error) {
    console.error('Token refresh failed:', error);
    return { success: false, error: 'Failed to refresh token', errorCode: 'REFRESH_FAILED' };
  }
}

/**
 * Refresh and set new cookies (middleware/API helper)
 */
export async function refreshAndSetCookies(
  response: NextResponse,
  refreshTokenValue: string
): Promise<{ success: boolean; response: NextResponse }> {
  const result = await refreshAccessToken(refreshTokenValue);
  
  if (!result.success || !result.accessToken) {
    clearAuthCookies(response);
    return { success: false, response };
  }
  
  // Get existing user data
  const user = await getUserFromCookie();
  
  // Set new access token
  response.cookies.set(
    TOKEN_NAMES.ACCESS_TOKEN,
    result.accessToken,
    getCookieOptions(60 * 60, true)
  );
  
  // Keep user data if exists
  if (user) {
    response.cookies.set(
      TOKEN_NAMES.USER,
      JSON.stringify(user),
      getCookieOptions(60 * 60, false)
    );
  }
  
  return { success: true, response };
}