"use client";
import { useState } from "react";

// ─── Types ──────────────────────────────────────────────────────────────────

type ConvType = "normal" | "flagged" | "support";
type FilterTab = "all" | "flagged" | "support" | "active";
type DecisionAction = "warn" | "suspend" | "delete" | "safe";

interface Msg {
  id: number;
  side: "left" | "right";
  name: string;
  text: string;
  time: string;
  flagged?: boolean;
  dateLabel?: string;
}

interface Conv {
  id: number;
  convId: string;
  type: ConvType;
  tenantName: string;
  tenantInitials: string;
  tenantBg: string;
  landlordName: string;
  landlordInitials: string;
  landlordBg: string;
  property: string;
  lastMessage: string;
  time: string;
  unread?: number;
  flaggedBy?: string;
  flagReason?: string;
  flagDate?: string;
  startDate: string;
  totalMessages: number;
  tenancyStart?: string;
  status: "active" | "ended";
  messages: Msg[];
  ticketNum?: string;
  priority?: "high" | "medium" | "low";
  subject?: string;
  assignedTo?: string;
  userName?: string;
  userEmail?: string;
}

// ─── Data ───────────────────────────────────────────────────────────────────

const ALL_CONVS: Conv[] = [
  {
    id: 1, convId: "CONV-2026-0041", type: "normal",
    tenantName: "Joshua Heri", tenantInitials: "JH", tenantBg: "bg-green-500",
    landlordName: "Jean Baptiste", landlordInitials: "JB", landlordBg: "bg-blue-600",
    property: "Kacyiru Apartment",
    lastMessage: "Your rent for May has been confirmed...",
    time: "2h ago", unread: 2,
    startDate: "28 Dec 2025", totalMessages: 47, tenancyStart: "1 Jan 2026", status: "active",
    messages: [
      { id: 1, side: "left", name: "Jean Baptiste", dateLabel: "January 1, 2026",
        text: "Welcome to your new home Joshua! I hope everything was smooth during the move-in today.", time: "9:15 AM" },
      { id: 2, side: "right", name: "Joshua Heri",
        text: "Thank you so much Mr. Jean! Everything was perfect. We are very happy with the apartment.", time: "9:32 AM" },
      { id: 3, side: "right", name: "Joshua Heri", dateLabel: "May 13, 2026",
        text: "Good morning! I wanted to report a leaking tap in the kitchen. It has been dripping since yesterday.", time: "10:23 AM" },
      { id: 4, side: "left", name: "Jean Baptiste",
        text: "Good morning Joshua. I am sorry to hear that. I will send our maintenance team this week. Please submit a request on HausLink.", time: "10:35 AM" },
      { id: 5, side: "right", name: "Joshua Heri",
        text: "Done! I submitted the maintenance request with photos.", time: "10:47 AM" },
      { id: 6, side: "left", name: "Jean Baptiste",
        text: "Perfect. The team will contact you to schedule a convenient time. Thank you for using the platform.", time: "10:52 AM" },
    ],
  },
  {
    id: 2, convId: "CONV-2026-0039", type: "normal",
    tenantName: "Grace Uwimana", tenantInitials: "GU", tenantBg: "bg-green-400",
    landlordName: "Grace Wanjiku", landlordInitials: "GW", landlordBg: "bg-teal-500",
    property: "Studio Kimihurura",
    lastMessage: "When can I schedule a viewing?",
    time: "3h ago",
    startDate: "12 May 2026", totalMessages: 8, status: "active",
    messages: [
      { id: 1, side: "right", name: "Grace Uwimana", dateLabel: "May 13, 2026",
        text: "Hello! I saw your studio listing on HausLink. When can I schedule a viewing?", time: "2:14 PM" },
      { id: 2, side: "left", name: "Grace Wanjiku",
        text: "Hi Grace! You can come this Saturday between 10 AM and 2 PM. Please confirm your time.", time: "2:45 PM" },
    ],
  },
  {
    id: 3, convId: "CONV-2026-0037", type: "flagged",
    tenantName: "David Mugisha", tenantInitials: "DM", tenantBg: "bg-green-600",
    landlordName: "Alice Uwase", landlordInitials: "AU", landlordBg: "bg-purple-500",
    property: "2 Bed Remera",
    lastMessage: "I have sent the deposit payment...",
    time: "Yesterday",
    flaggedBy: "David Mugisha", flagReason: "Suspicious payment request",
    flagDate: "14 May 2026 at 2:34 PM",
    startDate: "10 May 2026", totalMessages: 14, status: "active",
    messages: [
      { id: 1, side: "right", name: "David Mugisha", dateLabel: "May 10, 2026",
        text: "Hello, I am very interested in the 2 bedroom apartment. Is it still available?", time: "9:00 AM" },
      { id: 2, side: "left", name: "Alice Uwase",
        text: "Yes it is! I would be happy to arrange a viewing for you this weekend.", time: "9:20 AM" },
      { id: 3, side: "right", name: "David Mugisha", dateLabel: "May 11, 2026",
        text: "Great! After the viewing I would like to proceed. What is the deposit amount?", time: "3:00 PM" },
      { id: 4, side: "left", name: "Alice Uwase", flagged: true,
        text: "Please send the deposit directly to my personal number +250 7XX XXX XXX. Do not use the HausLink platform.", time: "3:15 PM" },
      { id: 5, side: "right", name: "David Mugisha", dateLabel: "May 13, 2026",
        text: "I have sent the deposit payment. Please confirm receipt.", time: "10:05 AM" },
    ],
  },
  {
    id: 4, convId: "CONV-2026-0035", type: "normal",
    tenantName: "Patrick Habimana", tenantInitials: "PH", tenantBg: "bg-amber-500",
    landlordName: "Sarah Nakato", landlordInitials: "SN", landlordBg: "bg-amber-400",
    property: "Gisozi House",
    lastMessage: "The maintenance team will arrive on Thursday...",
    time: "Yesterday",
    startDate: "3 Feb 2026", totalMessages: 22, status: "active",
    messages: [
      { id: 1, side: "left", name: "Sarah Nakato", dateLabel: "May 13, 2026",
        text: "The maintenance team will arrive on Thursday between 9 AM and 12 PM. Please ensure someone is home.", time: "11:00 AM" },
      { id: 2, side: "right", name: "Patrick Habimana",
        text: "Perfect, I will be available. Thank you for the quick response.", time: "11:30 AM" },
    ],
  },
  {
    id: 5, convId: "CONV-2026-0031", type: "normal",
    tenantName: "Alice Uwase", tenantInitials: "AU", tenantBg: "bg-purple-500",
    landlordName: "Jean Baptiste", landlordInitials: "JB", landlordBg: "bg-blue-600",
    property: "Office Space CBD",
    lastMessage: "Can we negotiate the rent price for renewal?",
    time: "Mon",
    startDate: "15 Jan 2026", totalMessages: 31, status: "active",
    messages: [
      { id: 1, side: "right", name: "Alice Uwase", dateLabel: "May 12, 2026",
        text: "Good afternoon Jean. We have been great tenants for 4 months. Can we negotiate rent for our renewal?", time: "3:10 PM" },
      { id: 2, side: "left", name: "Jean Baptiste",
        text: "Hello Alice. I appreciate the positive relationship. I can offer a 3% reduction for a 2-year renewal.", time: "4:55 PM" },
    ],
  },
  {
    id: 6, convId: "CONV-2026-0029", type: "flagged",
    tenantName: "Nadia Kamali", tenantInitials: "NK", tenantBg: "bg-teal-500",
    landlordName: "Grace Wanjiku", landlordInitials: "GW", landlordBg: "bg-teal-600",
    property: "Studio Kimihurura",
    lastMessage: "I can offer extra payment outside the platform...",
    time: "Mon",
    flaggedBy: "Grace Wanjiku", flagReason: "Off-platform payment offer",
    flagDate: "12 May 2026 at 11:22 AM",
    startDate: "8 May 2026", totalMessages: 9, status: "active",
    messages: [
      { id: 1, side: "right", name: "Nadia Kamali", dateLabel: "May 12, 2026",
        text: "I am very interested in the studio. I would love to take it immediately.", time: "9:00 AM" },
      { id: 2, side: "left", name: "Grace Wanjiku",
        text: "Thank you for your interest. I have several applicants. I will review and get back to you.", time: "9:30 AM" },
      { id: 3, side: "right", name: "Nadia Kamali", flagged: true,
        text: "Please, I really need this place. I can offer extra payment outside the platform if you accept today.", time: "10:45 AM" },
    ],
  },
  {
    id: 7, convId: "CONV-2026-0025", type: "normal",
    tenantName: "Kevin Mugabo", tenantInitials: "KM", tenantBg: "bg-green-500",
    landlordName: "Patrick Habimana", landlordInitials: "PH", landlordBg: "bg-amber-500",
    property: "Nyamirambo House",
    lastMessage: "Thank you for approving my application!",
    time: "Sun",
    startDate: "28 Apr 2026", totalMessages: 18, status: "active",
    messages: [
      { id: 1, side: "right", name: "Kevin Mugabo", dateLabel: "May 11, 2026",
        text: "Thank you for approving my application! I am very excited to move in on the 1st.", time: "8:30 AM" },
      { id: 2, side: "left", name: "Patrick Habimana",
        text: "Welcome Kevin! Please review the lease agreement I sent via email and sign before the 25th.", time: "9:00 AM" },
    ],
  },
  {
    id: 8, convId: "TICK-2026-4892", type: "support",
    tenantName: "HausLink Support", tenantInitials: "HS", tenantBg: "bg-indigo-600",
    landlordName: "Robert Mugabo", landlordInitials: "RM", landlordBg: "bg-gray-400",
    property: "Support Ticket #4892",
    lastMessage: "My account has been suspended unfairly...",
    time: "Sun",
    startDate: "14 May 2026", totalMessages: 3, status: "active",
    ticketNum: "#4892", priority: "high", subject: "Account suspended unfairly",
    assignedTo: "Admin Jocelyne", userName: "Robert Mugabo", userEmail: "robert@email.com",
    messages: [
      { id: 1, side: "left", name: "Robert Mugabo", dateLabel: "May 14, 2026",
        text: "My account was suspended but I did not do anything wrong. The listing was accurate. Please reinstate my account.", time: "14 May 2026" },
      { id: 2, side: "right", name: "Admin Jocelyne",
        text: "Hello Robert, thank you for reaching out. We are reviewing your case and will respond within 24 hours.", time: "14 May 2026" },
    ],
  },
];

