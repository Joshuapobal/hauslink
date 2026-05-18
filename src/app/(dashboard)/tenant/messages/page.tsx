"use client";
import { useState } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

type FilterTab = "all" | "unread" | "received" | "sent";

interface Msg {
  id: number; side: "left" | "right";
  text: string; time: string; dateLabel?: string;
}

interface Conv {
  id: number; initials: string; bg: string;
  name: string; role: string; property: string;
  lastMsg: string; time: string; unread: boolean;
  msgs: Msg[];
}

// ─── Data ────────────────────────────────────────────────────────────────────

const INIT: Conv[] = [
  {
    id: 1, initials: "JB", bg: "bg-purple-600",
    name: "Jean Baptiste", role: "Landlord", property: "Kacyiru Apartment",
    lastMsg: "Please make sure someone is home...", time: "2h ago", unread: true,
    msgs: [
      { id: 1, side: "left",  text: "Good morning! The kitchen tap maintenance team is confirmed for tomorrow 10am-12pm.", time: "9:32 AM", dateLabel: "Today" },
      { id: 2, side: "right", text: "Perfect thank you! Will they need access to the building management office first?", time: "9:45 AM" },
      { id: 3, side: "left",  text: "No they have access. Please just make sure you or someone is home between those hours.", time: "9:52 AM" },
      { id: 4, side: "right", text: "Will do! Thank you for the quick response Mr. Jean.", time: "10:05 AM" },
    ],
  },
  {
    id: 2, initials: "GW", bg: "bg-purple-600",
    name: "Grace Wanjiku", role: "Landlord", property: "Studio Kimihurura",
    lastMsg: "Your application is under review...", time: "Yesterday", unread: true,
    msgs: [
      { id: 1, side: "left", text: "Your application is under review. We will get back to you within 48 hours.", time: "2:00 PM", dateLabel: "Yesterday" },
    ],
  },
  {
    id: 3, initials: "SN", bg: "bg-purple-600",
    name: "Sarah Nakato", role: "Landlord", property: "Gisozi House",
    lastMsg: "Thank you for your interest...", time: "Mon", unread: false,
    msgs: [
      { id: 1, side: "left", text: "Thank you for your interest in Gisozi House. The property is still available.", time: "11:30 AM", dateLabel: "Monday" },
    ],
  },
  {
    id: 4, initials: "HL", bg: "bg-slate-700",
    name: "HausLink Support", role: "Support", property: "Platform Help",
    lastMsg: "Welcome to HausLink! Here are...", time: "Last week", unread: false,
    msgs: [
      { id: 1, side: "left", text: "Welcome to HausLink! Here are some tips to get started: complete your profile, browse available properties, and submit applications easily.", time: "10:00 AM", dateLabel: "Last Week" },
    ],
  },
];

