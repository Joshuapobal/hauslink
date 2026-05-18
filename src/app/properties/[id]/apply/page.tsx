"use client";

import { useState } from "react";
import Link from "next/link";

// ── Shared sub-components ────────────────────────────────────────────────────

function PhoneField({ label }: { label: string }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <div className="flex rounded-lg border border-gray-300 overflow-hidden focus-within:ring-2 focus-within:ring-indigo-400 focus-within:border-transparent">
        <div
          className="flex shrink-0 select-none items-center gap-1.5 px-3 py-2.5"
          style={{ backgroundColor: "#1e2a4a" }}
        >
          <span aria-hidden="true">🇷🇼</span>
          <span className="text-sm font-medium text-white">+250</span>
        </div>
        <input
          type="text"
          inputMode="numeric"
          placeholder="788 000 000"
          maxLength={9}
          className="flex-1 px-3 py-2.5 text-sm text-black placeholder-gray-400 bg-white focus:outline-none"
          onInput={(e) => {
            const el = e.currentTarget;
            el.value = el.value.replace(/\D/g, "").slice(0, 9);
          }}
        />
      </div>
    </div>
  );
}

function RwfInput({ placeholder }: { placeholder?: string }) {
  return (
    <div className="flex rounded-lg border border-gray-300 overflow-hidden focus-within:ring-2 focus-within:ring-indigo-400 focus-within:border-transparent">
      <div
        className="flex shrink-0 select-none items-center px-3 py-2.5 text-sm font-semibold text-white"
        style={{ backgroundColor: "#1e2a4a" }}
      >
        RWF
      </div>
      <input
        type="text"
        inputMode="numeric"
        placeholder={placeholder ?? "0"}
        className="flex-1 px-3 py-2.5 text-sm text-black placeholder-gray-400 bg-white focus:outline-none"
        onInput={(e) => {
          const el = e.currentTarget;
          el.value = el.value.replace(/\D/g, "");
        }}
      />
    </div>
  );
}

function TextField({
  label,
  placeholder,
  type = "text",
}: {
  label: string;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
      />
    </div>
  );
}

// ── Step indicator ───────────────────────────────────────────────────────────

const STEPS = ["Personal Info", "Employment & Income", "Documents Upload", "Review & Submit"];

