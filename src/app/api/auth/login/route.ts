/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server';
import { authServerService } from '@/lib/services/AuthService';
import { setAuthCookiesFromApi, clearAuthCookies, getAuthenticatedUser, UserData } from '@/lib/utils/cookies';

export async function POST(request: NextRequest) {
  try {
    const { email, password, rememberMe = false } = await request.json();

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Email and password are required',
          code: 'VALIDATION_ERROR'
        },
        { status: 400 }
      );
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Please enter a valid email address',
          code: 'VALIDATION_ERROR'
        },
        { status: 400 }
      );
    }

    // Password length validation
    if (password.length < 6) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Password must be at least 6 characters',
          code: 'VALIDATION_ERROR'
        },
        { status: 400 }
      );
    }

    // Attempt login
    const result = await authServerService.login(email, password);

    if (!result.success) {
      const statusCodeMap: Record<string, number> = {
        'INVALID_CREDENTIALS': 401,
        'ACCOUNT_LOCKED': 423,
        'TOO_MANY_REQUESTS': 429,
        'NETWORK_ERROR': 503,
      };
      
      const statusCode = statusCodeMap[result.errorCode || ''] || 400;
      
      // Custom error message for invalid credentials
      let errorMessage = result.error;
      if (result.errorCode === 'INVALID_CREDENTIALS') {
        errorMessage = 'Invalid email or password. Please try again.';
      }
      
      return NextResponse.json(
        { 
          success: false, 
          error: errorMessage,
          code: result.errorCode || 'UNKNOWN_ERROR'
        },
        { status: statusCode }
      );
    }

    // Ensure we have a session with access token
    if (!result.session?.access_token) {
      console.error('Login succeeded but no access token returned');
      return NextResponse.json(
        { 
          success: false, 
          error: 'Authentication failed. Please try again.',
          code: 'AUTHENTICATION_FAILED'
        },
        { status: 500 }
      );
    }

    // Get user profile for additional data
    const userProfile = await authServerService.getCurrentUser();
    
    // Safely extract user data with fallbacks
    const userId = result.user?.id || userProfile?.id;
    if (!userId) {
      console.error('Login succeeded but no user ID returned');
      return NextResponse.json(
        { 
          success: false, 
          error: 'User data not found',
          code: 'USER_DATA_MISSING'
        },
        { status: 500 }
      );
    }

    // Prepare user data for cookie and response
    const userData: UserData = {
      id: userId,
      email: result.user?.email || email,
      firstName: userProfile?.firstName || result.user?.user_metadata?.first_name || '',
      lastName: userProfile?.lastName || result.user?.user_metadata?.last_name || '',
      role: (result.user?.user_metadata?.role || userProfile?.role || 'tenant') as 'landlord' | 'tenant' | 'admin' | 'property_manager',
      avatarUrl: userProfile?.avatarUrl,
    };

    // ✅ FIXED: Return ONLY safe user data, NO tokens in response body
    const response = NextResponse.json({
      success: true,
      message: 'Login successful',
      user: userData,
      role: userData.role,
      // ✅ Tokens are NOT included in response body - only in HttpOnly cookies
    });

    // Set authentication cookies (HttpOnly, Secure, SameSite)
    await setAuthCookiesFromApi(
      response, 
      userData, 
      result.session, 
      rememberMe
    );

    return response;

  } catch (error: any) {
    console.error('Login API error:', error);
    
    // Don't expose internal error details to client
    return NextResponse.json(
      { 
        success: false, 
        error: 'An unexpected error occurred. Please try again later.',
        code: 'INTERNAL_SERVER_ERROR'
      },
      { status: 500 }
    );
  }
}

// GET method to check current session
export async function GET(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser(request);
    
    if (!user) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Not authenticated',
          code: 'NOT_AUTHENTICATED'
        },
        { status: 401 }
      );
    }
    
    // ✅ Return only safe user data, no tokens
    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        avatarUrl: user.avatarUrl,
      },
    });
  } catch (error) {
    console.error('Session check error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to get session',
        code: 'SESSION_ERROR'
      },
      { status: 500 }
    );
  }
}

// DELETE method for logout
export async function DELETE(request: NextRequest) {
  try {
    // Optional: Call Supabase signOut if you have the session
    try {
      await authServerService.logout();
    } catch (logoutError) {
      // Non-critical error, continue with cookie clearing
      console.debug('Service logout error:', logoutError);
    }
    
    const response = NextResponse.json({ 
      success: true, 
      message: 'Logged out successfully' 
    });
    
    // Clear all auth cookies
    clearAuthCookies(response);
    
    return response;
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to logout',
        code: 'LOGOUT_ERROR'
      },
      { status: 500 }
    );
  }
}