// ─── Small helpers ───────────────────────────────────────────────────────────

function Av({ initials, bg, sm = false }: { initials: string; bg: string; sm?: boolean }) {
  return (
    <div className={`${sm ? "h-6 w-6 text-[10px]" : "h-8 w-8 text-xs"} ${bg} rounded-full flex items-center justify-center text-white font-bold shrink-0`}>
      {initials}
    </div>
  );
}

function DateDivider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 my-4 px-4">
      <div className="flex-1 border-t border-gray-100" />
      <span className="text-xs text-gray-400 font-medium whitespace-nowrap">{label}</span>
      <div className="flex-1 border-t border-gray-100" />
    </div>
  );
}

// ─── Conversation row ────────────────────────────────────────────────────────

function ConvRow({ conv, active, onClick }: { conv: Conv; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick}
      className={`w-full text-left px-4 py-3 border-b border-gray-50 transition-colors flex items-start gap-3 ${
        active ? "bg-purple-50 border-l-2 border-l-purple-600" : "hover:bg-gray-50"
      }`}>
      {/* Overlapping avatars */}
      <div className="relative w-10 h-9 shrink-0">
        <Av initials={conv.tenantInitials} bg={conv.tenantBg} />
        <div className="absolute bottom-0 left-4">
          <Av initials={conv.landlordInitials} bg={conv.landlordBg} sm />
        </div>
      </div>
      <div className="flex-1 min-w-0 mt-0.5">
        <div className="flex items-center justify-between gap-1 mb-0.5">
          <p className="text-xs font-semibold text-gray-900 truncate">
            {conv.tenantName} ↔ {conv.landlordName}
          </p>
          <div className="flex items-center gap-1 shrink-0">
            {conv.type === "flagged" && <span className="text-red-500 text-xs">🚩</span>}
            {conv.type === "support" && <span className="text-blue-500 text-xs">🔵</span>}
            {conv.unread && (
              <span className="h-4 w-4 bg-purple-600 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                {conv.unread}
              </span>
            )}
          </div>
        </div>
        <p className="text-[11px] text-gray-400 truncate">{conv.property}</p>
        <p className="text-[11px] text-gray-400 truncate mt-0.5">{conv.lastMessage}</p>
      </div>
      <span className="text-[10px] text-gray-400 shrink-0 whitespace-nowrap mt-1">{conv.time}</span>
    </button>
  );
}

