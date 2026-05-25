/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server';
import { AuthService } from '@/lib/services/AuthService';
import { RegisterData } from '@/lib/services/AuthService';

// Validation helper - UPDATED for new field names
function validateRegistrationData(data: any): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  // Check required fields
  if (!data.email) errors.push('Email is required');
  if (!data.password) errors.push('Password is required');
  if (!data.firstName) errors.push('First name is required');
  if (!data.lastName) errors.push('Last name is required');
  if (!data.role) errors.push('Role is required');
  
  // Validate email format
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.push('Please enter a valid email address');
  }
  
  // Validate password strength
  if (data.password) {
    if (data.password.length < 6) {
      errors.push('Password must be at least 6 characters');
    }
    if (!/[A-Z]/.test(data.password)) {
      errors.push('Password must contain at least one uppercase letter');
    }
    if (!/[0-9]/.test(data.password)) {
      errors.push('Password must contain at least one number');
    }
  }
  
  // Validate role
  if (data.role && !['landlord', 'tenant'].includes(data.role)) {
    errors.push('Role must be either "landlord" or "tenant"');
  }
  
  // Validate phone number format (if provided) - UPDATED
  if (data.phone_number && !/^[0-9]{8,12}$/.test(data.phone_number.replace(/\s/g, ''))) {
    errors.push('Please enter a valid phone number (only digits)');
  }
  
  // Validate WhatsApp number format (if provided) - UPDATED
  if (data.whatsapp_number && !/^[0-9]{8,12}$/.test(data.whatsapp_number.replace(/\s/g, ''))) {
    errors.push('Please enter a valid WhatsApp number (only digits)');
  }
  
  // Validate country codes
  const validCountries = ['RW', 'KE', 'UG', 'TZ', 'BI', 'SS', 'ET', 'SO', 'CD'];
  if (data.phone_number && data.phone_country && !validCountries.includes(data.phone_country)) {
    errors.push('Please select a valid country for phone number');
  }
  if (data.whatsapp_number && data.whatsapp_country && !validCountries.includes(data.whatsapp_country)) {
    errors.push('Please select a valid country for WhatsApp number');
  }
  
  return { isValid: errors.length === 0, errors };
}

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json();
    
    // Validate input
    const { isValid, errors } = validateRegistrationData(body);
    if (!isValid) {
      return NextResponse.json(
        { 
          success: false, 
          error: errors[0],
          errors: errors,
          code: 'VALIDATION_ERROR'
        },
        { status: 400 }
      );
    }
    
    // Prepare data for registration - UPDATED field names
    const registerData: RegisterData = {
      email: body.email.toLowerCase().trim(),
      password: body.password,
      firstName: body.firstName.trim(),
      lastName: body.lastName.trim(),
      role: body.role,
      phone_number: body.phone_number || null,      // ✅ Changed from 'phone'
      phone_country: body.phone_country || null,    // ✅ New field
      whatsapp_number: body.whatsapp_number || null, // ✅ Changed from 'whatsappNumber'
      whatsapp_country: body.whatsapp_country || null, // ✅ New field
    };
    
    // Use AuthService to register
    const authService = new AuthService('server');
    const result = await authService.register(registerData);
    
    // Handle registration failure
    if (!result.success) {
      // Map error codes to appropriate HTTP status codes
      const errorMapping: Record<string, { status: number; code: string }> = {
        'EMAIL_TAKEN': { status: 409, code: 'EMAIL_TAKEN' },
        'WEAK_PASSWORD': { status: 400, code: 'WEAK_PASSWORD' },
        'VALIDATION_ERROR': { status: 400, code: 'VALIDATION_ERROR' },
        'NETWORK_ERROR': { status: 503, code: 'SERVICE_UNAVAILABLE' },
        'UNKNOWN_ERROR': { status: 500, code: 'REGISTRATION_FAILED' }
      };
      
      const mapping = errorMapping[result.errorCode || 'UNKNOWN_ERROR'] || errorMapping.UNKNOWN_ERROR;
      
      return NextResponse.json(
        { 
          success: false, 
          error: result.error,
          code: mapping.code
        },
        { status: mapping.status }
      );
    }
    
    // Registration successful
    return NextResponse.json(
      { 
        success: true, 
        message: 'Account created successfully. Please check your email to verify your account.',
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
    // Handle unexpected errors
    console.error('Registration API error:', error);
    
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