'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

// Error configuration
const ERROR_CONFIG: Record<string, {
  title: string;
  description: string;
  action: string;
  href: string;
  icon: React.ReactNode;
}> = {
  // Registration errors
  'email-taken': {
    title: 'Email already registered',
    description: 'An account with this email address already exists. Please log in instead.',
    action: 'Go to login',
    href: '/login',
    icon: <EmailIcon />,
  },
  'weak-password': {
    title: 'Weak password',
    description: 'Your password is too weak. Please use at least 8 characters with letters, numbers, and symbols.',
    action: 'Try again',
    href: '/register',
    icon: <LockIcon />,
  },
  'passwords-mismatch': {
    title: 'Passwords do not match',
    description: 'The password and confirmation password you entered do not match. Please try again.',
    action: 'Back to registration',
    href: '/register',
    icon: <WarningIcon />,
  },
  
  // Login errors
  'invalid-credentials': {
    title: 'Invalid email or password',
    description: 'The email or password you entered is incorrect. Please check your credentials and try again.',
    action: 'Try again',
    href: '/login',
    icon: <LockIcon />,
  },
  'account-locked': {
    title: 'Account locked',
    description: 'Your account has been temporarily locked due to too many failed login attempts. Please try again in 15 minutes.',
    action: 'Reset password',
    href: '/forgot-password',
    icon: <AlertIcon />,
  },
  'email-not-verified': {
    title: 'Email not verified',
    description: 'Please verify your email address before logging in. Check your inbox for the verification link.',
    action: 'Resend verification',
    href: '/resend-verification',
    icon: <EmailIcon />,
  },
  
  // Verification errors
  'invalid-token': {
    title: 'Invalid verification link',
    description: 'This verification link is invalid or has already been used. Please request a new one.',
    action: 'Request new link',
    href: '/resend-verification',
    icon: <WarningIcon />,
  },
  'expired-token': {
    title: 'Verification link expired',
    description: 'This verification link has expired. Links are only valid for 30 minutes for security reasons.',
    action: 'Send new link',
    href: '/resend-verification',
    icon: <ClockIcon />,
  },
  'already-verified': {
    title: 'Email already verified',
    description: 'Your email has already been verified. You can now log in to your account.',
    action: 'Go to login',
    href: '/login',
    icon: <CheckIcon />,
  },
  
  // Password reset errors
  'reset-token-invalid': {
    title: 'Invalid reset link',
    description: 'This password reset link is invalid or has already been used. Please request a new one.',
    action: 'Request new link',
    href: '/forgot-password',
    icon: <WarningIcon />,
  },
  'reset-token-expired': {
    title: 'Reset link expired',
    description: 'This password reset link has expired. For security, links are only valid for 30 minutes.',
    action: 'Request new link',
    href: '/forgot-password',
    icon: <ClockIcon />,
  },
  
  // Rate limiting
  'too-many-requests': {
    title: 'Too many attempts',
    description: 'You have made too many requests. Please wait a few minutes before trying again.',
    action: 'Go back',
    href: '/',
    icon: <AlertIcon />,
  },
  
  // Generic errors
  'server-error': {
    title: 'Something went wrong',
    description: 'An unexpected error occurred. Please try again later or contact support if the problem persists.',
    action: 'Try again',
    href: '/',
    icon: <ServerIcon />,
  },
  'unauthorized': {
    title: 'Unauthorized access',
    description: 'You do not have permission to access this page. Please log in with the correct account.',
    action: 'Go to login',
    href: '/login',
    icon: <ShieldIcon />,
  },
};

// Icons
function EmailIcon() {
  return (
    <svg className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
    </svg>
  );
}

function WarningIcon() {
  return (
    <svg className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function ServerIcon() {
  return (
    <svg className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 14.25h13.5M5.25 9.75h13.5M5.25 5.25h13.5M5.25 18.75h13.5M3 3h18a1.5 1.5 0 011.5 1.5v15A1.5 1.5 0 0121 21H3a1.5 1.5 0 01-1.5-1.5v-15A1.5 1.5 0 013 3z" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  );
}

// Main error component
function AuthErrorContent() {
  const searchParams = useSearchParams();
  const error = searchParams.get('error');
  const email = searchParams.get('email');
  
  const errorConfig = ERROR_CONFIG[error || 'server-error'] || ERROR_CONFIG['server-error'];
  
  // Get color based on error type
  const getColorScheme = () => {
    if (error === 'already-verified') return 'green';
    if (error === 'invalid-credentials') return 'red';
    if (error === 'email-taken') return 'amber';
    if (error?.includes('expired')) return 'orange';
    return 'red';
  };
  
  const colorScheme = getColorScheme();
  
  const colorClasses = {
    red: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      text: 'text-red-800',
      icon: 'text-red-500',
      button: 'bg-red-600 hover:bg-red-700',
    },
    green: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      text: 'text-green-800',
      icon: 'text-green-500',
      button: 'bg-green-600 hover:bg-green-700',
    },
    amber: {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      text: 'text-amber-800',
      icon: 'text-amber-500',
      button: 'bg-amber-600 hover:bg-amber-700',
    },
    orange: {
      bg: 'bg-orange-50',
      border: 'border-orange-200',
      text: 'text-orange-800',
      icon: 'text-orange-500',
      button: 'bg-orange-600 hover:bg-orange-700',
    },
  };
  
  const colors = colorClasses[colorScheme as keyof typeof colorClasses];
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="max-w-md w-full">
        {/* Error card */}
        <div className={`${colors.bg} border ${colors.border} rounded-2xl shadow-sm overflow-hidden`}>
          <div className="p-8 text-center">
            {/* Icon */}
            <div className={`flex justify-center mb-6 ${colors.icon}`}>
              {errorConfig.icon}
            </div>
            
            {/* Title */}
            <h1 className={`text-2xl font-bold ${colors.text} mb-3`}>
              {errorConfig.title}
            </h1>
            
            {/* Description */}
            <p className="text-gray-600 text-sm mb-8">
              {errorConfig.description}
            </p>
            
            {/* Email hint (if available) */}
            {email && (
              <div className="mb-6 p-3 bg-white rounded-lg border border-gray-200">
                <p className="text-xs text-gray-500 mb-1">Account email</p>
                <p className="text-sm font-medium text-gray-900">{email}</p>
              </div>
            )}
            
            {/* Action button */}
            <Link
              href={errorConfig.href}
              className={`inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 ${colors.button} text-white text-sm font-medium rounded-lg transition-colors`}
            >
              {errorConfig.action}
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>
        
        {/* Help section */}
        <div className="mt-8 text-center">
          <Link
            href="/support"
            className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
          >
            Need help? Contact support →
          </Link>
        </div>
        
        {/* Back to home */}
        <div className="mt-4 text-center">
          <Link
            href="/"
            className="text-xs text-gray-500 hover:text-gray-700"
          >
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}

// Loading fallback
function AuthErrorLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-indigo-600 border-r-transparent"></div>
        <p className="mt-4 text-gray-600">Loading...</p>
      </div>
    </div>
  );
}

// Main export with Suspense
export default function AuthErrorPage() {
  return (
    <Suspense fallback={<AuthErrorLoading />}>
      <AuthErrorContent />
    </Suspense>
  );
}