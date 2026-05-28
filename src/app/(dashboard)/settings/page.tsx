/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect, useCallback } from "react";
import { supabaseClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";

// ─── Types ───────────────────────────────────────────────────────────────────
type UserRole = "tenant" | "landlord" | "admin" | "property_manager";
type Gender = "male" | "female" | "other" | "prefer_not_to_say";

interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  first_name: string;
  last_name: string;
  role: UserRole;
  phone_number: string;
  phone_country: string;
  whatsapp_number: string;
  whatsapp_country: string;
  avatar_url: string;
  date_of_birth: string;
  gender: Gender;
  emergency_contact_name: string;
  emergency_contact_phone: string;
  emergency_contact_phone_country: string;
  preferred_language: string;
  notification_preferences: {
    email: boolean;
    sms: boolean;
    push: boolean;
  };
  national_id: string;
  passport_number: string;
  kyc_verified: boolean;
  metadata: Record<string, any>;
}

interface NotificationPrefs {
  email: boolean;
  sms: boolean;
  push: boolean;
}

// ─── Constants ────────────────────────────────────────────────────────────────
const COUNTRIES = [
  { code: "RW", name: "Rwanda", dialCode: "+250" },
  { code: "KE", name: "Kenya", dialCode: "+254" },
  { code: "UG", name: "Uganda", dialCode: "+256" },
  { code: "TZ", name: "Tanzania", dialCode: "+255" },
  { code: "BI", name: "Burundi", dialCode: "+257" },
  { code: "SS", name: "South Sudan", dialCode: "+211" },
  { code: "ET", name: "Ethiopia", dialCode: "+251" },
  { code: "SO", name: "Somalia", dialCode: "+252" },
  { code: "CD", name: "DRC Congo", dialCode: "+243" },
];

const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "fr", name: "French" },
  { code: "rw", name: "Kinyarwanda" },
  { code: "sw", name: "Swahili" },
];

// ─── Helper Functions ─────────────────────────────────────────────────────────
const formatDateForInput = (dateString: string) => {
  if (!dateString) return "";
  return new Date(dateString).toISOString().split('T')[0];
};

const getInitials = (name: string) => {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
};

function getCountryCode(countryCode: string): string {
  const country = COUNTRIES.find(c => c.code === countryCode);
  return country?.dialCode || "+250";
}

// ─── Components ───────────────────────────────────────────────────────────────
function LoadingSpinner() {
  return (
    <div className="flex justify-center py-20">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500" />
    </div>
  );
}

function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="text-center py-20">
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 inline-block">
        <p className="text-red-600 mb-2">{message}</p>
        <button onClick={onRetry} className="text-indigo-600 hover:text-indigo-700 font-semibold">
          Try Again
        </button>
      </div>
    </div>
  );
}

