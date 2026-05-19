"use client";

import Link from "next/link";
import { useState, useRef } from "react";

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hauslink-logo.png"
            alt=""
            width={48}
            height={48}
            className="object-contain"
          />
          <div className="leading-tight">
            <p className="text-lg font-bold text-gray-900 leading-none">HausLink</p>
            <p className="text-[10px] font-medium text-gray-400 tracking-wider uppercase leading-none mt-0.5">
              Connect. Rent. Manage. All-in-One.
            </p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          <a
            href="/#features"
            className="text-sm text-gray-600 hover:text-indigo-600 transition-colors font-medium"
          >
            Features
          </a>
          <a
            href="/#testimonials"
            className="text-sm text-gray-600 hover:text-indigo-600 transition-colors font-medium"
          >
            Testimonials
          </a>
          <Link
            href="/pricing"
            className="text-sm text-gray-600 hover:text-indigo-600 transition-colors font-medium"
          >
            Pricing
          </Link>
          <a
            href="/#faq"
            className="text-sm text-gray-600 hover:text-indigo-600 transition-colors font-medium"
          >
            FAQ
          </a>
          <Link
            href="/about"
            className="text-sm text-gray-600 hover:text-indigo-600 transition-colors font-medium"
          >
            About
          </Link>
          <Link href="/contact" className="text-sm text-indigo-600 font-semibold">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/login"
            className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors"
          >
            Log in
          </Link>
          <Link
            href="/register"
            className="px-4 py-2 text-sm font-semibold text-white rounded-lg bg-indigo-500 hover:bg-indigo-600 transition-colors"
          >
            Start Free Trial
          </Link>
        </div>
      </div>
    </header>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 py-14 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hauslink-logo.png"
              alt=""
              width={36}
              height={36}
              className="object-contain"
            />
            <span className="text-white font-bold text-lg">HausLink</span>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">
            The smart property management platform across Africa. Connecting landlords and tenants
            through technology.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-4">Navigation</h4>
          <ul className="space-y-2 text-sm">
            {[
              { label: "Features", href: "/#features" },
              { label: "About", href: "/about" },
              { label: "Contact", href: "/contact" },
              { label: "Pricing", href: "/pricing" },
              { label: "Terms of Service", href: "/terms" },
              { label: "Privacy Policy", href: "/privacy" },
            ].map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="hover:text-white transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-4">Support &amp; Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="https://wa.me/250788347887" className="hover:text-white transition-colors">
                WhatsApp Support
              </a>
            </li>
            <li>
              <a
                href="mailto:support@hauslink.com"
                className="hover:text-white transition-colors"
              >
                support@hauslink.com
              </a>
            </li>
            <li>
              <a href="tel:+250788347887" className="hover:text-white transition-colors">
                +250 788 347 887
              </a>
            </li>
            <li>Kigali, Rwanda</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-4">Language &amp; Social</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Language
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Facebook
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Twitter
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-gray-800 text-center text-xs text-gray-600">
        © {new Date().getFullYear()} HausLink. All rights reserved.
      </div>
    </footer>
  );
}

// ─── Contact Form ─────────────────────────────────────────────────────────────

