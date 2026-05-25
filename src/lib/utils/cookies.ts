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
  USER: 'hauslink_user', // DEPRECATED: Only for UI display, NOT for authorization
  SUPABASE_ACCESS: 'sb-access-token',
  SUPABASE_REFRESH: 'sb-refresh-token',
} as const;

export type UserRole = 'landlord' | 'tenant' | 'admin' | 'property_manager';

export interface TokenPayload extends JWTPayload {
  sub: string;
  email: string;
  role: UserRole;
  userId: string;
  tenantId?: string;
  landlordId?: string;
  propertyManagerId?: string;
  emailVerified?: boolean;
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
  emailVerified?: boolean;
  tenantId?: string;
  landlordId?: string;
  propertyManagerId?: string;
  createdAt?: string;
  updatedAt?: string;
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
  refreshToken?: string;
  error?: string;
  errorCode?: TokenErrorCode;
}

export type TokenErrorCode = 
  | 'INVALID_TOKEN'
  | 'TOKEN_EXPIRED'
  | 'REFRESH_FAILED'
  | 'NO_TOKEN'
  | 'INVALID_SECRET';

// ─────────────────────────────────────────────────────────────────────────────
// SECURE JWT SECRET MANAGEMENT
// ─────────────────────────────────────────────────────────────────────────────

const getJWTSecret = (): Uint8Array => {
  const secret = process.env.JWT_SECRET;
  
  if (process.env.NODE_ENV === 'production') {
    if (!secret) {
      throw new Error(
        '🚨 SECURITY ERROR: JWT_SECRET environment variable is not set in production.\n' +
        'Generate a secure secret with: openssl rand -base64 32'
      );
    }
    
    if (secret.length < 32) {
      throw new Error(
        '🚨 SECURITY ERROR: JWT_SECRET is too weak. Minimum 32 characters required.'
      );
    }
    
    const weakSecrets = ['secret', 'password', 'changeme', 'your-super-secret-key'];
    if (weakSecrets.some(weak => secret.toLowerCase().includes(weak))) {
      throw new Error('🚨 SECURITY ERROR: JWT_SECRET uses a weak/common value.');
    }
  }
  
  if (!secret && process.env.NODE_ENV !== 'production') {
    console.warn(
      '⚠️ SECURITY WARNING: JWT_SECRET not set. Using development fallback.\n' +
      'Set JWT_SECRET in your .env.local file for proper security.'
    );
    return new TextEncoder().encode('dev-only-secret-do-not-use-in-production-2024');
  }
  
  return new TextEncoder().encode(secret);
};

let JWT_SECRET: Uint8Array;
try {
  JWT_SECRET = getJWTSecret();
} catch (error) {
  console.error('Failed to initialize JWT secret:', error);
  throw error;
}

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

export async function createToken(payload: TokenPayload): Promise<string> {
  try {
    if (!payload.sub || !payload.email || !payload.role || !payload.userId) {
      throw new Error('Missing required token payload fields');
    }
    
    const token = await new SignJWT(payload)
      .setProtectedHeader({ alg: 'HS256', typ: 'JWT' })
      .setIssuedAt()
      .setIssuer('hauslink')
      .setAudience('hauslink-api')
      .setExpirationTime('1h')
      .sign(JWT_SECRET);
    
    return token;
  } catch (error) {
    console.error('Failed to create token:', error);
    throw new Error('Token creation failed');
  }
}

export async function createRefreshToken(payload: TokenPayload): Promise<string> {
  try {
    if (!payload.sub || !payload.email || !payload.role || !payload.userId) {
      throw new Error('Missing required token payload fields');
    }
    
    const token = await new SignJWT(payload)
      .setProtectedHeader({ alg: 'HS256', typ: 'JWT' })
      .setIssuedAt()
      .setIssuer('hauslink')
      .setAudience('hauslink-api')
      .setExpirationTime('7d')
      .sign(JWT_SECRET);
    
    return token;
  } catch (error) {
    console.error('Failed to create refresh token:', error);
    throw new Error('Refresh token creation failed');
  }
}

export async function verifyToken(token: string): Promise<TokenPayload | null> {
  if (!token || typeof token !== 'string') {
    return null;
  }
  
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET, {
      issuer: 'hauslink',
      audience: 'hauslink-api',
    });
    
    if (!payload.sub || !payload.email || !payload.role || !payload.userId) {
      return null;
    }
    
    return {
      sub: payload.sub as string,
      email: payload.email as string,
      role: payload.role as UserRole,
      userId: payload.userId as string,
      tenantId: payload.tenantId as string | undefined,
      landlordId: payload.landlordId as string | undefined,
      propertyManagerId: payload.propertyManagerId as string | undefined,
      emailVerified: payload.emailVerified as boolean | undefined,
      exp: payload.exp,
      iat: payload.iat,
    };
  } catch (error: any) {
    if (error.code === 'ERR_JWT_EXPIRED') {
      console.debug('Token expired');
    } else if (error.code === 'ERR_JWS_INVALID') {
      console.debug('Invalid token signature');
    }
    return null;
  }
}

