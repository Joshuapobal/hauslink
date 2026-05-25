/* eslint-disable @typescript-eslint/no-explicit-any */
import { createClient } from '@supabase/supabase-js';

// ============================================
// TYPES AND INTERFACES
// ============================================

export interface RegisterData {
  // REQUIRED FIELDS
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: 'landlord' | 'tenant' | 'admin' | 'property_manager';
  
  // OPTIONAL FIELDS
  phone_number?: string | null;
  phone_country?: 'RW' | 'KE' | 'UG' | 'TZ' | 'BI' | 'SS' | 'ET' | 'SO' | 'CD' | null;
  whatsapp_number?: string | null;
  whatsapp_country?: 'RW' | 'KE' | 'UG' | 'TZ' | 'BI' | 'SS' | 'ET' | 'SO' | 'CD' | null;
  full_name?: string | null;
  national_id?: string | null;
  passport_number?: string | null;
  kyc_document_url?: string | null;
  kyc_document_type?: 'national_id' | 'passport' | 'drivers_license' | 'other' | null;
  date_of_birth?: string | null;
  gender?: 'male' | 'female' | 'other' | 'prefer_not_to_say' | null;
  emergency_contact_name?: string | null;
  emergency_contact_phone?: string | null;
  emergency_contact_country?: 'RW' | 'KE' | 'UG' | 'TZ' | 'BI' | 'SS' | 'ET' | 'SO' | 'CD' | null;
  preferred_language?: 'en' | 'fr' | 'sw' | 'rw' | null;
  notification_preferences?: { email?: boolean; sms?: boolean; push?: boolean };
  avatar_url?: string | null;
  metadata?: Record<string, any>;
  referral_code?: string | null;
  referral_source?: string | null;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  user?: any;
  session?: any;
  error?: string;
  errorCode?: AuthErrorCode;
}

export type AuthErrorCode = 
  | 'EMAIL_TAKEN'
  | 'WEAK_PASSWORD'
  | 'INVALID_CREDENTIALS'
  | 'ACCOUNT_LOCKED'
  | 'TOO_MANY_REQUESTS'
  | 'NETWORK_ERROR'
  | 'VALIDATION_ERROR'
  | 'UNKNOWN_ERROR'
  | 'EMAIL_NOT_FOUND'
  | 'INVALID_PASSWORD'
  | 'USER_NOT_FOUND';

// ============================================
// SUPABASE CONFIGURATION
// ============================================

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://shmxikhxplpmjeqhzwol.supabase.co';
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_pcsqohSr0KDwt-ggZMSCug_mVBXHfP7';

// ============================================
// AUTH SERVICE CLASS
// ============================================

export class AuthService {
  private supabase: any;

  constructor(clientType: 'browser' | 'server' | 'admin' = 'browser') {
    this.supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    console.log('✅ AuthService initialized');
  }

  // ============================================
  // VALIDATION METHODS
  // ============================================

  private validateEmail(email: string): boolean {
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
    return emailRegex.test(email);
  }