// ─── Profile Section ─────────────────────────────────────────────────────────
function ProfileSection({ profile, onUpdate, loading }: { profile: UserProfile; onUpdate: (data: Partial<UserProfile>) => Promise<void>; loading: boolean }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    full_name: profile.full_name || "",
    first_name: profile.first_name || "",
    last_name: profile.last_name || "",
    phone_number: profile.phone_number || "",
    phone_country: profile.phone_country || "RW",
    whatsapp_number: profile.whatsapp_number || "",
    whatsapp_country: profile.whatsapp_country || "RW",
    date_of_birth: formatDateForInput(profile.date_of_birth),
    gender: profile.gender || "prefer_not_to_say",
    emergency_contact_name: profile.emergency_contact_name || "",
    emergency_contact_phone: profile.emergency_contact_phone || "",
    emergency_contact_phone_country: profile.emergency_contact_phone_country || "RW",
  });

  const handleSubmit = async () => {
    await onUpdate(formData);
    setIsEditing(false);
  };

  if (!isEditing) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-base font-bold text-gray-900">Profile Information</h2>
          <button onClick={() => setIsEditing(true)} className="text-sm text-indigo-600 hover:text-indigo-700 font-semibold">
            Edit Profile
          </button>
        </div>

        <div className="flex items-center gap-6 mb-6">
          <div className="h-20 w-20 rounded-full bg-purple-600 flex items-center justify-center text-white text-2xl font-bold">
            {getInitials(profile.full_name)}
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">{profile.full_name}</h3>
            <p className="text-sm text-gray-500">{profile.email}</p>
            <span className="inline-block text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full mt-1">
              {profile.role.replace('_', ' ').toUpperCase()}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <InfoRow label="First Name" value={profile.first_name} />
          <InfoRow label="Last Name" value={profile.last_name} />
          <InfoRow label="Phone Number" value={profile.phone_number ? `${getCountryCode(profile.phone_country)} ${profile.phone_number}` : "Not set"} />
          <InfoRow label="WhatsApp" value={profile.whatsapp_number ? `${getCountryCode(profile.whatsapp_country)} ${profile.whatsapp_number}` : "Not set"} />
          <InfoRow label="Date of Birth" value={profile.date_of_birth ? new Date(profile.date_of_birth).toLocaleDateString() : "Not set"} />
          <InfoRow label="Gender" value={profile.gender?.replace('_', ' ') || "Not set"} />
          <InfoRow label="Emergency Contact" value={profile.emergency_contact_name || "Not set"} />
          <InfoRow label="Emergency Phone" value={profile.emergency_contact_phone || "Not set"} />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
      <h2 className="text-base font-bold text-gray-900 mb-4">Edit Profile</h2>
      
      <div className="grid grid-cols-2 gap-4">
        <InputField
          label="First Name"
          value={formData.first_name}
          onChange={(v: any) => setFormData({ ...formData, first_name: v })}
          placeholder="Enter first name"
        />
        <InputField
          label="Last Name"
          value={formData.last_name}
          onChange={(v: any) => setFormData({ ...formData, last_name: v })}
          placeholder="Enter last name"
        />
        <InputField
          label="Full Name"
          value={formData.full_name}
          onChange={(v: any) => setFormData({ ...formData, full_name: v })}
          placeholder="Enter full name"
          required
        />
        
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Phone Number</label>
          <div className="flex gap-2">
            <select
              value={formData.phone_country}
              onChange={(e) => setFormData({ ...formData, phone_country: e.target.value })}
              className="w-24 border border-gray-300 rounded-lg px-2 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              {COUNTRIES.map(c => <option key={c.code} value={c.code}>{c.dialCode}</option>)}
            </select>
            <input
              value={formData.phone_number}
              onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })}
              placeholder="78X XXX XXX"
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">WhatsApp Number</label>
          <div className="flex gap-2">
            <select
              value={formData.whatsapp_country}
              onChange={(e) => setFormData({ ...formData, whatsapp_country: e.target.value })}
              className="w-24 border border-gray-300 rounded-lg px-2 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              {COUNTRIES.map(c => <option key={c.code} value={c.code}>{c.dialCode}</option>)}
            </select>
            <input
              value={formData.whatsapp_number}
              onChange={(e) => setFormData({ ...formData, whatsapp_number: e.target.value })}
              placeholder="78X XXX XXX"
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>
        </div>

        <InputField
          label="Date of Birth"
          value={formData.date_of_birth}
          onChange={(v: any) => setFormData({ ...formData, date_of_birth: v })}
          type="date"
        />

        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Gender</label>
          <select
            value={formData.gender}
            onChange={(e) => setFormData({ ...formData, gender: e.target.value as Gender })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
            <option value="prefer_not_to_say">Prefer not to say</option>
          </select>
        </div>

        <InputField
          label="Emergency Contact Name"
          value={formData.emergency_contact_name}
          onChange={(v: any) => setFormData({ ...formData, emergency_contact_name: v })}
          placeholder="Emergency contact name"
        />

        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Emergency Contact Phone</label>
          <div className="flex gap-2">
            <select
              value={formData.emergency_contact_phone_country}
              onChange={(e) => setFormData({ ...formData, emergency_contact_phone_country: e.target.value })}
              className="w-24 border border-gray-300 rounded-lg px-2 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              {COUNTRIES.map(c => <option key={c.code} value={c.code}>{c.dialCode}</option>)}
            </select>
            <input
              value={formData.emergency_contact_phone}
              onChange={(e) => setFormData({ ...formData, emergency_contact_phone: e.target.value })}
              placeholder="78X XXX XXX"
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>
        </div>
      </div>

      <div className="flex gap-3 mt-6">
        <button onClick={handleSubmit} disabled={loading} className="px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 disabled:opacity-50">
          {loading ? "Saving..." : "Save Changes"}
        </button>
        <button onClick={() => setIsEditing(false)} className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-semibold rounded-lg hover:bg-gray-50">
          Cancel
        </button>
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-gray-400 font-medium">{label}</p>
      <p className="text-sm font-semibold text-gray-800 mt-0.5">{value || "—"}</p>
    </div>
  );
}

function InputField({ label, value, onChange, placeholder, type = "text", required = false }: any) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-600 mb-1">{label}{required && " *"}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />
    </div>
  );
}