export async function isTokenExpired(token: string): Promise<boolean> {
  const payload = await verifyToken(token);
  if (!payload) return true;
  const exp = payload.exp;
  if (!exp) return true;
  return Date.now() >= (exp * 1000) - 5000;
}

// ─────────────────────────────────────────────────────────────────────────────
// CRITICAL FIX: AUTHORIZATION-SAFE USER RETRIEVAL
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Get authenticated user from JWT token ONLY
 * This is the ONLY function that should be used for authorization
 * Never trusts cookie data for role/userId decisions
 */
export async function getAuthenticatedUser(request?: NextRequest): Promise<UserData | null> {
  try {
    // Get token from either request or cookies
    const token = request
      ? getAccessTokenFromRequest(request)
      : await getAccessToken();
    
    if (!token) return null;
    
    // Verify and decode JWT token
    const payload = await verifyToken(token);
    if (!payload) return null;
    
    // Check if token is expired
    const expired = await isTokenExpired(token);
    if (expired) return null;
    
    // Build UserData SOLELY from verified JWT claims
    // NO cookie data is trusted for authorization
    const user: UserData = {
      id: payload.userId,
      email: payload.email,
      role: payload.role,
      firstName: payload.firstName as string | undefined,
      lastName: payload.lastName as string | undefined,
      emailVerified: payload.emailVerified as boolean | undefined,
      tenantId: payload.tenantId,
      landlordId: payload.landlordId,
      propertyManagerId: payload.propertyManagerId,
    };
    
    return user;
  } catch (error) {
    console.error('Failed to get authenticated user:', error);
    return null;
  }
}

/**
 * Get user for UI display purposes only (non-HttpOnly cookie)
 * DO NOT use this for authorization decisions
 */
export async function getUserForDisplay(): Promise<UserData | null> {
  try {
    const cookieStore = await cookies();
    const userCookie = cookieStore.get(TOKEN_NAMES.USER);
    
    if (!userCookie?.value) return null;
    
    // Verify the JWT token matches the cookie data
    const token = await getAccessToken();
    if (!token) return null;
    
    const payload = await verifyToken(token);
    if (!payload) return null;
    
    // Parse cookie data
    let cookieUser: any;
    try {
      cookieUser = JSON.parse(userCookie.value);
    } catch {
      return null;
    }
    
    // CRITICAL: Verify cookie data matches JWT claims
    if (cookieUser.id !== payload.userId || 
        cookieUser.email !== payload.email || 
        cookieUser.role !== payload.role) {
      console.warn('Cookie/JWT mismatch detected - possible tampering attempt');
      return null;
    }
    
    // Return cookie data only for display (faster, less parsing)
    // But NEVER use this for authorization
    return cookieUser as UserData;
  } catch (error) {
    return null;
  }
}

/**
 * Require authentication with specific role - for API routes
 * This is the function you should use in all protected API endpoints
 */
export async function requireAuth(
  request?: NextRequest,
  requiredRole?: UserRole | UserRole[]
): Promise<UserData> {
  const user = await getAuthenticatedUser(request);
  
  if (!user) {
    throw new Error('UNAUTHORIZED: No valid authentication found');
  }
  
  // Check role requirement if specified
  if (requiredRole) {
    const roles = Array.isArray(requiredRole) ? requiredRole : [requiredRole];
    if (!roles.includes(user.role)) {
      throw new Error(`FORBIDDEN: Required role: ${roles.join(', ')}. User role: ${user.role}`);
    }
  }
  
  return user;
}

// ─────────────────────────────────────────────────────────────────────────────
// CONVENIENCE FUNCTIONS (using the secure method)
// ─────────────────────────────────────────────────────────────────────────────

export async function getCurrentUserRole(request?: NextRequest): Promise<UserRole | null> {
  const user = await getAuthenticatedUser(request);
  return user?.role || null;
}

export async function getCurrentUserId(request?: NextRequest): Promise<string | null> {
  const user = await getAuthenticatedUser(request);
  return user?.id || null;
}

export async function isAuthenticated(request?: NextRequest): Promise<boolean> {
  const user = await getAuthenticatedUser(request);
  return user !== null;
}

export async function hasRole(role: UserRole, request?: NextRequest): Promise<boolean> {
  const userRole = await getCurrentUserRole(request);
  return userRole === role;
}

