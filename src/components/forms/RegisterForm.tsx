/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Role = "landlord" | "tenant" | null;

// ─── Country data ─────────────────────────────────────────────────────────────

type Country = { flag: string; name: string; code: string; maxDigits: number };

const EAST_AFRICA: Country[] = [
  { flag: "🇷🇼", name: "Rwanda",       code: "+250", maxDigits: 9 },
  { flag: "🇰🇪", name: "Kenya",        code: "+254", maxDigits: 9 },
  { flag: "🇺🇬", name: "Uganda",       code: "+256", maxDigits: 9 },
  { flag: "🇹🇿", name: "Tanzania",     code: "+255", maxDigits: 9 },
  { flag: "🇧🇮", name: "Burundi",      code: "+257", maxDigits: 8 },
  { flag: "🇨🇩", name: "DR Congo",     code: "+243", maxDigits: 9 },
  { flag: "🇸🇸", name: "South Sudan",  code: "+211", maxDigits: 9 },
  { flag: "🇪🇹", name: "Ethiopia",     code: "+251", maxDigits: 9 },
  { flag: "🇸🇴", name: "Somalia",      code: "+252", maxDigits: 9 },
  { flag: "🇩🇯", name: "Djibouti",     code: "+253", maxDigits: 8 },
];

const ALL_COUNTRIES: Country[] = [
  { flag: "🇿🇦", name: "South Africa",   code: "+27",  maxDigits: 9  },
  { flag: "🇳🇬", name: "Nigeria",         code: "+234", maxDigits: 10 },
  { flag: "🇬🇭", name: "Ghana",           code: "+233", maxDigits: 9  },
  { flag: "🇸🇳", name: "Senegal",         code: "+221", maxDigits: 9  },
  { flag: "🇨🇲", name: "Cameroon",        code: "+237", maxDigits: 9  },
  { flag: "🇨🇮", name: "Côte d'Ivoire",  code: "+225", maxDigits: 10 },
  { flag: "🇲🇦", name: "Morocco",         code: "+212", maxDigits: 9  },
  { flag: "🇪🇬", name: "Egypt",           code: "+20",  maxDigits: 10 },
  { flag: "🇺🇸", name: "United States",   code: "+1",   maxDigits: 10 },
  { flag: "🇬🇧", name: "United Kingdom",  code: "+44",  maxDigits: 10 },
  { flag: "🇫🇷", name: "France",          code: "+33",  maxDigits: 9  },
  { flag: "🇩🇪", name: "Germany",         code: "+49",  maxDigits: 11 },
  { flag: "🇨🇳", name: "China",           code: "+86",  maxDigits: 11 },
  { flag: "🇮🇳", name: "India",           code: "+91",  maxDigits: 10 },
  { flag: "🇧🇷", name: "Brazil",          code: "+55",  maxDigits: 11 },
  { flag: "🇦🇺", name: "Australia",       code: "+61",  maxDigits: 9  },
  { flag: "🇨🇦", name: "Canada",          code: "+1",   maxDigits: 10 },
  { flag: "🇦🇪", name: "UAE",             code: "+971", maxDigits: 9  },
  { flag: "🇸🇦", name: "Saudi Arabia",    code: "+966", maxDigits: 9  },
  { flag: "🇯🇵", name: "Japan",           code: "+81",  maxDigits: 11 },
];

const RWANDA = EAST_AFRICA[0];