  private validatePassword(password: string): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];
    
    if (password.length < 6) {
      errors.push('Password must be at least 6 characters');
    }
    if (!/[A-Z]/.test(password)) {
      errors.push('Password must contain at least one uppercase letter');
    }
    if (!/[0-9]/.test(password)) {
      errors.push('Password must contain at least one number');
    }
    if (!/[!@#$%^&*]/.test(password)) {
      errors.push('Password must contain at least one special character (!@#$%^&*)');
    }
    
    return { isValid: errors.length === 0, errors };
  }

  private validateRegisterData(data: RegisterData): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];
    
    // Required field validation
    if (!data.email) errors.push('Email is required');
    if (!data.password) errors.push('Password is required');
    if (!data.firstName) errors.push('First name is required');
    if (!data.lastName) errors.push('Last name is required');
    if (!data.role) errors.push('Role is required');
    
    // Email format validation
    if (data.email && !this.validateEmail(data.email)) {
      errors.push('Please enter a valid email address');
    }
    
    // Password strength validation
    if (data.password) {
      const passwordValidation = this.validatePassword(data.password);
      if (!passwordValidation.isValid) {
        errors.push(...passwordValidation.errors);
      }
    }
    
    // Role validation
    if (data.role && !['landlord', 'tenant', 'admin', 'property_manager'].includes(data.role)) {
      errors.push('Invalid role selected');
    }
    
    // Phone number validation (if provided)
    if (data.phone_number && !/^[0-9]{8,12}$/.test(data.phone_number)) {
      errors.push('Phone number must be 8-12 digits');
    }
    
    // Date of birth validation (if provided)
    if (data.date_of_birth) {
      const dob = new Date(data.date_of_birth);
      const age = Math.floor((Date.now() - dob.getTime()) / (365.25 * 24 * 60 * 60 * 1000));
      if (isNaN(dob.getTime())) {
        errors.push('Invalid date of birth format');
      } else if (age < 18) {
        errors.push('You must be at least 18 years old to register');
      } else if (age > 120) {
        errors.push('Please enter a valid date of birth');
      }
    }
    
    return { isValid: errors.length === 0, errors };
  }

  // ============================================
  // AUTHENTICATION METHODS
  // ============================================

  async register(data: RegisterData): Promise<AuthResponse> {
    try {
      console.log('📝 Starting registration for:', data.email);
      
      const validation = this.validateRegisterData(data);
      if (!validation.isValid) {
        return {
          success: false,
          error: validation.errors[0],
          errorCode: 'VALIDATION_ERROR'
        };
      }

      const normalizedEmail = data.email.toLowerCase().trim();
      const fullName = data.full_name || `${data.firstName.trim()} ${data.lastName.trim()}`;
      
      const userMetadata: Record<string, any> = {
        first_name: data.firstName.trim(),
        last_name: data.lastName.trim(),
        full_name: fullName,
        role: data.role,
      };
      
      // Add optional fields only if they exist
      if (data.phone_number) userMetadata.phone_number = data.phone_number;
      if (data.phone_country) userMetadata.phone_country = data.phone_country;
      if (data.whatsapp_number) userMetadata.whatsapp_number = data.whatsapp_number;
      if (data.whatsapp_country) userMetadata.whatsapp_country = data.whatsapp_country;
      if (data.national_id) userMetadata.national_id = data.national_id;
      if (data.passport_number) userMetadata.passport_number = data.passport_number;
      if (data.kyc_document_url) userMetadata.kyc_document_url = data.kyc_document_url;
      if (data.kyc_document_type) userMetadata.kyc_document_type = data.kyc_document_type;
      if (data.date_of_birth) userMetadata.date_of_birth = data.date_of_birth;
      if (data.gender) userMetadata.gender = data.gender;
      if (data.emergency_contact_name) userMetadata.emergency_contact_name = data.emergency_contact_name;
      if (data.emergency_contact_phone) userMetadata.emergency_contact_phone = data.emergency_contact_phone;
      if (data.emergency_contact_country) userMetadata.emergency_contact_country = data.emergency_contact_country;
      if (data.preferred_language) userMetadata.preferred_language = data.preferred_language;
      if (data.avatar_url) userMetadata.avatar_url = data.avatar_url;
      if (data.referral_code) userMetadata.referral_code = data.referral_code;
      if (data.referral_source) userMetadata.referral_source = data.referral_source;
      
      console.log('📦 User metadata:', userMetadata);

      // Create user in Supabase Auth (no email verification needed)
      const { data: authData, error: signUpError } = await this.supabase.auth.signUp({
        email: normalizedEmail,
        password: data.password,
        options: {
          data: userMetadata,
        }
      });

      if (signUpError) {
        console.error('❌ Signup error:', signUpError);
        
        if (signUpError.message?.includes('User already registered')) {
          return {
            success: false,
            error: 'An account with this email already exists. Please log in instead.',
            errorCode: 'EMAIL_TAKEN'
          };
        }
        
        if (signUpError.message?.includes('password')) {
          return {
            success: false,
            error: 'Password is too weak. Please use at least 6 characters with letters, numbers, and special characters.',
            errorCode: 'WEAK_PASSWORD'
          };
        }
        
        throw signUpError;
      }

      console.log('✅ User created successfully:', authData.user?.id);

      return {
        success: true,
        user: authData.user,
        session: authData.session
      };

    } catch (error: any) {
      console.error('❌ Registration error:', error);
      return {
        success: false,
        error: error.message || 'Registration failed. Please try again.',
        errorCode: 'UNKNOWN_ERROR'
      };
    }
  }

  async registerAdmin(data: RegisterData): Promise<AuthResponse> {
    try {
      console.log('📝 Admin registration for:', data.email);
      
      const SUPABASE_URL = 'https://shmxikhxplpmjeqhzwol.supabase.co';
      const SUPABASE_SERVICE_ROLE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNobXhpa2h4cGxwbWplcWh6d29sIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3OTU1MzQ3NywiZXhwIjoyMDk1MTI5NDc3fQ.fzmHuQLtDtoj0cxWu5fj5NSj6RwY1haQ60PW7FlxxRI';
      
      const adminClient = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
      
      const { data: userData, error } = await adminClient.auth.admin.createUser({
        email: data.email,
        password: data.password,
        email_confirm: true, // Auto-confirm, no email sent
        user_metadata: {
          first_name: data.firstName,
          last_name: data.lastName,
          full_name: `${data.firstName} ${data.lastName}`,
          role: data.role,
        }
      });
      
      if (error) throw error;
      
      console.log('✅ Admin created user:', userData.user?.id);
      
      return {
        success: true,
        user: userData.user,
        session: null
      };
    } catch (error: any) {
      console.error('❌ Admin registration error:', error);
      return {
        success: false,
        error: error.message,
        errorCode: 'UNKNOWN_ERROR'
      };
    }
  }

  async login(email: string, password: string): Promise<AuthResponse> {
    try {
      console.log('🔐 Login attempt for:', email);
      
      if (!email || !password) {
        return {
          success: false,
          error: 'Email and password are required',
          errorCode: 'VALIDATION_ERROR'
        };
      }

      if (!this.validateEmail(email)) {
        return {
          success: false,
          error: 'Please enter a valid email address',
          errorCode: 'VALIDATION_ERROR'
        };
      }

      const normalizedEmail = email.toLowerCase().trim();
      
      const { data, error } = await this.supabase.auth.signInWithPassword({
        email: normalizedEmail,
        password: password
      });

      if (error) {
        if (error.message?.includes('Invalid login credentials')) {
          return {
            success: false,
            error: 'Invalid email or password. Please try again.',
            errorCode: 'INVALID_CREDENTIALS'
          };
        }
        throw error;
      }

      console.log('✅ Login successful for:', data.user?.email);

      return {
        success: true,
        user: data.user,
        session: data.session
      };

    } catch (error: any) {
      console.error('❌ Login error:', error);
      return {
        success: false,
        error: error.message || 'Login failed. Please try again.',
        errorCode: 'UNKNOWN_ERROR'
      };
    }
  }

  async logout(): Promise<{ success: boolean; error?: string }> {
    try {
      await this.supabase.auth.signOut();
      console.log('✅ Logout successful');
      return { success: true };
    } catch (error: any) {
      console.error('❌ Logout error:', error);
      return {
        success: false,
        error: error.message || 'Logout failed'
      };
    }
  }

  // ============================================
  // USER PROFILE METHODS
  // ============================================

  async getCurrentUser() {
    try {
      const { data: { user } } = await this.supabase.auth.getUser();
      if (!user) return null;

      const { data: profile } = await this.supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();
      
      return {
        id: user.id,
        email: user.email,
        firstName: profile?.first_name || profile?.full_name?.split(' ')[0],
        lastName: profile?.last_name || profile?.full_name?.split(' ')[1] || '',
        fullName: profile?.full_name,
        role: profile?.role,
        phoneNumber: profile?.phone_number,
        phoneCountry: profile?.phone_country,
        whatsappNumber: profile?.whatsapp_number,
        whatsappCountry: profile?.whatsapp_country,
        avatarUrl: profile?.avatar_url,
        emailConfirmed: user.email_confirmed_at !== null,
        kycVerified: profile?.kyc_verified,
        dateOfBirth: profile?.date_of_birth,
        gender: profile?.gender,
        preferredLanguage: profile?.preferred_language,
        profile
      };
    } catch (error) {
      console.error('❌ Get current user error:', error);
      return null;
    }
  }

  async getUserProfile(userId: string) {
    try {
      const { data, error } = await this.supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('❌ Get user profile error:', error);
      return null;
    }
  }

  async updateProfile(userId: string, updates: any) {
    try {
      const { data, error } = await this.supabase
        .from('profiles')
        .update(updates)
        .eq('id', userId)
        .select()
        .single();
      
      if (error) throw error;
      console.log('✅ Profile updated for:', userId);
      return { success: true, data };
    } catch (error: any) {
      console.error('❌ Update profile error:', error);
      return { success: false, error: error.message };
    }
  }

  // ============================================
  // HELPER METHODS
  // ============================================

  async isAuthenticated(): Promise<boolean> {
    try {
      const { data: { session } } = await this.supabase.auth.getSession();
      return !!session;
    } catch (error) {
      return false;
    }
  }

  async getUserRole(): Promise<'landlord' | 'tenant' | 'admin' | null> {
    try {
      const user = await this.getCurrentUser();
      return user?.role || null;
    } catch (error) {
      return null;
    }
  }

  async isLandlord(): Promise<boolean> {
    const role = await this.getUserRole();
    return role === 'landlord';
  }

  async isTenant(): Promise<boolean> {
    const role = await this.getUserRole();
    return role === 'tenant';
  }

  async isAdmin(): Promise<boolean> {
    const role = await this.getUserRole();
    return role === 'admin';
  }

  // ============================================
  // PASSWORD MANAGEMENT
  // ============================================

  async resetPassword(email: string): Promise<{ success: boolean; error?: string }> {
    try {
      const { error } = await this.supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000'}/reset-password`,
      });
      
      if (error) throw error;
      console.log('✅ Password reset email sent to:', email);
      return { success: true };
    } catch (error: any) {
      console.error('❌ Reset password error:', error);
      return { success: false, error: error.message };
    }
  }

  async updatePassword(newPassword: string): Promise<{ success: boolean; error?: string }> {
    try {
      const { error } = await this.supabase.auth.updateUser({
        password: newPassword
      });
      
      if (error) throw error;
      console.log('✅ Password updated successfully');
      return { success: true };
    } catch (error: any) {
      console.error('❌ Update password error:', error);
      return { success: false, error: error.message };
    }
  }
}

// ============================================
// EXPORT SINGLETON INSTANCES
// ============================================

export const authService = new AuthService('browser');
export const authServerService = new AuthService('server');