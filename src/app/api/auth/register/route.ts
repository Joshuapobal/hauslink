/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server';
import { AuthService, RegisterData } from '@/lib/services/AuthService';

// ============================================
// CONSTANTS
// ============================================

const VALID_ROLES = ['landlord', 'tenant'] as const;
const VALID_COUNTRIES = ['RW', 'KE', 'UG', 'TZ', 'BI', 'SS', 'ET', 'SO', 'CD'] as const;

const ERROR_MAPPING: Record<string, { status: number; code: string }> = {
  'EMAIL_TAKEN': { status: 409, code: 'EMAIL_TAKEN' },
  'WEAK_PASSWORD': { status: 400, code: 'WEAK_PASSWORD' },
  'VALIDATION_ERROR': { status: 400, code: 'VALIDATION_ERROR' },
  'NETWORK_ERROR': { status: 503, code: 'SERVICE_UNAVAILABLE' },
  'UNKNOWN_ERROR': { status: 500, code: 'REGISTRATION_FAILED' }
};

// ============================================
// VALIDATION HELPERS
// ============================================

const validateEmail = (email: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const validatePassword = (password: string): string[] => {
  const errors: string[] = [];
  if (password.length < 6) errors.push('Password must be at least 6 characters');
  if (!/[A-Z]/.test(password)) errors.push('Password must contain at least one uppercase letter');
  if (!/[0-9]/.test(password)) errors.push('Password must contain at least one number');
  return errors;
};

const validatePhoneNumber = (phone: string): boolean => {
  return /^[0-9]{8,12}$/.test(phone.replace(/\s/g, ''));
};

const validateRegistrationData = (data: any): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];

  // Required fields
  const required = ['email', 'password', 'firstName', 'lastName', 'role'];
  required.forEach(field => {
    if (!data[field]) errors.push(`${field === 'firstName' ? 'First name' : field === 'lastName' ? 'Last name' : field} is required`);
  });

  // Email validation
  if (data.email && !validateEmail(data.email)) {
    errors.push('Please enter a valid email address');
  }

  // Password validation
  if (data.password) {
    errors.push(...validatePassword(data.password));
  }

  // Role validation
  if (data.role && !VALID_ROLES.includes(data.role as any)) {
    errors.push('Role must be either "landlord" or "tenant"');
  }

  // Phone number validation
  if (data.phone_number && !validatePhoneNumber(data.phone_number)) {
    errors.push('Please enter a valid phone number (8-12 digits)');
  }

  // WhatsApp validation
  if (data.whatsapp_number && !validatePhoneNumber(data.whatsapp_number)) {
    errors.push('Please enter a valid WhatsApp number (8-12 digits)');
  }

  // Country code validation
  if (data.phone_number && data.phone_country && !VALID_COUNTRIES.includes(data.phone_country as any)) {
    errors.push('Please select a valid country for phone number');
  }
  if (data.whatsapp_number && data.whatsapp_country && !VALID_COUNTRIES.includes(data.whatsapp_country as any)) {
    errors.push('Please select a valid country for WhatsApp number');
  }

  return { isValid: errors.length === 0, errors };
};

// ============================================
// MAIN HANDLER
// ============================================

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate input
    const { isValid, errors } = validateRegistrationData(body);
    if (!isValid) {
      return NextResponse.json(
        { 
          success: false, 
          error: errors[0], 
          errors, 
          code: 'VALIDATION_ERROR' 
        },
        { status: 400 }
      );
    }

    // Prepare registration data with metadata for the trigger
    const registerData: RegisterData = {
      email: body.email.toLowerCase().trim(),
      password: body.password,
      firstName: body.firstName.trim(),
      lastName: body.lastName.trim(),
      role: body.role,
      phone_number: body.phone_number || null,
      phone_country: body.phone_country || null,
      whatsapp_number: body.whatsapp_number || null,
      whatsapp_country: body.whatsapp_country || null,
    };

    // Register user - profile will be created automatically by database trigger
    const authService = new AuthService('server');
    const result = await authService.register(registerData);

    // Handle registration failure
    if (!result.success) {
      const mapping = ERROR_MAPPING[result.errorCode || 'UNKNOWN_ERROR'] || ERROR_MAPPING['UNKNOWN_ERROR'];
      return NextResponse.json(
        { 
          success: false, 
          error: result.error, 
          code: mapping.code 
        },
        { status: mapping.status }
      );
    }

    // Registration successful - profile automatically created by trigger
    console.log('✅ Registration successful for:', registerData.email);
    console.log('📧 Verification email sent');
    console.log('ℹ️ Profile will be created automatically by database trigger');

    return NextResponse.json(
      {
        success: true,
        message: 'Account created successfully! Please check your email to verify your account.',
        user: {
          id: result.user?.id,
          email: registerData.email,
          firstName: registerData.firstName,
          lastName: registerData.lastName,
          role: registerData.role,
        },
        redirectTo: `/login?registered=true&email=${encodeURIComponent(registerData.email)}`
      },
      { status: 201 }
    );

  } catch (error: any) {
    console.error('Registration API error:', error);
    
    // Check for specific database trigger errors
    if (error.message?.includes('trigger') || error.message?.includes('profile')) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'User created but profile setup failed. Please contact support.', 
          code: 'PROFILE_SETUP_FAILED' 
        },
        { status: 500 }
      );
    }
    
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