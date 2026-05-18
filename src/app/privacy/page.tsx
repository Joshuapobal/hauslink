'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const NAV_LINKS = [
  { label: 'Features', href: '/#features' },
  { label: 'Testimonials', href: '/#testimonials' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'FAQ', href: '/#faq' },
];

const TOC_ITEMS = [
  { id: 'section-1', label: '1. Our Commitment to Privacy' },
  { id: 'section-2', label: '2. Who This Policy Applies To' },
  { id: 'section-3', label: '3. Information We Collect' },
  { id: 'section-4', label: '4. How We Collect Information' },
  { id: 'section-5', label: '5. How We Use Your Information' },
  { id: 'section-6', label: '6. Who We Share Data With' },
  { id: 'section-7', label: '7. Data Storage & Security' },
  { id: 'section-8', label: '8. Cookies & Tracking' },
  { id: 'section-9', label: '9. Your Privacy Rights' },
  { id: 'section-10', label: "10. Children's Privacy" },
  { id: 'section-11', label: '11. Data Retention' },
  { id: 'section-12', label: '12. International Data Transfers' },
  { id: 'section-13', label: '13. Changes to This Policy' },
  { id: 'section-14', label: '14. Contact & Complaints' },
];

// ─── Layout helpers ───────────────────────────────────────────────────────────

function SectionHead({ n, title }: { n: number; title: string }) {
  return (
    <div className="pt-10 pb-5 border-t border-gray-100">
      <h2 className="text-xl sm:text-2xl font-bold text-[#1e2a4a]">
        <span className="text-purple-600">{n}.</span> {title}
      </h2>
    </div>
  );
}

function SubHead({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-semibold text-gray-900 text-base mt-7 mb-2">{children}</h3>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="text-gray-700 text-base leading-relaxed">{children}</p>;
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 mt-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-gray-700 text-base leading-relaxed">
          <span className="text-green-500 shrink-0 mt-0.5">✅</span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5 mt-3 ml-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-gray-700 text-base leading-relaxed">
          <span className="text-gray-400 shrink-0 font-bold mt-0.5">—</span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function InfoBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 my-4">
      <div className="flex items-start gap-2 text-blue-800 text-sm leading-relaxed">
        <span className="shrink-0 mt-0.5">ℹ️</span>
        <div>{children}</div>
      </div>
    </div>
  );
}

function WarningBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-xl p-4 my-4">
      <div className="flex items-start gap-2 text-red-800 text-sm leading-relaxed">
        <span className="shrink-0 mt-0.5">⚠️</span>
        <div>{children}</div>
      </div>
    </div>
  );
}

function DataGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mb-4">
      <p className="font-semibold text-gray-800 text-sm mb-1">{title}</p>
      <BulletList items={items} />
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function PrivacyPage() {
  const [activeSection, setActiveSection] = useState('section-1');
  const [showBackTop, setShowBackTop] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-10% 0% -78% 0%', threshold: 0 }
    );
    TOC_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const handleDownload = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white text-black">

      {/* ── NAVBAR ── */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-3 shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/hauslink-logo.png" alt="" width={48} height={48} className="object-contain" />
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
                className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link href="/login" className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors">
              Log in
            </Link>
            <Link href="/register" className="px-4 py-2 text-sm font-semibold text-white rounded-lg bg-indigo-500 hover:bg-indigo-600 transition-colors">
              Start Free
            </Link>
          </div>
        </div>
      </header>

      {/* ── HERO ── */}
      <section style={{ backgroundColor: '#1e2a4a' }} className="py-14 px-6 text-center">
        <div className="max-w-3xl mx-auto space-y-5">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold bg-white/10 text-white">
            🔒 Privacy Document
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
            Privacy Policy
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed">
            We are committed to protecting your personal information
            <br className="hidden sm:block" />
            and being transparent about how we use it
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {[
              { icon: '📅', text: 'Last updated: 15 May 2026' },
              { icon: '🌍', text: 'Jurisdiction: Rwanda' },
              { icon: '📧', text: 'Questions: privacy@hauslink.com' },
            ].map(({ icon, text }) => (
              <span
                key={text}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white/10 text-gray-200 border border-white/20"
              >
                {icon} {text}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── BODY ── */}
      <div className="flex-1 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 flex gap-8 items-start">

          {/* ── SIDEBAR ── */}
          <aside className="hidden lg:block w-60 xl:w-64 shrink-0">
            <div className="sticky top-24">
              <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
                <p className="font-bold text-gray-900 text-sm mb-3">Contents</p>
                <nav className="space-y-0.5">
                  {TOC_ITEMS.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => scrollTo(item.id)}
                      className={`w-full text-left text-xs py-1.5 px-2.5 rounded-lg transition-colors leading-snug ${
                        activeSection === item.id
                          ? 'bg-purple-50 text-purple-700 font-semibold'
                          : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </nav>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <button
                    onClick={handleDownload}
                    className="w-full flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                  >
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download PDF
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* ── MAIN CONTENT ── */}
          <main className="flex-1 min-w-0 max-w-3xl">

            {/* Plain English Summary */}
            <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-2">
              <p className="font-bold text-green-800 text-lg mb-2">✅ Plain English Summary</p>
              <p className="text-green-700 text-sm mb-4">Here is what this policy means in simple terms:</p>
              <ul className="space-y-2">
                {[
                  'We collect only what we need to run HausLink',
                  'We never sell your data to anyone',
                  'Your payment details are encrypted and secure',
                  'You can request your data or delete your account anytime',
                  'We use cookies only to make the platform work better',
                  'We comply with Rwanda data protection law',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2 text-green-800 text-sm leading-relaxed">
                    <span className="shrink-0">✅</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            {/* ── SECTION 1 ── */}
            <section id="section-1" className="scroll-mt-20 pb-8">
              <SectionHead n={1} title="Our Commitment to Privacy" />
              <div className="space-y-4">
                <P>
                  HausLink (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) is committed to protecting the privacy and personal data of all users of our platform. This Privacy Policy explains what information we collect, why we collect it, how we use it, and what rights you have over your data.
                </P>
                <P>
                  We comply with the Rwanda Data Protection Law (Law No. 058/2021) and applicable East African data protection regulations.
                </P>
                <P>
                  By using HausLink, you consent to the practices described in this Privacy Policy. If you do not agree, please do not use our platform.
                </P>
              </div>
            </section>

            {/* ── SECTION 2 ── */}
            <section id="section-2" className="scroll-mt-20 pb-8">
              <SectionHead n={2} title="Who This Policy Applies To" />
              <div className="space-y-4">
                <P>This Privacy Policy applies to:</P>
                <BulletList items={[
                  'All registered users (landlords and tenants)',
                  'Visitors to hauslink.com',
                  'Anyone who contacts HausLink support',
                  'Anyone who uses the HausLink mobile app',
                ]} />
                <P>
                  This policy does not apply to third-party websites or services linked from HausLink. We recommend reading the privacy policies of any external sites you visit.
                </P>
              </div>
            </section>

            {/* ── SECTION 3 ── */}
            <section id="section-3" className="scroll-mt-20 pb-8">
              <SectionHead n={3} title="Information We Collect" />
              <div className="space-y-2">
                <SubHead>3.1 Information You Provide Directly</SubHead>
                <div className="bg-gray-50 border border-gray-100 rounded-xl p-5 space-y-4 mt-3">
                  <DataGroup
                    title="Registration Information:"
                    items={[
                      'Full name',
                      'Email address',
                      'Phone number',
                      'WhatsApp number',
                      'Date of birth',
                      'National ID number',
                      'Profile photo',
                      'Address',
                    ]}
                  />
                  <DataGroup
                    title="For Tenants (application forms):"
                    items={[
                      'Employment status and employer details',
                      'Monthly income information',
                      'Identity documents (National ID, passport)',
                      'Proof of income documents',
                      'Bank statements',
                      'Employment and reference letters',
                    ]}
                  />
                  <DataGroup
                    title="For Landlords (property listings):"
                    items={[
                      'Property address and location',
                      'Property photos and descriptions',
                      'Bank account details for payments',
                      'Property title documents',
                    ]}
                  />
                  <DataGroup
                    title="Payment Information:"
                    items={[
                      'Mobile money account numbers',
                      'Card details (encrypted — never stored on our servers)',
                      'Payment transaction history',
                      'Billing address',
                    ]}
                  />
                  <DataGroup
                    title="Communication Data:"
                    items={[
                      'Messages sent through HausLink',
                      'Support tickets and emails',
                      'Feedback and reviews',
                    ]}
                  />
                </div>

                <SubHead>3.2 Information We Collect Automatically</SubHead>
                <P>When you use HausLink we automatically collect:</P>
                <BulletList items={[
                  'IP address and approximate location',
                  'Device type and operating system',
                  'Browser type and version',
                  'Pages visited and time spent',
                  'Features used and actions taken',
                  'Login times and session duration',
                  'Crash reports and error logs',
                ]} />

                <SubHead>3.3 Information from Third Parties</SubHead>
                <P>We may receive information from:</P>
                <BulletList items={[
                  'MTN Mobile Money and Airtel Money (payment confirmation data only)',
                  'Stripe (payment processing data)',
                  'Google Maps (location data for listings)',
                  'Identity verification services',
                ]} />
              </div>
            </section>

            {/* ── SECTION 4 ── */}
            <section id="section-4" className="scroll-mt-20 pb-8">
              <SectionHead n={4} title="How We Collect Information" />
              <div className="space-y-4">
                <P>We collect information through:</P>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                  {[
                    {
                      title: 'Direct input',
                      desc: 'When you register, update your profile, submit an application, create a listing, send a message, or contact support.',
                    },
                    {
                      title: 'Automated collection',
                      desc: 'Through cookies, server logs, and analytics tools when you browse and use the platform.',
                    },
                    {
                      title: 'Payment processing',
                      desc: "When you make or receive payments through HausLink's payment partners.",
                    },
                    {
                      title: 'Third-party services',
                      desc: 'When you use integrations such as Google Maps or social login options.',
                    },
                  ].map(({ title, desc }) => (
                    <div key={title} className="bg-gray-50 border border-gray-100 rounded-xl p-4">
                      <p className="font-semibold text-gray-900 text-sm mb-1">{title}</p>
                      <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ── SECTION 5 ── */}
            <section id="section-5" className="scroll-mt-20 pb-8">
              <SectionHead n={5} title="How We Use Your Information" />
              <div className="space-y-5">
                <P>We use your information to:</P>

                <div>
                  <p className="font-semibold text-gray-800 text-sm mb-1">Platform Operation:</p>
                  <CheckList items={[
                    'Create and manage your account',
                    'Match tenants with suitable properties',
                    'Process rental applications',
                    'Facilitate landlord-tenant communication',
                    'Process rent payments and subscriptions',
                    'Generate receipts and financial reports',
                    'Handle maintenance requests',
                  ]} />
                </div>

                <div>
                  <p className="font-semibold text-gray-800 text-sm mb-1">Safety &amp; Security:</p>
                  <CheckList items={[
                    'Verify user identities',
                    'Detect and prevent fraud',
                    'Investigate reported violations',
                    'Enforce our Terms of Service',
                    'Protect platform integrity',
                  ]} />
                </div>

                <div>
                  <p className="font-semibold text-gray-800 text-sm mb-1">Communication:</p>
                  <CheckList items={[
                    'Send account notifications',
                    'Payment confirmations and reminders',
                    'Application status updates',
                    'Maintenance request updates',
                    'Important platform announcements',
                  ]} />
                </div>

                <div>
                  <p className="font-semibold text-gray-800 text-sm mb-1">Improvement:</p>
                  <CheckList items={[
                    'Analyse how users interact with the platform',
                    'Fix bugs and technical issues',
                    'Develop new features based on usage patterns',
                    'Conduct user research and surveys',
                  ]} />
                </div>

                <div>
                  <p className="font-semibold text-gray-800 text-sm mb-1">Legal Compliance:</p>
                  <CheckList items={[
                    'Comply with Rwanda tax regulations',
                    'Respond to lawful government requests',
                    'Resolve legal disputes',
                    'Maintain required business records',
                  ]} />
                </div>

                <div className="bg-red-50 border border-red-200 rounded-xl p-5 mt-2">
                  <p className="font-bold text-red-800 text-sm mb-3">What we NEVER do with your data:</p>
                  <ul className="space-y-2">
                    {[
                      'Sell your personal data to any third party',
                      'Share your data with advertisers',
                      'Use your data to send unsolicited commercial messages from third parties',
                      'Use your National ID for purposes beyond identity verification',
                      'Share your income details with anyone other than the landlord of a property you apply for',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2 text-red-800 text-sm leading-relaxed">
                        <span className="shrink-0">🚫</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* ── SECTION 6 ── */}
            <section id="section-6" className="scroll-mt-20 pb-8">
              <SectionHead n={6} title="Who We Share Data With" />
              <div className="space-y-5">
                <P>We share your data only in the following circumstances:</P>

                <div className="space-y-4">
                  {[
                    {
                      title: 'Between Users (with your consent)',
                      body: "When a tenant applies for a property, their application details are shared with the relevant landlord only. This includes name, contact details, income information and uploaded documents.",
                    },
                    {
                      title: 'Payment Partners',
                      body: "We share necessary payment data with MTN Mobile Money (Rwanda), Airtel Money (Rwanda), and Stripe (international card processing). These partners process payments on our behalf and have their own privacy policies governing their data use.",
                    },
                    {
                      title: 'Service Providers',
                      body: "We use trusted third-party services for email delivery, SMS alerts, cloud document storage, anonymous analytics, and Google Maps for property locations. All service providers are contractually bound to protect your data.",
                    },
                    {
                      title: 'Legal Requirements',
                      body: "We may disclose your data if required by Rwanda law, court order, or government authority. We will notify you of such requests unless prohibited by law.",
                    },
                    {
                      title: 'Business Transfers',
                      body: "If HausLink is acquired or merged with another company, your data may be transferred. You will be notified of any such transfer and your rights will be protected.",
                    },
                  ].map(({ title, body }) => (
                    <div key={title} className="border border-gray-200 rounded-xl p-5">
                      <p className="font-semibold text-gray-900 text-sm mb-2">{title}</p>
                      <p className="text-gray-700 text-sm leading-relaxed">{body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ── SECTION 7 ── */}
            <section id="section-7" className="scroll-mt-20 pb-8">
              <SectionHead n={7} title="Data Storage & Security" />
              <div className="space-y-1">
                <SubHead>7.1 Where We Store Your Data</SubHead>
                <P>
                  Your data is stored on secure servers hosted in Rwanda and the European Union (for backup purposes) in compliance with Rwanda data protection law.
                </P>

                <SubHead>7.2 Security Measures</SubHead>
                <P>We protect your data using:</P>
                <CheckList items={[
                  'SSL/TLS encryption for all data transmitted to and from HausLink',
                  'AES-256 encryption for stored documents',
                  'Secure password hashing (bcrypt)',
                  'Two-factor authentication (optional)',
                  'Regular security audits',
                  'Access controls limiting data access to authorised HausLink staff only',
                  'Automatic session expiry',
                ]} />

                <SubHead>7.3 Payment Security</SubHead>
                <P>
                  Credit and debit card details are processed by Stripe and never stored on HausLink servers. Mobile Money transactions are processed through official MTN and Airtel APIs.
                </P>
                <InfoBox>
                  We are PCI-DSS compliant for card data handling. Your full card number is never transmitted to or stored by HausLink at any point.
                </InfoBox>

                <SubHead>7.4 Document Security</SubHead>
                <P>
                  Documents you upload (ID, payslips, bank statements) are encrypted at rest and accessible only to:
                </P>
                <BulletList items={[
                  'You (the uploader)',
                  'The landlord of properties you have applied for',
                  'HausLink administrators for verification purposes only',
                ]} />

                <SubHead>7.5 Data Breaches</SubHead>
                <P>
                  In the event of a data breach that affects your personal data, we will notify you within 72 hours as required by Rwanda law, and take immediate steps to contain the breach.
                </P>
                <WarningBox>
                  If you suspect your HausLink account has been compromised, contact support@hauslink.com immediately or call +250 788 347 887.
                </WarningBox>
              </div>
            </section>

            {/* ── SECTION 8 ── */}
            <section id="section-8" className="scroll-mt-20 pb-8">
              <SectionHead n={8} title="Cookies & Tracking" />
              <div className="space-y-1">
                <SubHead>8.1 What Are Cookies</SubHead>
                <P>
                  Cookies are small text files stored on your device when you visit HausLink. They help us remember your preferences and improve your experience.
                </P>

                <SubHead>8.2 Types of Cookies We Use</SubHead>
                <div className="space-y-3 mt-3">
                  {[
                    {
                      title: 'Essential Cookies',
                      badge: 'Required',
                      badgeColor: 'bg-red-100 text-red-700',
                      desc: 'Necessary for the platform to function. Cannot be disabled.',
                      items: ['Session management (keeping you logged in)', 'Security tokens (CSRF protection)', 'Language preferences'],
                    },
                    {
                      title: 'Performance Cookies',
                      badge: 'Optional',
                      badgeColor: 'bg-blue-100 text-blue-700',
                      desc: 'Help us understand how the platform is used.',
                      items: ['Page visit analytics', 'Feature usage tracking', 'Error and crash reporting'],
                    },
                    {
                      title: 'Preference Cookies',
                      badge: 'Optional',
                      badgeColor: 'bg-purple-100 text-purple-700',
                      desc: 'Remember your settings between sessions.',
                      items: ['Dashboard layout preferences', 'Filter and sort preferences', 'Notification settings'],
                    },
                  ].map(({ title, badge, badgeColor, desc, items }) => (
                    <div key={title} className="border border-gray-200 rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-gray-900 text-sm">{title}</p>
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${badgeColor}`}>{badge}</span>
                      </div>
                      <p className="text-gray-500 text-xs mb-2">{desc}</p>
                      <BulletList items={items} />
                    </div>
                  ))}
                </div>

                <SubHead>8.3 Managing Cookies</SubHead>
                <P>
                  You can control cookies through your browser settings. Disabling essential cookies may affect platform functionality. You can opt out of performance and preference cookies in your account Settings under Privacy &amp; Data.
                </P>

                <SubHead>8.4 Third-Party Cookies</SubHead>
                <P>
                  Google Maps may set cookies when you view property maps. These are governed by Google&rsquo;s Privacy Policy and are not under HausLink&rsquo;s control.
                </P>
              </div>
            </section>

            {/* ── SECTION 9 ── */}
            <section id="section-9" className="scroll-mt-20 pb-8">
              <SectionHead n={9} title="Your Privacy Rights" />
              <div className="space-y-4">
                <P>
                  Under Rwanda Data Protection Law and applicable regulations, you have the following rights:
                </P>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                  {[
                    {
                      title: 'Right to Access',
                      desc: 'Request a copy of all personal data we hold about you. We will respond within 30 days.',
                    },
                    {
                      title: 'Right to Correction',
                      desc: 'Update or correct your personal information at any time through your account Settings or by contacting us.',
                    },
                    {
                      title: 'Right to Deletion',
                      desc: 'Request deletion of your account and personal data. We will delete your data within 30 days except where required by law.',
                    },
                    {
                      title: 'Right to Data Portability',
                      desc: 'Request your data in a machine-readable format (JSON or CSV) for transfer to another service.',
                    },
                    {
                      title: 'Right to Object',
                      desc: 'Object to specific uses of your data, including marketing communications.',
                    },
                    {
                      title: 'Right to Restrict Processing',
                      desc: 'Request that we limit how we use your data while a complaint is being resolved.',
                    },
                  ].map(({ title, desc }) => (
                    <div key={title} className="bg-purple-50 border border-purple-100 rounded-xl p-4">
                      <p className="font-semibold text-purple-900 text-sm mb-1">{title}</p>
                      <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
                    </div>
                  ))}
                </div>
                <InfoBox>
                  To exercise any of these rights, go to your account Settings under Privacy &amp; Data, or email{' '}
                  <a href="mailto:privacy@hauslink.com" className="text-blue-700 underline font-medium">privacy@hauslink.com</a>.
                  We respond to all privacy requests within 30 days.
                </InfoBox>
              </div>
            </section>

            {/* ── SECTION 10 ── */}
            <section id="section-10" className="scroll-mt-20 pb-8">
              <SectionHead n={10} title="Children's Privacy" />
              <div className="space-y-4">
                <P>
                  HausLink is not intended for use by anyone under the age of 18. We do not knowingly collect personal data from children under 18.
                </P>
                <P>
                  If you believe a child under 18 has provided us with personal data, please contact{' '}
                  <a href="mailto:privacy@hauslink.com" className="text-purple-600 hover:underline">privacy@hauslink.com</a>{' '}
                  immediately. We will delete such data promptly upon verification.
                </P>
              </div>
            </section>

            {/* ── SECTION 11 ── */}
            <section id="section-11" className="scroll-mt-20 pb-8">
              <SectionHead n={11} title="Data Retention" />
              <div className="space-y-4">
                <P>We retain your data for the following periods:</P>
                <div className="overflow-hidden border border-gray-200 rounded-xl mt-2">
                  {[
                    { type: 'Account data', period: '2 years after account deletion', note: 'For legal compliance purposes' },
                    { type: 'Payment records', period: '7 years', note: 'As required by Rwanda tax law' },
                    { type: 'Application documents', period: '1 year after tenancy ends', note: 'Or after application is withdrawn' },
                    { type: 'Messages', period: '2 years from date of message', note: '' },
                    { type: 'Platform analytics', period: 'Indefinitely (anonymised)', note: 'For platform improvement' },
                  ].map(({ type, period, note }, i) => (
                    <div
                      key={type}
                      className={`flex flex-col sm:flex-row sm:items-center gap-1 px-5 py-3.5 text-sm ${i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}
                    >
                      <span className="font-medium text-gray-900 sm:w-48 shrink-0">{type}</span>
                      <span className="text-gray-700">{period}</span>
                      {note && <span className="text-gray-400 sm:ml-auto text-xs">{note}</span>}
                    </div>
                  ))}
                </div>
                <P>
                  After the retention period, data is securely deleted from all HausLink systems and backups.
                </P>
              </div>
            </section>

            {/* ── SECTION 12 ── */}
            <section id="section-12" className="scroll-mt-20 pb-8">
              <SectionHead n={12} title="International Data Transfers" />
              <div className="space-y-4">
                <P>
                  Some of our service providers are located outside Rwanda. When we transfer data internationally we ensure:
                </P>
                <CheckList items={[
                  'Transfers comply with Rwanda Data Protection Law requirements',
                  'Receiving countries provide adequate data protection standards',
                  'Contractual data protection agreements are in place',
                  'Your rights are maintained regardless of where data is processed',
                ]} />
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 mt-2">
                  <p className="font-semibold text-gray-900 text-sm mb-3">Countries where data may be processed:</p>
                  <div className="space-y-2 text-sm text-gray-700">
                    <div className="flex items-start gap-2">
                      <span className="shrink-0">🇷🇼</span>
                      <span><strong>Rwanda</strong> — primary location for all user data</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="shrink-0">🇪🇺</span>
                      <span><strong>European Union</strong> — backup servers (GDPR compliant)</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="shrink-0">🇺🇸</span>
                      <span><strong>United States</strong> — Stripe payment processing (Standard Contractual Clauses in place)</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* ── SECTION 13 ── */}
            <section id="section-13" className="scroll-mt-20 pb-8">
              <SectionHead n={13} title="Changes to This Policy" />
              <div className="space-y-4">
                <P>
                  We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements.
                </P>
                <P>When we make significant changes we will:</P>
                <BulletList items={[
                  'Update the "Last updated" date at the top of this page',
                  'Send an email notification to all registered users',
                  'Display a notice in the platform for 30 days after changes',
                ]} />
                <P>
                  Your continued use of HausLink after changes are notified constitutes acceptance of the updated policy.
                </P>
              </div>
            </section>

            {/* ── SECTION 14 ── */}
            <section id="section-14" className="scroll-mt-20 pb-8">
              <SectionHead n={14} title="Contact & Complaints" />
              <div className="space-y-5">
                <P>For privacy questions or to exercise your rights, contact us:</P>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 text-center">
                    <span className="text-3xl block mb-3">📧</span>
                    <p className="font-semibold text-gray-900 text-sm mb-1">Privacy Officer</p>
                    <a href="mailto:privacy@hauslink.com" className="text-purple-600 text-sm hover:underline block">
                      privacy@hauslink.com
                    </a>
                    <p className="text-gray-400 text-xs mt-1">Response within 5 business days</p>
                  </div>
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 text-center">
                    <span className="text-3xl block mb-3">💬</span>
                    <p className="font-semibold text-gray-900 text-sm mb-1">General Support</p>
                    <a href="mailto:support@hauslink.com" className="text-purple-600 text-sm hover:underline block">
                      support@hauslink.com
                    </a>
                    <a href="tel:+250788347887" className="text-purple-600 text-sm hover:underline block mt-1">
                      +250 788 347 887
                    </a>
                    <p className="text-gray-400 text-xs mt-1">Response within 24 hours</p>
                  </div>
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 text-center">
                    <span className="text-3xl block mb-3">📍</span>
                    <p className="font-semibold text-gray-900 text-sm mb-1">Postal Address</p>
                    <p className="text-gray-600 text-sm">HausLink Privacy Officer</p>
                    <p className="text-gray-600 text-sm">HausLink Ltd</p>
                    <p className="text-gray-600 text-sm">Kigali, Rwanda</p>
                  </div>
                </div>

                <div className="border-2 border-blue-200 rounded-xl p-6 bg-blue-50">
                  <p className="font-bold text-blue-900 text-base mb-4">How to Make a Privacy Complaint</p>
                  <div className="space-y-3">
                    {[
                      { n: 1, text: 'Contact us at privacy@hauslink.com with details of your complaint' },
                      { n: 2, text: 'We acknowledge within 2 business days and investigate within 30 days' },
                      { n: 3, text: 'We provide a written response with our findings and any remedial action taken' },
                      {
                        n: 4,
                        text: 'If unsatisfied, escalate to the Rwanda Data Protection Authority',
                        link: true,
                      },
                    ].map(({ n, text, link }) => (
                      <div key={n} className="flex gap-3">
                        <div className="h-6 w-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {n}
                        </div>
                        <p className="text-blue-800 text-sm leading-relaxed">
                          {text}
                          {link && (
                            <span className="font-semibold text-blue-700"> (Rwanda Data Protection Authority)</span>
                          )}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

          </main>
        </div>
      </div>

      {/* ── BOTTOM CTA ── */}
      <section style={{ backgroundColor: '#1e2a4a' }} className="py-16 px-6 text-center">
        <div className="max-w-2xl mx-auto space-y-5">
          <div className="flex justify-center">
            <svg
              className="h-16 w-16 text-white/30"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
              />
            </svg>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Your Privacy is Our Priority
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            HausLink is built on trust. We will always be transparent about how we use your data.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              href="/terms"
              className="px-6 py-3 text-sm font-semibold text-white border-2 border-white/30 hover:border-white/60 rounded-lg transition-colors"
            >
              View Terms of Service
            </Link>
            <a
              href="mailto:privacy@hauslink.com"
              className="px-6 py-3 text-sm font-semibold text-white bg-indigo-500 hover:bg-indigo-600 rounded-lg transition-colors"
            >
              Contact Privacy Team
            </a>
          </div>
          <div className="flex flex-col items-center gap-1 pt-4 border-t border-white/10 text-gray-500 text-xs">
            <span>Last updated: 15 May 2026</span>
            <span>Version: 1.0</span>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-gray-950 text-gray-400 py-14 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/hauslink-logo.png" alt="" width={36} height={36} className="object-contain" />
              <span className="text-white font-bold text-lg">HausLink</span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              The smart property management platform across Africa. Connecting landlords and tenants through technology.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors text-white">Privacy Policy</Link></li>
              <li><a href="/#features" className="hover:text-white transition-colors">Features</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Support &amp; Contact</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">WhatsApp Support</a></li>
              <li><a href="mailto:support@hauslink.com" className="hover:text-white transition-colors">support@hauslink.com</a></li>
              <li><a href="tel:+250788347887" className="hover:text-white transition-colors">+250 788 347 887</a></li>
              <li>Kigali, Rwanda</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Language &amp; Social</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Language</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Facebook</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-gray-800 text-center text-xs text-gray-600">
          © {new Date().getFullYear()} HausLink. All rights reserved.
        </div>
      </footer>

      {/* ── BACK TO TOP ── */}
      {showBackTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-50 h-11 w-11 bg-[#1e2a4a] text-white rounded-full flex items-center justify-center shadow-xl hover:bg-indigo-600 transition-colors"
          aria-label="Back to top"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
          </svg>
        </button>
      )}

      {/* ── TOAST ── */}
      {showToast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-gray-900 text-white text-sm px-5 py-3 rounded-xl shadow-2xl whitespace-nowrap">
          📄 PDF download coming soon!
        </div>
      )}
    </div>
  );
}




