export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white relative">
      <style>{`
        @keyframes slideBar {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes dotPulse {
          0%, 80%, 100% { opacity: 0.25; transform: scale(0.75); }
          40%            { opacity: 1;    transform: scale(1);    }
        }
      `}</style>

      {/* Top loading bar */}
      <div className="fixed top-0 left-0 right-0 h-[3px] bg-indigo-100 overflow-hidden z-50">
        <div
          className="h-full w-1/2 bg-indigo-500 rounded-full"
          style={{ animation: "slideBar 1.4s ease-in-out infinite" }}
        />
      </div>

      {/* Logo with pulse */}
      <div className="animate-pulse">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hauslink-logo.png"
          alt="HausLink"
          className="h-16 w-auto object-contain"
        />
      </div>

      {/* Brand name */}
      <p className="text-2xl font-bold mt-4" style={{ color: "#1e2a4a" }}>
        HausLink
      </p>

      {/* Animated sequential dots */}
      <div className="flex items-center gap-2 mt-6">
        <span
          className="h-3 w-3 rounded-full bg-indigo-500 inline-block"
          style={{ animation: "dotPulse 1.4s ease-in-out infinite 0s" }}
        />
        <span
          className="h-3 w-3 rounded-full bg-indigo-500 inline-block"
          style={{ animation: "dotPulse 1.4s ease-in-out infinite 0.2s" }}
        />
        <span
          className="h-3 w-3 rounded-full bg-indigo-500 inline-block"
          style={{ animation: "dotPulse 1.4s ease-in-out infinite 0.4s" }}
        />
      </div>

      {/* Caption */}
      <p className="text-sm text-gray-400 mt-4">Loading your experience...</p>
    </div>
  );
}