const TABS: { value: FilterTab; label: string }[] = [
  { value: "all",      label: "All"      },
  { value: "unread",   label: "Unread"   },
  { value: "received", label: "Received" },
  { value: "sent",     label: "Sent"     },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function TenantMessagesPage() {
  const [convs, setConvs] = useState<Conv[]>(INIT);
  const [activeId, setActiveId] = useState(1);
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<FilterTab>("all");
  const [input, setInput] = useState("");

  const active = convs.find((c) => c.id === activeId)!;
  const unreadCount = convs.filter((c) => c.unread).length;

  function selectConv(id: number) {
    setActiveId(id);
    setConvs((p) => p.map((c) => c.id === id ? { ...c, unread: false } : c));
  }

  function send() {
    if (!input.trim()) return;
    const msg: Msg = {
      id: Date.now(), side: "right", text: input.trim(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setConvs((p) => p.map((c) =>
      c.id === activeId ? { ...c, msgs: [...c.msgs, msg], lastMsg: input.trim() } : c
    ));
    setInput("");
  }

  const filtered = convs.filter((c) => {
    if (search && !c.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (tab === "unread") return c.unread;
    return true;
  });

  const roleBadgeClass = (role: string) => {
    if (role === "Landlord") return "bg-purple-100 text-purple-700";
    if (role === "Support")  return "bg-slate-100 text-slate-700";
    return "bg-gray-100 text-gray-600";
  };

  const displayName = (c: Conv) => c.role === "Landlord" ? `Mr. ${c.name}` : c.name;
  const lastMsgId = active.msgs[active.msgs.length - 1]?.id;

  return (
    <div className="flex" style={{ height: "100vh" }}>

      {/* ── Left: conversation list ────────────────────────────────────────── */}
      <div className="w-80 flex flex-col border-r border-gray-200 bg-white shrink-0">

        {/* Header */}
        <div className="px-4 pt-5 pb-3 border-b border-gray-100">
          <div className="flex items-center gap-2 mb-0.5">
            <h1 className="text-lg font-bold text-gray-900">Messages</h1>
            {unreadCount > 0 && (
              <span className="text-xs bg-purple-600 text-white px-2 py-0.5 rounded-full font-semibold">
                {unreadCount} unread
              </span>
            )}
          </div>
          <p className="text-xs text-gray-500">Conversations with your landlords</p>
        </div>

        {/* Search */}
        <div className="px-3 pt-3 pb-2">
          <input
            value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search landlord conversations..."
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Filter tabs */}
        <div className="flex px-3 gap-1 pb-2 border-b border-gray-100">
          {TABS.map((t) => (
            <button
              key={t.value} onClick={() => setTab(t.value)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                tab === t.value ? "bg-purple-600 text-white" : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Conv list */}
        <div className="flex-1 overflow-y-auto">
          {filtered.map((c) => (
            <button
              key={c.id} onClick={() => selectConv(c.id)}
              className={`w-full flex items-start gap-3 px-4 py-3 border-b border-gray-50 text-left transition-colors ${
                activeId === c.id ? "bg-purple-50 border-l-2 border-l-purple-600" : "hover:bg-gray-50"
              }`}
            >
              <div className={`h-10 w-10 rounded-full ${c.bg} flex items-center justify-center text-white text-sm font-bold shrink-0`}>
                {c.initials}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className={`text-sm ${c.unread ? "font-bold text-gray-900" : "font-medium text-gray-700"}`}>
                    {c.name}
                  </span>
                  <span className="text-xs text-gray-400 shrink-0 ml-1">{c.time}</span>
                </div>
                <p className="text-xs text-gray-400 mb-0.5">{c.role} — {c.property}</p>
                <div className="flex items-center gap-1">
                  {c.unread && <span className="h-2 w-2 rounded-full bg-purple-600 shrink-0" />}
                  <p className={`text-xs truncate ${c.unread ? "text-gray-700 font-medium" : "text-gray-400"}`}>
                    {c.lastMsg}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ── Right: chat panel ─────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col bg-gray-50 min-w-0">

        {/* Chat header */}
        <div className="bg-white border-b border-gray-200 px-5 py-3 flex items-center gap-3">
          <div className={`h-10 w-10 rounded-full ${active.bg} flex items-center justify-center text-white text-sm font-bold shrink-0`}>
            {active.initials}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-bold text-gray-900">{displayName(active)}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${roleBadgeClass(active.role)}`}>
                {active.role}
              </span>
              <span className="text-xs text-green-500 font-medium">● Online</span>
            </div>
            <p className="text-xs text-gray-500 mt-0.5">🏠 {active.property}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors">
              🏠 View Property
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors">
              📞 Request Call
            </button>
            <button className="p-1.5 rounded-lg border border-gray-200 text-gray-400 hover:bg-gray-50">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-1">
          {active.msgs.map((m) => (
            <div key={m.id}>
              {m.dateLabel && (
                <div className="text-center my-4">
                  <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full">{m.dateLabel}</span>
                </div>
              )}
              <div className={`flex mb-2 ${m.side === "right" ? "justify-end" : "justify-start"}`}>
                <div className="max-w-sm">
                  <div className={`px-4 py-2.5 text-sm leading-relaxed shadow-sm ${
                    m.side === "right"
                      ? "bg-purple-600 text-white rounded-2xl rounded-tr-sm"
                      : "bg-white text-gray-800 rounded-2xl rounded-tl-sm"
                  }`}>
                    {m.text}
                  </div>
                  <p className={`text-[10px] mt-1 text-gray-400 ${m.side === "right" ? "text-right" : ""}`}>
                    {m.time}{m.side === "right" && m.id === lastMsgId ? " ✓✓" : ""}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Note bar */}
        <div className="bg-blue-50 border-t border-blue-100 px-5 py-2">
          <p className="text-xs text-blue-700">
            You are messaging <span className="font-semibold">{active.name}</span> about{" "}
            <span className="font-semibold">{active.property}</span>
          </p>
        </div>

        {/* Input bar */}
        <div className="bg-white border-t border-gray-200 px-5 py-3">
          <div className="flex items-center gap-2">
            <button className="p-2 text-gray-400 hover:text-gray-600 text-base">📎</button>
            <button className="p-2 text-gray-400 hover:text-gray-600 text-base">🖼️</button>
            <button className="p-2 text-gray-400 hover:text-gray-600 text-base">😊</button>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && send()}
              placeholder={`Message ${displayName(active)}...`}
              className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button className="px-3 py-2 text-xs font-medium border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors">
              RWF
            </button>
            <button
              onClick={send}
              disabled={!input.trim()}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                input.trim() ? "bg-purple-600 text-white hover:bg-purple-700" : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
