"use client";
import { useState } from "react";
import Link from "next/link";

const TIMELINE = [
  { label: "Account created",        date: "15 May 2026",  done: true,    active: false },
  { label: "Email verified",         date: "15 May 2026",  done: true,    active: false },
  { label: "Registration fee paid",  date: "15 May 2026",  done: true,    active: false },
  { label: "Identity review",        date: "In progress",  done: false,   active: true  },
  { label: "Account approved",       date: "Pending",      done: false,   active: false },
  { label: "Start listing properties", date: "Pending",    done: false,   active: false },
];

const TIPS = [
  { icon: "📸", title: "Gather property photos",       desc: "Take clear bright photos of all rooms, exterior and parking" },
  { icon: "📝", title: "Write your listing description", desc: "Describe what makes your property special" },
  { icon: "💰", title: "Confirm your rental price",    desc: "Research similar properties on HausLink to set a fair price" },
  { icon: "📄", title: "Have property details ready",  desc: "Address, size, amenities, availability date" },
];

export default function PendingPage() {
  const [waNotify, setWaNotify] = useState(true);
  const [emailNotify, setEmailNotify] = useState(true);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-lg mx-auto">

        {/* Logo */}
        <div className="flex justify-center mb-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hauslink-logo.png" alt="" className="h-12 w-auto object-contain" />
        </div>

        {/* Clock icon with pulse */}
        <div className="flex justify-center mb-5">
          <style>{`@keyframes gentlePulse { 0%,100%{transform:scale(1);opacity:1} 50%{transform:scale(1.08);opacity:0.85} }`}</style>
          <div
            className="h-20 w-20 rounded-full bg-amber-100 flex items-center justify-center text-3xl"
            style={{ animation: "gentlePulse 2s ease-in-out infinite" }}
          >
            ⏳
          </div>
        </div>

        <div className="text-center mb-7">
          <h1 className="text-2xl font-bold text-amber-600 mb-2">Account Pending Approval ⏳</h1>
          <p className="text-gray-500 text-sm leading-relaxed max-w-sm mx-auto">
            Welcome to HausLink! Your payment was received. Our team is reviewing your National ID and account.
          </p>
        </div>

        {/* Status card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-5">
          <p className="font-semibold text-gray-900 text-sm mb-4">Your Application Status</p>
          <div className="space-y-3">
            {TIMELINE.map((t, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={`h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                  t.done ? "bg-green-500 text-white" :
                  t.active ? "bg-amber-400 text-white" :
                  "bg-gray-200 text-gray-400"
                }`}>
                  {t.done ? "✓" : t.active ? "⟳" : "○"}
                </div>
                <div className="flex-1 flex items-center justify-between">
                  <span className={`text-sm font-medium ${t.active ? "text-amber-700" : t.done ? "text-gray-800" : "text-gray-400"}`}>
                    {t.label}
                  </span>
                  <span className={`text-xs ${t.active ? "text-amber-600 font-semibold" : "text-gray-400"}`}>{t.date}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 text-center">
            <p className="text-sm font-bold text-amber-600">Estimated review time: Under 24 hours</p>
          </div>
        </div>

        {/* Preparation tips */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-5">
          <p className="font-semibold text-gray-900 text-sm mb-4">Prepare to List Your First Property</p>
          <div className="space-y-4">
            {TIPS.map((t) => (
              <div key={t.title} className="flex items-start gap-3">
                <span className="text-xl shrink-0">{t.icon}</span>
                <div>
                  <p className="text-sm font-semibold text-gray-800">{t.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notification settings */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-5">
          <p className="font-semibold text-gray-900 text-sm mb-4">How should we notify you?</p>
          <div className="space-y-3">
            {/* WA toggle */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">📱 WhatsApp notification</span>
              <button
                onClick={() => setWaNotify((v) => !v)}
                className={`h-6 w-11 rounded-full transition-colors relative ${waNotify ? "bg-green-500" : "bg-gray-300"}`}
              >
                <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${waNotify ? "translate-x-5" : "translate-x-0.5"}`} />
              </button>
            </div>
            {/* Email toggle */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">📧 Email notification</span>
              <button
                onClick={() => setEmailNotify((v) => !v)}
                className={`h-6 w-11 rounded-full transition-colors relative ${emailNotify ? "bg-green-500" : "bg-gray-300"}`}
              >
                <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${emailNotify ? "translate-x-5" : "translate-x-0.5"}`} />
              </button>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-gray-100 space-y-1">
            <p className="text-xs text-gray-500">We will contact you on:</p>
            <p className="text-sm font-semibold text-gray-800">📱 WhatsApp: +250 78X XXX XXX</p>
            <p className="text-sm font-semibold text-gray-800">📧 Email: joshua@email.com</p>
          </div>
        </div>

        {/* Support */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 mb-6 text-center">
          <p className="font-semibold text-gray-900 text-sm mb-3">Have questions?</p>
          <p className="text-sm text-green-700 font-semibold">💬 WhatsApp us: +250 788 347 887</p>
          <p className="text-sm text-gray-600 mt-1">📧 Email: support@hauslink.com</p>
          <p className="text-xs text-gray-400 mt-2">We respond within 2 hours</p>
        </div>

        <Link
          href="/landlord"
          className="block w-full text-center py-3.5 rounded-xl font-bold text-white text-sm transition-colors hover:opacity-90"
          style={{ backgroundColor: "#1e2a4a" }}
        >
          Go to Dashboard
        </Link>
        <div className="h-10" />
      </div>
    </div>
  );
}