type Role = "tenant" | "landlord" | "other";
type Priority = "normal" | "urgent" | "emergency";

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<Role | null>(null);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [priority, setPriority] = useState<Priority>("normal");
  const [agreed, setAgreed] = useState(false);
  const [fileName, setFileName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const canSubmit = !!name.trim() && !!email.trim() && !!message.trim() && agreed;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
    }, 1800);
  }

  function resetForm() {
    setName("");
    setEmail("");
    setPhone("");
    setRole(null);
    setSubject("");
    setMessage("");
    setPriority("normal");
    setAgreed(false);
    setFileName("");
    setIsSuccess(false);
  }

  if (isSuccess) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
        <div className="h-20 w-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
          <svg
            className="h-10 w-10 text-green-600"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent! ✅</h3>
        <p className="text-gray-600 mb-1">Thank you for getting in touch.</p>
        <p className="text-gray-600 mb-1">We have received your message and will respond to:</p>
        <p className="text-indigo-600 font-bold text-lg mb-1">{email}</p>
        <p className="text-gray-600 mb-8">within 24 hours.</p>

        <div className="bg-gray-50 rounded-xl p-5 mb-6 text-left space-y-4">
          <p className="font-semibold text-gray-800 text-sm">What happens next:</p>
          {[
            { icon: "📧", text: "Check your email for a confirmation from us" },
            { icon: "⏰", text: "Our team reviews your message within 2–4 hours" },
            {
              icon: "💬",
              text: "We respond via email or WhatsApp based on your preference",
            },
          ].map((step, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="text-lg shrink-0">{step.icon}</span>
              <p className="text-gray-600 text-sm leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>

        <button
          onClick={resetForm}
          className="text-sm text-gray-500 hover:text-indigo-600 underline transition-colors"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
      <h3 className="text-xl font-bold text-gray-900 mb-1">Send Us a Message</h3>
      <p className="text-gray-500 text-sm mb-6">
        We read and respond to every message personally
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-4 py-2.5 text-sm text-black bg-white border border-gray-300 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="w-full px-4 py-2.5 text-sm text-black bg-white border border-gray-300 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Phone / WhatsApp{" "}
            <span className="text-gray-400 font-normal">(optional)</span>
          </label>
          <div className="flex">
            <span className="inline-flex items-center px-3 py-2.5 text-sm text-gray-600 bg-gray-100 border border-r-0 border-gray-300 rounded-l-lg shrink-0">
              🇷🇼 +250
            </span>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="78X XXX XXX"
              className="flex-1 px-4 py-2.5 text-sm text-black bg-white border border-gray-300 rounded-r-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Role */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">I am a</label>
          <div className="grid grid-cols-3 gap-3">
            {(
              [
                { key: "tenant" as Role, emoji: "👤", label: "Tenant" },
                { key: "landlord" as Role, emoji: "🏠", label: "Landlord" },
                { key: "other" as Role, emoji: "🏢", label: "Other" },
              ] as { key: Role; emoji: string; label: string }[]
            ).map((r) => (
              <button
                key={r.key}
                type="button"
                onClick={() => setRole(r.key)}
                className={`flex flex-col items-center gap-1 py-3 rounded-xl border-2 text-sm font-medium transition-all ${
                  role === r.key
                    ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                    : "border-gray-200 text-gray-600 hover:border-indigo-300"
                }`}
              >
                <span className="text-xl">{r.emoji}</span>
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {/* Subject */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Subject</label>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full px-4 py-2.5 text-sm text-black bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            <option value="">Select subject</option>
            <option value="general">General enquiry</option>
            <option value="tech">Technical support</option>
            <option value="payment">Payment issue</option>
            <option value="listing">Property listing help</option>
            <option value="account">Account problem</option>
            <option value="partnership">Partnership opportunity</option>
            <option value="press">Press and media</option>
            <option value="feedback">Feedback and suggestions</option>
            <option value="report">Report a user or listing</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Message */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Message <span className="text-red-500">*</span>
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value.slice(0, 1000))}
            rows={6}
            placeholder="Tell us how we can help you. The more detail you provide the faster we can assist."
            className="w-full px-4 py-2.5 text-sm text-black bg-white border border-gray-300 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
          />
          <p className="text-xs text-gray-400 text-right mt-1">{message.length} / 1000</p>
        </div>

        {/* Priority */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
          <div className="flex flex-wrap gap-3">
            {(
              [
                { key: "normal" as Priority, label: "Normal" },
                { key: "urgent" as Priority, label: "Urgent" },
                { key: "emergency" as Priority, label: "Emergency" },
              ] as { key: Priority; label: string }[]
            ).map((p) => (
              <label key={p.key} className="cursor-pointer">
                <input
                  type="radio"
                  name="priority"
                  value={p.key}
                  checked={priority === p.key}
                  onChange={() => setPriority(p.key)}
                  className="sr-only"
                />
                <span
                  className={`block px-5 py-1.5 rounded-full text-sm font-medium border-2 transition-all ${
                    priority === p.key
                      ? p.key === "emergency"
                        ? "border-red-500 bg-red-50 text-red-700"
                        : p.key === "urgent"
                        ? "border-orange-500 bg-orange-50 text-orange-700"
                        : "border-indigo-500 bg-indigo-50 text-indigo-700"
                      : "border-gray-200 text-gray-600 hover:border-gray-300"
                  }`}
                >
                  {p.label}
                </span>
              </label>
            ))}
          </div>
          {priority === "emergency" && (
            <div className="mt-3 bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-sm text-red-700 flex items-start gap-2">
              <span className="shrink-0 text-base">🚨</span>
              <p>
                Emergency contact is for urgent platform issues only. For property emergencies
                contact your landlord directly.
              </p>
            </div>
          )}
        </div>

        {/* Attachment */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Attachment <span className="text-gray-400 font-normal">(optional)</span>
          </label>
          <div
            className="border-2 border-dashed border-gray-300 rounded-xl p-5 text-center hover:border-indigo-400 transition-colors cursor-pointer"
            onClick={() => fileRef.current?.click()}
          >
            {fileName ? (
              <p className="text-sm text-indigo-600 font-medium truncate">{fileName}</p>
            ) : (
              <>
                <p className="text-sm text-gray-600 mb-1">Attach a screenshot or document</p>
                <p className="text-xs text-gray-400 mb-3">JPG, PNG, PDF — Max 5MB</p>
                <button
                  type="button"
                  className="px-4 py-1.5 text-xs font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  Choose File
                </button>
              </>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept=".jpg,.jpeg,.png,.pdf"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) setFileName(f.name);
            }}
          />
        </div>

        {/* Privacy checkbox */}
        <div className="flex items-start gap-3">
          <input
            id="agreed"
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 shrink-0"
          />
          <label htmlFor="agreed" className="text-xs text-gray-600 leading-relaxed cursor-pointer">
            I agree that HausLink may use my contact details to respond to this enquiry. See our{" "}
            <Link href="/privacy" className="text-indigo-600 hover:underline">
              Privacy Policy
            </Link>{" "}
            for details.
          </label>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={!canSubmit || isLoading}
          className={`w-full py-3.5 rounded-xl text-sm font-semibold transition-all ${
            canSubmit && !isLoading
              ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm"
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
          }`}
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              Sending your message...
            </span>
          ) : (
            "Send Message"
          )}
        </button>
      </form>
    </div>
  );
}

// ─── Info Panel ───────────────────────────────────────────────────────────────

function InfoPanel() {
  return (
    <div className="space-y-6">
      {/* Office */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h3 className="font-bold text-gray-900 mb-4 text-base">Find Us</h3>
        <div className="flex items-start gap-3 mb-5">
          <span className="text-lg shrink-0">📍</span>
          <div>
            <p className="font-semibold text-gray-900 text-sm">HausLink Headquarters</p>
            <p className="text-gray-500 text-sm">Kigali Innovation City</p>
            <p className="text-gray-500 text-sm">Kigali, Rwanda</p>
            <p className="text-gray-500 text-sm">East Africa</p>
          </div>
        </div>

        <div className="space-y-2 mb-5">
          <p className="font-semibold text-gray-800 text-sm">Opening Hours</p>
          {[
            { day: "Mon–Fri", hours: "8:00 AM – 6:00 PM EAT", closed: false },
            { day: "Saturday", hours: "9:00 AM – 4:00 PM EAT", closed: false },
            {
              day: "Sunday",
              hours: "Closed (WhatsApp support only)",
              closed: true,
            },
          ].map((h) => (
            <div key={h.day} className="flex justify-between items-center text-sm">
              <span className="text-gray-600">{h.day}</span>
              <span
                className={h.closed ? "text-gray-400 text-xs" : "text-gray-800 font-medium"}
              >
                {h.hours}
              </span>
            </div>
          ))}
        </div>

        {/* Map placeholder */}
        <div className="h-52 bg-gradient-to-b from-gray-100 to-gray-200 rounded-xl flex flex-col items-center justify-center gap-2 relative overflow-hidden">
          <svg
            className="h-10 w-10 text-red-500"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
          </svg>
          <p className="font-semibold text-gray-700 text-sm">Kigali, Rwanda</p>
          <a
            href="https://maps.google.com/?q=Kigali+Innovation+City+Rwanda"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-blue-600 hover:underline font-medium"
          >
            View on Google Maps →
          </a>
        </div>
      </div>

      {/* Team Contacts */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h3 className="font-bold text-gray-900 mb-4 text-base">Direct Team Contacts</h3>
        <div className="space-y-1">
          {[
            {
              initials: "JH",
              bg: "bg-gray-900",
              name: "HERI Joshua",
              note: "CEO & Founder",
              email: "joshua@hauslink.com",
            },
            {
              initials: "JI",
              bg: "bg-green-600",
              name: "Jocelyne IRAGUHA",
              note: "Head of Product",
              email: "product@hauslink.com",
            },
            {
              initials: "JH",
              bg: "bg-blue-700",
              name: "Josue HABIYAREMYE",
              note: "For technical issues",
              email: "tech@hauslink.com",
            },
            {
              initials: "FI",
              bg: "bg-amber-500",
              name: "Fabrice ISHIMWE",
              note: "Head of Operations",
              email: "operations@hauslink.com",
            },
            {
              initials: "MK",
              bg: "bg-teal-600",
              name: "Marius Kevin IKUZWE",
              note: "For billing enquiries",
              email: "finance@hauslink.com",
            },
          ].map((m) => (
            <div
              key={m.email}
              className="flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0"
            >
              <div
                className={`h-9 w-9 rounded-full ${m.bg} text-white text-xs font-bold flex items-center justify-center shrink-0`}
              >
                {m.initials}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-gray-900 leading-tight truncate">
                  {m.name}
                </p>
                <p className="text-xs text-gray-400 leading-tight">{m.note}</p>
              </div>
              <a
                href={`mailto:${m.email}`}
                className="shrink-0 px-2.5 py-1 text-xs font-medium text-gray-600 bg-gray-100 hover:bg-indigo-100 hover:text-indigo-700 rounded-lg transition-colors"
              >
                📧 Email
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Social Media */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h3 className="font-bold text-gray-900 mb-1 text-base">Follow HausLink</h3>
        <p className="text-gray-500 text-sm mb-4">Stay updated with news and property tips</p>
        <div className="space-y-3">
          {[
            {
              icon: "📘",
              name: "Facebook",
              handle: "facebook.com/hauslink",
              desc: "Daily property updates",
              btnClass: "bg-blue-600 hover:bg-blue-700 text-white",
              href: "#",
            },
            {
              icon: "🐦",
              name: "Twitter / X",
              handle: "@hauslink_rw",
              desc: "News and announcements",
              btnClass: "bg-gray-900 hover:bg-gray-800 text-white",
              href: "#",
            },
            {
              icon: "📸",
              name: "Instagram",
              handle: "@hauslink.rw",
              desc: "Property photos and tips",
              btnClass: "bg-purple-600 hover:bg-purple-700 text-white",
              href: "#",
            },
            {
              icon: "💼",
              name: "LinkedIn",
              handle: "HausLink Rwanda",
              desc: "Business and partnerships",
              btnClass: "bg-blue-700 hover:bg-blue-800 text-white",
              href: "#",
            },
          ].map((s) => (
            <div key={s.name} className="flex items-center gap-3">
              <span className="text-xl shrink-0">{s.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 leading-tight">{s.name}</p>
                <p className="text-xs text-gray-400 truncate">
                  {s.handle} · {s.desc}
                </p>
              </div>
              <a
                href={s.href}
                className={`shrink-0 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${s.btnClass}`}
              >
                Follow
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Emergency */}
      <div className="border-l-4 border-red-500 bg-red-50 rounded-r-2xl p-5">
        <p className="font-bold text-gray-900 mb-2">🚨 Platform Emergency?</p>
        <p className="text-gray-600 text-sm leading-relaxed mb-3">
          For urgent platform issues affecting your tenancy or property listing contact us
          immediately on WhatsApp:
        </p>
        <p className="text-green-700 font-bold text-2xl mb-1">+250 788 347 887</p>
        <p className="text-gray-500 text-xs mb-4">Available 24/7 for emergencies</p>
        <a
          href="https://wa.me/250788347887"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-5 py-2.5 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 rounded-xl transition-colors"
        >
          Open WhatsApp
        </a>
      </div>
    </div>
  );
}

// ─── Press Section ────────────────────────────────────────────────────────────

function PressSection() {
  const [showToast, setShowToast] = useState(false);

  function handleDownload() {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3500);
  }

  return (
    <section className="py-20 px-6" style={{ backgroundColor: "#f8fafc" }}>
      {showToast && (
        <div className="fixed top-6 right-6 z-50 bg-gray-900 text-white px-5 py-4 rounded-xl shadow-xl text-sm flex items-start gap-3 max-w-xs">
          <span className="text-lg shrink-0">📦</span>
          <div className="flex-1">
            <p className="font-semibold">Press kit coming soon!</p>
            <p className="text-gray-400 text-xs mt-0.5">
              Email press@hauslink.com directly.
            </p>
          </div>
          <button
            onClick={() => setShowToast(false)}
            className="text-gray-400 hover:text-white shrink-0 ml-1"
          >
            ✕
          </button>
        </div>
      )}

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-5">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Press &amp; Media Enquiries
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Are you a journalist or content creator covering Africa&apos;s tech or property
            sector?
          </p>
          <p className="text-gray-600 leading-relaxed">
            We welcome press coverage and are happy to arrange interviews, provide data and
            statistics, or give platform demonstrations.
          </p>
          <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
            <span className="text-2xl shrink-0">📧</span>
            <div>
              <p className="font-semibold text-gray-900 text-sm">press@hauslink.com</p>
              <p className="text-gray-500 text-sm">Response within 4 hours for media enquiries</p>
            </div>
          </div>
          <button
            onClick={handleDownload}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-300 hover:border-gray-400 hover:bg-gray-50 rounded-xl transition-colors"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
            Download Press Kit →
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <p className="font-bold text-gray-900 mb-4">📦 HausLink Press Kit includes:</p>
          <ul className="space-y-3">
            {[
              "Company overview and history",
              "CEO and team bios",
              "Platform statistics",
              "HausLink logo files (PNG, SVG)",
              "Product screenshots",
              "Founder interview availability",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="h-5 w-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0 text-xs font-bold">
                  ✓
                </span>
                <span className="text-gray-700 text-sm">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />

      {/* ── HERO ── */}
      <section className="py-20 px-6 text-center" style={{ backgroundColor: "#1e2a4a" }}>
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-900/60 text-purple-300 text-sm font-medium border border-purple-700/50 mb-6">
            💬 Get in Touch
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            We Are Here to Help
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed max-w-xl mx-auto mb-8">
            Have a question, feedback or need support? Our team is ready to help you within 24
            hours.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "⚡ WhatsApp: Under 2 hours",
              "📧 Email: Within 24 hours",
              "📞 Call: Business hours only",
            ].map((pill) => (
              <span
                key={pill}
                className="px-4 py-2 rounded-full text-sm text-gray-300 bg-white/10 border border-white/20"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT OPTIONS ── */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: (
                <svg className="h-12 w-12 text-green-500" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M11.99 2C6.47 2 2 6.47 2 11.99c0 1.84.5 3.56 1.37 5.04L2 22l5.04-1.37A10 10 0 0011.99 22c5.52 0 9.99-4.47 9.99-9.99S17.51 2 11.99 2zm0 18c-1.6 0-3.1-.43-4.39-1.17l-.31-.19-3.24.88.86-3.2-.2-.32A8 8 0 1120 12a8 8 0 01-8.01 8z" />
                </svg>
              ),
              title: "WhatsApp Us",
              contact: "+250 788 347 887",
              lines: ["Fastest response — under 2 hours", "Mon–Sat: 8am–8pm EAT"],
              btnText: "Open WhatsApp →",
              btnClass: "bg-green-600 hover:bg-green-700 text-white",
              href: "https://wa.me/250788347887",
              external: true,
            },
            {
              icon: (
                <svg
                  className="h-12 w-12 text-blue-500"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                  />
                </svg>
              ),
              title: "Email Support",
              contact: "support@hauslink.com",
              lines: ["General enquiries and help", "Response within 24 hours"],
              btnText: "Send Email →",
              btnClass: "bg-blue-600 hover:bg-blue-700 text-white",
              href: "mailto:support@hauslink.com",
              external: false,
            },
            {
              icon: (
                <svg
                  className="h-12 w-12 text-purple-500"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
                  />
                </svg>
              ),
              title: "Sales & Partnerships",
              contact: "hello@hauslink.com",
              lines: ["Landlord onboarding, partnerships", "and business enquiries"],
              btnText: "Get in Touch →",
              btnClass: "bg-purple-600 hover:bg-purple-700 text-white",
              href: "mailto:hello@hauslink.com",
              external: false,
            },
            {
              icon: (
                <svg
                  className="h-12 w-12 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                  />
                </svg>
              ),
              title: "Legal & Privacy",
              contact: "legal@hauslink.com",
              lines: ["Terms, privacy and", "compliance questions"],
              btnText: "Contact Legal →",
              btnClass: "bg-gray-600 hover:bg-gray-700 text-white",
              href: "mailto:legal@hauslink.com",
              external: false,
            },
          ].map((card) => (
            <div
              key={card.title}
              className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all flex flex-col items-center text-center"
            >
              <div className="mb-4">{card.icon}</div>
              <h3 className="font-bold text-gray-900 mb-1">{card.title}</h3>
              <p className="text-indigo-600 font-medium text-sm mb-2">{card.contact}</p>
              {card.lines.map((l) => (
                <p key={l} className="text-gray-500 text-xs leading-relaxed">
                  {l}
                </p>
              ))}
              <a
                href={card.href}
                target={card.external ? "_blank" : undefined}
                rel={card.external ? "noopener noreferrer" : undefined}
                className={`mt-5 w-full py-2.5 rounded-xl text-sm font-semibold transition-colors text-center block ${card.btnClass}`}
              >
                {card.btnText}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="py-20 px-6" style={{ backgroundColor: "#f8fafc" }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
          <div className="lg:col-span-2">
            <InfoPanel />
          </div>
        </div>
      </section>

      {/* ── FAQ QUICK LINKS ── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
              Common Questions
            </h2>
            <p className="text-gray-500 text-lg">Find quick answers before contacting us</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                emoji: "💳",
                title: "Payment Issues",
                desc: "Having trouble paying rent or subscription?",
                cta: "View Payment Help →",
                href: "/help/payments",
              },
              {
                emoji: "🏠",
                title: "Listing My Property",
                desc: "Questions about adding or editing a listing?",
                cta: "View Listing Guide →",
                href: "/help/listings",
              },
              {
                emoji: "📋",
                title: "Application Help",
                desc: "Need help with your rental application?",
                cta: "View Application Guide →",
                href: "/help/applications",
              },
              {
                emoji: "🔒",
                title: "Account & Login",
                desc: "Can't log in or access your account?",
                cta: "View Account Help →",
                href: "/help/account",
              },
              {
                emoji: "💰",
                title: "Pricing & Plans",
                desc: "Questions about costs and subscriptions?",
                cta: "View Pricing →",
                href: "/pricing",
              },
              {
                emoji: "📜",
                title: "Legal & Privacy",
                desc: "Questions about our terms or data use?",
                cta: "View Legal Docs →",
                href: "/terms",
              },
            ].map((faq) => (
              <Link
                key={faq.title}
                href={faq.href}
                className="group block border border-gray-100 rounded-2xl p-6 hover:border-indigo-300 hover:shadow-md transition-all"
              >
                <span className="text-3xl mb-3 block">{faq.emoji}</span>
                <h3 className="font-bold text-gray-900 mb-1">{faq.title}</h3>
                <p className="text-gray-500 text-sm mb-3 leading-relaxed">{faq.desc}</p>
                <p className="text-indigo-600 text-sm font-medium group-hover:underline">
                  {faq.cta}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRESS & MEDIA ── */}
      <PressSection />

      {/* ── PARTNERSHIP CTA ── */}
      <section className="py-20 px-6 text-center" style={{ backgroundColor: "#1e2a4a" }}>
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
            🤝 Interested in Partnering with HausLink?
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            We work with property developers, real estate agencies, financial institutions,
            technology companies and government bodies across East Africa.
          </p>
          <div className="flex flex-wrap justify-center gap-3 py-2">
            {[
              "🏗️ Property Developers",
              "🏦 Financial Institutions",
              "🏢 Real Estate Agencies",
              "💻 Technology Partners",
              "🏛️ Government Bodies",
            ].map((pill) => (
              <span
                key={pill}
                className="px-4 py-2 rounded-full text-sm text-gray-300 bg-white/10 border border-white/20"
              >
                {pill}
              </span>
            ))}
          </div>
          <a
            href="mailto:hello@hauslink.com"
            className="inline-block px-8 py-3.5 text-base font-semibold text-white bg-purple-600 hover:bg-purple-700 rounded-xl transition-colors shadow-md"
          >
            Discuss Partnership →
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}




