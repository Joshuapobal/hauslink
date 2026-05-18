'use client';

import { useState } from 'react';
import Link from 'next/link';

const NAV_LINKS = [
  { label: 'Features', href: '/#features' },
  { label: 'Testimonials', href: '/#testimonials' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'FAQ', href: '/#faq' },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5 mb-3">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-4 text-left bg-white hover:bg-gray-50 transition-colors"
      >
        <span className="font-semibold text-gray-900 text-sm pr-4">{question}</span>
        <svg
          className={`h-5 w-5 text-gray-400 transition-transform shrink-0 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && (
        <div className="px-6 pb-5 bg-white">
          <p className="text-gray-600 text-sm leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
}

// ─── Static data ──────────────────────────────────────────────────────────────

const STARTER_VISIBLE = [
  'All listed properties',
  'Property photos',
  'Property location (city/area)',
  'Number of bedrooms and bathrooms',
  'Monthly rent price',
];

const STARTER_HIDDEN = [
  'Full property description',
  'Landlord name and contact',
  'WhatsApp and phone number',
  'Exact property address',
  'Submit rental applications',
  'Message landlords',
  'Track applications',
  'Maintenance requests',
];

const TENANT_PRO_FEATURES = [
  'Full property descriptions',
  'Landlord contact details',
  'Direct WhatsApp contact',
  'Exact property address',
  'Submit unlimited applications',
  'Message landlords directly',
  'Track all your applications',
  'View application status live',
  'Submit maintenance requests',
  'Track maintenance progress',
  'Full payment management',
  'Download payment receipts',
  'Lease document access',
  'Save unlimited properties',
  'Property comparison tool',
  'Email notifications',
  'WhatsApp notifications',
  'Priority customer support',
];

const LANDLORD_REG_FEATURES = [
  'Unlimited property listings',
  'Property photos (up to 10)',
  'Location and map pin',
  'Set your own rental price',
  'Receive tenant applications',
  'Review tenant profiles',
  'Approve or reject applications',
  'Create tenancy agreements',
  'Messaging with tenants',
  'Maintenance request management',
  'Income tracking and reports',
  'Lifetime platform access',
];

const LANDLORD_TRANSACTION_COVERS = [
  'Secure payment processing',
  'MTN MoMo & Airtel Money',
  'Visa and Mastercard',
  'Automatic payment reminders',
  'Digital payment receipts',
  'Payment dispute resolution',
  'Finance reports and exports',
  'Bank transfer support',
];

const LANDLORD_FEATURED_FEATURES = [
  'Top position in all search results',
  'Gold "⭐ Featured" badge on listing',
  'Highlighted card with purple border',
  'Priority in city search filters',
  '"Featured" section on homepage',
  '3x more profile views on average',
  'Shown to new tenants first',
  'Featured in HausLink email newsletter',
  'Social media promotion (monthly)',
];

const FAQS = [
  {
    question: 'How much do tenants pay?',
    answer:
      'Tenants pay RWF 5,000 per month for full Professional access. The free Starter plan lets you browse property photos, location and price only. Upgrading to RWF 5,000/month unlocks full descriptions, landlord contacts, applications and all platform features. You can cancel any month.',
  },
  {
    question: 'How much do landlords pay?',
    answer:
      'Landlords pay a one-time registration fee of RWF 10,000. This is paid once and never again — it is a lifetime membership. After registering, listing properties is free. The only ongoing cost is a 2% fee deducted when rent is successfully collected through HausLink. No rent collected means no fee charged.',
  },
  {
    question: 'What is the 2% transaction fee?',
    answer:
      'When a tenant pays rent through HausLink, 2% is automatically deducted before the money reaches the landlord. Example: tenant pays RWF 450,000 — landlord receives RWF 441,000 — HausLink keeps RWF 9,000. This covers secure payment processing and platform maintenance. There is no 2% fee on failed or refunded payments.',
  },
  {
    question: 'Is the landlord RWF 10,000 really paid only once?',
    answer:
      'Yes. RWF 10,000 is a one-time lifetime registration fee. Once paid, you have permanent landlord access to HausLink. You will never be asked to pay a subscription or monthly fee. The only charges after registration are the 2% transaction fee on rent collected and optional Featured Listing fees.',
  },
  {
    question: 'What can I see for free as a tenant?',
    answer:
      'On the free Starter plan you can browse all listed properties and see photos, location area, number of rooms and the monthly rent. Property descriptions, landlord contacts, phone numbers and the ability to apply are only available on the Professional plan.',
  },
  {
    question: 'What is a Featured Listing?',
    answer:
      'Featured Listings appear at the top of all search results with a gold star badge, making them the first thing tenants see. Properties typically get 3.5x more views when featured. Landlords can feature any property for RWF 25,000/month or RWF 5,000/week. This is entirely optional.',
  },
  {
    question: 'Can I cancel my tenant subscription?',
    answer:
      'Yes, at any time. If you cancel, you keep access until the end of the current paid month. There are no cancellation fees and no long-term commitment required.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'We accept MTN Mobile Money, Airtel Money and Visa/Mastercard for tenant subscriptions and landlord registration. For rent payments we also support bank transfers.',
  },
];

const TESTIMONIALS = [
  {
    initials: 'JH',
    colorClass: 'bg-green-500',
    name: 'Joshua Heri',
    role: 'Tenant',
    plan: 'Professional — RWF 5,000/mo',
    stars: 5,
    quote:
      'RWF 5,000 per month is nothing compared to what I save by finding the right apartment quickly. I found my home in Kacyiru within 2 weeks.',
  },
  {
    initials: 'JB',
    colorClass: 'bg-indigo-500',
    name: 'Jean Baptiste',
    role: 'Landlord',
    plan: 'Registered — RWF 10,000 once',
    stars: 5,
    quote:
      'I paid RWF 10,000 once and listed 4 properties the same day. Applications came within 48 hours. The 2% fee is fair — I only pay when my tenants pay me.',
  },
  {
    initials: 'SN',
    colorClass: 'bg-purple-500',
    name: 'Sarah Nakato',
    role: 'Landlord',
    plan: 'Featured Listing',
    stars: 5,
    quote:
      'Featured listings made a huge difference. My Kimihurura property went from 3 enquiries to 15 in one week after featuring it.',
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function PricingPage() {
  const [userType, setUserType] = useState<'tenant' | 'landlord'>('tenant');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white text-black">
      {/* ── NAVBAR ── */}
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
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  link.href === '/pricing'
                    ? 'text-indigo-600'
                    : 'text-gray-600 hover:text-indigo-600'
                }`}
              >
                {link.label}
              </Link>
            ))}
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
              Start Free
            </Link>
          </div>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="bg-white pt-16 pb-8 px-6 text-center">
        <div className="max-w-3xl mx-auto space-y-5">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold bg-purple-100 text-purple-700">
            💎 Simple, Transparent Pricing
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#1e2a4a] leading-tight">
            Pay Only For What You Use
          </h1>
          <p className="text-gray-500 text-lg leading-relaxed">
            Tenants pay <strong className="text-gray-800">RWF 5,000/month</strong> for full access.
            <br />
            Landlords pay <strong className="text-gray-800">RWF 10,000 once</strong> — then only 2%
            when rent is collected.
            <br />
            No hidden fees.
          </p>
        </div>
      </section>

      {/* ── QUICK SUMMARY CARDS ── */}
      <section className="bg-white pb-8 px-6">
        <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Tenants */}
          <div className="border-2 border-green-400 rounded-2xl p-6 bg-white">
            <p className="font-bold text-[#1e2a4a] text-base mb-4">🔑 For Tenants</p>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2 text-gray-700">
                <span className="text-green-500 shrink-0 font-bold">FREE</span>
                <span>Browse listings — photos, location, price</span>
              </li>
              <li className="flex items-start gap-2 text-gray-700">
                <span className="text-green-600 shrink-0 font-bold">5K/mo</span>
                <span>Full access — contacts, apply, messages, everything</span>
              </li>
            </ul>
            <p className="text-xs text-gray-400 mt-4">Cancel any month. No commitment.</p>
          </div>

          {/* Landlords */}
          <div className="border-2 border-purple-400 rounded-2xl p-6 bg-white">
            <p className="font-bold text-[#1e2a4a] text-base mb-4">🏠 For Landlords</p>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2 text-gray-700">
                <span className="text-purple-600 shrink-0 font-bold whitespace-nowrap">RWF 10K</span>
                <span>One-time registration — list unlimited properties</span>
              </li>
              <li className="flex items-start gap-2 text-gray-700">
                <span className="text-gray-500 shrink-0 font-bold">2%</span>
                <span>Per rent transaction only — nothing else</span>
              </li>
              <li className="flex items-start gap-2 text-gray-400">
                <span className="shrink-0">+</span>
                <span>Featured listing optional (RWF 25,000/month)</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── WHO ARE YOU TOGGLE ── */}
      <section className="bg-white pb-6 px-6">
        <div className="flex justify-center">
          <div className="inline-flex rounded-xl border border-gray-200 overflow-hidden shadow-sm">
            <button
              onClick={() => setUserType('tenant')}
              className={`px-8 py-3.5 text-sm font-semibold transition-colors ${
                userType === 'tenant'
                  ? 'bg-[#1e2a4a] text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              🔑 I am a Tenant
            </button>
            <button
              onClick={() => setUserType('landlord')}
              className={`px-8 py-3.5 text-sm font-semibold transition-colors border-l border-gray-200 ${
                userType === 'landlord'
                  ? 'bg-[#1e2a4a] text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              🏠 I am a Landlord
            </button>
          </div>
        </div>
      </section>

      {/* ── TENANT PRICING ── */}
      {userType === 'tenant' && (
        <section className="bg-white pb-20 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              {/* Starter */}
              <div className="border border-gray-200 rounded-2xl p-8 bg-white">
                <div className="mb-5">
                  <span className="text-xs font-semibold bg-gray-100 text-gray-500 px-3 py-1 rounded-full">
                    No credit card needed
                  </span>
                </div>
                <div className="text-3xl mb-3">👁️</div>
                <h3 className="text-2xl font-bold text-[#1e2a4a] mb-2">Starter</h3>
                <p className="text-gray-400 text-sm mb-4">Available to everyone</p>
                <div className="mb-1">
                  <span className="text-5xl font-extrabold text-green-500">FREE</span>
                </div>
                <p className="text-gray-400 text-sm mb-4">RWF 0 / month</p>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  Browse available properties and explore the platform before committing
                </p>
                <Link
                  href="/register"
                  className="block w-full text-center py-3 px-4 rounded-lg border-2 border-green-500 text-green-600 font-semibold text-sm hover:bg-green-50 transition-colors mb-8"
                >
                  Sign Up Free
                </Link>

                <div className="space-y-6">
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                      What you can see:
                    </p>
                    <ul className="space-y-2.5">
                      {STARTER_VISIBLE.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                          <span className="shrink-0">✅</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                      Locked until you upgrade:
                    </p>
                    <ul className="space-y-2.5">
                      {STARTER_HIDDEN.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-gray-400">
                          <span className="shrink-0">🔒</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Professional */}
              <div className="bg-[#1e2a4a] rounded-2xl p-8 text-white shadow-2xl">
                <div className="mb-5">
                  <span className="text-xs font-bold bg-amber-400 text-amber-900 px-3 py-1 rounded-full">
                    Most Popular 🔥
                  </span>
                </div>
                <div className="text-3xl mb-3">⭐</div>
                <h3 className="text-2xl font-bold text-white mb-2">Professional</h3>
                <p className="text-gray-300 text-sm mb-4">Full platform access</p>

                <div className="mb-1">
                  <span className="text-5xl font-extrabold text-green-400">RWF 5,000</span>
                  <span className="text-gray-300 text-sm ml-2">/ month</span>
                </div>
                <p className="text-gray-300 text-xs mb-6">Billed monthly — cancel anytime</p>

                <p className="text-gray-200 text-sm leading-relaxed mb-6">
                  Full platform access to find, apply for and secure your perfect rental property
                </p>

                <Link
                  href="/register"
                  className="block w-full text-center py-3 px-4 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white font-semibold text-sm transition-colors mb-2"
                >
                  Upgrade for RWF 5,000/month
                </Link>
                <p className="text-center text-xs text-gray-400 mb-8">
                  Cancel anytime. No lock-in.
                </p>

                <div>
                  <p className="text-xs font-bold text-gray-300 uppercase tracking-wider mb-3">
                    Full access to everything:
                  </p>
                  <ul className="space-y-2.5">
                    {TENANT_PRO_FEATURES.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-gray-200">
                        <span className="text-green-400 shrink-0">✅</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── LANDLORD PRICING ── */}
      {userType === 'landlord' && (
        <section className="bg-white pb-20 px-6">
          <div className="max-w-6xl mx-auto">
            <p className="text-center text-gray-500 text-base mb-10">
              Pay <strong className="text-gray-800">RWF 10,000 once</strong> to register.
              List properties free. Only pay <strong className="text-gray-800">2%</strong> when
              rent is collected.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
              {/* Card 1 — Registration */}
              <div className="border-2 border-purple-300 rounded-2xl p-8 bg-white">
                <div className="mb-5">
                  <span className="text-xs font-bold bg-purple-100 text-purple-700 px-3 py-1 rounded-full">
                    One-time registration
                  </span>
                </div>
                <div className="text-3xl mb-3">🏠</div>
                <h3 className="text-2xl font-bold text-[#1e2a4a] mb-2">Landlord Registration</h3>
                <p className="text-gray-400 text-sm mb-4">Pay once. Use HausLink forever.</p>
                <div className="mb-1">
                  <span className="text-5xl font-extrabold text-purple-600">RWF 10,000</span>
                </div>
                <p className="text-gray-400 text-sm mb-1">One-time registration</p>
                <div className="flex flex-col gap-1 mb-5">
                  <span className="text-green-600 font-bold text-sm">✅ No monthly fees. Ever.</span>
                  <span className="text-green-600 font-semibold text-sm">✅ Lifetime landlord access</span>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  Register once and list unlimited properties. Only pay 2% when tenants pay rent.
                </p>
                <Link
                  href="/register"
                  className="block w-full text-center py-3 px-4 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-semibold text-sm transition-colors mb-1"
                >
                  Register as Landlord — RWF 10,000
                </Link>
                <p className="text-center text-xs text-gray-400 mb-8">
                  One-time fee. No monthly charges.
                </p>
                <ul className="space-y-2.5">
                  {LANDLORD_REG_FEATURES.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="text-green-500 shrink-0">✅</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card 2 — Transaction Fee */}
              <div className="bg-[#1e2a4a] rounded-2xl p-8 text-white shadow-2xl">
                <div className="mb-5">
                  <span className="text-xs font-bold bg-amber-400 text-amber-900 px-3 py-1 rounded-full">
                    Only when rent moves
                  </span>
                </div>
                <div className="text-3xl mb-3">💳</div>
                <h3 className="text-2xl font-bold text-white mb-2">Transaction Fee</h3>
                <p className="text-gray-300 text-sm mb-4">Applied automatically on each payment</p>
                <div className="mb-1">
                  <span className="text-6xl font-extrabold text-green-400">2%</span>
                </div>
                <p className="text-white text-sm mb-1">of each rent payment collected</p>
                <p className="text-gray-400 text-xs mb-6">
                  No payment collected — no fee. Ever.
                </p>

                <div className="bg-[#152038] rounded-xl p-4 mb-6 text-sm">
                  <p className="text-gray-300 font-bold mb-3 text-xs uppercase tracking-wide">
                    Example:
                  </p>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-300">Tenant pays rent:</span>
                      <span className="text-white font-medium">RWF 450,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">HausLink fee (2%):</span>
                      <span className="text-amber-400 font-semibold">RWF 9,000</span>
                    </div>
                    <div className="flex justify-between border-t border-gray-600 pt-2">
                      <span className="text-gray-200 font-semibold">You receive:</span>
                      <span className="text-green-400 font-bold">RWF 441,000</span>
                    </div>
                  </div>
                </div>

                <p className="text-gray-200 text-sm leading-relaxed mb-6">
                  We only earn when you earn. No rent collected — no fee charged. Simple and fair.
                </p>

                <div className="mb-6">
                  <p className="text-xs font-bold text-gray-300 uppercase tracking-wider mb-3">
                    What this covers:
                  </p>
                  <ul className="space-y-2.5">
                    {LANDLORD_TRANSACTION_COVERS.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-gray-200">
                        <span className="text-green-400 shrink-0">✅</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-4">
                  <p className="text-xs font-bold uppercase tracking-wide mb-3 text-gray-500">
                    📊 Annual income example:
                  </p>
                  <div className="bg-gray-100 rounded-lg p-3 text-xs space-y-2">
                    <p className="text-gray-500">2 properties × RWF 450,000/month:</p>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Annual rent:</span>
                      <span className="font-medium text-gray-800">RWF 10,800,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">HausLink 2% total:</span>
                      <span className="font-medium text-gray-800">RWF 216,000</span>
                    </div>
                    <div className="flex justify-between border-t border-gray-200 pt-2">
                      <span className="font-semibold text-gray-800">You keep:</span>
                      <span className="font-bold text-green-600">RWF 10,584,000</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 3 — Featured Listing */}
              <div className="border-2 border-purple-400 rounded-2xl p-8 bg-white">
                <div className="mb-5">
                  <span className="text-xs font-bold bg-purple-100 text-purple-700 px-3 py-1 rounded-full">
                    Optional add-on
                  </span>
                </div>
                <div className="text-3xl mb-3">🌟</div>
                <h3 className="text-2xl font-bold text-[#1e2a4a] mb-2">Featured Listing</h3>
                <p className="text-gray-400 text-sm mb-4">Per property. Completely optional.</p>
                <div className="mb-1">
                  <span className="text-4xl font-extrabold text-purple-600">RWF 25,000</span>
                </div>
                <p className="text-gray-400 text-sm mb-1">per property / month</p>
                <p className="text-gray-400 text-sm mb-5">or RWF 5,000 per week</p>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  Make your property impossible to miss. Get seen first by the most serious tenants.
                </p>
                <Link
                  href="/landlord/properties"
                  className="block w-full text-center py-3 px-4 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-semibold text-sm transition-colors mb-8"
                >
                  Feature a Property
                </Link>
                <ul className="space-y-2.5 mb-6">
                  {LANDLORD_FEATURED_FEATURES.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="text-purple-500 shrink-0">✅</span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-sm space-y-2">
                  <div className="flex justify-between text-gray-500">
                    <span>Standard listing:</span>
                    <span>avg 89 views/month</span>
                  </div>
                  <div className="flex justify-between text-gray-700 font-medium">
                    <span>Featured listing:</span>
                    <span>avg 312 views/month</span>
                  </div>
                  <div className="border-t border-gray-200 pt-2">
                    <span className="text-green-600 font-bold">3.5x more visibility</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── HOW IT WORKS ── */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1e2a4a] text-center mb-14">
            How HausLink Pricing Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Tenants */}
            <div>
              <h3 className="text-lg font-bold text-[#1e2a4a] mb-7">🔑 For Tenants</h3>
              <div className="space-y-7">
                {[
                  {
                    n: 1,
                    title: 'Sign up free — browse properties',
                    desc: 'Create your account in 2 minutes. Browse property photos, location and prices with no payment required.',
                  },
                  {
                    n: 2,
                    title: 'Subscribe for RWF 5,000/month',
                    desc: 'Unlock full access instantly — descriptions, landlord contacts, applications, messaging and everything else.',
                  },
                  {
                    n: 3,
                    title: 'Contact landlords and apply',
                    desc: 'Message landlords directly, submit applications and track your status in real time.',
                  },
                  {
                    n: 4,
                    title: 'Move in and manage your tenancy',
                    desc: 'Sign your lease, pay rent securely and manage maintenance requests — all in one place.',
                  },
                ].map(({ n, title, desc }) => (
                  <div key={n} className="flex gap-4">
                    <div className="h-8 w-8 rounded-full bg-indigo-500 text-white text-sm font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {n}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">{title}</p>
                      <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Landlords */}
            <div>
              <h3 className="text-lg font-bold text-[#1e2a4a] mb-7">🏠 For Landlords</h3>
              <div className="space-y-7">
                {[
                  {
                    n: 1,
                    title: 'Sign up free',
                    desc: 'Create your landlord account in minutes. No payment required to register your email and profile.',
                  },
                  {
                    n: 2,
                    title: 'Pay RWF 10,000 once to activate',
                    desc: 'A single one-time registration fee activates your landlord account permanently. No subscriptions. No renewals. Ever.',
                  },
                  {
                    n: 3,
                    title: 'List properties and receive applications',
                    desc: 'List unlimited properties for free. Verified tenants apply — review their profiles and approve your ideal tenant.',
                  },
                  {
                    n: 4,
                    title: 'Collect rent — pay only 2% per transaction',
                    desc: 'Tenant pays rent through HausLink. You receive 98% directly. 2% is deducted only on successful payments.',
                  },
                ].map(({ n, title, desc }) => (
                  <div key={n} className="flex gap-4">
                    <div className="h-8 w-8 rounded-full bg-green-500 text-white text-sm font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {n}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">{title}</p>
                      <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PRICING SUMMARY ── */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-[#1e2a4a] text-center mb-8">
            The Full Pricing Picture
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <p className="font-bold text-[#1e2a4a] mb-4 flex items-center gap-2">
                🔑 Tenants
              </p>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">Starter (browse only)</span>
                  <span className="font-bold text-green-600">FREE</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-gray-600">Professional (full access)</span>
                  <span className="font-bold text-[#1e2a4a]">RWF 5,000/month</span>
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-4">Cancel anytime. No long-term contract.</p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
              <p className="font-bold text-[#1e2a4a] mb-4 flex items-center gap-2">
                🏠 Landlords
              </p>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">Registration (once only)</span>
                  <span className="font-bold text-purple-600">RWF 10,000</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">Per rent transaction</span>
                  <span className="font-bold text-[#1e2a4a]">2%</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-gray-600">Featured listing (optional)</span>
                  <span className="font-bold text-gray-500">RWF 25,000/mo</span>
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-4">
                RWF 10,000 once — then only 2% per transaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRANSPARENCY ── */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1e2a4a] mb-3">
              We Believe in Full Transparency
            </h2>
            <p className="text-gray-400 text-lg font-medium">No surprises. Ever.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                title: 'No Hidden Fees',
                desc: 'The price you see is the price you pay. Always.',
              },
              {
                title: 'Tenants Cancel Anytime',
                desc: 'No long-term contracts. Cancel your subscription with one click and keep access until month end.',
              },
              {
                title: 'Landlords Pay Once, Forever',
                desc: 'RWF 10,000 is paid one time. You will never be charged a subscription or monthly fee.',
              },
              {
                title: 'Secure Payments',
                desc: 'All transactions are encrypted and processed securely via Stripe, MTN MoMo and Airtel.',
              },
            ].map(({ title, desc }) => (
              <div key={title} className="border-2 border-green-200 rounded-2xl p-6 bg-white">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">✅</span>
                  <h3 className="text-base font-bold text-[#1e2a4a]">{title}</h3>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1e2a4a] text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <FAQItem
                key={i}
                question={faq.question}
                answer={faq.answer}
                isOpen={openFaq === i}
                onToggle={() => setOpenFaq(openFaq === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1e2a4a] text-center mb-12">
            What Our Members Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <StarRating count={t.stars} />
                <p className="text-gray-600 text-sm leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div
                    className={`h-10 w-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0 ${t.colorClass}`}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-400">
                      {t.role} · {t.plan}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-20 px-6 text-center" style={{ backgroundColor: '#1e2a4a' }}>
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Ready to Get Started?</h2>
          <p className="text-gray-300 text-lg">
            Join thousands of landlords and tenants already using HausLink across East Africa
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              href="/register"
              className="px-6 py-3 text-sm font-semibold text-white bg-indigo-500 hover:bg-indigo-600 rounded-lg transition-colors"
            >
              I&apos;m a Tenant — Sign Up Free
            </Link>
            <div className="flex flex-col items-center gap-1">
              <Link
                href="/register"
                className="px-6 py-3 text-sm font-semibold text-white border-2 border-green-500 hover:bg-green-500/10 rounded-lg transition-colors"
              >
                Register as Landlord — RWF 10,000
              </Link>
              <span className="text-xs text-gray-400">One-time fee. No monthly charges.</span>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-6 pt-6 border-t border-gray-700 text-sm text-gray-400">
            <span>🔒 SSL Secured</span>
            <span>🇷🇼 Built for Rwanda</span>
            <span>⭐ 4.9 Rated</span>
            <span>💚 No hidden fees</span>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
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
                { label: 'Features', href: '/#features' },
                { label: 'Pricing', href: '/pricing' },
                { label: 'Terms of Service', href: '/terms' },
                { label: 'Privacy Policy', href: '/privacy' },
              ].map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Support &amp; Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">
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
    </div>
  );
}