// ─── Notification Settings ────────────────────────────────────────────────────
function NotificationSettings({ preferences, onUpdate, loading }: { preferences: NotificationPrefs; onUpdate: (prefs: NotificationPrefs) => Promise<void>; loading: boolean }) {
  const [localPrefs, setLocalPrefs] = useState(preferences);

  const handleToggle = async (key: keyof NotificationPrefs) => {
    const updated = { ...localPrefs, [key]: !localPrefs[key] };
    setLocalPrefs(updated);
    await onUpdate(updated);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
      <h2 className="text-base font-bold text-gray-900 mb-4">Notification Preferences</h2>
      <div className="space-y-3">
        {[
          { key: "email", label: "Email Notifications", description: "Receive updates about your applications and property alerts" },
          { key: "sms", label: "SMS Notifications", description: "Get text messages for urgent updates" },
          { key: "push", label: "Push Notifications", description: "Receive real-time alerts on your device" },
        ].map(({ key, label, description }) => (
          <div key={key} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
            <div>
              <p className="text-sm font-semibold text-gray-800">{label}</p>
              <p className="text-xs text-gray-500">{description}</p>
            </div>
            <ToggleSwitch enabled={localPrefs[key as keyof NotificationPrefs]} onChange={() => handleToggle(key as keyof NotificationPrefs)} />
          </div>
        ))}
      </div>
    </div>
  );
}

function ToggleSwitch({ enabled, onChange }: { enabled: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${enabled ? "bg-indigo-600" : "bg-gray-300"}`}
    >
      <span className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${enabled ? "translate-x-6" : "translate-x-1"}`} />
    </button>
  );
}

