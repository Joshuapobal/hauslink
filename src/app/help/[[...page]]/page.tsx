"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

const pages: Record<string, { icon: string; title: string; subtitle: string; sections: { heading: string; items: string[] }[] }> = {
  "payment-help": {
    icon: "💳",
    title: "Payment Help",
    subtitle: "Trouble paying rent or experiencing payment issues?",
    sections: [
      {
        heading: "How to Pay Rent on HausLink",
        items: [
          "Log in to your Tenant Dashboard and click Payments in the left sidebar.",
          "Click Pay Now next to your upcoming rent due date.",
          "Choose your payment method: MTN MoMo, Airtel Money, Bank Transfer, or Card.",
          "Enter the amount and confirm — you'll receive a confirmation SMS and email.",
          "Your landlord is notified automatically once the payment is confirmed.",
        ],
      },
      {
        heading: "Accepted Payment Methods",
        items: [
          "MTN Mobile Money (MoMo) — most common in Rwanda",
          "Airtel Money",
          "Bank Transfer (BK, Equity, I&M, KCB)",
          "Visa / Mastercard (debit or credit)",
        ],
      },
      {
        heading: "Payment Not Going Through?",
        items: [
          "Check your MoMo/Airtel balance and ensure it's sufficient.",
          "Make sure you have mobile data or WiFi when submitting.",
          "For bank transfers, allow 1–2 business days for processing.",
          "If a payment fails, it will show as Failed in your Payment History — try again or contact support.",
        ],
      },
      {
        heading: "Late Payments",
        items: [
          "You'll receive a reminder notification 3 days before rent is due.",
          "A second reminder is sent on the due date.",
          "Payments after the due date are marked Late — contact your landlord directly to discuss.",
          "Late payments are logged and visible to your landlord but do not trigger automatic penalties on the platform.",
        ],
      },
    ],
  },

  "listing-guide": {
    icon: "🏠",
    title: "Listing My Property",
    subtitle: "Everything you need to add and manage your rental listings.",
    sections: [
      {
        heading: "How to Add a New Property",
        items: [
          "Log in as a Landlord and go to Properties in your dashboard.",
          "Click Add New Property in the top right corner.",
          "Fill in: Property name, full address, city, number of bedrooms/bathrooms, and monthly rent.",
          "Upload at least 3 photos (exterior, living room, bedroom minimum).",
          "Set the status to Available to make it visible to tenants.",
          "Click Save — your listing is now live on HausLink.",
        ],
      },
      {
        heading: "Writing a Great Listing Description",
        items: [
          "Be specific about the location — mention nearby landmarks (e.g. 5 min from Kigali Convention Centre).",
          "List all included utilities: water, electricity, security, parking, WiFi.",
          "Mention any restrictions: no pets, no smoking, etc.",
          "State the lease term: monthly, 6 months, 1 year.",
          "Highlight unique features: garden, balcony, generator, DSTV.",
        ],
      },
      {
        heading: "Editing or Removing a Listing",
        items: [
          "Go to Properties → click the three-dot menu on any listing → Edit or Archive.",
          "Archived listings are hidden from tenants but kept in your records.",
          "Change status to Occupied once a tenant moves in — it removes the listing from search.",
          "Change status to Maintenance to temporarily hide while doing repairs.",
        ],
      },
      {
        heading: "Photo Requirements",
        items: [
          "Minimum 3 photos required per listing.",
          "Accepted formats: JPG, PNG, WEBP — maximum 5MB per photo.",
          "Photos are displayed in the order you upload them — put the best one first.",
          "Avoid dark, blurry, or heavily filtered photos.",
        ],
      },
    ],
  },

  "application-guide": {
    icon: "📋",
    title: "Application Help",
    subtitle: "Need help with your rental application process?",
    sections: [
      {
        heading: "How to Apply for a Property",
        items: [
          "Search for available properties using filters (city, bedrooms, price range).",
          "Click on a listing to view full details, photos, and contact info.",
          "Click Request to View to schedule a viewing with the landlord.",
          "After viewing, if interested, click Apply for This Property.",
          "Fill in your application: employment status, monthly income, references.",
          "Submit — the landlord will review and respond within 48 hours.",
        ],
      },
      {
        heading: "What Landlords Look For",
        items: [
          "Stable income: typically 3x the monthly rent.",
          "Employment proof: payslip, contract, or business registration.",
          "Good rental history: no prior evictions or late payment records.",
          "References: a previous landlord or employer contact.",
          "National ID or passport copy.",
        ],
      },
      {
        heading: "After Your Application is Accepted",
        items: [
          "You'll receive a notification and an email with lease details.",
          "Review the lease agreement in your Documents section.",
          "Sign the lease digitally on HausLink or arrange an in-person signing.",
          "Pay the security deposit (usually 1–2 months rent) to secure the unit.",
          "Your dashboard will update with your property, lease dates, and first payment due.",
        ],
      },
      {
        heading: "Application Rejected — What Now?",
        items: [
          "Landlords are not required to give a reason for rejection on the platform.",
          "You can continue browsing and applying to other available properties.",
          "Strengthen your application by getting an income letter from your employer.",
          "Contact support if you believe you were rejected unfairly.",
        ],
      },
    ],
  },

  "account-help": {
    icon: "🔐",
    title: "Account & Login Help",
    subtitle: "Can't log in or having trouble with your account?",
    sections: [
      {
        heading: "Can't Log In?",
        items: [
          "Make sure you're using the email address you registered with.",
          "Check that Caps Lock is off — passwords are case-sensitive.",
          "Click Forgot Password on the login page to reset via email.",
          "Check your spam/junk folder for the password reset email.",
          "If you registered with Google, use the Sign in with Google button.",
        ],
      },
      {
        heading: "Resetting Your Password",
        items: [
          "Click Forgot Password on the login screen.",
          "Enter your registered email address and click Send Reset Link.",
          "Open the email and click the reset link (valid for 1 hour).",
          "Enter and confirm your new password — minimum 8 characters.",
          "Log in with your new password.",
        ],
      },
      {
        heading: "Updating Your Profile",
        items: [
          "Log in and click your name or avatar in the top-right corner.",
          "Go to Settings → Profile to update your name, phone, and photo.",
          "To change your email address, contact support — this requires verification.",
          "Changes are saved automatically after clicking Update Profile.",
        ],
      },
      {
        heading: "Account Security Tips",
        items: [
          "Use a strong, unique password — at least 12 characters with numbers and symbols.",
          "Never share your HausLink password with your landlord or anyone else.",
          "Log out when using a shared or public device.",
          "Contact support immediately if you suspect someone has accessed your account.",
        ],
      },
    ],
  },

  "pricing": {
    icon: "💰",
    title: "Pricing & Plans",
    subtitle: "Transparent pricing for tenants and landlords.",
    sections: [
      {
        heading: "For Tenants — Always Free",
        items: [
          "Searching and viewing properties: FREE",
          "Submitting rental applications: FREE",
          "Messaging landlords through the platform: FREE",
          "Viewing your lease and payment history: FREE",
          "Submitting maintenance requests: FREE",
          "HausLink is completely free for tenants — no hidden fees.",
        ],
      },
      {
        heading: "For Landlords — Current Pricing",
        items: [
          "Starter Plan (Free): 1 active listing, basic dashboard, payment tracking.",
          "Pro Plan (RWF 15,000/month): Up to 10 listings, maintenance management, income reports, priority support.",
          "Business Plan (RWF 35,000/month): Unlimited listings, multi-property analytics, automated rent reminders, document management.",
          "All plans include a 14-day free trial — no credit card required.",
        ],
      },
      {
        heading: "Platform Transaction Fees",
        items: [
          "HausLink does not charge a percentage on rent payments.",
          "MoMo/Airtel transactions may incur standard telco fees (charged by the network, not HausLink).",
          "Bank transfers: no additional platform fee.",
          "Card payments: 1.5% processing fee applied at checkout.",
        ],
      },
      {
        heading: "How to Upgrade or Cancel",
        items: [
          "Go to Settings → Subscription to upgrade your plan.",
          "You can cancel at any time — your plan remains active until the end of the billing period.",
          "Downgrading takes effect at the next billing cycle.",
          "Contact support@hauselink.com for annual billing discounts.",
        ],
      },
    ],
  },

  "legal": {
    icon: "📜",
    title: "Legal & Privacy",
    subtitle: "Our terms, privacy practices, and data policies.",
    sections: [
      {
        heading: "Terms of Service — Summary",
        items: [
          "HausLink is a platform that connects tenants and landlords — we are not a party to rental agreements.",
          "Users must be 18 years or older to create an account.",
          "Landlords are responsible for the accuracy of their property listings.",
          "Tenants are responsible for timely rent payments as agreed in their lease.",
          "HausLink reserves the right to suspend accounts that violate community standards.",
          "Full Terms of Service: hauselink.com/terms",
        ],
      },
      {
        heading: "Privacy Policy — What We Collect",
        items: [
          "Account information: name, email, phone number, role.",
          "Property data entered by landlords: addresses, rent amounts, photos.",
          "Payment records: amount, date, method, and reference numbers.",
          "Messages sent between users on the platform.",
          "Device and usage data: browser type, IP address, pages visited (for security and analytics).",
        ],
      },
      {
        heading: "How We Use Your Data",
        items: [
          "To operate and improve the HausLink platform.",
          "To send notifications about rent, maintenance, and messages.",
          "To process and record payments.",
          "We do NOT sell your personal data to third parties.",
          "We do NOT share your data with advertisers.",
          "Data may be shared with payment processors (e.g. MoMo API) only as required to complete transactions.",
        ],
      },
      {
        heading: "Your Rights",
        items: [
          "You may request a copy of all data we hold about you.",
          "You may request deletion of your account and associated data.",
          "You may update your personal information at any time in Settings.",
          "To exercise any data rights, email privacy@hauselink.com.",
          "HausLink complies with Rwanda's Data Protection Law (Law N°058/2021).",
        ],
      },
    ],
  },
};