export async function hasAnyRole(roles: UserRole[], request?: NextRequest): Promise<boolean> {
  const userRole = await getCurrentUserRole(request);
  return userRole ? roles.includes(userRole) : false;
}

// ─────────────────────────────────────────────────────────────────────────────
// RESOURCE ACCESS VALIDATION
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Check if user has access to a specific resource
 * Use this for fine-grained authorization (e.g., property access)
 * 
 * @param resourceOwnerId - The ID of the resource owner (user ID)
 * @param request - Optional NextRequest object
 * @param allowedRoles - Optional array of roles allowed to access any resource
 * @param resourceManagerId - Optional manager ID (for property_manager role)
 */
export async function canAccessResource(
  resourceOwnerId: string,
  request?: NextRequest,
  allowedRoles?: UserRole[],
  resourceManagerId?: string
): Promise<boolean> {
  const user = await getAuthenticatedUser(request);
  
  if (!user) return false;
  
  // Admin can access everything
  if (user.role === 'admin') return true;
  
  // Check role-based access
  if (allowedRoles && !allowedRoles.includes(user.role)) return false;
  
  // Property managers can access resources they manage
  if (user.role === 'property_manager') {
    if (resourceManagerId) {
      return user.propertyManagerId === resourceManagerId;
    }
    // If no specific manager ID provided, check if property manager has access
    // You'll need to implement database check here
    return true;
  }
  
  // Landlords and tenants can only access their own resources
  return user.id === resourceOwnerId;
}

// ─────────────────────────────────────────────────────────────────────────────
// COOKIE SETTERS (Server-side)
// ─────────────────────────────────────────────────────────────────────────────

export function setAuthCookies(
  response: NextResponse,
  tokens: AuthTokens
): NextResponse {
  const maxAge = tokens.rememberMe ? 60 * 60 * 24 * 7 : 60 * 60;

  if (tokens.access_token) {
    response.cookies.set(
      TOKEN_NAMES.ACCESS_TOKEN,
      tokens.access_token,
      getCookieOptions(maxAge, true)
    );
  }

  if (tokens.refresh_token) {
    response.cookies.set(
      TOKEN_NAMES.REFRESH_TOKEN,
      tokens.refresh_token,
      getCookieOptions(60 * 60 * 24 * 7, true)
    );
  }

  // User cookie is ONLY for UI display - DO NOT use for authorization
  if (tokens.user) {
    const sanitizedUser = {
      ...tokens.user,
      password: undefined,
      resetToken: undefined,
    };
    response.cookies.set(
      TOKEN_NAMES.USER,
      JSON.stringify(sanitizedUser),
      getCookieOptions(maxAge, false)
    );
  }

  return response;
}