// ─── Security Section ─────────────────────────────────────────────────────────
function SecuritySection() {
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const supabase = supabaseClient();

  const handleChangePassword = async () => {
    if (newPassword !== confirmPassword) {
      setMessage({ type: "error", text: "New passwords do not match" });
      return;
    }
    if (newPassword.length < 6) {
      setMessage({ type: "error", text: "Password must be at least 6 characters" });
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw error;
      setMessage({ type: "success", text: "Password updated successfully!" });
      setShowChangePassword(false);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error: any) {
      setMessage({ type: "error", text: error.message || "Failed to update password" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
      <h2 className="text-base font-bold text-gray-900 mb-4">Security</h2>
      
      <div className="mb-6">
        <p className="text-sm font-semibold text-gray-800">Password</p>
        <p className="text-xs text-gray-500 mb-3">Last changed: Recently</p>
        {!showChangePassword ? (
          <button onClick={() => setShowChangePassword(true)} className="text-sm text-indigo-600 hover:text-indigo-700 font-semibold">
            Change Password
          </button>
        ) : (
          <div className="space-y-3 mt-3">
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Current Password"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="New Password"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm New Password"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <div className="flex gap-2">
              <button onClick={handleChangePassword} disabled={loading} className="px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 disabled:opacity-50">
                {loading ? "Updating..." : "Update Password"}
              </button>
              <button onClick={() => setShowChangePassword(false)} className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-semibold rounded-lg hover:bg-gray-50">
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      {message && (
        <div className={`mt-3 p-3 rounded-lg ${message.type === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"} text-sm`}>
          {message.text}
        </div>
      )}

      <div className="border-t border-gray-100 pt-4">
        <p className="text-sm font-semibold text-gray-800">Two-Factor Authentication</p>
        <p className="text-xs text-gray-500 mb-3">Add an extra layer of security to your account</p>
        <button className="text-sm text-indigo-600 hover:text-indigo-700 font-semibold">Set up 2FA →</button>
      </div>
    </div>
  );
}

// ─── Preferences Section ──────────────────────────────────────────────────────
function PreferencesSection({ language, onLanguageChange, loading }: { language: string; onLanguageChange: (lang: string) => Promise<void>; loading: boolean }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
      <h2 className="text-base font-bold text-gray-900 mb-4">Preferences</h2>
      
      <div>
        <label className="block text-sm font-semibold text-gray-800 mb-2">Preferred Language</label>
        <select
          value={language}
          onChange={(e) => onLanguageChange(e.target.value)}
          className="w-full max-w-xs border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          {LANGUAGES.map(lang => (
            <option key={lang.code} value={lang.code}>{lang.name}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

// ─── Documents Section ────────────────────────────────────────────────────────
function DocumentsSection({ profile }: { profile: UserProfile }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
      <h2 className="text-base font-bold text-gray-900 mb-4">KYC & Documents</h2>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between py-3 border-b border-gray-100">
          <div>
            <p className="text-sm font-semibold text-gray-800">National ID</p>
            <p className="text-xs text-gray-500">Upload your national ID for verification</p>
          </div>
          <div className="flex items-center gap-3">
            {profile.national_id ? (
              <span className="text-xs text-green-600">✓ Uploaded</span>
            ) : (
              <button className="px-3 py-1.5 text-xs font-semibold text-indigo-600 border border-indigo-300 rounded-lg hover:bg-indigo-50">
                Upload
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between py-3 border-b border-gray-100">
          <div>
            <p className="text-sm font-semibold text-gray-800">Passport</p>
            <p className="text-xs text-gray-500">Upload your passport (optional)</p>
          </div>
          {profile.passport_number ? (
            <span className="text-xs text-green-600">✓ Uploaded</span>
          ) : (
            <button className="px-3 py-1.5 text-xs font-semibold text-indigo-600 border border-indigo-300 rounded-lg hover:bg-indigo-50">
              Upload
            </button>
          )}
        </div>

        <div className="flex items-center justify-between py-3">
          <div>
            <p className="text-sm font-semibold text-gray-800">KYC Status</p>
            <p className="text-xs text-gray-500">Verification status</p>
          </div>
          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${profile.kyc_verified ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"}`}>
            {profile.kyc_verified ? "Verified ✅" : "Pending Verification"}
          </span>
        </div>
      </div>
    </div>
  );
}

// ─── Danger Zone Section ──────────────────────────────────────────────────────
function DangerZone() {
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const supabase = supabaseClient();
  const router = useRouter();

  const handleDeleteAccount = async () => {
    setLoading(true);
    try {
      const { error } = await supabase.rpc('delete_user_account');
      if (error) throw error;
      await supabase.auth.signOut();
      router.push('/login');
    } catch (error) {
      console.error("Error deleting account:", error);
      alert("Failed to delete account. Please contact support.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-red-50 rounded-xl border border-red-200 p-6">
      <h2 className="text-base font-bold text-red-800 mb-2">Danger Zone</h2>
      <p className="text-sm text-red-600 mb-4">Permanently delete your account and all associated data</p>
      
      {!showConfirm ? (
        <button onClick={() => setShowConfirm(true)} className="px-4 py-2 bg-red-600 text-white text-sm font-semibold rounded-lg hover:bg-red-700">
          Delete Account
        </button>
      ) : (
        <div className="space-y-3">
          <p className="text-sm text-red-700 font-semibold">Are you absolutely sure? This action cannot be undone.</p>
          <div className="flex gap-3">
            <button onClick={handleDeleteAccount} disabled={loading} className="px-4 py-2 bg-red-600 text-white text-sm font-semibold rounded-lg hover:bg-red-700 disabled:opacity-50">
              {loading ? "Deleting..." : "Yes, Delete My Account"}
            </button>
            <button onClick={() => setShowConfirm(false)} className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-semibold rounded-lg hover:bg-gray-50">
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function SettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const supabase = supabaseClient();

  const fetchProfile = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) {
        router.push("/login");
        return;
      }

      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();

      if (profileError) throw profileError;

      if (!profileData) {
        // Create profile if it doesn't exist
        const { data: newProfile, error: insertError } = await supabase
          .from("profiles")
          .insert({
            id: user.id,
            email: user.email,
            full_name: user.user_metadata?.full_name || user.email?.split("@")[0],
            role: "tenant",
            notification_preferences: { email: true, sms: true, push: true },
            preferred_language: "en",
          })
          .select()
          .single();

        if (insertError) throw insertError;
        setProfile(newProfile);
      } else {
        setProfile(profileData);
      }
    } catch (error: any) {
      console.error("Error fetching profile:", error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }, [supabase, router]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!profile) return;
    
    setSaving(true);
    try {
      const { error } = await supabase
        .from("profiles")
        .update(updates)
        .eq("id", profile.id);

      if (error) throw error;
      
      setProfile({ ...profile, ...updates });
    } catch (error: any) {
      console.error("Error updating profile:", error);
      alert(error.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const updateNotifications = async (prefs: NotificationPrefs) => {
    await updateProfile({ notification_preferences: prefs });
  };

  const updateLanguage = async (lang: string) => {
    await updateProfile({ preferred_language: lang });
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorState message={error} onRetry={fetchProfile} />;
  if (!profile) return <ErrorState message="Profile not found" onRetry={fetchProfile} />;

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-500 mt-1">Manage your account preferences and profile information</p>
      </div>

      <ProfileSection profile={profile} onUpdate={updateProfile} loading={saving} />
      <NotificationSettings preferences={profile.notification_preferences as NotificationPrefs} onUpdate={updateNotifications} loading={saving} />
      <SecuritySection />
      <PreferencesSection language={profile.preferred_language || "en"} onLanguageChange={updateLanguage} loading={saving} />
      <DocumentsSection profile={profile} />
      <DangerZone />
    </div>
  );
}