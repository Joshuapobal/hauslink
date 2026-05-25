/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server';

// Error type definitions
export type ApiErrorCode = 
  | 'EMAIL_TAKEN'
  | 'WEAK_PASSWORD'
  | 'INVALID_CREDENTIALS'
  | 'EMAIL_NOT_VERIFIED'
  | 'ACCOUNT_LOCKED'
  | 'TOO_MANY_REQUESTS'
  | 'NETWORK_ERROR'
  | 'VALIDATION_ERROR'
  | 'UNAUTHORIZED'
  | 'FORBIDDEN'
  | 'NOT_FOUND'
  | 'INTERNAL_SERVER_ERROR';

interface ErrorResponse {
  success: false;
  error: string;
  code: ApiErrorCode;
  status: number;
  timestamp: string;
  path?: string;
  details?: Record<string, any>;
}

// Error message mapping
const ERROR_MESSAGES: Record<ApiErrorCode, { message: string; status: number }> = {
  EMAIL_TAKEN: {
    message: 'An account with this email already exists',
    status: 409,
  },
  WEAK_PASSWORD: {
    message: 'Password is too weak. Use at least 6 characters with letters and numbers',
    status: 400,
  },
  INVALID_CREDENTIALS: {
    message: 'Invalid email or password',
    status: 401,
  },
  EMAIL_NOT_VERIFIED: {
    message: 'Please verify your email address before proceeding',
    status: 403,
  },
  ACCOUNT_LOCKED: {
    message: 'Account temporarily locked due to too many failed attempts',
    status: 423,
  },
  TOO_MANY_REQUESTS: {
    message: 'Too many requests. Please try again later',
    status: 429,
  },
  NETWORK_ERROR: {
    message: 'Network error. Please check your connection',
    status: 503,
  },
  VALIDATION_ERROR: {
    message: 'Invalid input provided',
    status: 400,
  },
  UNAUTHORIZED: {
    message: 'Authentication required',
    status: 401,
  },
  FORBIDDEN: {
    message: 'You do not have permission to access this resource',
    status: 403,
  },
  NOT_FOUND: {
    message: 'Resource not found',
    status: 404,
  },
  INTERNAL_SERVER_ERROR: {
    message: 'An unexpected error occurred',
    status: 500,
  },
};

/**
 * GET /api/auth/error
 * 
 * Returns error information in JSON format for API clients
 * Query parameters:
 * - code: Error code (e.g., INVALID_CREDENTIALS)
 * - message: Custom error message (optional)
 * - email: Associated email (optional)
 */
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const errorCode = searchParams.get('code') as ApiErrorCode | null;
  const customMessage = searchParams.get('message');
  const email = searchParams.get('email');
  const path = searchParams.get('path') || request.headers.get('referer') || 'unknown';

  // Get error configuration
  const errorConfig = errorCode && ERROR_MESSAGES[errorCode]
    ? ERROR_MESSAGES[errorCode]
    : ERROR_MESSAGES.INTERNAL_SERVER_ERROR;

  // Build error response
  const errorResponse: ErrorResponse = {
    success: false,
    error: customMessage || errorConfig.message,
    code: errorCode || 'INTERNAL_SERVER_ERROR',
    status: errorConfig.status,
    timestamp: new Date().toISOString(),
    path: path,
  };

  // Add email to details if provided
  if (email) {
    errorResponse.details = { email };
  }

  // Add validation details if specific validation error
  if (errorCode === 'VALIDATION_ERROR' && searchParams.get('field')) {
    errorResponse.details = {
      ...errorResponse.details,
      field: searchParams.get('field'),
      value: searchParams.get('value'),
    };
  }

  // Return JSON response with appropriate status code
  return NextResponse.json(errorResponse, { status: errorConfig.status });
}

/**
 * POST /api/auth/error
 * 
 * Alternative method for clients that prefer POST
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { code, message, email, path } = body;

    const errorConfig = code && ERROR_MESSAGES[code as ApiErrorCode]
      ? ERROR_MESSAGES[code as ApiErrorCode]
      : ERROR_MESSAGES.INTERNAL_SERVER_ERROR;

    const errorResponse: ErrorResponse = {
      success: false,
      error: message || errorConfig.message,
      code: code || 'INTERNAL_SERVER_ERROR',
      status: errorConfig.status,
      timestamp: new Date().toISOString(),
      path: path || 'unknown',
    };

    if (email) {
      errorResponse.details = { email };
    }

    return NextResponse.json(errorResponse, { status: errorConfig.status });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Invalid error request',
        code: 'VALIDATION_ERROR',
        status: 400,
        timestamp: new Date().toISOString(),
      },
      { status: 400 }
    );
  }
}

/**
 * Helper function to create error redirect URLs
 * Use this in your API routes to redirect to the error page
 */
export function createErrorRedirectUrl(
  baseUrl: string | URL,
  errorCode: ApiErrorCode,
  options?: { email?: string; message?: string; redirectTo?: string }
): URL {
  const url = new URL('/auth/error', baseUrl);
  url.searchParams.set('error', errorCode.toLowerCase().replace(/_/g, '-'));
  
  if (options?.email) {
    url.searchParams.set('email', options.email);
  }
  
  if (options?.message) {
    url.searchParams.set('message', options.message);
  }
  
  if (options?.redirectTo) {
    url.searchParams.set('redirect', options.redirectTo);
  }
  
  return url;
}

/**
 * Helper function to return JSON error response
 * Use this directly in your API routes
 */
export function jsonErrorResponse(
  errorCode: ApiErrorCode,
  options?: { message?: string; email?: string; status?: number }
): NextResponse {
  const errorConfig = ERROR_MESSAGES[errorCode];
  
  const response: ErrorResponse = {
    success: false,
    error: options?.message || errorConfig.message,
    code: errorCode,
    status: options?.status || errorConfig.status,
    timestamp: new Date().toISOString(),
  };

  if (options?.email) {
    response.details = { email: options.email };
  }

  return NextResponse.json(response, { status: options?.status || errorConfig.status });
}