function StepIndicator({ current }: { current: number }) {
  return (
    <div className="flex items-center justify-between w-full">
      {STEPS.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <div key={label} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center">
              <div
                className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                  done
                    ? "bg-green-500 text-white"
                    : active
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-200 text-gray-400"
                }`}
              >
                {done ? (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  i + 1
                )}
              </div>
              <span
                className={`mt-1.5 text-xs font-medium whitespace-nowrap ${
                  active ? "text-indigo-600" : done ? "text-green-600" : "text-gray-400"
                }`}
              >
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`flex-1 h-0.5 mx-2 mb-5 ${i < current ? "bg-green-400" : "bg-gray-200"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ── Property summary card ────────────────────────────────────────────────────

function PropertySummaryCard() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 flex gap-4 items-start">
      <div className="w-24 h-20 rounded-lg bg-gray-100 overflow-hidden shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/properties/property1.jpg"
          alt=""
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-gray-900">Modern 2BR Apartment</h2>
            <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
              <svg className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Kigali Heights, Kiyovu, Kigali
            </p>
          </div>
          <span className="inline-block text-xs bg-green-100 text-green-700 font-semibold px-2 py-0.5 rounded-full shrink-0">
            Available
          </span>
        </div>
        <div className="mt-2 flex flex-wrap gap-3 text-xs text-gray-600">
          <span className="flex items-center gap-1">
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            2 Beds · 1 Bath
          </span>
          <span className="flex items-center gap-1">
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
            RWF 450,000 / month
          </span>
        </div>
      </div>
    </div>
  );
}

// ── Steps ────────────────────────────────────────────────────────────────────

function Step1() {
  const [gender, setGender] = useState<"male" | "female" | "other" | null>(null);

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-base font-bold text-gray-900 mb-4">Personal Information</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="First Name" placeholder="e.g. Joshua" />
          <TextField label="Last Name" placeholder="e.g. Heri" />
        </div>
      </div>

      <TextField label="Email Address" placeholder="you@example.com" type="email" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <PhoneField label="Phone Number" />
        <PhoneField label="WhatsApp Number" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TextField label="Date of Birth" type="date" />
        <TextField label="National ID Number" placeholder="1 19XX XXXXXXXXX X XX" />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Nationality</label>
        <select className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-white">
          <option className="text-black" value="">Select nationality</option>
          <option className="text-black">Rwandan</option>
          <option className="text-black">Burundian</option>
          <option className="text-black">Congolese (DRC)</option>
          <option className="text-black">Kenyan</option>
          <option className="text-black">Tanzanian</option>
          <option className="text-black">Ugandan</option>
          <option className="text-black">Other</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
        <div className="flex gap-2">
          {(["male", "female", "other"] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGender(g)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors capitalize ${
                gender === g
                  ? "bg-indigo-600 border-indigo-600 text-white"
                  : "bg-white border-gray-300 text-gray-600 hover:border-indigo-400"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <hr className="border-gray-100" />

      <div>
        <h4 className="text-sm font-bold text-gray-800 mb-3">Current Living Situation</h4>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Current Address</label>
            <textarea
              rows={2}
              placeholder="Street, sector, district, Kigali"
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent resize-none"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Duration at Current Address</label>
              <select className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-white">
                <option className="text-black" value="">Select duration</option>
                <option className="text-black">Less than 6 months</option>
                <option className="text-black">6–12 months</option>
                <option className="text-black">1–2 years</option>
                <option className="text-black">2–5 years</option>
                <option className="text-black">5+ years</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Reason for Moving</label>
              <select className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent bg-white">
                <option className="text-black" value="">Select reason</option>
                <option className="text-black">Closer to work</option>
                <option className="text-black">Larger space needed</option>
                <option className="text-black">Lease ending</option>
                <option className="text-black">Cost reduction</option>
                <option className="text-black">Relocation</option>
                <option className="text-black">Other</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const EMPLOYMENT_TYPES = [
  {
    id: "employed",
    label: "Employed",
    description: "Full-time or part-time job",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: "self-employed",
    label: "Self-Employed",
    description: "Business owner / freelancer",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    id: "student",
    label: "Student",
    description: "University or college student",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path d="M12 14l9-5-9-5-9 5 9 5z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "other",
    label: "Other",
    description: "Retired, dependant, etc.",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
];

function Step2() {
  const [employment, setEmployment] = useState<string | null>(null);

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-base font-bold text-gray-900 mb-1">Employment & Income</h3>
        <p className="text-sm text-gray-500 mb-4">Select your current employment status.</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {EMPLOYMENT_TYPES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setEmployment(t.id)}
              className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 text-center transition-colors ${
                employment === t.id
                  ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                  : "border-gray-200 text-gray-600 hover:border-indigo-300"
              }`}
            >
              {t.icon}
              <span className="text-xs font-semibold">{t.label}</span>
              <span className="text-xs text-gray-400 leading-tight">{t.description}</span>
            </button>
          ))}
        </div>
      </div>

      {(employment === "employed" || employment === "self-employed") && (
        <div className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-4 space-y-4">
          <h4 className="text-sm font-bold text-gray-800">
            {employment === "employed" ? "Employer Details" : "Business Details"}
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField
              label={employment === "employed" ? "Employer / Company Name" : "Business Name"}
              placeholder={employment === "employed" ? "e.g. MTN Rwanda" : "e.g. Heri Enterprises"}
            />
            <TextField
              label={employment === "employed" ? "Job Title / Position" : "Business Type"}
              placeholder={employment === "employed" ? "e.g. Software Engineer" : "e.g. Retail, Consulting"}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField
              label={employment === "employed" ? "Duration of Employment" : "Years in Business"}
              placeholder="e.g. 2 years"
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Work Phone (Optional)</label>
              <PhoneField label="" />
            </div>
          </div>
        </div>
      )}

      {employment === "student" && (
        <div className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-4 space-y-4">
          <h4 className="text-sm font-bold text-gray-800">Institution Details</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField label="Institution Name" placeholder="e.g. University of Rwanda" />
            <TextField label="Course / Programme" placeholder="e.g. BSc Computer Science" />
          </div>
          <TextField label="Expected Graduation Year" placeholder="e.g. 2027" />
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Income</label>
          <RwfInput placeholder="e.g. 500000" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Other Monthly Income (Optional)</label>
          <RwfInput placeholder="e.g. 100000" />
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-xl bg-amber-50 border border-amber-200 p-3 text-sm text-amber-800">
        <svg className="h-4 w-4 mt-0.5 shrink-0 text-amber-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>Landlords typically require monthly income to be at least 3× the monthly rent. Income proof documents will be requested in the next step.</span>
      </div>

      <hr className="border-gray-100" />

      <div>
        <h4 className="text-sm font-bold text-gray-800 mb-3">Emergency Contact</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Full Name" placeholder="e.g. Marie Uwase" />
          <TextField label="Relationship" placeholder="e.g. Spouse, Parent, Sibling" />
        </div>
        <div className="mt-4">
          <PhoneField label="Phone Number" />
        </div>
      </div>
    </div>
  );
}

const UPLOAD_SECTIONS = [
  {
    id: "id",
    title: "National ID / Passport",
    description: "Front and back of your national ID card, or the photo page of your passport.",
    required: true,
  },
  {
    id: "income",
    title: "Proof of Income",
    description: "Last 3 months' payslips, bank statements, or business revenue records.",
    required: true,
  },
  {
    id: "reference",
    title: "Reference Letter",
    description: "A letter from a previous landlord or employer confirming your reliability.",
    required: false,
  },
  {
    id: "other",
    title: "Additional Documents",
    description: "Any other supporting documents (work contract, student enrolment letter, etc.).",
    required: false,
  },
];

function UploadBox({ title, description, required }: { title: string; description: string; required: boolean }) {
  const [file, setFile] = useState<string | null>(null);

  return (
    <div className={`rounded-xl border-2 border-dashed p-4 ${file ? "border-green-400 bg-green-50" : "border-gray-300 hover:border-indigo-400 bg-gray-50"} transition-colors`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-semibold text-gray-900">{title}</span>
            {required ? (
              <span className="text-xs bg-red-100 text-red-600 px-1.5 py-0.5 rounded font-medium">Required</span>
            ) : (
              <span className="text-xs bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded font-medium">Optional</span>
            )}
          </div>
          <p className="text-xs text-gray-500">{description}</p>
        </div>
        {file ? (
          <div className="flex items-center gap-1.5 text-green-600 shrink-0">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-xs font-medium">Uploaded</span>
          </div>
        ) : null}
      </div>
      <label className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-600 hover:border-indigo-400 hover:text-indigo-600 transition-colors w-full sm:w-auto">
        <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
        </svg>
        {file ? "Replace File" : "Choose File"}
        <input
          type="file"
          className="hidden"
          onChange={(e) => setFile(e.target.files?.[0]?.name ?? null)}
        />
      </label>
      {file && (
        <p className="mt-1.5 text-xs text-gray-500 truncate">{file}</p>
      )}
    </div>
  );
}

function Step3() {
  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-base font-bold text-gray-900 mb-1">Documents Upload</h3>
        <p className="text-sm text-gray-500 mb-4">Upload clear, legible copies. PDFs and images (JPG/PNG) accepted. Max 5 MB per file.</p>
        <div className="space-y-3">
          {UPLOAD_SECTIONS.map((s) => (
            <UploadBox key={s.id} title={s.title} description={s.description} required={s.required} />
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-4">
        <h4 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-2">
          <svg className="h-4 w-4 text-indigo-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          Document Checklist
        </h4>
        <ul className="space-y-2">
          {[
            { label: "National ID or Passport", done: true },
            { label: "Proof of income (payslips or bank statements)", done: false },
            { label: "Reference letter", done: false },
            { label: "Additional supporting documents", done: false },
          ].map((item) => (
            <li key={item.label} className="flex items-center gap-2 text-sm">
              {item.done ? (
                <svg className="h-4 w-4 text-green-500 shrink-0" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="h-4 w-4 text-gray-300 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
              <span className={item.done ? "text-gray-700" : "text-gray-400"}>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Step4({
  declaration1,
  setDeclaration1,
  declaration2,
  setDeclaration2,
  onSubmit,
}: {
  declaration1: boolean;
  setDeclaration1: (v: boolean) => void;
  declaration2: boolean;
  setDeclaration2: (v: boolean) => void;
  onSubmit: () => void;
}) {
  const [notes, setNotes] = useState("");
  const maxNotes = 300;

  return (
    <div className="space-y-5">
      <h3 className="text-base font-bold text-gray-900">Review & Submit</h3>

      {/* Property summary */}
      <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
        <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Property</h4>
        <p className="text-sm font-semibold text-gray-900">Modern 2BR Apartment</p>
        <p className="text-xs text-gray-500 mt-0.5">Kigali Heights, Kiyovu, Kigali · RWF 450,000 / month</p>
      </div>

      {/* Applicant summary */}
      <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
        <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Applicant Details</h4>
        <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
          {[
            ["Full Name", "Joshua Heri"],
            ["Email", "joshuaheri@email.com"],
            ["Phone", "+250 788 000 000"],
            ["National ID", "1 19XX XXX XXXX X XX"],
            ["Nationality", "Rwandan"],
            ["Employment", "Employed"],
            ["Monthly Income", "RWF 500,000"],
            ["Emergency Contact", "Marie Uwase · +250 788 111 111"],
          ].map(([k, v]) => (
            <div key={k}>
              <span className="text-gray-500">{k}</span>
              <p className="font-medium text-gray-900 truncate">{v}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Move-in preferences */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 space-y-3">
        <h4 className="text-sm font-bold text-gray-800">Move-in Preferences</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField label="Preferred Move-in Date" type="date" />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Lease Duration Preference</label>
            <select className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white">
              <option className="text-black">6 months</option>
              <option className="text-black">12 months</option>
              <option className="text-black">24 months</option>
              <option className="text-black">Open-ended</option>
            </select>
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-sm font-medium text-gray-700">Additional Notes (Optional)</label>
            <span className="text-xs text-gray-400">{notes.length}/{maxNotes}</span>
          </div>
          <textarea
            rows={3}
            maxLength={maxNotes}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Any special requirements or notes for the landlord…"
            className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent resize-none"
          />
        </div>
      </div>

      {/* Declaration */}
      <div className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-4 space-y-3">
        <h4 className="text-sm font-bold text-gray-800">Declaration</h4>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={declaration1}
            onChange={(e) => setDeclaration1(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-indigo-500 shrink-0"
          />
          <span className="text-sm text-gray-700">
            I confirm that all information provided in this application is true, accurate, and complete to the best of my knowledge. I understand that providing false information may result in the rejection of my application or termination of any lease agreement.
          </span>
        </label>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={declaration2}
            onChange={(e) => setDeclaration2(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-indigo-500 shrink-0"
          />
          <span className="text-sm text-gray-700">
            I consent to HausLink and the property owner processing my personal data as part of this rental application, in accordance with HausLink&apos;s Privacy Policy.
          </span>
        </label>
      </div>

      <button
        type="button"
        onClick={onSubmit}
        disabled={!declaration1 || !declaration2}
        className="w-full py-3 rounded-xl text-sm font-bold text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        style={{ backgroundColor: declaration1 && declaration2 ? "#4f46e5" : undefined, background: !(declaration1 && declaration2) ? "#9ca3af" : undefined }}
      >
        Submit Application
      </button>
    </div>
  );
}

// ── Success screen ───────────────────────────────────────────────────────────

function SuccessScreen() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
        <svg className="h-8 w-8 text-green-500" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Application Submitted!</h2>
      <p className="text-gray-500 text-sm max-w-sm mb-6">
        Your rental application for <span className="font-semibold text-gray-800">Modern 2BR Apartment, Kiyovu</span> has been received. The landlord will review it and respond within 2–3 business days.
      </p>
      <div className="rounded-xl border border-gray-200 bg-gray-50 px-6 py-4 text-sm text-gray-700 mb-6 w-full max-w-sm">
        <div className="flex justify-between mb-2">
          <span className="text-gray-500">Reference No.</span>
          <span className="font-mono font-semibold text-indigo-600">HL-2026-00847</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Submitted</span>
          <span className="font-medium">14 May 2026</span>
        </div>
      </div>
      <div className="flex gap-3">
        <Link
          href="/tenant/applications"
          className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
        >
          View My Applications
        </Link>
        <Link
          href="/properties"
          className="px-5 py-2.5 rounded-lg text-sm font-semibold border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Browse More Properties
        </Link>
      </div>
    </div>
  );
}

// ── Side panel ───────────────────────────────────────────────────────────────

function SidePanel({ step }: { step: number }) {
  const checklist = [
    { label: "Personal Information", done: step > 0 },
    { label: "Employment & Income", done: step > 1 },
    { label: "Documents Uploaded", done: step > 2 },
    { label: "Review & Submit", done: step > 3 },
  ];

  return (
    <div className="w-[300px] shrink-0">
      <div className="sticky top-6 space-y-4">
        {/* Checklist */}
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
            <svg className="h-4 w-4 text-indigo-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 3h6m-6 4h6m-6 4h4" />
            </svg>
            Application Checklist
          </h3>
          <ul className="space-y-2.5">
            {checklist.map((item, i) => (
              <li key={item.label} className="flex items-center gap-2.5 text-sm">
                <div
                  className={`h-5 w-5 rounded-full flex items-center justify-center shrink-0 ${
                    item.done ? "bg-green-500" : i === step ? "bg-indigo-600" : "bg-gray-200"
                  }`}
                >
                  {item.done ? (
                    <svg className="h-3 w-3 text-white" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <span className={`text-xs font-bold ${i === step ? "text-white" : "text-gray-400"}`}>{i + 1}</span>
                  )}
                </div>
                <span className={item.done ? "text-green-700 font-medium" : i === step ? "text-indigo-700 font-medium" : "text-gray-400"}>
                  {item.label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tips */}
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <h3 className="text-sm font-bold text-amber-800 mb-2 flex items-center gap-2">
            <svg className="h-4 w-4 text-amber-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            Tips for Success
          </h3>
          <ul className="space-y-1.5 text-xs text-amber-800">
            <li className="flex items-start gap-1.5">
              <span className="mt-0.5 shrink-0 text-amber-500">•</span>
              Complete all required fields accurately.
            </li>
            <li className="flex items-start gap-1.5">
              <span className="mt-0.5 shrink-0 text-amber-500">•</span>
              Upload clear, legible document scans.
            </li>
            <li className="flex items-start gap-1.5">
              <span className="mt-0.5 shrink-0 text-amber-500">•</span>
              Show income at least 3× the monthly rent.
            </li>
            <li className="flex items-start gap-1.5">
              <span className="mt-0.5 shrink-0 text-amber-500">•</span>
              A reference letter greatly improves approval odds.
            </li>
            <li className="flex items-start gap-1.5">
              <span className="mt-0.5 shrink-0 text-amber-500">•</span>
              Double-check details before submitting.
            </li>
          </ul>
        </div>

        {/* Support */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 text-sm text-center">
          <p className="text-gray-500 mb-2">Need help with your application?</p>
          <Link
            href="/tenant/messages"
            className="inline-flex items-center gap-1.5 text-indigo-600 font-semibold hover:underline text-sm"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function ApplyPage() {
  const [step, setStep] = useState(0);
  const [declaration1, setDeclaration1] = useState(false);
  const [declaration2, setDeclaration2] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit() {
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f8fafc" }}>
      {/* Topbar */}
      <header className="sticky top-0 z-30 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/properties" className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 transition-colors">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Back to listings
            </Link>
            <span className="text-gray-300">|</span>
            <span className="text-sm font-semibold text-gray-900">Rental Application</span>
          </div>
          <div className="flex items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/hauslink-logo.png" alt="" className="h-7 w-auto object-contain" />
            <span className="text-sm font-bold text-gray-900">HausLink</span>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {submitted ? (
          <SuccessScreen />
        ) : (
          <div className="flex gap-8 items-start">
            {/* Left: form area */}
            <div className="flex-1 min-w-0 space-y-6">
              {/* Property card */}
              <PropertySummaryCard />

              {/* Step indicator */}
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <StepIndicator current={step} />
              </div>

              {/* Step content */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                {step === 0 && <Step1 />}
                {step === 1 && <Step2 />}
                {step === 2 && <Step3 />}
                {step === 3 && (
                  <Step4
                    declaration1={declaration1}
                    setDeclaration1={setDeclaration1}
                    declaration2={declaration2}
                    setDeclaration2={setDeclaration2}
                    onSubmit={handleSubmit}
                  />
                )}
              </div>

              {/* Bottom navigation */}
              {step < 3 && (
                <div className="bg-white rounded-xl border border-gray-200 px-6 py-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.max(0, s - 1))}
                    disabled={step === 0}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                    Back
                  </button>
                  <span className="text-sm text-gray-400 font-medium">Step {step + 1} of {STEPS.length}</span>
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
                    className="flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold text-white transition-colors"
                    style={{ backgroundColor: "#4f46e5" }}
                  >
                    Save & Continue
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              )}
            </div>

            {/* Right: sticky side panel */}
            <SidePanel step={step} />
          </div>
        )}
      </div>
    </div>
  );
}

