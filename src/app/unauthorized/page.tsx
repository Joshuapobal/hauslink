import Link from "next/link";

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6 py-20">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 mb-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hauslink-logo.png" alt="HausLink" className="h-10 w-auto object-contain" />
        <span className="text-lg font-bold text-gray-900">HausLink</span>
      </Link>

      {/* Padlock in red circle */}
      <div className="h-24 w-24 rounded-full bg-red-100 flex items-center justify-center mb-6">
        <svg className="h-12 w-12 text-red-500" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
          />
        </svg>
      </div>

      {/* Heading */}
      <div className="text-center max-w-md mb-8">
        <h1 className="text-3xl font-bold text-red-600">403 — Access Denied</h1>
        <p className="text-gray-500 mt-3 leading-relaxed">
          You do not have permission to view this page.
        </p>
        <p className="text-sm text-gray-400 mt-1">
          This area is restricted to authorized users only.
        </p>
      </div>

      {/* Role explanation box */}
      <div className="w-full max-w-md bg-red-50 border border-red-200 rounded-xl p-5 mb-8">
        <p className="text-sm font-semibold text-red-800">
          🚫 This page requires a different account type to access.
        </p>
        <p className="text-sm text-red-600 mt-1.5 leading-relaxed">
          If you believe this is an error, please contact our support team and we will sort it out.
        </p>
      </div>

      {/* Action buttons */}
      <div className="flex flex-col gap-3 w-full max-w-md mb-8">
        <Link
          href="/landlord"
          className="w-full flex items-center justify-center gap-2 py-3 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          Go to My Dashboard
        </Link>

        <Link
          href="/login"
          className="w-full flex items-center justify-center gap-2 py-3 text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 rounded-lg transition-colors border border-gray-200"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
          </svg>
          Log in with Different Account
        </Link>

        <a
          href="https://wa.me/250788347887"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 py-3 text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 rounded-lg transition-colors border border-gray-200"
        >
          <svg className="h-4 w-4 text-green-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          Contact Support
        </a>
      </div>

      {/* Helpful info box */}
      <div className="w-full max-w-md bg-white border border-gray-200 rounded-xl p-5">
        <div className="flex gap-3">
          <span className="text-2xl shrink-0 mt-0.5">🔄</span>
          <div>
            <p className="text-sm font-semibold text-gray-800">
              Are you a landlord trying to access tenant pages or vice versa?
            </p>
            <p className="text-sm text-gray-500 mt-1 leading-relaxed">
              Make sure you are logged into the correct account type. Each role has its own dedicated dashboard.
            </p>
            <Link
              href="/login"
              className="inline-block mt-2.5 text-sm font-semibold text-indigo-600 hover:text-indigo-500 transition-colors"
            >
              Switch Account →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}