export default function HelpCentre() {
  const params = useParams();
  const router = useRouter();

  const slug = Array.isArray(params.page) ? params.page[0] : undefined;
  const activePage = slug && pages[slug] ? slug : null;
  const current = activePage ? pages[activePage] : null;

  const [openSection, setOpenSection] = useState(0);

  useEffect(() => {
    setOpenSection(0);
  }, [activePage]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .hc-wrap { min-height: 100vh; background: #F7F7F5; color: #1A1A1A; font-family: 'DM Sans', sans-serif; }

        .hc-nav { background: #1B4332; padding: 0 32px; height: 60px;
          display: flex; align-items: center; justify-content: space-between; }
        .hc-nav-logo { font-family: 'Playfair Display', serif; font-size: 20px;
          color: white; font-weight: 700; text-decoration: none;
          display: flex; align-items: center; gap: 8px; }
        .hc-nav-logo span { width: 7px; height: 7px; border-radius: 50%;
          background: #F2A65A; display: inline-block; }
        .hc-nav-link { color: rgba(255,255,255,.6); font-size: 13px;
          text-decoration: none; transition: color .15s; }
        .hc-nav-link:hover { color: white; }

        .hc-hero { background: #1B4332; padding: 48px 32px 56px; text-align: center;
          position: relative; overflow: hidden; }
        .hc-hero::before { content: ''; position: absolute; inset: 0;
          background: radial-gradient(ellipse at 30% 50%, rgba(242,166,90,.15) 0%, transparent 60%); }
        .hc-hero-tag { display: inline-flex; align-items: center; gap: 6px;
          background: rgba(242,166,90,.15); border: 1px solid rgba(242,166,90,.25);
          color: #F2A65A; font-size: 11px; font-weight: 600; letter-spacing: .8px;
          text-transform: uppercase; padding: 4px 12px; border-radius: 100px;
          margin-bottom: 16px; position: relative; z-index: 1; }
        .hc-hero h1 { font-family: 'Playfair Display', serif; font-size: clamp(28px,4vw,42px);
          color: white; font-weight: 700; margin-bottom: 12px; position: relative; z-index: 1; }
        .hc-hero p { color: rgba(255,255,255,.65); font-size: 15px; max-width: 480px;
          margin: 0 auto; line-height: 1.65; position: relative; z-index: 1; }

        .hc-content { max-width: 860px; margin: 0 auto; padding: 40px 24px 80px; }

        .hc-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 16px; margin-top: 8px; }
        .hc-card { background: white; border: 1px solid #EEEEED; border-radius: 16px;
          padding: 24px; cursor: pointer; transition: all .2s;
          display: flex; flex-direction: column; gap: 10px; text-decoration: none; color: inherit; }
        .hc-card:hover { border-color: #1B4332; box-shadow: 0 8px 24px rgba(27,67,50,.08);
          transform: translateY(-2px); }
        .hc-card-icon { font-size: 28px; }
        .hc-card-title { font-size: 15px; font-weight: 600; color: #1A1A1A; }
        .hc-card-desc { font-size: 13px; color: #6B7280; line-height: 1.55; }
        .hc-card-link { font-size: 12px; font-weight: 600; color: #1B4332;
          margin-top: auto; display: flex; align-items: center; gap: 4px; }

        .hc-back { display: inline-flex; align-items: center; gap: 6px;
          color: #1B4332; font-size: 13px; font-weight: 500; cursor: pointer;
          background: none; border: none; padding: 0; margin-bottom: 24px;
          font-family: inherit; }
        .hc-back:hover { opacity: .7; }
        .hc-detail-header { margin-bottom: 28px; }
        .hc-detail-icon { font-size: 36px; margin-bottom: 10px; }
        .hc-detail-title { font-family: 'Playfair Display', serif; font-size: 28px;
          font-weight: 700; color: #1A1A1A; margin-bottom: 6px; }
        .hc-detail-sub { font-size: 14px; color: #6B7280; }

        .hc-accordion { display: flex; flex-direction: column; gap: 10px; }
        .hc-acc-item { background: white; border: 1px solid #EEEEED; border-radius: 12px;
          overflow: hidden; }
        .hc-acc-trigger { width: 100%; padding: 18px 20px; display: flex;
          justify-content: space-between; align-items: center;
          background: none; border: none; cursor: pointer; font-family: inherit;
          text-align: left; }
        .hc-acc-trigger-text { font-size: 14px; font-weight: 600; color: #1A1A1A; }
        .hc-acc-arrow { font-size: 18px; color: #6B7280; transition: transform .2s;
          flex-shrink: 0; }
        .hc-acc-arrow.open { transform: rotate(180deg); }
        .hc-acc-body { padding: 0 20px 18px; }
        .hc-acc-list { list-style: none; display: flex; flex-direction: column; gap: 10px; }
        .hc-acc-list li { display: flex; gap: 10px; font-size: 13px; color: #374151;
          line-height: 1.6; padding: 10px 14px; background: #F9FAF9; border-radius: 8px; }
        .hc-acc-list li::before { content: ''; width: 6px; height: 6px; border-radius: 50%;
          background: #F2A65A; flex-shrink: 0; margin-top: 6px; }

        .hc-contact { background: #1B4332; border-radius: 14px; padding: 24px 28px;
          margin-top: 32px; display: flex; justify-content: space-between; align-items: center;
          flex-wrap: wrap; gap: 16px; }
        .hc-contact-text h3 { font-size: 16px; font-weight: 600; color: white; margin-bottom: 4px; }
        .hc-contact-text p { font-size: 13px; color: rgba(255,255,255,.6); }
        .hc-contact-btn { background: #F2A65A; color: #1A1A1A; padding: 10px 20px;
          border-radius: 9px; font-size: 13px; font-weight: 600; text-decoration: none;
          white-space: nowrap; transition: opacity .15s; }
        .hc-contact-btn:hover { opacity: .88; }

        @media (max-width: 600px) {
          .hc-nav { padding: 0 16px; }
          .hc-hero { padding: 36px 16px 44px; }
          .hc-content { padding: 28px 16px 60px; }
        }
      `}</style>

      <div className="hc-wrap">
        <nav className="hc-nav">
          <Link href="/" className="hc-nav-logo">
            <span />HausLink
          </Link>
          <Link href="/login" className="hc-nav-link">← Back to App</Link>
        </nav>

        <div className="hc-hero">
          <div className="hc-hero-tag">
            <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#F2A65A", display: "inline-block" }} />
            Help Centre
          </div>
          <h1>{current ? current.title : "How can we help you?"}</h1>
          <p>{current ? current.subtitle : "Find answers to common questions about HausLink"}</p>
        </div>

        <div className="hc-content">
          {!current && (
            <div className="hc-grid">
              {Object.entries(pages).map(([slug, pg]) => (
                <Link href={`/help/${slug}`} className="hc-card" key={slug}>
                  <div className="hc-card-icon">{pg.icon}</div>
                  <div className="hc-card-title">{pg.title}</div>
                  <div className="hc-card-desc">{pg.subtitle}</div>
                  <div className="hc-card-link">View Guide →</div>
                </Link>
              ))}
            </div>
          )}

          {current && (
            <>
              <button className="hc-back" onClick={() => router.push("/help")}>← Back to Help Centre</button>
              <div className="hc-detail-header">
                <div className="hc-detail-icon">{current.icon}</div>
                <div className="hc-detail-title">{current.title}</div>
                <div className="hc-detail-sub">{current.subtitle}</div>
              </div>

              <div className="hc-accordion">
                {current.sections.map((sec, i) => (
                  <div className="hc-acc-item" key={i}>
                    <button
                      className="hc-acc-trigger"
                      onClick={() => setOpenSection(openSection === i ? -1 : i)}
                    >
                      <span className="hc-acc-trigger-text">{sec.heading}</span>
                      <span className={`hc-acc-arrow ${openSection === i ? "open" : ""}`}>⌄</span>
                    </button>
                    {openSection === i && (
                      <div className="hc-acc-body">
                        <ul className="hc-acc-list">
                          {sec.items.map((item, j) => <li key={j}>{item}</li>)}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="hc-contact">
                <div className="hc-contact-text">
                  <h3>Still need help?</h3>
                  <p>Our support team is available Mon–Fri, 8 AM–6 PM (CAT)</p>
                </div>
                <a href="mailto:support@hauselink.com" className="hc-contact-btn">
                  Email Support
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