export async function setAuthCookiesFromApi(
  response: NextResponse,
  user: UserData,
  supabaseSession: { access_token?: string; refresh_token?: string } | null,
  rememberMe: boolean = false
): Promise<NextResponse> {
  const sanitizedUser = { ...user };
  delete (sanitizedUser as any).password;
  delete (sanitizedUser as any).resetToken;
  
  const tokenPayload: TokenPayload = {
    sub: user.id,
    email: user.email,
    role: user.role,
    userId: user.id,
    tenantId: user.tenantId,
    landlordId: user.landlordId,
    propertyManagerId: user.propertyManagerId,
    emailVerified: user.emailVerified,
  };

  const [accessToken, refreshToken] = await Promise.all([
    createToken(tokenPayload),
    createRefreshToken(tokenPayload),
  ]);

  const maxAge = rememberMe ? 60 * 60 * 24 * 7 : 60 * 60;

  response.cookies.set(
    TOKEN_NAMES.ACCESS_TOKEN,
    accessToken,
    getCookieOptions(maxAge, true)
  );

  response.cookies.set(
    TOKEN_NAMES.REFRESH_TOKEN,
    refreshToken,
    getCookieOptions(60 * 60 * 24 * 7, true)
  );

  // User cookie is ONLY for UI display
  response.cookies.set(
    TOKEN_NAMES.USER,
    JSON.stringify(sanitizedUser),
    getCookieOptions(maxAge, false)
  );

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
// COOKIE GETTERS
// ─────────────────────────────────────────────────────────────────────────────

export async function getAccessToken(): Promise<string | null> {
  try {
    const cookieStore = await cookies();
    return cookieStore.get(TOKEN_NAMES.ACCESS_TOKEN)?.value || null;
  } catch (error) {
    return null;
  }
}

export async function getRefreshToken(): Promise<string | null> {
  try {
    const cookieStore = await cookies();
    return cookieStore.get(TOKEN_NAMES.REFRESH_TOKEN)?.value || null;
  } catch (error) {
    return null;
  }
}

export function getAccessTokenFromRequest(request: NextRequest): string | null {
  return request.cookies.get(TOKEN_NAMES.ACCESS_TOKEN)?.value || null;
}

export function getUserFromRequestDeprecated(request: NextRequest): UserData | null {
  // DEPRECATED: Do not use for authorization
  const userCookie = request.cookies.get(TOKEN_NAMES.USER);
  if (!userCookie?.value) return null;
  try {
    return JSON.parse(userCookie.value);
  } catch {
    return null;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// COOKIE CLEARERS
// ─────────────────────────────────────────────────────────────────────────────

export function clearAuthCookies(response: NextResponse): NextResponse {
  Object.values(TOKEN_NAMES).forEach(name => {
    response.cookies.delete(name);
  });
  return response;
}

export function clearClientAuthCookies(): void {
  if (typeof window === 'undefined') return;
  
  const clearCookie = (name: string) => {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
  };
  
  Object.values(TOKEN_NAMES).forEach(clearCookie);
  
  // Also clear any auth data in storage
  try {
    localStorage.removeItem('hauslink_auth');
    sessionStorage.removeItem('hauslink_auth');
  } catch (e) {
    // Ignore storage errors
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// TOKEN REFRESH
// ─────────────────────────────────────────────────────────────────────────────

export async function refreshAccessToken(refreshTokenValue: string): Promise<TokenRefreshResult> {
  if (!refreshTokenValue) {
    return { success: false, error: 'No refresh token provided', errorCode: 'NO_TOKEN' };
  }
  
  try {
    const payload = await verifyToken(refreshTokenValue);
    if (!payload) {
      return { success: false, error: 'Invalid refresh token', errorCode: 'INVALID_TOKEN' };
    }
    
    const isExpired = await isTokenExpired(refreshTokenValue);
    if (isExpired) {
      return { success: false, error: 'Refresh token expired', errorCode: 'TOKEN_EXPIRED' };
    }
    
    const remainingTime = await getTokenRemainingTime(refreshTokenValue);
    const needsNewRefreshToken = remainingTime < 24 * 60 * 60 * 1000;
    
    const newAccessToken = await createToken({
      sub: payload.sub,
      email: payload.email,
      role: payload.role,
      userId: payload.userId,
      tenantId: payload.tenantId,
      landlordId: payload.landlordId,
      propertyManagerId: payload.propertyManagerId,
    });
    
    let newRefreshToken: string | undefined;
    if (needsNewRefreshToken) {
      newRefreshToken = await createRefreshToken({
        sub: payload.sub,
        email: payload.email,
        role: payload.role,
        userId: payload.userId,
        tenantId: payload.tenantId,
        landlordId: payload.landlordId,
        propertyManagerId: payload.propertyManagerId,
      });
    }
    
    return { 
      success: true, 
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    };
  } catch (error) {
    console.error('Token refresh failed:', error);
    return { success: false, error: 'Failed to refresh token', errorCode: 'REFRESH_FAILED' };
  }
}

export async function refreshAndSetCookies(
  response: NextResponse,
  refreshTokenValue: string
): Promise<{ success: boolean; response: NextResponse }> {
  const result = await refreshAccessToken(refreshTokenValue);
  
  if (!result.success || !result.accessToken) {
    clearAuthCookies(response);
    return { success: false, response };
  }
  
  // Set new access token
  response.cookies.set(
    TOKEN_NAMES.ACCESS_TOKEN,
    result.accessToken,
    getCookieOptions(60 * 60, true)
  );
  
  // Set new refresh token if provided
  if (result.refreshToken) {
    response.cookies.set(
      TOKEN_NAMES.REFRESH_TOKEN,
      result.refreshToken,
      getCookieOptions(60 * 60 * 24 * 7, true)
    );
  }
  
  return { success: true, response };
}

export async function getTokenRemainingTime(token: string): Promise<number> {
  const payload = await verifyToken(token);
  if (!payload?.exp) return 0;
  const remaining = (payload.exp * 1000) - Date.now();
  return Math.max(0, remaining);
}

// ─────────────────────────────────────────────────────────────────────────────
// UTILITY FUNCTIONS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Generate a secure random token for password reset or email verification
 */
export async function generateSecureToken(length: number = 32): Promise<string> {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
}

/**
 * Validate JWT secret strength at runtime
 */
export function validateJWTSecretStrength(): { isValid: boolean; message?: string } {
  try {
    getJWTSecret();
    return { isValid: true };
  } catch (error: any) {
    return { isValid: false, message: error.message };
  }
}

