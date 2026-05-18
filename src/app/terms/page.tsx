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
  { id: 'section-1', label: '1. Agreement to Terms' },
  { id: 'section-2', label: '2. Who We Are' },
  { id: 'section-3', label: '3. Platform Description' },
  { id: 'section-4', label: '4. User Accounts & Registration' },
  { id: 'section-5', label: '5. Tenant Terms' },
  { id: 'section-6', label: '6. Landlord Terms' },
  { id: 'section-7', label: '7. Pricing & Payments' },
  { id: 'section-8', label: '8. Transaction Fees' },
  { id: 'section-9', label: '9. Featured Listings' },
  { id: 'section-10', label: '10. Prohibited Activities' },
  { id: 'section-11', label: '11. Property Listings Policy' },
  { id: 'section-12', label: '12. Privacy & Data' },
  { id: 'section-13', label: '13. Intellectual Property' },
  { id: 'section-14', label: '14. Disclaimers & Liability' },
  { id: 'section-15', label: '15. Termination' },
  { id: 'section-16', label: '16. Governing Law' },
  { id: 'section-17', label: '17. Contact Us' },
];

// ─── Reusable layout helpers ──────────────────────────────────────────────────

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

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function TermsPage() {
  const [activeSection, setActiveSection] = useState('section-1');
  const [showBackTop, setShowBackTop] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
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

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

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
            📋 Legal Document
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
            Terms of Service
          </h1>
          <p className="text-gray-300 text-lg">
            Please read these terms carefully before using HausLink
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {[
              { icon: '📅', text: 'Last updated: 15 May 2026' },
              { icon: '🌍', text: 'Jurisdiction: Rwanda' },
              { icon: '📧', text: 'Questions: legal@hauslink.com' },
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

      {/* ── BODY — two-column ── */}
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

            {/* Quick summary */}
            <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-2">
              <div className="flex items-center gap-2 mb-2">
                <p className="font-bold text-green-800 text-lg">✅ Plain English Summary</p>
              </div>
              <p className="text-green-700 text-sm mb-4">
                Here is what these terms mean in simple language:
              </p>
              <ul className="space-y-2">
                {[
                  'HausLink connects landlords and tenants in Rwanda and East Africa',
                  'Tenants pay RWF 5,000/month for full platform access',
                  'Landlords pay RWF 10,000 once to register — never again',
                  'HausLink charges 2% on rent collected through the platform',
                  'You must be 18+ and provide accurate information',
                  'We protect your data and never sell it to third parties',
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
              <SectionHead n={1} title="Agreement to Terms" />
              <div className="space-y-4">
                <P>
                  By accessing or using HausLink (&ldquo;the Platform&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;), you agree to be bound by these Terms of Service (&ldquo;Terms&rdquo;). If you do not agree to these Terms, please do not use the Platform.
                </P>
                <P>
                  These Terms apply to all users of HausLink, including landlords, tenants, administrators, and visitors. Your continued use of the Platform constitutes your acceptance of these Terms.
                </P>
                <P>
                  We reserve the right to update these Terms at any time. We will notify users of significant changes via email or platform notifications. Continued use after changes constitutes acceptance of the updated Terms.
                </P>
              </div>
            </section>

            {/* ── SECTION 2 ── */}
            <section id="section-2" className="scroll-mt-20 pb-8">
              <SectionHead n={2} title="Who We Are" />
              <div className="space-y-4">
                <P>
                  HausLink is a digital property management platform incorporated and operating in Rwanda. Our platform connects landlords and tenants, facilitating property discovery, rental applications, lease management, and rent collection across Rwanda and East Africa.
                </P>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 mt-2">
                  <p className="font-semibold text-gray-900 text-sm mb-3">Contact Information:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-6 text-sm text-gray-700">
                    <div><span className="font-medium text-gray-900">Company:</span> HausLink Ltd</div>
                    <div><span className="font-medium text-gray-900">Country:</span> Rwanda</div>
                    <div>
                      <span className="font-medium text-gray-900">Email:</span>{' '}
                      <a href="mailto:legal@hauslink.com" className="text-purple-600 hover:underline">legal@hauslink.com</a>
                    </div>
                    <div>
                      <span className="font-medium text-gray-900">Support:</span>{' '}
                      <a href="mailto:support@hauslink.com" className="text-purple-600 hover:underline">support@hauslink.com</a>
                    </div>
                    <div>
                      <span className="font-medium text-gray-900">WhatsApp:</span>{' '}
                      <a href="tel:+250788347887" className="text-purple-600 hover:underline">+250 788 347 887</a>
                    </div>
                    <div><span className="font-medium text-gray-900">Address:</span> Kigali, Rwanda</div>
                  </div>
                </div>
              </div>
            </section>

            {/* ── SECTION 3 ── */}
            <section id="section-3" className="scroll-mt-20 pb-8">
              <SectionHead n={3} title="Platform Description" />
              <div className="space-y-4">
                <P>HausLink provides the following services:</P>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                    <p className="font-semibold text-blue-900 text-sm mb-2">🔑 For Tenants</p>
                    <BulletList items={[
                      'Property search and discovery',
                      'Rental application submission',
                      'Direct communication with landlords',
                      'Lease document management',
                      'Rent payment processing',
                      'Maintenance request tracking',
                    ]} />
                  </div>
                  <div className="bg-green-50 border border-green-100 rounded-xl p-4">
                    <p className="font-semibold text-green-900 text-sm mb-2">🏠 For Landlords</p>
                    <BulletList items={[
                      'Property listing and management',
                      'Tenant application review',
                      'Tenancy agreement creation',
                      'Rent collection and tracking',
                      'Expense management',
                      'Financial reporting',
                    ]} />
                  </div>
                </div>
                <InfoBox>
                  HausLink acts as an intermediary platform only. We are not a party to any rental agreement between landlords and tenants. All rental contracts are directly between the landlord and tenant.
                </InfoBox>
              </div>
            </section>

            {/* ── SECTION 4 ── */}
            <section id="section-4" className="scroll-mt-20 pb-8">
              <SectionHead n={4} title="User Accounts & Registration" />
              <div className="space-y-1">
                <SubHead>4.1 Eligibility</SubHead>
                <P>
                  You must be at least 18 years of age to create an account on HausLink. By registering, you confirm that you are 18 or older and legally capable of entering binding agreements.
                </P>

                <SubHead>4.2 Account Information</SubHead>
                <P>
                  You agree to provide accurate, complete and current information when creating your account. You are responsible for maintaining the confidentiality of your password and for all activities under your account.
                </P>

                <SubHead>4.3 Account Security</SubHead>
                <P>
                  You must notify HausLink immediately of any unauthorized use of your account. HausLink will not be liable for any loss resulting from unauthorized use of your account due to your failure to maintain account security.
                </P>

                <SubHead>4.4 One Account Per Person</SubHead>
                <P>
                  Each individual may maintain only one active account. Creating multiple accounts to circumvent platform rules or pricing may result in permanent suspension.
                </P>

                <SubHead>4.5 Account Verification</SubHead>
                <P>
                  HausLink may require identity verification at any time. Providing false identity documents is a serious violation and will result in immediate account termination and may be reported to relevant authorities.
                </P>
                <WarningBox>
                  Identity fraud is a criminal offence under Rwanda law. HausLink cooperates fully with law enforcement in cases of verified identity fraud on the platform.
                </WarningBox>
              </div>
            </section>

            {/* ── SECTION 5 ── */}
            <section id="section-5" className="scroll-mt-20 pb-8">
              <SectionHead n={5} title="Tenant Terms & Conditions" />
              <div className="space-y-1">
                <SubHead>5.1 Free Starter Access</SubHead>
                <P>
                  The free Starter plan allows tenants to view property listings including photos, location area, price, and room counts. Contact details, full descriptions, addresses and application functionality are restricted to Professional subscribers.
                </P>

                <SubHead>5.2 Professional Subscription</SubHead>
                <P>
                  Professional access costs RWF 5,000 per month, billed monthly. Your subscription will automatically renew each month until cancelled. You may cancel at any time and will retain access until the end of the current billing period.
                </P>

                <SubHead>5.3 Tenant Responsibilities</SubHead>
                <P>As a tenant on HausLink, you agree to:</P>
                <BulletList items={[
                  'Provide truthful information on all rental applications',
                  'Upload genuine documents only',
                  'Communicate respectfully with landlords',
                  'Pay rent on time as agreed in your lease',
                  'Report maintenance issues through the platform',
                  'Not share your account with others',
                ]} />

                <SubHead>5.4 Application Accuracy</SubHead>
                <P>
                  Submitting false information on a rental application is grounds for immediate account suspension and may result in legal action. Landlords may pursue damages for losses caused by false application information.
                </P>
                <WarningBox>
                  Providing false application information is a serious breach. HausLink will cooperate with landlords and authorities in investigating and pursuing cases of application fraud.
                </WarningBox>

                <SubHead>5.5 Refund Policy for Subscriptions</SubHead>
                <P>
                  Tenant subscriptions are non-refundable once the billing period has commenced. If you cancel mid-month, access continues until the month end. No partial refunds are provided for unused days.
                </P>
              </div>
            </section>

            {/* ── SECTION 6 ── */}
            <section id="section-6" className="scroll-mt-20 pb-8">
              <SectionHead n={6} title="Landlord Terms & Conditions" />
              <div className="space-y-1">
                <SubHead>6.1 Registration Fee</SubHead>
                <P>
                  Landlords pay a one-time lifetime registration fee of RWF 10,000. This fee grants permanent landlord access to HausLink and is non-refundable once the account is activated.
                </P>

                <SubHead>6.2 Landlord Responsibilities</SubHead>
                <P>As a landlord on HausLink, you agree to:</P>
                <BulletList items={[
                  'Only list properties you legally own or have authority to rent',
                  'Provide accurate and truthful property information',
                  'Upload genuine property photos of the actual property',
                  'Respond to tenant applications within a reasonable time',
                  'Honor approved applications and agreed rental terms',
                  'Maintain properties in habitable condition as required by Rwanda law',
                  'Process maintenance requests promptly',
                ]} />

                <SubHead>6.3 Listing Accuracy</SubHead>
                <P>
                  All property listings must accurately represent the property. Misleading photos, false amenities, or incorrect pricing are violations of these Terms and may result in listing removal and account suspension.
                </P>

                <SubHead>6.4 Application to Approval</SubHead>
                <P>
                  Landlords are free to approve or reject any tenant application for legitimate reasons. Discrimination based on gender, religion, ethnicity, or disability is strictly prohibited and violates Rwanda law and HausLink policy.
                </P>
                <WarningBox>
                  Discrimination in tenant selection is illegal under Rwanda law and a serious violation of HausLink policy. Accounts found to be systematically discriminating will be permanently suspended and may be reported to the Rwanda Investigation Bureau.
                </WarningBox>

                <SubHead>6.5 Listing Approval</SubHead>
                <P>
                  All property listings are subject to review and approval by HausLink before publication. HausLink reserves the right to reject or remove listings that violate these Terms, contain false information, or are deemed inappropriate for the platform.
                </P>
              </div>
            </section>

            {/* ── SECTION 7 ── */}
            <section id="section-7" className="scroll-mt-20 pb-8">
              <SectionHead n={7} title="Pricing & Payments" />
              <div className="space-y-1">
                <SubHead>7.1 Tenant Subscription</SubHead>
                <P>
                  RWF 5,000 per month for Professional access. Billed monthly to your chosen payment method. Subscriptions auto-renew until cancelled.
                </P>

                <SubHead>7.2 Landlord Registration</SubHead>
                <P>
                  RWF 10,000 one-time lifetime fee. Paid once during registration. Non-refundable after account activation. No monthly fees are ever charged to landlords.
                </P>

                <SubHead>7.3 Payment Methods</SubHead>
                <P>HausLink accepts:</P>
                <CheckList items={[
                  'MTN Mobile Money',
                  'Airtel Money',
                  'Visa credit and debit cards',
                  'Mastercard credit and debit cards',
                ]} />

                <SubHead>7.4 Failed Payments</SubHead>
                <P>
                  If a tenant subscription payment fails, access will be downgraded to the free Starter plan within 24 hours. You will be notified and given 7 days to update your payment method before any data is affected.
                </P>

                <SubHead>7.5 Price Changes</SubHead>
                <P>
                  HausLink reserves the right to change subscription pricing with 30 days advance notice. Existing subscribers will be notified by email before any price change takes effect.
                </P>
              </div>
            </section>

            {/* ── SECTION 8 ── */}
            <section id="section-8" className="scroll-mt-20 pb-8">
              <SectionHead n={8} title="Transaction Fees" />
              <div className="space-y-1">
                <SubHead>8.1 Platform Fee</SubHead>
                <P>
                  HausLink charges a 2% platform fee on all rent payments successfully processed through the platform. This fee is automatically deducted from the payment before it reaches the landlord.
                </P>

                <SubHead>8.2 Fee Calculation</SubHead>
                <div className="bg-[#1e2a4a] rounded-xl p-5 my-4 text-white text-sm">
                  <p className="font-bold mb-3 text-xs uppercase tracking-wide text-gray-300">Example Calculation:</p>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-300">Tenant pays rent:</span>
                      <span className="font-medium">RWF 450,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">HausLink fee (2%):</span>
                      <span className="text-amber-400 font-semibold">— RWF 9,000</span>
                    </div>
                    <div className="flex justify-between border-t border-gray-600 pt-2 mt-1">
                      <span className="text-gray-200 font-semibold">Landlord receives:</span>
                      <span className="text-green-400 font-bold">RWF 441,000</span>
                    </div>
                  </div>
                </div>

                <SubHead>8.3 When Fees Apply</SubHead>
                <P>The 2% fee applies only to:</P>
                <BulletList items={[
                  'Monthly rent payments',
                  'Security deposit payments',
                  'Any other payments processed through HausLink\'s payment system',
                ]} />

                <SubHead>8.4 When Fees Do Not Apply</SubHead>
                <P>No fee is charged on:</P>
                <BulletList items={[
                  'Failed or declined payments',
                  'Refunded transactions',
                  'Payments made outside the platform',
                  'Platform subscription payments',
                ]} />

                <SubHead>8.5 Fee Disputes</SubHead>
                <P>
                  If you believe a fee was incorrectly charged, contact{' '}
                  <a href="mailto:support@hauslink.com" className="text-purple-600 hover:underline">support@hauslink.com</a>{' '}
                  within 30 days. HausLink will investigate and resolve disputes within 7 business days.
                </P>
              </div>
            </section>

            {/* ── SECTION 9 ── */}
            <section id="section-9" className="scroll-mt-20 pb-8">
              <SectionHead n={9} title="Featured Listings" />
              <div className="space-y-1">
                <SubHead>9.1 What is a Featured Listing</SubHead>
                <P>
                  Featured Listings receive priority placement in search results, a gold star badge, and increased visibility across the platform. They appear at the top of all category and location search results.
                </P>

                <SubHead>9.2 Featured Listing Pricing</SubHead>
                <BulletList items={[
                  'RWF 25,000 per property per month',
                  'RWF 5,000 per property per week',
                  'Billed at the start of each period',
                ]} />

                <SubHead>9.3 Featured Listing Terms</SubHead>
                <P>
                  Featured status does not guarantee a tenant will be found. HausLink does not guarantee any specific number of views, enquiries or applications for featured properties.
                </P>
                <InfoBox>
                  Featured Listings are entirely optional. Standard listings remain fully functional and visible to all tenants on the platform.
                </InfoBox>

                <SubHead>9.4 Cancellation</SubHead>
                <P>
                  Featured Listings can be cancelled at any time. No refund is provided for partial periods already paid.
                </P>
              </div>
            </section>

            {/* ── SECTION 10 ── */}
            <section id="section-10" className="scroll-mt-20 pb-8">
              <SectionHead n={10} title="Prohibited Activities" />
              <div className="space-y-4">
                <P>The following are strictly prohibited on HausLink:</P>
                <ul className="space-y-3 mt-2">
                  {[
                    'Posting fake, fraudulent or non-existent properties',
                    'Impersonating another person or entity',
                    'Uploading false identity documents',
                    'Harassment or abusive communication between users',
                    'Discrimination in tenant selection based on protected characteristics',
                    'Using the platform to facilitate illegal rental arrangements',
                    'Collecting rent outside the platform to avoid transaction fees',
                    'Creating multiple accounts to circumvent restrictions',
                    'Scraping, copying or reproducing platform content without permission',
                    'Attempting to hack, disrupt or damage the platform',
                    'Sharing login credentials with other users',
                    'Using the platform for any unlawful purpose',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-gray-700 text-base leading-relaxed">
                      <span className="shrink-0 mt-0.5">🚫</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <WarningBox>
                  Violation of these rules may result in immediate account suspension, permanent ban, and in serious cases, referral to Rwanda law enforcement authorities.
                </WarningBox>
              </div>
            </section>

            {/* ── SECTION 11 ── */}
            <section id="section-11" className="scroll-mt-20 pb-8">
              <SectionHead n={11} title="Property Listings Policy" />
              <div className="space-y-1">
                <SubHead>11.1 Listing Requirements</SubHead>
                <P>All listings must include:</P>
                <CheckList items={[
                  'Accurate property title and description',
                  'Real photos of the actual property',
                  'Correct location (city and neighbourhood)',
                  'Accurate pricing with no hidden fees',
                  'Correct room and bathroom count',
                  'Honest amenities list',
                ]} />

                <SubHead>11.2 Listing Review</SubHead>
                <P>
                  HausLink reviews all new listings before publication. Review typically takes 1–2 business days. HausLink may request additional information or photos before approving a listing.
                </P>

                <SubHead>11.3 Listing Removal</SubHead>
                <P>
                  HausLink reserves the right to remove any listing that violates these Terms, contains false information, receives multiple tenant complaints, or is deemed inappropriate for the platform.
                </P>

                <SubHead>11.4 Landlord Responsibility</SubHead>
                <P>
                  Landlords are solely responsible for the accuracy of their listings. HausLink does not independently verify all listing details and is not liable for losses arising from inaccurate listing information.
                </P>
              </div>
            </section>

            {/* ── SECTION 12 ── */}
            <section id="section-12" className="scroll-mt-20 pb-8">
              <SectionHead n={12} title="Privacy & Data" />
              <div className="space-y-4">
                <P>
                  Your privacy is important to us. Our collection and use of personal data is governed by our Privacy Policy, which forms part of these Terms.
                </P>
                <P>Key points:</P>
                <CheckList items={[
                  'We collect only data necessary to provide the platform service',
                  'We never sell your personal data to third parties',
                  'We use industry-standard encryption to protect your data',
                  'You have the right to request, correct or delete your data',
                  'We comply with Rwanda data protection regulations',
                ]} />
                <InfoBox>
                  For full details see our Privacy Policy at{' '}
                  <Link href="/privacy" className="text-blue-700 underline font-medium">/privacy</Link>.
                </InfoBox>
              </div>
            </section>

            {/* ── SECTION 13 ── */}
            <section id="section-13" className="scroll-mt-20 pb-8">
              <SectionHead n={13} title="Intellectual Property" />
              <div className="space-y-4">
                <P>
                  All content on HausLink including text, graphics, logos, icons and software is the property of HausLink or its content suppliers and is protected by Rwanda and international copyright laws.
                </P>
                <P>
                  You may not copy, reproduce, distribute or create derivative works from HausLink content without express written permission.
                </P>
                <P>
                  Property photos uploaded by landlords remain the property of the landlord. By uploading photos, landlords grant HausLink a non-exclusive license to display those photos on the platform and in marketing materials.
                </P>
              </div>
            </section>

            {/* ── SECTION 14 ── */}
            <section id="section-14" className="scroll-mt-20 pb-8">
              <SectionHead n={14} title="Disclaimers & Liability" />
              <div className="space-y-1">
                <SubHead>14.1 Platform Role</SubHead>
                <P>
                  HausLink is a technology platform only. We are not a real estate agent, property manager, or party to any rental agreement. All disputes between landlords and tenants are the responsibility of the parties involved.
                </P>
                <InfoBox>
                  HausLink connects landlords and tenants — it does not own, manage or guarantee any property listed on the platform.
                </InfoBox>

                <SubHead>14.2 No Guarantee</SubHead>
                <P>HausLink does not guarantee:</P>
                <BulletList items={[
                  'That any listing is accurate or truthful',
                  'That a tenant will be found for any property',
                  'That any application will be approved',
                  'Uninterrupted access to the platform at all times',
                ]} />

                <SubHead>14.3 Limitation of Liability</SubHead>
                <P>
                  To the maximum extent permitted by Rwanda law, HausLink&rsquo;s liability for any claim arising from use of the platform is limited to the amount paid by the user in the 3 months preceding the claim.
                </P>

                <SubHead>14.4 User Disputes</SubHead>
                <P>
                  HausLink is not responsible for resolving disputes between landlords and tenants beyond providing communication tools. We encourage users to resolve disputes directly and professionally.
                </P>
              </div>
            </section>

            {/* ── SECTION 15 ── */}
            <section id="section-15" className="scroll-mt-20 pb-8">
              <SectionHead n={15} title="Termination" />
              <div className="space-y-1">
                <SubHead>15.1 By You</SubHead>
                <P>
                  You may terminate your account at any time by contacting support or through your account settings. Termination does not entitle you to a refund of any fees paid.
                </P>

                <SubHead>15.2 By HausLink</SubHead>
                <P>HausLink may suspend or terminate your account immediately if you:</P>
                <BulletList items={[
                  'Violate these Terms',
                  'Provide false information',
                  'Engage in fraudulent activity',
                  'Harass other users',
                  'Repeatedly receive complaints from other users',
                ]} />

                <SubHead>15.3 Effect of Termination</SubHead>
                <P>
                  Upon termination, your access to the platform ceases immediately. HausLink will retain your data for a period as required by Rwanda law and then delete it in accordance with our Privacy Policy.
                </P>
              </div>
            </section>

            {/* ── SECTION 16 ── */}
            <section id="section-16" className="scroll-mt-20 pb-8">
              <SectionHead n={16} title="Governing Law" />
              <div className="space-y-4">
                <P>
                  These Terms are governed by and construed in accordance with the laws of the Republic of Rwanda. Any disputes arising from these Terms shall be subject to the exclusive jurisdiction of the courts of Rwanda.
                </P>
                <P>HausLink complies with:</P>
                <CheckList items={[
                  'Rwanda Data Protection Law (2021)',
                  'Rwanda ICT Law',
                  'Rwanda Commercial Law',
                  'East African Community trade regulations',
                ]} />
              </div>
            </section>

            {/* ── SECTION 17 ── */}
            <section id="section-17" className="scroll-mt-20 pb-8">
              <SectionHead n={17} title="Contact Us" />
              <div className="space-y-4">
                <P>For questions about these Terms:</P>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2">
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 text-center">
                    <span className="text-3xl block mb-3">📧</span>
                    <p className="font-semibold text-gray-900 text-sm mb-2">Legal questions</p>
                    <a
                      href="mailto:legal@hauslink.com"
                      className="text-purple-600 text-sm hover:underline"
                    >
                      legal@hauslink.com
                    </a>
                  </div>
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 text-center">
                    <span className="text-3xl block mb-3">💬</span>
                    <p className="font-semibold text-gray-900 text-sm mb-2">General support</p>
                    <a
                      href="mailto:support@hauslink.com"
                      className="text-purple-600 text-sm hover:underline block"
                    >
                      support@hauslink.com
                    </a>
                    <a
                      href="tel:+250788347887"
                      className="text-purple-600 text-sm hover:underline block mt-1"
                    >
                      +250 788 347 887
                    </a>
                  </div>
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 text-center">
                    <span className="text-3xl block mb-3">📍</span>
                    <p className="font-semibold text-gray-900 text-sm mb-2">Office</p>
                    <p className="text-gray-600 text-sm">HausLink Ltd</p>
                    <p className="text-gray-600 text-sm">Kigali, Rwanda</p>
                  </div>
                </div>
              </div>
            </section>

          </main>
        </div>
      </div>

      {/* ── ACCEPTANCE SECTION ── */}
      <section style={{ backgroundColor: '#1e2a4a' }} className="py-16 px-6 text-center">
        <div className="max-w-2xl mx-auto space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            By using HausLink you agree to these Terms of Service
          </h2>
          <div className="flex flex-col items-center gap-1 text-gray-400 text-sm">
            <span>Last updated: 15 May 2026</span>
            <span>Version: 1.0</span>
          </div>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              href="/register"
              className="px-6 py-3 text-sm font-semibold text-white bg-indigo-500 hover:bg-indigo-600 rounded-lg transition-colors"
            >
              Accept &amp; Continue
            </Link>
            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg transition-colors"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download Terms PDF
            </button>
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
              <li><Link href="/terms" className="hover:text-white transition-colors text-white">Terms of Service</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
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




