/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // ✅ SECURE: Validate redirect URL is safe (same-origin or relative path)
  const getSafeRedirectPath = (redirectParam: string | null): string | null => {
    if (!redirectParam) return null;
    
    try {
      // Check if it's a relative path (starts with /)
      if (redirectParam.startsWith('/')) {
        // Prevent path traversal attacks (e.g., //evil.com, /\\evil.com)
        if (redirectParam.startsWith('//') || redirectParam.startsWith('/\\')) {
          console.warn('Blocked potential path traversal redirect:', redirectParam);
          return null;
        }
        
        // Block redirects to system paths that could be exploited
        const blockedPaths = [
          '/api/', '/auth/', '/_next/', '/static/',
          '/logout', '/login', '/register', '/forgot-password'
        ];
        
        if (blockedPaths.some(blocked => redirectParam.toLowerCase().startsWith(blocked))) {
          console.warn('Blocked redirect to system path:', redirectParam);
          return null;
        }
        
        return redirectParam;
      }
      
      // Check if it's a full URL (must be same origin)
      const url = new URL(redirectParam, window.location.origin);
      const currentOrigin = window.location.origin;
      
      // Block if different origin
      if (url.origin !== currentOrigin) {
        console.warn('Blocked cross-origin redirect attempt:', redirectParam);
        return null;
      }
      
      // Block if protocol is not http/https
      if (url.protocol !== 'http:' && url.protocol !== 'https:') {
        console.warn('Blocked non-http/https redirect protocol:', url.protocol);
        return null;
      }
      
      return url.pathname + url.search + url.hash;
      
    } catch (error) {
      // Invalid URL format
      console.warn('Invalid redirect URL:', redirectParam);
      return null;
    }
  };

  // Check for success messages from URL params
  useEffect(() => {
    const registered = searchParams.get('registered');
    const verified = searchParams.get('verified');
    const reset = searchParams.get('reset');
    const emailParam = searchParams.get('email');
    
    if (registered === 'true') {
      setSuccessMessage('Account created successfully! You can now log in.');
      if (emailParam) setEmail(emailParam);
    }
    
    if (verified === 'true') {
      setSuccessMessage('Email verified successfully! You can now log in.');
      if (emailParam) setEmail(emailParam);
    }
    
    if (reset === 'true') {
      setSuccessMessage('Password reset successfully! Please log in with your new password.');
      if (emailParam) setEmail(emailParam);
    }
  }, [searchParams]);

  // ✅ SECURE: Validate redirect on the client side before navigation
  const handleSafeRedirect = (redirectPath: string | null, userRole: string) => {
    const safeRedirect = getSafeRedirectPath(redirectPath);
    
    // Default redirects based on role
    const roleRedirects: Record<string, string> = {
      landlord: '/landlord',
      admin: '/admin/dashboard',
      tenant: '/tenant/dashboard',
    };
    
    const defaultRedirect = roleRedirects[userRole] || '/dashboard';
    
    // Only use safe redirect if it's valid and not trying to bypass role-based routing
    if (safeRedirect && !safeRedirect.includes('/api/') && !safeRedirect.includes('/auth/')) {
      router.push(safeRedirect);
    } else {
      router.push(defaultRedirect);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccessMessage("");

    // Client-side validation
    if (!email.trim()) {
      setError("Email is required");
      setLoading(false);
      return;
    }

    if (!password) {
      setError("Password is required");
      setLoading(false);
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError("Please enter a valid email address");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
          rememberMe,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        const errorCode = data.code;

        // Handle errors
        switch (errorCode) {
          case 'INVALID_CREDENTIALS':
            setError("Invalid email or password. Please try again.");
            break;

          case 'ACCOUNT_LOCKED':
            router.push('/auth/error?error=account-locked');
            return;

          case 'TOO_MANY_REQUESTS':
            router.push('/auth/error?error=too-many-requests');
            return;

          case 'VALIDATION_ERROR':
            setError(data.error || "Please check your input and try again.");
            break;

          default:
            setError(data.error || "Login failed. Please try again.");
            break;
        }
        setLoading(false);
        return;
      }

      // ✅ SECURE: Validate redirect before using it
      const userRole = data.user?.role || data.role;
      const redirectParam = searchParams.get('redirect');
      
      // Use secure redirect validation
      handleSafeRedirect(redirectParam, userRole);

    } catch (err) {
      // Network error
      setError("Network error. Please check your connection and try again.");
      setLoading(false);
    }
  };

  return (
    <div className="space-y-7">
      {/* Logo */}
      <div className="flex flex-col items-center gap-3 text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hauslink-logo.png" alt="HausLink Logo" height={48} className="h-12 w-auto object-contain" />
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome back to HausLink</h1>
          <p className="text-sm text-gray-500 mt-1">
            Sign in to manage your properties or find your home
          </p>
        </div>
      </div>

      {/* Success Message */}
      {successMessage && (
        <div className="p-3 rounded-lg bg-green-50 border border-green-200">
          <p className="text-sm text-green-700 text-center">{successMessage}</p>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="p-3 rounded-lg bg-red-50 border border-red-200">
          <p className="text-sm text-red-600 text-center">{error}</p>
        </div>
      )}

      {/* Form */}
      <form className="space-y-4" onSubmit={handleLogin}>
        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email address</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-3 flex items-center text-gray-400 pointer-events-none">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </span>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-9 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
          <div className="relative">
            <span className="absolute inset-y-0 left-3 flex items-center text-gray-400 pointer-events-none">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </span>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full pl-9 pr-10 py-2.5 border border-gray-300 rounded-lg text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                </svg>
              ) : (
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Remember me + Forgot password */}
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 accent-indigo-500"
            />
            <span className="text-sm text-gray-600">Remember me</span>
          </label>
          <Link href="/forgot-password" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
            Forgot password?
          </Link>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 rounded-lg text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Signing in…
            </>
          ) : (
            "Sign In"
          )}
        </button>
      </form>

      {/* Divider */}
      <div className="flex items-center gap-3">
        <div className="flex-1 h-px bg-gray-200" />
        <span className="text-xs text-gray-400 whitespace-nowrap">or continue with</span>
        <div className="flex-1 h-px bg-gray-200" />
      </div>

      {/* Google OAuth */}
      <button
        type="button"
        onClick={() => {
          router.push('/api/auth/google-login');
        }}
        className="w-full flex items-center justify-center gap-3 py-2.5 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700"
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
        </svg>
        Continue with Google
      </button>

      {/* Footer link */}
      <p className="text-center text-sm text-gray-500">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="font-semibold text-indigo-600 hover:text-indigo-500">
          Create account
        </Link>
      </p>
    </div>
  );
}

// Loading fallback for Suspense
function LoginLoading() {
  return (
    <div className="space-y-7">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="h-12 w-12 bg-gray-200 rounded-full animate-pulse" />
        <div className="h-6 w-48 bg-gray-200 rounded animate-pulse" />
      </div>
      <div className="space-y-4">
        <div className="h-24 bg-gray-100 rounded-lg animate-pulse" />
        <div className="h-24 bg-gray-100 rounded-lg animate-pulse" />
        <div className="h-12 bg-gray-100 rounded-lg animate-pulse" />
      </div>
    </div>
  );
}

// Main export with Suspense for useSearchParams
export default function LoginPage() {
  return (
    <Suspense fallback={<LoginLoading />}>
      <LoginContent />
    </Suspense>
  );
}