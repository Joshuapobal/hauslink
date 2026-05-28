/* eslint-disable @typescript-eslint/no-explicit-any */
import { createClient } from "@supabase/supabase-js";

// ============================================
// TYPES AND INTERFACES
// ============================================

export interface RegisterData {
  // REQUIRED FIELDS
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: "landlord" | "tenant" | "admin" | "property_manager";

  // OPTIONAL FIELDS
  phone_number?: string | null;
  phone_country?:
    | "RW"
    | "KE"
    | "UG"
    | "TZ"
    | "BI"
    | "SS"
    | "ET"
    | "SO"
    | "CD"
    | null;
  whatsapp_number?: string | null;
  whatsapp_country?:
    | "RW"
    | "KE"
    | "UG"
    | "TZ"
    | "BI"
    | "SS"
    | "ET"
    | "SO"
    | "CD"
    | null;
  full_name?: string | null;
  national_id?: string | null;
  passport_number?: string | null;
  kyc_document_url?: string | null;
  kyc_document_type?:
    | "national_id"
    | "passport"
    | "drivers_license"
    | "other"
    | null;
  date_of_birth?: string | null;
  gender?: "male" | "female" | "other" | "prefer_not_to_say" | null;
  emergency_contact_name?: string | null;
  emergency_contact_phone?: string | null;
  emergency_contact_country?:
    | "RW"
    | "KE"
    | "UG"
    | "TZ"
    | "BI"
    | "SS"
    | "ET"
    | "SO"
    | "CD"
    | null;
  preferred_language?: "en" | "fr" | "sw" | "rw" | null;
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
  | "EMAIL_TAKEN"
  | "WEAK_PASSWORD"
  | "INVALID_CREDENTIALS"
  | "ACCOUNT_LOCKED"
  | "TOO_MANY_REQUESTS"
  | "NETWORK_ERROR"
  | "VALIDATION_ERROR"
  | "UNKNOWN_ERROR"
  | "EMAIL_NOT_FOUND"
  | "INVALID_PASSWORD"
  | "USER_NOT_FOUND";

// ============================================
// SUPABASE CONFIGURATION
// ============================================

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

// ============================================
// AUTH SERVICE CLASS
// ============================================

export class AuthService {
  private supabase: any;
  private adminSupabase: any;

  constructor(clientType: "browser" | "server" | "admin" = "browser") {
    this.supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    
    if (SUPABASE_SERVICE_ROLE_KEY) {
      this.adminSupabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
    }
    
    console.log("✅ AuthService initialized");
  }

  // ============================================
  // VALIDATION METHODS
  // ============================================

  private validateEmail(email: string): boolean {
    const emailRegex =
      /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
    return emailRegex.test(email);
  }