// ─── Helper to convert country code to database format ──────────────────────
function getCountryCodeFromPrefix(prefix: string): 'RW' | 'KE' | 'UG' | 'TZ' | 'BI' | 'SS' | 'ET' | 'SO' | 'CD' {
  const mapping: Record<string, any> = {
    '+250': 'RW', '+254': 'KE', '+256': 'UG', '+255': 'TZ',
    '+257': 'BI', '+211': 'SS', '+251': 'ET', '+252': 'SO', '+243': 'CD'
  };
  return mapping[prefix] || 'RW';
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function EyeIcon({ open }: { open: boolean }) {
  return open ? (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
    </svg>
  ) : (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  );
}

function CountryOption({
  c,
  selected,
  onSelect,
}: {
  c: Country;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full flex items-center gap-2 px-3 py-2 text-sm transition-colors hover:bg-indigo-50 ${
        selected ? "text-indigo-600 font-medium" : "text-gray-700"
      }`}
    >
      <span>{c.flag}</span>
      <span className="flex-1 text-left">{c.name}</span>
      <span className={`text-xs ${selected ? "text-indigo-500" : "text-gray-400"}`}>{c.code}</span>
    </button>
  );
}

function CountryPhoneField({
  label,
  badge,
  country,
  onCountryChange,
  value,
  onChange,
}: {
  label: string;
  badge?: React.ReactNode;
  country: Country;
  onCountryChange: (c: Country) => void;
  value: string;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handler(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
        setSearch("");
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const query = search.toLowerCase().trim();
  const filtered = query
    ? [...EAST_AFRICA, ...ALL_COUNTRIES].filter(
        (c) => c.name.toLowerCase().includes(query) || c.code.includes(query)
      )
    : null;

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <label className="block text-sm font-medium text-gray-700">{label}</label>
        {badge}
      </div>
      <div ref={wrapperRef} className="relative">
        <div className="flex rounded-lg border border-gray-300 overflow-hidden focus-within:ring-2 focus-within:ring-indigo-400 focus-within:border-transparent">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex shrink-0 items-center gap-1.5 px-3 py-2.5 cursor-pointer"
            style={{ backgroundColor: "#1e2a4a" }}
          >
            <span aria-hidden="true">{country.flag}</span>
            <span className="text-sm font-medium text-white">{country.code}</span>
            <svg className="h-3 w-3 text-gray-300 ml-0.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          <input
            type="text"
            inputMode="numeric"
            placeholder="788 000 000"
            maxLength={country.maxDigits}
            value={value}
            onChange={(e) => onChange(e.target.value.replace(/\D/g, "").slice(0, country.maxDigits))}
            className="flex-1 px-3 py-2.5 text-sm text-black placeholder-gray-400 bg-white focus:outline-none"
          />
        </div>

        {open && (
          <div className="absolute left-0 top-full z-50 mt-1 w-72 rounded-lg bg-white shadow-lg border border-gray-200 overflow-hidden">
            <div className="p-2 border-b border-gray-100">
              <input
                autoFocus
                type="text"
                placeholder="Search country or code…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-2.5 py-1.5 text-sm text-black bg-white border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-indigo-400"
              />
            </div>

            <div className="overflow-y-auto max-h-48">
              {filtered ? (
                filtered.length === 0 ? (
                  <p className="px-3 py-3 text-sm text-gray-400 text-center">No countries found</p>
                ) : (
                  filtered.map((c) => (
                    <CountryOption
                      key={c.name}
                      c={c}
                      selected={country.name === c.name}
                      onSelect={() => {
                        onCountryChange(c);
                        onChange("");
                        setOpen(false);
                        setSearch("");
                      }}
                    />
                  ))
                )
              ) : (
                <>
                  <p className="px-3 pt-2 pb-1 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    East Africa
                  </p>
                  {EAST_AFRICA.map((c) => (
                    <CountryOption
                      key={c.name}
                      c={c}
                      selected={country.name === c.name}
                      onSelect={() => {
                        onCountryChange(c);
                        onChange("");
                        setOpen(false);
                        setSearch("");
                      }}
                    />
                  ))}
                  <div className="mx-3 my-0.5 border-t border-gray-100" />
                  <p className="px-3 pt-1.5 pb-1 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    All Countries
                  </p>
                  {ALL_COUNTRIES.map((c) => (
                    <CountryOption
                      key={c.name}
                      c={c}
                      selected={country.name === c.name}
                      onSelect={() => {
                        onCountryChange(c);
                        onChange("");
                        setOpen(false);
                        setSearch("");
                      }}
                    />
                  ))}
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function TextField({
  label,
  type = "text",
  placeholder,
  badge,
  value,
  onChange,
  required = false,
}: {
  label: string;
  type?: string;
  placeholder?: string;
  badge?: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <label className="block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-400 ml-0.5">*</span>}
        </label>
        {badge}
      </div>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
      />
    </div>
  );
}

// ─── Main RegisterForm Component (FULLY FINISHED) ─────────────────────────────

export default function RegisterForm() {
  const router = useRouter();
  const [role, setRole] = useState<Role>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneCountry, setPhoneCountry] = useState<Country>(RWANDA);
  const [whatsapp, setWhatsapp] = useState("");
  const [whatsappCountry, setWhatsappCountry] = useState<Country>(RWANDA);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    
    // Clear previous error
    setError("");
    
    // Client-side validation
    if (!role) {
      setError("Please select whether you're a landlord or tenant");
      return;
    }

    if (!firstName.trim()) {
      setError("First name is required");
      return;
    }

    if (!lastName.trim()) {
      setError("Last name is required");
      return;
    }

    if (!email.trim()) {
      setError("Email address is required");
      return;
    }

    if (!agreed) {
      setError("Please agree to the Terms of Service and Privacy Policy");
      return;
    }

    if (!password) {
      setError("Password is required");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    // Email format validation
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim().toLowerCase(),
          password,
          phone_number: phone || null,
          phone_country: phone ? getCountryCodeFromPrefix(phoneCountry.code) : null,
          whatsapp_number: whatsapp || null,
          whatsapp_country: whatsapp ? getCountryCodeFromPrefix(whatsappCountry.code) : null,
          role,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        const errorCode = data.code;
        const errorEmail = encodeURIComponent(email.trim().toLowerCase());
        
        switch (errorCode) {
          case 'EMAIL_TAKEN':
            router.push(`/auth/error?error=email-taken&email=${errorEmail}`);
            return;
          
          case 'WEAK_PASSWORD':
            router.push('/auth/error?error=weak-password');
            return;
          
          case 'VALIDATION_ERROR':
            setError(data.error || "Please check your input and try again.");
            setIsLoading(false);
            return;
          
          case 'PROFILE_CREATION_FAILED':
            router.push('/auth/error?error=profile-creation-failed');
            return;
          
          default:
            setError(data.error || "Registration failed. Please try again.");
            setIsLoading(false);
            return;
        }
      }

      // Registration successful
      router.push(`/login?registered=true&email=${encodeURIComponent(email.trim().toLowerCase())}`);
      
    } catch (err) {
      console.error("Registration error:", err);
      setError("Network error. Please check your connection and try again.");
      setIsLoading(false);
    } finally {
      // Only set loading false if not redirected
      // We don't set it false on redirect because component unmounts
    }
  }

  return (
    <div className="space-y-6">
      {/* Logo */}
      <div className="flex flex-col items-center gap-3 text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hauslink-logo.png" alt="Hauslink Logo" height={48} className="h-12 w-auto object-contain" />
        <h1 className="text-2xl font-bold text-gray-900">Create your HausLink account</h1>
      </div>

      {/* Role selector */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setRole("landlord")}
          className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 text-left transition-colors ${
            role === "landlord"
              ? "border-indigo-500 bg-indigo-50"
              : "border-gray-200 bg-white hover:border-gray-300"
          }`}
        >
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-lg ${
              role === "landlord" ? "bg-indigo-100 text-indigo-600" : "bg-gray-100 text-gray-500"
            }`}
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 9.75L12 3l9 6.75V21H3V9.75z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 21V12h6v9" />
            </svg>
          </span>
          <div>
            <p className={`text-sm font-semibold ${role === "landlord" ? "text-indigo-700" : "text-gray-800"}`}>
              I&apos;m a Landlord
            </p>
            <p className="text-xs text-gray-500 mt-0.5">List and manage your properties</p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setRole("tenant")}
          className={`flex flex-col items-center gap-2 rounded-xl border-2 p-4 text-left transition-colors ${
            role === "tenant"
              ? "border-indigo-500 bg-indigo-50"
              : "border-gray-200 bg-white hover:border-gray-300"
          }`}
        >
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-lg ${
              role === "tenant" ? "bg-indigo-100 text-indigo-600" : "bg-gray-100 text-gray-500"
            }`}
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
            </svg>
          </span>
          <div>
            <p className={`text-sm font-semibold ${role === "tenant" ? "text-indigo-700" : "text-gray-800"}`}>
              I&apos;m a Tenant
            </p>
            <p className="text-xs text-gray-500 mt-0.5">Find and rent your perfect home</p>
          </div>
        </button>
      </div>

      {/* Form */}
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-3">
          <TextField label="First Name" placeholder="Grace" value={firstName} onChange={setFirstName} required />
          <TextField label="Last Name" placeholder="Wanjiku" value={lastName} onChange={setLastName} required />
        </div>

        <TextField label="Email address" type="email" placeholder="you@example.com" value={email} onChange={setEmail} required />

        <CountryPhoneField
          label="Phone Number"
          country={phoneCountry}
          onCountryChange={setPhoneCountry}
          value={phone}
          onChange={setPhone}
        />

        <CountryPhoneField
          label="WhatsApp Number"
          country={whatsappCountry}
          onCountryChange={setWhatsappCountry}
          value={whatsapp}
          onChange={setWhatsapp}
          badge={
            <span className="flex items-center gap-1 text-xs font-medium" style={{ color: "#16a34a" }}>
              <svg className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.556 4.116 1.527 5.845L.057 23.535a.563.563 0 00.687.687l5.69-1.47A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.6a9.558 9.558 0 01-4.962-1.383l-.356-.212-3.69.952.977-3.578-.232-.368A9.541 9.541 0 012.4 12C2.4 6.698 6.698 2.4 12 2.4S21.6 6.698 21.6 12 17.302 21.6 12 21.6z" />
              </svg>
              WhatsApp
            </span>
          }
        />

        {/* Password */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password <span className="text-red-400 ml-0.5">*</span>
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Create a strong password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-3 pr-10 py-2.5 border border-gray-300 rounded-lg text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              <EyeIcon open={showPassword} />
            </button>
          </div>
        </div>

        {/* Confirm password */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Confirm Password <span className="text-red-400 ml-0.5">*</span>
          </label>
          <div className="relative">
            <input
              type={showConfirm ? "text" : "password"}
              placeholder="Repeat your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="w-full px-3 pr-10 py-2.5 border border-gray-300 rounded-lg text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
            />
            <button
              type="button"
              onClick={() => setShowConfirm((v) => !v)}
              className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600"
              aria-label={showConfirm ? "Hide password" : "Show password"}
            >
              <EyeIcon open={showConfirm} />
            </button>
          </div>
        </div>

        {/* Terms */}
        <label className="flex items-start gap-2.5 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-gray-300 accent-indigo-500 shrink-0"
          />
          <span className="text-sm text-gray-600">
            I agree to the{" "}
            <Link href="/terms" className="font-medium text-indigo-600 hover:text-indigo-500">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="font-medium text-indigo-600 hover:text-indigo-500">
              Privacy Policy
            </Link>
          </span>
        </label>

        {/* Error message */}
        {error && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-200">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-2.5 rounded-lg text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          disabled={!role || !agreed || isLoading || !firstName || !lastName || !email || !password || !confirmPassword}
        >
          {isLoading ? (
            <>
              <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Creating account…
            </>
          ) : (
            "Create Account"
          )}
        </button>

        {/* What happens next */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg px-4 py-3 space-y-2">
          <p className="text-xs font-semibold text-blue-800">After registering you will:</p>
          <div className="space-y-1.5 text-xs text-blue-700">
            <div className="flex items-center gap-2">
              <span className="text-green-500">✅</span>
              <span>Step 1: Verify your email</span>
            </div>
            <div className="flex items-center gap-2">
              <span>💳</span>
              <span>
                Step 2: Activate with payment{" "}
                <span className="font-semibold">
                  {role === "landlord"
                    ? "(RWF 10,000 once)"
                    : role === "tenant"
                    ? "(RWF 5,000/month)"
                    : "(RWF 5,000/mo or RWF 10,000 once)"}
                </span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span>🚀</span>
              <span>Step 3: Access the platform</span>
            </div>
          </div>
        </div>
      </form>

      {/* Footer link */}
      <p className="text-center text-sm text-gray-500">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-indigo-600 hover:text-indigo-500">
          Log in
        </Link>
      </p>
    </div>
  );
}