"use client";

import { useState, useEffect } from "react";

// Target: Saturday 16 May 2026 at 06:00 AM EAT (UTC+2 = 04:00 UTC)
const TARGET = new Date("2026-05-16T04:00:00Z");

function getTimeLeft() {
  const diff = Math.max(0, Math.floor((TARGET.getTime() - Date.now()) / 1000));
  return {
    h: Math.floor(diff / 3600),
    m: Math.floor((diff % 3600) / 60),
    s: diff % 60,
    done: diff === 0,
  };
}

const pad = (n: number) => n.toString().padStart(2, "0");

export default function SiteStatusPage() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft());
  const [email, setEmail] = useState("");
  const [notified, setNotified] = useState(false);
  const [notifyLoading, setNotifyLoading] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  function handleNotify(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setNotifyLoading(true);
    setTimeout(() => {
      setNotifyLoading(false);
      setNotified(true);
    }, 1500);
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16" style={{ backgroundColor: "#1e2a4a" }}>
      <style>{`
        @keyframes spinCW  { from { transform: rotate(0deg);   } to { transform: rotate(360deg);  } }
        @keyframes spinCCW { from { transform: rotate(0deg);   } to { transform: rotate(-360deg); } }
        @keyframes floatY  { 0%, 100% { transform: translateY(0);    } 50% { transform: translateY(-8px); } }
      `}</style>

      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
        {/* Top accent bar */}
        <div className="h-1.5 w-full bg-indigo-500" />

        <div className="p-8 space-y-7">
          {/* Logo */}
          <div className="flex justify-center">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/hauslink-logo.png" alt="HausLink" className="h-11 w-auto object-contain" />
              <span className="text-xl font-bold text-gray-900">HausLink</span>
            </div>
          </div>

          {/* Animated tools */}
          <div className="flex justify-center items-center gap-3">
            <span
              className="text-4xl"
              style={{ display: "inline-block", animation: "spinCCW 2.5s linear infinite" }}
            >
              ⚙️
            </span>
            <span
              className="text-5xl"
              style={{ display: "inline-block", animation: "floatY 2s ease-in-out infinite" }}
            >
              🔧
            </span>
            <span
              className="text-3xl"
              style={{ display: "inline-block", animation: "spinCW 3s linear infinite" }}
            >
              ⚙️
            </span>
          </div>

          {/* Heading */}
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900">We Are Improving HausLink 🚀</h1>
            <p className="text-sm text-gray-500 mt-2 leading-relaxed">
              HausLink is currently undergoing scheduled maintenance to bring you an even better experience.
            </p>
          </div>

          {/* Countdown */}
          <div className="rounded-xl p-5 text-center" style={{ backgroundColor: "#1e2a4a" }}>
            <p className="text-xs text-gray-400 font-medium">⏱️ Estimated completion:</p>
            <p className="text-xs text-gray-400 mt-0.5">Saturday, 16 May 2026 at 6:00 AM EAT</p>

            {timeLeft.done ? (
              <p className="text-white font-bold text-lg mt-3">Back online shortly...</p>
            ) : (
              <div className="flex items-start justify-center gap-2 mt-4">
                <div className="text-center">
                  <p className="text-4xl font-bold text-white font-mono">{pad(timeLeft.h)}</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider mt-1">Hours</p>
                </div>
                <p className="text-4xl font-bold text-indigo-400 leading-none mt-0.5">:</p>
                <div className="text-center">
                  <p className="text-4xl font-bold text-white font-mono">{pad(timeLeft.m)}</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider mt-1">Mins</p>
                </div>
                <p className="text-4xl font-bold text-indigo-400 leading-none mt-0.5">:</p>
                <div className="text-center">
                  <p className="text-4xl font-bold text-white font-mono">{pad(timeLeft.s)}</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider mt-1">Secs</p>
                </div>
              </div>
            )}
          </div>

          {/* What we're improving */}
          <div>
            <p className="text-sm font-semibold text-gray-800 mb-3">What we are improving:</p>
            <div className="space-y-2.5">
              {[
                { icon: "✅", text: "Faster property search results", spin: false },
                { icon: "✅", text: "Improved payment processing", spin: false },
                { icon: "🔄", text: "New landlord analytics dashboard", spin: true },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3">
                  <span
                    className="text-lg shrink-0"
                    style={item.spin ? { display: "inline-block", animation: "spinCW 1.5s linear infinite" } : {}}
                  >
                    {item.icon}
                  </span>
                  <span className={`text-sm ${item.spin ? "text-gray-500" : "text-gray-700"}`}>
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Notify me */}
          <div>
            <p className="text-sm font-semibold text-gray-800 mb-3">
              Get notified when we are back online:
            </p>
            {notified ? (
              <div className="bg-green-50 border border-green-200 rounded-lg px-4 py-3 flex items-center gap-2">
                <span>✅</span>
                <p className="text-sm text-green-700">
                  You&apos;ll be notified at <span className="font-bold">{email}</span>
                </p>
              </div>
            ) : (
              <form onSubmit={handleNotify} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 px-3 py-2.5 border border-gray-300 rounded-lg text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
                />
                <button
                  type="submit"
                  disabled={notifyLoading}
                  className={`px-4 py-2.5 text-sm font-semibold text-white rounded-lg transition-colors whitespace-nowrap ${
                    notifyLoading ? "bg-indigo-400 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-700"
                  }`}
                >
                  {notifyLoading ? (
                    <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                  ) : (
                    "Notify Me"
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Contact + socials */}
          <div className="border-t border-gray-100 pt-6 space-y-4">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              For urgent matters contact us:
            </p>

            <div className="flex flex-col gap-2">
              <a
                href="https://wa.me/250788347887"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-medium text-green-600 hover:text-green-700 transition-colors"
              >
                <svg className="h-4 w-4 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.116 1.524 5.842L.057 23.998l6.305-1.654A11.93 11.93 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.013-1.375l-.36-.214-3.737.98 1.001-3.65-.234-.374A9.79 9.79 0 012.182 12C2.182 6.58 6.58 2.182 12 2.182S21.818 6.58 21.818 12 17.42 21.818 12 21.818z" />
                </svg>
                WhatsApp: +250 788 347 887
              </a>

              <a
                href="mailto:support@hauslink.com"
                className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors"
              >
                <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                support@hauslink.com
              </a>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-5">
              {["Facebook", "Twitter", "Instagram"].map((name) => (
                <a key={name} href="#" className="text-xs text-gray-400 hover:text-gray-600 transition-colors font-medium">
                  {name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}