  private validatePassword(password: string): {
    isValid: boolean;
    errors: string[];
  } {
    const errors: string[] = [];

    if (password.length < 6) {
      errors.push("Password must be at least 6 characters");
    }
    if (!/[A-Z]/.test(password)) {
      errors.push("Password must contain at least one uppercase letter");
    }
    if (!/[0-9]/.test(password)) {
      errors.push("Password must contain at least one number");
    }
    if (!/[!@#$%^&*]/.test(password)) {
      errors.push(
        "Password must contain at least one special character (!@#$%^&*)",
      );
    }

    return { isValid: errors.length === 0, errors };
  }

  private validateRegisterData(data: RegisterData): {
    isValid: boolean;
    errors: string[];
  } {
    const errors: string[] = [];

    if (!data.email) errors.push("Email is required");
    if (!data.password) errors.push("Password is required");
    if (!data.firstName) errors.push("First name is required");
    if (!data.lastName) errors.push("Last name is required");
    if (!data.role) errors.push("Role is required");

    if (data.email && !this.validateEmail(data.email)) {
      errors.push("Please enter a valid email address");
    }

    if (data.password) {
      const passwordValidation = this.validatePassword(data.password);
      if (!passwordValidation.isValid) {
        errors.push(...passwordValidation.errors);
      }
    }

    if (
      data.role &&
      !["landlord", "tenant", "admin", "property_manager"].includes(data.role)
    ) {
      errors.push("Invalid role selected");
    }

    if (data.phone_number && !/^[0-9]{8,12}$/.test(data.phone_number)) {
      errors.push("Phone number must be 8-12 digits");
    }

    if (data.date_of_birth) {
      const dob = new Date(data.date_of_birth);
      const age = Math.floor(
        (Date.now() - dob.getTime()) / (365.25 * 24 * 60 * 60 * 1000),
      );
      if (isNaN(dob.getTime())) {
        errors.push("Invalid date of birth format");
      } else if (age < 18) {
        errors.push("You must be at least 18 years old to register");
      } else if (age > 120) {
        errors.push("Please enter a valid date of birth");
      }
    }

    return { isValid: errors.length === 0, errors };
  }

  // ============================================
  // AUTHENTICATION METHODS
  // ============================================

  async register(data: RegisterData): Promise<AuthResponse> {
    try {
      console.log("📝 Starting registration for:", data.email);

      const validation = this.validateRegisterData(data);
      if (!validation.isValid) {
        return {
          success: false,
          error: validation.errors[0],
          errorCode: "VALIDATION_ERROR",
        };
      }

      const normalizedEmail = data.email.toLowerCase().trim();
      const fullName = `${data.firstName.trim()} ${data.lastName.trim()}`;

      // Prepare user metadata for the database trigger
      const userMetadata: Record<string, any> = {
        first_name: data.firstName.trim(),
        last_name: data.lastName.trim(),
        full_name: fullName,
        role: data.role,
      };

      // Add optional fields to metadata
      if (data.phone_number) userMetadata.phone_number = data.phone_number;
      if (data.phone_country) userMetadata.phone_country = data.phone_country;
      if (data.whatsapp_number) userMetadata.whatsapp_number = data.whatsapp_number;
      if (data.whatsapp_country) userMetadata.whatsapp_country = data.whatsapp_country;
      if (data.date_of_birth) userMetadata.date_of_birth = data.date_of_birth;
      if (data.gender) userMetadata.gender = data.gender;
      if (data.preferred_language) userMetadata.preferred_language = data.preferred_language;

      console.log("📦 User metadata (will be used by database trigger):", userMetadata);

      // Create auth user - profile will be automatically created by database trigger
      const { data: authData, error: signUpError } =
        await this.supabase.auth.signUp({
          email: normalizedEmail,
          password: data.password,
          options: {
            data: userMetadata,
            emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/login?verified=true`,
          },
        });

      if (signUpError) {
        console.error("❌ Signup error:", signUpError);

        if (signUpError.message?.includes("User already registered")) {
          return {
            success: false,
            error: "An account with this email already exists. Please log in instead.",
            errorCode: "EMAIL_TAKEN",
          };
        }

        if (signUpError.message?.includes("password")) {
          return {
            success: false,
            error: "Password is too weak. Please use at least 6 characters with letters, numbers, and special characters.",
            errorCode: "WEAK_PASSWORD",
          };
        }

        throw signUpError;
      }

      if (!authData.user) {
        return {
          success: false,
          error: "Failed to create user account",
          errorCode: "UNKNOWN_ERROR",
        };
      }

      console.log("✅ Auth user created:", authData.user.id);
      console.log("ℹ️ Profile will be created automatically by database trigger");
      console.log("📧 Confirmation email sent to:", normalizedEmail);

      return {
        success: true,
        user: authData.user,
        session: authData.session,
      };
    } catch (error: any) {
      console.error("❌ Registration error:", error);
      return {
        success: false,
        error: error.message || "Registration failed. Please try again.",
        errorCode: "UNKNOWN_ERROR",
      };
    }
  }

  async registerAdmin(data: RegisterData): Promise<AuthResponse> {
    try {
      if (!this.adminSupabase) {
        return {
          success: false,
          error: "Admin client not configured. SERVICE_ROLE_KEY is required.",
          errorCode: "UNKNOWN_ERROR",
        };
      }

      console.log("📝 Admin registration for:", data.email);

      const { data: userData, error } = await this.adminSupabase.auth.admin.createUser(
        {
          email: data.email,
          password: data.password,
          email_confirm: true,
          user_metadata: {
            first_name: data.firstName,
            last_name: data.lastName,
            full_name: `${data.firstName} ${data.lastName}`,
            role: data.role,
          },
        },
      );

      if (error) throw error;

      if (!userData.user) {
        return {
          success: false,
          error: "Failed to create admin user",
          errorCode: "UNKNOWN_ERROR",
        };
      }

      console.log("✅ Admin auth user created:", userData.user.id);
      console.log("ℹ️ Profile will be created automatically by database trigger");

      return {
        success: true,
        user: userData.user,
        session: null,
      };
    } catch (error: any) {
      console.error("❌ Admin registration error:", error);
      return {
        success: false,
        error: error.message,
        errorCode: "UNKNOWN_ERROR",
      };
    }
  }

  async login(email: string, password: string): Promise<AuthResponse> {
    try {
      console.log("🔐 Login attempt for:", email);

      if (!email || !password) {
        return {
          success: false,
          error: "Email and password are required",
          errorCode: "VALIDATION_ERROR",
        };
      }

      if (!this.validateEmail(email)) {
        return {
          success: false,
          error: "Please enter a valid email address",
          errorCode: "VALIDATION_ERROR",
        };
      }

      const normalizedEmail = email.toLowerCase().trim();

      const { data, error } = await this.supabase.auth.signInWithPassword({
        email: normalizedEmail,
        password: password,
      });

      if (error) {
        if (error.message?.includes("Invalid login credentials")) {
          return {
            success: false,
            error: "Invalid email or password. Please try again.",
            errorCode: "INVALID_CREDENTIALS",
          };
        }
        throw error;
      }

      console.log("✅ Login successful for:", data.user?.email);

      return {
        success: true,
        user: data.user,
        session: data.session,
      };
    } catch (error: any) {
      console.error("❌ Login error:", error);
      return {
        success: false,
        error: error.message || "Login failed. Please try again.",
        errorCode: "UNKNOWN_ERROR",
      };
    }
  }

  async logout(): Promise<{ success: boolean; error?: string }> {
    try {
      await this.supabase.auth.signOut();
      console.log("✅ Logout successful");
      return { success: true };
    } catch (error: any) {
      console.error("❌ Logout error:", error);
      return {
        success: false,
        error: error.message || "Logout failed",
      };
    }
  }

  // ============================================
  // USER PROFILE METHODS (FIXED 406 ERROR)
  // ============================================

  async getCurrentUser() {
    try {
      const {
        data: { user },
      } = await this.supabase.auth.getUser();
      if (!user) return null;

      // FIX: Use maybeSingle() instead of single() to avoid 406 error
      const { data: profile, error: profileError } = await this.supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();

      // Build base user object from auth user metadata
      const userData: any = {
        id: user.id,
        email: user.email,
        firstName: user.user_metadata?.first_name || "",
        lastName: user.user_metadata?.last_name || "",
        fullName: user.user_metadata?.full_name || user.email,
        role: user.user_metadata?.role || "tenant",
        avatarUrl: user.user_metadata?.avatar_url,
        emailConfirmed: user.email_confirmed_at !== null,
        kycVerified: false,
        profile: null,
      };

      // If profile exists, merge profile data (overrides auth metadata)
      if (profile && !profileError) {
        userData.firstName = profile.first_name || userData.firstName;
        userData.lastName = profile.last_name || userData.lastName;
        userData.fullName = profile.full_name || userData.fullName;
        userData.role = profile.role || userData.role;
        userData.phoneNumber = profile.phone_number;
        userData.phoneCountry = profile.phone_country;
        userData.whatsappNumber = profile.whatsapp_number;
        userData.whatsappCountry = profile.whatsapp_country;
        userData.avatarUrl = profile.avatar_url || userData.avatarUrl;
        userData.kycVerified = profile.kyc_verified || false;
        userData.dateOfBirth = profile.date_of_birth;
        userData.gender = profile.gender;
        userData.preferredLanguage = profile.preferred_language;
        userData.profile = profile;
      } else if (profileError) {
        // Log but don't throw - profile might be created by trigger soon
        console.log("Profile not found yet for user:", user.id);
      }

      return userData;
    } catch (error) {
      console.error("❌ Get current user error:", error);
      return null;
    }
  }

  async getUserProfile(userId: string) {
    try {
      // FIX: Use maybeSingle() instead of single() to avoid 406 error
      const { data, error } = await this.supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .maybeSingle();

      if (error) {
        console.error("Profile fetch error:", error);
        return null;
      }
      
      return data;
    } catch (error) {
      console.error("❌ Get user profile error:", error);
      return null;
    }
  }

  async updateProfile(userId: string, updates: any) {
    try {
      const { data, error } = await this.supabase
        .from("profiles")
        .update(updates)
        .eq("id", userId)
        .select()
        .single();

      if (error) throw error;
      console.log("✅ Profile updated for:", userId);
      return { success: true, data };
    } catch (error: any) {
      console.error("❌ Update profile error:", error);
      return { success: false, error: error.message };
    }
  }

  // ============================================
  // HELPER METHODS
  // ============================================

  async isAuthenticated(): Promise<boolean> {
    try {
      const {
        data: { session },
      } = await this.supabase.auth.getSession();
      return !!session;
    } catch (error) {
      return false;
    }
  }

  async getUserRole(): Promise<"landlord" | "tenant" | "admin" | null> {
    try {
      const user = await this.getCurrentUser();
      return user?.role || null;
    } catch (error) {
      return null;
    }
  }

  async isLandlord(): Promise<boolean> {
    const role = await this.getUserRole();
    return role === "landlord";
  }

  async isTenant(): Promise<boolean> {
    const role = await this.getUserRole();
    return role === "tenant";
  }

  async isAdmin(): Promise<boolean> {
    const role = await this.getUserRole();
    return role === "admin";
  }

  // ============================================
  // PASSWORD MANAGEMENT
  // ============================================

  async resetPassword(
    email: string,
  ): Promise<{ success: boolean; error?: string }> {
    try {
      const { error } = await this.supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${typeof window !== "undefined" ? window.location.origin : "http://localhost:3000"}/reset-password`,
      });

      if (error) throw error;
      console.log("✅ Password reset email sent to:", email);
      return { success: true };
    } catch (error: any) {
      console.error("❌ Reset password error:", error);
      return { success: false, error: error.message };
    }
  }

  async updatePassword(
    newPassword: string,
  ): Promise<{ success: boolean; error?: string }> {
    try {
      const { error } = await this.supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) throw error;
      console.log("✅ Password updated successfully");
      return { success: true };
    } catch (error: any) {
      console.error("❌ Update password error:", error);
      return { success: false, error: error.message };
    }
  }
}

// ============================================
// EXPORT SINGLETON INSTANCES
// ============================================

export const authService = new AuthService("browser");
export const authServerService = new AuthService("server");