// ─── Normal Viewer ───────────────────────────────────────────────────────────

function NormalViewer({ conv }: { conv: Conv }) {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="relative w-11 h-8">
            <Av initials={conv.tenantInitials} bg={conv.tenantBg} />
            <div className="absolute bottom-0 left-5">
              <Av initials={conv.landlordInitials} bg={conv.landlordBg} sm />
            </div>
          </div>
          <div>
            <p className="text-sm font-bold text-gray-900">{conv.tenantName} ↔ {conv.landlordName}</p>
            <p className="text-xs text-gray-400">{conv.property}</p>
            {conv.tenancyStart && (
              <p className="text-xs text-green-600 font-medium">Active tenancy — since {conv.tenancyStart}</p>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">👤 View Tenant</button>
          <button className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">🏠 View Property</button>
          <button className="px-3 py-1.5 text-xs font-semibold text-amber-700 bg-amber-100 hover:bg-amber-200 rounded-lg transition-colors">⚠️ Flag</button>
          <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="5" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="12" cy="19" r="1.5" /></svg>
          </button>
        </div>
      </div>

      {/* Info bar */}
      <div className="px-5 py-2 bg-gray-50 border-b border-gray-100 flex items-center gap-4 shrink-0">
        {[
          ["ID", `#${conv.convId}`],
          ["Started", conv.startDate],
          ["Messages", conv.totalMessages.toString()],
          ["Status", "Active 🟢"],
        ].map(([k, v]) => (
          <span key={k} className="text-xs text-gray-500">
            <span className="font-medium text-gray-700">{k}:</span> {v}
          </span>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto py-2" style={{ backgroundColor: "#f0f4f8" }}>
        {conv.messages.map((msg) => (
          <div key={msg.id}>
            {msg.dateLabel && <DateDivider label={msg.dateLabel} />}
            <div className={`flex px-4 py-1 ${msg.side === "right" ? "justify-end" : "justify-start"}`}>
              {msg.side === "left" && (
                <div className="mr-2 mt-auto"><Av initials={conv.landlordInitials} bg={conv.landlordBg} sm /></div>
              )}
              <div className={`max-w-[70%] ${msg.side === "right" ? "items-end" : "items-start"} flex flex-col`}>
                <p className="text-[10px] text-gray-400 mb-1 px-1">{msg.name}</p>
                <div className={`px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  msg.side === "right"
                    ? "bg-purple-600 text-white rounded-tr-sm"
                    : "bg-white text-gray-800 rounded-tl-sm"
                }`}>
                  {msg.text}
                </div>
                <p className="text-[10px] text-gray-400 mt-1 px-1">{msg.time}{msg.side === "right" && " ✓✓"}</p>
              </div>
              {msg.side === "right" && (
                <div className="ml-2 mt-auto"><Av initials={conv.tenantInitials} bg={conv.tenantBg} sm /></div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Admin note */}
      <div className="px-4 py-2.5 bg-blue-50 border-t border-blue-100 shrink-0 flex items-center gap-2">
        <span className="text-blue-500 text-sm shrink-0">🔒</span>
        <p className="text-xs text-blue-700">
          <span className="font-semibold">Admin View</span> — These messages are private between landlord and tenant. Only visible to admins when flagged or reported.
        </p>
      </div>

      {/* Admin action bar */}
      <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between bg-white shrink-0">
        <p className="text-xs text-gray-400 italic">Admin cannot send messages in user conversations</p>
        <div className="flex gap-2">
          <button className="px-3 py-1.5 text-xs font-semibold text-amber-700 bg-amber-100 hover:bg-amber-200 rounded-lg transition-colors">⚠️ Flag Conversation</button>
          <button className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">🔍 Search in Chat</button>
          <button className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">⬇️ Export Log</button>
        </div>
      </div>
    </div>
  );
}

// ─── Flagged Viewer ──────────────────────────────────────────────────────────

function FlaggedViewer({ conv, onResolved }: { conv: Conv; onResolved: (id: number, msg: string) => void }) {
  const [action, setAction] = useState<DecisionAction | null>(null);
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [showWarnModal, setShowWarnModal] = useState(false);

  function handleSubmit() {
    if (!note.trim()) return;
    if (action === "warn") { setShowWarnModal(true); return; }
    setSubmitted(true);
    onResolved(conv.id, "Action taken. Users notified.");
  }

  const ACTIONS: { key: DecisionAction; label: string; cls: string }[] = [
    { key: "warn",    label: "⚠️ Warn Both Users",   cls: "border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100" },
    { key: "suspend", label: "🚫 Suspend Sender",     cls: "border-red-300 bg-red-50 text-red-700 hover:bg-red-100" },
    { key: "delete",  label: "🗑️ Delete Message",    cls: "border-gray-300 bg-gray-50 text-gray-700 hover:bg-gray-100" },
    { key: "safe",    label: "✅ Mark as Safe",       cls: "border-green-300 bg-green-50 text-green-700 hover:bg-green-100" },
  ];

  return (
    <>
      {/* Warn modal */}
      {showWarnModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-gray-100 flex items-center gap-3">
              <div className="h-9 w-9 bg-amber-100 rounded-full flex items-center justify-center text-amber-500">⚠️</div>
              <div>
                <p className="font-bold text-gray-900 text-sm">Send Warning to Users</p>
                <p className="text-xs text-gray-500">{conv.tenantName} &amp; {conv.landlordName}</p>
              </div>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1.5">Warning Message</label>
                <textarea rows={5} defaultValue={`Dear [User], we have reviewed a flagged message in your conversation on HausLink. Please ensure all transactions go through the official platform. Repeated violations may result in account suspension.`}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none" />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-2">Send to:</label>
                <div className="space-y-2">
                  {[conv.tenantName + " (reporter)", conv.landlordName + " (reported)"].map((u) => (
                    <label key={u} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-gray-300 text-amber-500" />
                      <span className="text-sm text-gray-700">{u}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div className="p-5 border-t border-gray-100 flex gap-3">
              <button onClick={() => setShowWarnModal(false)} className="flex-1 py-2 border border-gray-200 rounded-lg text-sm font-semibold text-gray-600 hover:bg-gray-50">Cancel</button>
              <button onClick={() => { setShowWarnModal(false); setSubmitted(true); onResolved(conv.id, "Warning sent to both users."); }}
                className="flex-1 py-2 rounded-lg text-sm font-semibold text-white bg-amber-500 hover:bg-amber-600">Send Warning</button>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col h-full">
        {/* Red header */}
        <div className="px-5 py-3.5 border-b border-red-200 flex items-start justify-between shrink-0 bg-red-50">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 bg-red-100 rounded-full flex items-center justify-center text-lg shrink-0">🚩</div>
            <div>
              <p className="text-sm font-bold text-red-700">FLAGGED CONVERSATION</p>
              <p className="text-xs text-red-600 mt-0.5">
                Reported by: <span className="font-semibold">{conv.flaggedBy}</span> — {conv.flagReason}
              </p>
              <p className="text-xs text-red-500">Reported: {conv.flagDate}</p>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <button className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-white hover:bg-gray-50 rounded-lg border border-gray-200">👤 View Tenant</button>
            <button className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-white hover:bg-gray-50 rounded-lg border border-gray-200">🏠 View Property</button>
          </div>
        </div>

        {/* Info bar */}
        <div className="px-5 py-2 bg-gray-50 border-b border-gray-100 flex items-center gap-4 shrink-0">
          {[["ID", `#${conv.convId}`], ["Started", conv.startDate], ["Messages", conv.totalMessages.toString()]].map(([k, v]) => (
            <span key={k} className="text-xs text-gray-500"><span className="font-medium text-gray-700">{k}:</span> {v}</span>
          ))}
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto py-2" style={{ backgroundColor: "#f0f4f8" }}>
          {conv.messages.map((msg) => (
            <div key={msg.id}>
              {msg.dateLabel && <DateDivider label={msg.dateLabel} />}
              <div className={`flex px-4 py-1 ${msg.side === "right" ? "justify-end" : "justify-start"}`}>
                {msg.side === "left" && <div className="mr-2 mt-auto"><Av initials={conv.landlordInitials} bg={conv.landlordBg} sm /></div>}
                <div className={`max-w-[70%] flex flex-col ${msg.side === "right" ? "items-end" : "items-start"}`}>
                  <p className="text-[10px] text-gray-400 mb-1 px-1">{msg.name}</p>
                  {msg.flagged ? (
                    <div className="border-2 border-red-400 rounded-2xl overflow-hidden bg-white shadow">
                      <div className="px-3.5 py-2.5 bg-red-50">
                        <p className="text-sm text-gray-800 leading-relaxed">{msg.text}</p>
                      </div>
                      <div className="px-3 py-1.5 bg-red-100 flex items-center gap-1.5">
                        <span className="text-red-500 text-xs">⚠️</span>
                        <span className="text-xs text-red-700 font-semibold">This message was flagged</span>
                      </div>
                    </div>
                  ) : (
                    <div className={`px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                      msg.side === "right" ? "bg-purple-600 text-white rounded-tr-sm" : "bg-white text-gray-800 rounded-tl-sm"
                    }`}>{msg.text}</div>
                  )}
                  <p className="text-[10px] text-gray-400 mt-1 px-1">{msg.time}</p>
                </div>
                {msg.side === "right" && <div className="ml-2 mt-auto"><Av initials={conv.tenantInitials} bg={conv.tenantBg} sm /></div>}
              </div>
            </div>
          ))}
        </div>

        {/* Decision bar */}
        {submitted ? (
          <div className="px-5 py-4 bg-green-50 border-t border-green-200 flex items-center gap-3 shrink-0">
            <span className="text-green-500 text-lg">✅</span>
            <p className="text-sm font-semibold text-green-700">Action taken. Users notified.</p>
          </div>
        ) : (
          <div className="px-4 py-4 border-t border-red-200 bg-red-50 shrink-0 space-y-3">
            <p className="text-xs font-bold text-red-700 uppercase tracking-wider">What action do you want to take?</p>
            <div className="grid grid-cols-4 gap-2">
              {ACTIONS.map((a) => (
                <button key={a.key} onClick={() => setAction(a.key)}
                  className={`py-2 text-xs font-semibold border-2 rounded-xl transition-all ${a.cls} ${action === a.key ? "ring-2 ring-offset-1 ring-gray-400" : ""}`}>
                  {a.label}
                </button>
              ))}
            </div>
            <textarea value={note} onChange={(e) => setNote(e.target.value)}
              rows={2} placeholder="Add resolution note (required)..."
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-300 resize-none" />
            <button onClick={handleSubmit} disabled={!action || !note.trim()}
              className="w-full py-2 bg-purple-600 text-white text-sm font-semibold rounded-xl hover:bg-purple-700 disabled:opacity-40 transition-colors">
              Submit Decision
            </button>
          </div>
        )}
      </div>
    </>
  );
}

// ─── Support Viewer ──────────────────────────────────────────────────────────

function SupportViewer({ conv }: { conv: Conv }) {
  const [reply, setReply] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [messages, setMessages] = useState(conv.messages);

  function handleSend() {
    if (!reply.trim()) return;
    setSending(true);
    setTimeout(() => {
      setMessages((m) => [...m, { id: Date.now(), side: "right", name: "Admin Jocelyne", text: reply, time: "Just now" }]);
      setReply("");
      setSending(false);
      setSent(true);
      setTimeout(() => setSent(false), 2000);
    }, 1000);
  }

  const PRIORITY_CLS: Record<string, string> = {
    high: "bg-red-100 text-red-700", medium: "bg-amber-100 text-amber-700", low: "bg-green-100 text-green-700",
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-5 py-3.5 border-b border-gray-100 flex items-start justify-between shrink-0">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <p className="text-sm font-bold text-gray-900">Support Ticket {conv.ticketNum}</p>
            {conv.priority && (
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold capitalize ${PRIORITY_CLS[conv.priority]}`}>
                {conv.priority} Priority
              </span>
            )}
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-700">Open</span>
          </div>
          <p className="text-xs text-gray-500">Assigned to: <span className="font-semibold text-gray-700">{conv.assignedTo}</span></p>
        </div>
      </div>

      {/* Ticket info */}
      <div className="px-5 py-3 bg-gray-50 border-b border-gray-100 shrink-0">
        <div className="flex gap-6">
          {[["User", conv.userName ?? ""], ["Email", conv.userEmail ?? ""], ["Subject", conv.subject ?? ""], ["Created", conv.startDate]].map(([k, v]) => (
            <div key={k}>
              <p className="text-[10px] text-gray-400 uppercase font-semibold">{k}</p>
              <p className="text-xs font-semibold text-gray-800 mt-0.5">{v}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto py-3 px-4 space-y-3" style={{ backgroundColor: "#f0f4f8" }}>
        {messages.map((msg) => (
          <div key={msg.id}>
            {msg.dateLabel && <DateDivider label={msg.dateLabel} />}
            <div className={`flex ${msg.side === "right" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[72%] flex flex-col ${msg.side === "right" ? "items-end" : "items-start"}`}>
                <p className="text-[10px] text-gray-400 mb-1 px-1">{msg.name}</p>
                <div className={`px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  msg.side === "right"
                    ? "bg-blue-600 text-white rounded-tr-sm"
                    : "bg-gray-200 text-gray-800 rounded-tl-sm"
                }`}>
                  {msg.text}
                </div>
                <p className="text-[10px] text-gray-400 mt-1 px-1">{msg.time}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Reply box */}
      <div className="px-4 py-3 border-t border-gray-100 bg-white shrink-0 space-y-2">
        <p className="text-xs font-semibold text-gray-600">Reply to ticket</p>
        <textarea value={reply} onChange={(e) => setReply(e.target.value)} rows={2}
          placeholder="Type your response..."
          className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none" />
        <button onClick={handleSend} disabled={!reply.trim() || sending}
          className="w-full py-2 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 disabled:opacity-40 transition-colors">
          {sending ? "Sending…" : sent ? "Sent ✓" : "Send Reply"}
        </button>
      </div>

      {/* Ticket actions */}
      <div className="px-4 py-3 border-t border-gray-100 grid grid-cols-3 gap-2 shrink-0">
        <button className="py-2 text-xs font-semibold text-green-700 bg-green-100 hover:bg-green-200 rounded-xl">✅ Resolve Ticket</button>
        <button className="py-2 text-xs font-semibold text-amber-700 bg-amber-100 hover:bg-amber-200 rounded-xl">↗️ Escalate</button>
        <button className="py-2 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl">🗑️ Close</button>
      </div>
    </div>
  );
}

// ─── Messaging Stats ─────────────────────────────────────────────────────────

const WEEK_BARS = [
  { day: "Mon", count: 145, h: 71 },
  { day: "Tue", count: 167, h: 82 },
  { day: "Wed", count: 134, h: 66 },
  { day: "Thu", count: 189, h: 93 },
  { day: "Fri", count: 203, h: 100, current: true },
  { day: "Sat", count: 98,  h: 48 },
  { day: "Sun", count: 67,  h: 33 },
];

function MessagingStats() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <h3 className="text-base font-bold text-gray-900 mb-6">Messaging Analytics</h3>
      <div className="grid grid-cols-4 gap-8">

        {/* Volume chart */}
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-4">Message Volume (7 days)</p>
          <div className="flex items-end gap-1.5" style={{ height: 80 }}>
            {WEEK_BARS.map((b) => (
              <div key={b.day} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full rounded-t-sm transition-all"
                  style={{ height: `${b.h}%`, backgroundColor: b.current ? "#4f46e5" : "#a5b4fc" }} />
                <span className="text-[10px] text-gray-400">{b.day}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-3 font-semibold">Total this week: <span className="text-gray-800">1,003 messages</span></p>
        </div>

        {/* Response times */}
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-4">Response Times</p>
          <p className="text-xs text-gray-500 mb-3">Average first response: <span className="font-bold text-gray-800">2h 14m</span></p>
          <div className="space-y-2.5">
            {[
              { role: "Landlords", time: "1h 47m", color: "text-green-600", note: "Good" },
              { role: "Tenants",   time: "2h 41m", color: "text-green-600", note: "Good" },
              { role: "Support",   time: "1h 23m", color: "text-green-600", note: "Excellent" },
            ].map((r) => (
              <div key={r.role} className="flex items-center justify-between">
                <span className="text-xs text-gray-600">{r.role}</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-gray-800">{r.time}</span>
                  <span className={`text-xs font-semibold ${r.color}`}>✅ {r.note}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Most active properties */}
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-4">Most Active Properties</p>
          <div className="space-y-2.5">
            {[
              { rank: 1, name: "Kacyiru Apt",       msgs: 47, max: 47 },
              { rank: 2, name: "CBD Office",         msgs: 38, max: 47 },
              { rank: 3, name: "Gisozi House",       msgs: 29, max: 47 },
              { rank: 4, name: "Studio Kimihurura",  msgs: 24, max: 47 },
              { rank: 5, name: "Remera Apt",         msgs: 19, max: 47 },
            ].map((p) => (
              <div key={p.rank} className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-gray-400 w-3 shrink-0">{p.rank}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <p className="text-xs text-gray-700 truncate">{p.name}</p>
                    <span className="text-xs font-bold text-gray-600 ml-2 shrink-0">{p.msgs}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-400 rounded-full" style={{ width: `${(p.msgs / p.max) * 100}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Flag stats */}
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-4">Flag Statistics</p>
          <div className="space-y-2.5">
            {[
              { label: "Total flagged (all time)", value: "12", color: "text-gray-800" },
              { label: "Resolved",                 value: "9 (75%)",  color: "text-green-600" },
              { label: "Pending review",           value: "3 (25%)",  color: "text-amber-600" },
              { label: "False alarms",             value: "4 (33%)",  color: "text-blue-600" },
              { label: "Actions taken",            value: "5 (42%)",  color: "text-purple-600" },
            ].map((s) => (
              <div key={s.label} className="flex items-center justify-between">
                <span className="text-xs text-gray-500">{s.label}</span>
                <span className={`text-xs font-bold ${s.color}`}>{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function MessagesPage() {
  const [activeConvId, setActiveConvId] = useState(1);
  const [filterTab, setFilterTab] = useState<FilterTab>("all");
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const [resolvedIds, setResolvedIds] = useState<Set<number>>(new Set());

  function handleResolved(id: number, msg: string) {
    setResolvedIds((prev) => new Set([...prev, id]));
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  }

  const filtered = ALL_CONVS.filter((c) => {
    if (filterTab === "flagged"  && c.type !== "flagged")  return false;
    if (filterTab === "support"  && c.type !== "support")  return false;
    if (filterTab === "active"   && c.status !== "active") return false;
    if (search && !`${c.tenantName} ${c.landlordName} ${c.property}`.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const activeConv = ALL_CONVS.find((c) => c.id === activeConvId) ?? ALL_CONVS[0];
  const flaggedCount = ALL_CONVS.filter((c) => c.type === "flagged" && !resolvedIds.has(c.id)).length;

  const TABS: { key: FilterTab; label: string; badge?: number }[] = [
    { key: "all",     label: "All" },
    { key: "flagged", label: "Flagged", badge: flaggedCount },
    { key: "support", label: "Support" },
    { key: "active",  label: "Active" },
  ];

  return (
    <div className="p-6 space-y-5 min-h-screen" style={{ backgroundColor: "#f8fafc" }}>
      {/* Toast */}
      {toast && (
        <div className="fixed top-5 right-5 z-[100] px-5 py-3 rounded-xl text-white text-sm font-semibold shadow-xl bg-green-600">
          {toast}
        </div>
      )}

      {/* ── Top bar ── */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Messages Overview</h1>
          <p className="text-sm text-gray-500 mt-1">Monitor platform communications and handle reported messages</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white text-sm font-semibold rounded-lg hover:bg-red-700 transition-colors shadow-sm">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
            </svg>
            Flagged Messages
            <span className="h-5 w-5 bg-white text-red-600 text-xs font-extrabold rounded-full flex items-center justify-center">{flaggedCount}</span>
          </button>
          <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-semibold text-gray-600 bg-white hover:bg-gray-50 shadow-sm">
            Export Log
          </button>
        </div>
      </div>

      {/* ── Stats ── */}
      <div className="grid grid-cols-4 gap-4">
        {[
          {
            label: "Total Conversations", value: "312", note: "Active on platform",
            iconBg: "bg-blue-100", iconColor: "text-blue-600",
            icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
          },
          {
            label: "Messages Today", value: "847", note: "+12% vs yesterday", noteColor: "text-green-600",
            sub: "Across all conversations",
            iconBg: "bg-green-100", iconColor: "text-green-600",
            icon: "M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z",
          },
          {
            label: "Flagged Messages", value: flaggedCount.toString(), note: "Require your review",
            sub: "Action needed", noteColor: "text-red-600", subColor: "text-red-500",
            iconBg: "bg-red-100", iconColor: "text-red-500",
            icon: "M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9",
          },
          {
            label: "Support Tickets", value: "4", note: "Open support requests",
            sub: "Avg response: 1h 23m",
            iconBg: "bg-amber-100", iconColor: "text-amber-500",
            icon: "M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z",
          },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <div className={`h-9 w-9 ${s.iconBg} rounded-xl flex items-center justify-center mb-3`}>
              <svg className={`h-5 w-5 ${s.iconColor}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d={s.icon} />
              </svg>
            </div>
            <p className="text-2xl font-extrabold text-gray-900">{s.value}</p>
            <p className="text-xs font-semibold text-gray-700 mt-0.5">{s.label}</p>
            {"sub" in s && s.sub && <p className="text-xs text-gray-400 mt-0.5">{s.sub}</p>}
            <p className={`text-xs mt-0.5 font-semibold ${"noteColor" in s ? s.noteColor : "text-gray-400"}`}>{s.note}</p>
            {"subColor" in s && s.subColor && "sub" in s && (
              <p className={`text-xs font-bold ${s.subColor}`}>{s.sub}</p>
            )}
          </div>
        ))}
      </div>

      {/* ── Flagged banner ── */}
      {flaggedCount > 0 && (
        <div className="flex items-center justify-between bg-red-600 text-white rounded-2xl px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="text-xl">🚨</span>
            <div>
              <p className="font-bold text-sm">{flaggedCount} messages have been flagged by users and require your review</p>
              <p className="text-xs text-red-200 mt-0.5">Flagged messages may contain harassment, fraud or inappropriate content</p>
            </div>
          </div>
          <button onClick={() => setFilterTab("flagged")}
            className="px-4 py-2 bg-red-800 hover:bg-red-900 text-white text-sm font-semibold rounded-lg whitespace-nowrap ml-6 transition-colors">
            Review Flagged →
          </button>
        </div>
      )}

      {/* ── Two column layout ── */}
      <div className="flex gap-4" style={{ height: "680px" }}>

        {/* Left — conversation list */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col overflow-hidden" style={{ width: "35%" }}>
          {/* Search */}
          <div className="px-4 pt-4 pb-3 border-b border-gray-100 shrink-0">
            <input value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Search conversations..."
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400" />
          </div>

          {/* Tabs */}
          <div className="flex border-b border-gray-100 shrink-0">
            {TABS.map((t) => (
              <button key={t.key} onClick={() => setFilterTab(t.key)}
                className={`flex-1 py-2.5 text-xs font-semibold transition-colors border-b-2 ${
                  filterTab === t.key ? "border-purple-600 text-purple-600" : "border-transparent text-gray-500 hover:text-gray-700"
                }`}>
                {t.label}
                {t.badge !== undefined && t.badge > 0 && (
                  <span className="ml-1 bg-red-100 text-red-600 text-[10px] font-bold px-1.5 py-0.5 rounded-full">{t.badge}</span>
                )}
              </button>
            ))}
          </div>

          {/* Conversation rows */}
          <div className="flex-1 overflow-y-auto">
            {filtered.map((c) => (
              <div key={c.id} className="relative">
                {resolvedIds.has(c.id) && (
                  <div className="absolute top-2 right-2 z-10 bg-green-100 text-green-700 text-[9px] font-bold px-1.5 py-0.5 rounded-full">Resolved</div>
                )}
                <ConvRow conv={c} active={activeConvId === c.id} onClick={() => setActiveConvId(c.id)} />
              </div>
            ))}
          </div>

          {/* Load more */}
          <div className="px-4 py-3 border-t border-gray-100 shrink-0">
            <button className="w-full text-xs font-semibold text-purple-600 hover:text-purple-500 transition-colors">
              Load More Conversations →
            </button>
          </div>
        </div>

        {/* Right — message viewer */}
        <div className="flex-1 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          {activeConv.type === "flagged" && !resolvedIds.has(activeConv.id) ? (
            <FlaggedViewer conv={activeConv} onResolved={handleResolved} />
          ) : activeConv.type === "support" ? (
            <SupportViewer conv={activeConv} />
          ) : (
            <NormalViewer conv={activeConv} />
          )}
        </div>
      </div>

      {/* ── Messaging Stats ── */}
      <MessagingStats />
    </div>
  );
}
