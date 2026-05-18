"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

// ── Types ─────────────────────────────────────────────────────────────────────

type Role = "landlord" | "tenant" | "support";
type MsgType = "sent" | "received" | "system";

interface Conversation {
  id: number;
  name: string;
  initials: string;
  role: Role;
  property: string;
  lastMessage: string;
  timestamp: string;
  unread: boolean;
  unreadCount?: number;
  lastSentByMe: boolean;
}

interface ChatMessage {
  id: number;
  type: MsgType;
  text: string;
  time: string;
  readReceipt?: boolean;
  title?: string;
  subtitle?: string;
  link?: string;
}

interface MessageGroup {
  date: string;
  messages: ChatMessage[];
}

// ── Static data ───────────────────────────────────────────────────────────────

const CONVERSATIONS: Conversation[] = [
  {
    id: 1,
    name: "Jean Baptiste",
    initials: "JB",
    role: "landlord",
    property: "Kacyiru Apartment",
    lastMessage: "I can see the request has been submitted. Perfect!",
    timestamp: "2h ago",
    unread: true,
    unreadCount: 2,
    lastSentByMe: false,
  },
  {
    id: 2,
    name: "Sarah Nakato",
    initials: "SN",
    role: "tenant",
    property: "Gisozi House",
    lastMessage: "When can I schedule a property viewing?",
    timestamp: "Yesterday",
    unread: true,
    lastSentByMe: false,
  },
  {
    id: 3,
    name: "David Mugisha",
    initials: "DM",
    role: "tenant",
    property: "Studio Kimihurura",
    lastMessage: "Thank you for approving my application!",
    timestamp: "Yesterday",
    unread: false,
    lastSentByMe: true,
  },
  {
    id: 4,
    name: "Grace Wanjiku",
    initials: "GW",
    role: "landlord",
    property: "Remera Property",
    lastMessage: "The maintenance team will arrive tomorrow at 10am",
    timestamp: "Mon",
    unread: true,
    lastSentByMe: false,
  },
  {
    id: 5,
    name: "HausLink Support",
    initials: "HL",
    role: "support",
    property: "System",
    lastMessage: "Welcome to HausLink! Here are some tips...",
    timestamp: "Sun",
    unread: false,
    lastSentByMe: false,
  },
  {
    id: 6,
    name: "Patrick Habimana",
    initials: "PH",
    role: "tenant",
    property: "Nyamirambo House",
    lastMessage: "I have sent the deposit payment via mobile money",
    timestamp: "Last week",
    unread: false,
    lastSentByMe: true,
  },
];

const BASE_MESSAGES: Record<number, MessageGroup[]> = {
  1: [
    {
      date: "Today",
      messages: [
        {
          id: 1,
          type: "received",
          text: "Good morning Joshua! I wanted to let you know that your rent payment of RWF 450,000 for May 2026 has been received and confirmed. Thank you for paying on time as always! 🙏",
          time: "10:23 AM",
        },
        {
          id: 2,
          type: "sent",
          text: "Good morning Mr. Jean! Thank you so much for confirming. It is always a pleasure. I also wanted to ask about the kitchen tap — it has been leaking since last week.",
          time: "10:31 AM",
        },
        {
          id: 3,
          type: "received",
          text: "Oh I am sorry to hear that! I will send our maintenance team this week. Can you please also submit a maintenance request through the HausLink app so we have it on record?",
          time: "10:35 AM",
        },
        {
          id: 4,
          type: "sent",
          text: "Of course! I will submit it right away. Should I also send a photo of the issue?",
          time: "10:36 AM",
        },
        {
          id: 5,
          type: "received",
          text: "Yes please, photos would be very helpful. The maintenance team will contact you directly to schedule a convenient time.",
          time: "10:40 AM",
        },
        {
          id: 6,
          type: "system",
          title: "📋 Maintenance Request Submitted",
          text: "Kitchen tap leaking — Submitted by Joshua Heri",
          subtitle: "Status: Open · Priority: Medium",
          link: "View Request →",
          time: "10:45 AM",
        },
        {
          id: 7,
          type: "received",
          text: "I can see the request has been submitted. Perfect! Our team will attend to it within 2–3 business days. Is there anything else you need help with?",
          time: "10:47 AM",
        },
        {
          id: 8,
          type: "sent",
          text: "That is great, thank you! Everything else is fine. The apartment is really lovely 😊",
          time: "10:48 AM",
          readReceipt: true,
        },
      ],
    },
    {
      date: "Yesterday",
      messages: [
        {
          id: 9,
          type: "received",
          text: "Just a reminder that your lease renewal is coming up in December. We would love to have you stay! Let me know if you would like to discuss the terms.",
          time: "3:15 PM",
        },
        {
          id: 10,
          type: "sent",
          text: "Yes I would love to renew! The location is perfect for me. Can we meet next week to discuss?",
          time: "4:02 PM",
          readReceipt: true,
        },
      ],
    },
  ],
  2: [
    {
      date: "Yesterday",
      messages: [
        {
          id: 1,
          type: "received",
          text: "Hi, I am interested in the Gisozi House. When can I schedule a property viewing?",
          time: "2:14 PM",
        },
        {
          id: 2,
          type: "sent",
          text: "Hello Sarah! The property is available for viewing on Wednesday or Friday this week. Which works for you?",
          time: "2:30 PM",
        },
      ],
    },
  ],
  3: [
    {
      date: "Yesterday",
      messages: [
        {
          id: 1,
          type: "received",
          text: "Thank you for approving my application! I am very excited to move into Studio Kimihurura.",
          time: "11:20 AM",
        },
        {
          id: 2,
          type: "sent",
          text: "Congratulations David! We are happy to have you. We will send the lease agreement shortly.",
          time: "11:45 AM",
        },
      ],
    },
  ],
  4: [
    {
      date: "Mon",
      messages: [
        {
          id: 1,
          type: "received",
          text: "The maintenance team will arrive tomorrow at 10am to fix the plumbing issue at Remera Property.",
          time: "5:02 PM",
        },
      ],
    },
  ],
  5: [
    {
      date: "Sun",
      messages: [
        {
          id: 1,
          type: "system",
          title: "👋 Welcome to HausLink!",
          text: "Here are some tips to get started with managing your properties and tenancies on HausLink.",
          subtitle: "Tap below to learn more",
          link: "Get Started →",
          time: "9:00 AM",
        },
      ],
    },
  ],
  6: [
    {
      date: "Last week",
      messages: [
        {
          id: 1,
          type: "received",
          text: "I have sent the deposit payment of RWF 200,000 via MTN Mobile Money. Please confirm receipt.",
          time: "Tue 4:15 PM",
        },
        {
          id: 2,
          type: "sent",
          text: "Thank you Patrick! I have received the deposit payment. We will proceed with the lease agreement.",
          time: "Tue 5:30 PM",
        },
      ],
    },
  ],
};

// ── Sidebar nav items ─────────────────────────────────────────────────────────

const NAV_ITEMS = [
  {
    label: "Dashboard",
    href: "/tenant",
    active: false,
    icon: (
      <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    ),
  },
  {
    label: "Find Properties",
    href: "/properties",
    active: false,
    icon: (
      <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
      </svg>
    ),
  },
  {
    label: "My Applications",
    href: "/tenant/applications",
    active: false,
    icon: (
      <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
  },
  {
    label: "My Tenancy",
    href: "/tenant/tenancy",
    active: false,
    icon: (
      <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
      </svg>
    ),
  },
  {
    label: "Payments",
    href: "/tenant/payments",
    active: false,
    icon: (
      <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </svg>
    ),
  },
  {
    label: "Maintenance",
    href: "/tenant/maintenance",
    active: false,
    icon: (
      <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    label: "Messages",
    href: "/messages",
    active: true,
    icon: (
      <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    label: "Saved Properties",
    href: "/tenant/saved",
    active: false,
    icon: (
      <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    label: "Settings",
    href: "/tenant/settings",
    active: false,
    icon: (
      <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
      </svg>
    ),
  },
];

// ── Helpers ───────────────────────────────────────────────────────────────────

function avatarBg(role: Role): string {
  if (role === "landlord") return "bg-purple-500";
  if (role === "tenant") return "bg-green-500";
  return "bg-indigo-600";
}

function roleBadgeStyle(role: Role): string {
  if (role === "landlord") return "bg-purple-100 text-purple-700";
  if (role === "tenant") return "bg-green-100 text-green-700";
  return "bg-blue-100 text-blue-700";
}

// ── Sidebar ───────────────────────────────────────────────────────────────────

function Sidebar() {
  return (
    <aside
      className="fixed top-0 left-0 h-screen w-[260px] flex flex-col z-40"
      style={{ backgroundColor: "#1e2a4a" }}
    >
      <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10 shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hauslink-logo.png" alt="" className="h-10 w-auto object-contain shrink-0" />
        <span className="text-white font-bold text-lg leading-none">HausLink</span>
      </div>

      <div className="flex items-center gap-3 px-6 py-4 border-b border-white/10 shrink-0">
        <div className="h-10 w-10 rounded-full bg-green-500 flex items-center justify-center text-white text-sm font-bold shrink-0">
          JH
        </div>
        <div className="min-w-0">
          <p className="text-white text-sm font-semibold truncate">Joshua Heri</p>
          <span className="inline-block text-xs bg-green-500/30 text-green-300 px-2 py-0.5 rounded-full mt-0.5">
            Tenant
          </span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              item.active
                ? "bg-indigo-600 text-white"
                : "text-white/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            {item.icon}
            {item.label}
            {item.label === "Messages" && (
              <span className="ml-auto flex items-center justify-center h-5 w-5 rounded-full bg-red-500 text-white text-xs font-bold shrink-0">
                3
              </span>
            )}
          </Link>
        ))}
      </nav>

      <div className="px-3 py-4 border-t border-white/10 shrink-0">
        <button className="flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:bg-red-400/10 transition-colors">
          <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Log Out
        </button>
      </div>
    </aside>
  );
}

// ── Conversation row ──────────────────────────────────────────────────────────

function ConvRow({
  conv,
  active,
  onClick,
}: {
  conv: Conversation;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-start gap-3 px-4 py-3.5 transition-colors text-left ${
        active
          ? "bg-indigo-50 border-r-[3px] border-indigo-500"
          : "hover:bg-gray-50 border-r-[3px] border-transparent"
      }`}
    >
      <div
        className={`h-10 w-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0 ${avatarBg(conv.role)}`}
      >
        {conv.initials}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className={`text-sm truncate ${conv.unread ? "font-bold text-gray-900" : "font-semibold text-gray-700"}`}>
            {conv.name}
          </span>
          <span className="text-xs text-gray-400 shrink-0">{conv.timestamp}</span>
        </div>
        <p className="text-xs text-gray-400 truncate mt-0.5">{conv.property}</p>
        <div className="flex items-center justify-between gap-2 mt-0.5">
          <p className={`text-xs truncate flex-1 ${conv.unread ? "font-medium text-gray-700" : "text-gray-400"}`}>
            {conv.lastMessage}
          </p>
          {conv.unread && (
            conv.unreadCount ? (
              <span className="ml-1 h-5 min-w-[20px] px-1.5 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                {conv.unreadCount}
              </span>
            ) : (
              <div className="ml-1 h-2.5 w-2.5 rounded-full bg-indigo-600 shrink-0" />
            )
          )}
        </div>
      </div>
    </button>
  );
}

// ── Chat header ───────────────────────────────────────────────────────────────

function ChatHeader({ conv }: { conv: Conversation }) {
  return (
    <div className="bg-white border-b border-gray-200 px-5 py-3 flex items-center gap-3 shrink-0">
      <div
        className={`h-10 w-10 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0 ${avatarBg(conv.role)}`}
      >
        {conv.initials}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm font-bold text-gray-900">{conv.name}</span>
          <span className={`text-xs px-2 py-0.5 rounded-full font-semibold capitalize ${roleBadgeStyle(conv.role)}`}>
            {conv.role}
          </span>
          <span className="flex items-center gap-1 text-xs text-green-600 font-medium">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500 inline-block" />
            Online
          </span>
        </div>
        <div className="flex items-center gap-1.5 mt-0.5">
          <svg className="h-3 w-3 text-gray-400 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
          <span className="text-xs text-gray-500 truncate">{conv.property}</span>
        </div>
      </div>
      <div className="flex items-center gap-1 shrink-0">
        <button className="h-8 w-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
        </button>
        <button className="h-8 w-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.069A1 1 0 0121 8.82v6.36a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        </button>
        <button className="h-8 w-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </button>
      </div>
    </div>
  );
}

// ── Chat bubble ───────────────────────────────────────────────────────────────

function ChatBubble({
  msg,
  senderInitials,
  senderRole,
}: {
  msg: ChatMessage;
  senderInitials: string;
  senderRole: Role;
}) {
  if (msg.type === "system") {
    return (
      <div className="flex justify-center my-2">
        <div className="bg-blue-50 border border-blue-200 rounded-2xl px-5 py-4 max-w-sm text-center shadow-sm">
          <p className="text-sm font-bold text-blue-900">{msg.title}</p>
          <p className="text-xs text-blue-700 mt-1">{msg.text}</p>
          {msg.subtitle && (
            <p className="text-xs text-blue-500 mt-0.5">{msg.subtitle}</p>
          )}
          {msg.link && (
            <button className="mt-2 text-xs font-semibold text-blue-600 hover:underline">
              {msg.link}
            </button>
          )}
          <p className="text-xs text-gray-400 mt-2">{msg.time}</p>
        </div>
      </div>
    );
  }

  const isSent = msg.type === "sent";

  return (
    <div className={`flex items-end gap-2 ${isSent ? "flex-row-reverse" : "flex-row"}`}>
      {!isSent && (
        <div
          className={`h-7 w-7 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 mb-1 ${avatarBg(senderRole)}`}
        >
          {senderInitials}
        </div>
      )}
      <div className={`flex flex-col max-w-xs sm:max-w-sm ${isSent ? "items-end" : "items-start"}`}>
        <div
          className={`px-4 py-2.5 text-sm leading-relaxed ${
            isSent
              ? "bg-indigo-600 text-white rounded-[18px] rounded-br-[4px]"
              : "bg-white text-gray-900 rounded-[18px] rounded-bl-[4px] shadow-sm border border-gray-100"
          }`}
        >
          {msg.text}
        </div>
        <div className={`flex items-center gap-1 mt-1 ${isSent ? "flex-row-reverse" : ""}`}>
          <span className="text-xs text-gray-400">{msg.time}</span>
          {isSent && msg.readReceipt && (
            <span className="text-xs text-indigo-400 font-bold">✓✓</span>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Typing indicator ──────────────────────────────────────────────────────────

function TypingIndicator({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-2 px-4 py-2 shrink-0">
      <div className="flex items-center gap-1 bg-white border border-gray-100 shadow-sm rounded-full px-3 py-2">
        <div
          className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"
          style={{ animationDelay: "0ms", animationDuration: "0.8s" }}
        />
        <div
          className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"
          style={{ animationDelay: "160ms", animationDuration: "0.8s" }}
        />
        <div
          className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"
          style={{ animationDelay: "320ms", animationDuration: "0.8s" }}
        />
      </div>
      <span className="text-xs text-gray-400 italic">{name} is typing…</span>
    </div>
  );
}

// ── Message input ─────────────────────────────────────────────────────────────

function MessageInput({
  value,
  onChange,
  onSend,
}: {
  value: string;
  onChange: (v: string) => void;
  onSend: () => void;
}) {
  return (
    <div className="bg-white border-t border-gray-200 px-4 py-3 flex items-center gap-2 shrink-0">
      <button className="h-8 w-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors shrink-0">
        <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
        </svg>
      </button>
      <button className="h-8 w-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors shrink-0">
        <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </button>
      <button className="h-8 w-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors text-base shrink-0">
        😊
      </button>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            onSend();
          }
        }}
        placeholder="Type a message…"
        className="flex-1 rounded-full bg-gray-100 px-4 py-2 text-sm text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-white transition-colors min-w-0"
      />

      <button className="h-8 px-3 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-bold hover:bg-indigo-100 transition-colors shrink-0">
        RWF
      </button>
      <button
        onClick={onSend}
        className="h-9 w-9 flex items-center justify-center rounded-full text-white transition-colors shrink-0"
        style={{ backgroundColor: "#4f46e5" }}
      >
        <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
      </button>
    </div>
  );
}

// ── Empty state ───────────────────────────────────────────────────────────────

function EmptyState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center px-10" style={{ backgroundColor: "#f0f2f5" }}>
      <div className="h-20 w-20 rounded-full bg-white flex items-center justify-center mb-4 shadow-sm">
        <svg className="h-10 w-10 text-gray-300" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </div>
      <h3 className="text-base font-bold text-gray-700 mb-1">Select a conversation to start messaging</h3>
      <p className="text-sm text-gray-400 max-w-xs">Your messages with landlords and tenants will appear here.</p>
    </div>
  );
}

// ── Date separator ────────────────────────────────────────────────────────────

function DateSeparator({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 my-4">
      <div className="flex-1 h-px bg-gray-200" />
      <span className="text-xs text-gray-400 font-medium px-1">{label}</span>
      <div className="flex-1 h-px bg-gray-200" />
    </div>
  );
}

// ── Filter tabs ───────────────────────────────────────────────────────────────

const FILTER_TABS = ["All", "Unread", "Received", "Sent"] as const;
type FilterTab = (typeof FILTER_TABS)[number];

// ── Page ──────────────────────────────────────────────────────────────────────

export default function MessagesPage() {
  const [activeConv, setActiveConv] = useState<number | null>(1);
  const [filterTab, setFilterTab] = useState<FilterTab>("All");
  const [search, setSearch] = useState("");
  const [inputText, setInputText] = useState("");
  const [sentMessages, setSentMessages] = useState<Record<number, ChatMessage[]>>({});
  const bottomRef = useRef<HTMLDivElement>(null);

  const activeConvData = CONVERSATIONS.find((c) => c.id === activeConv) ?? null;

  const filtered = CONVERSATIONS.filter((c) => {
    if (search && !c.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterTab === "Unread") return c.unread;
    if (filterTab === "Received") return !c.lastSentByMe;
    if (filterTab === "Sent") return c.lastSentByMe;
    return true;
  });

  const baseGroups = activeConv ? (BASE_MESSAGES[activeConv] ?? []) : [];
  const extras = activeConv ? (sentMessages[activeConv] ?? []) : [];

  function sendMessage() {
    if (!inputText.trim() || !activeConv) return;
    const now = new Date();
    const time = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true });
    const newMsg: ChatMessage = {
      id: Date.now(),
      type: "sent",
      text: inputText.trim(),
      time,
    };
    setSentMessages((prev) => ({
      ...prev,
      [activeConv]: [...(prev[activeConv] ?? []), newMsg],
    }));
    setInputText("");
  }

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [sentMessages, activeConv]);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      <div className="ml-[260px] flex flex-1 min-w-0 overflow-hidden">
        {/* ── Conversations list ─────────────────────────────── */}
        <div className="w-[320px] shrink-0 flex flex-col border-r border-gray-200 bg-white relative overflow-hidden">
          {/* Header */}
          <div className="px-4 pt-4 pb-2 shrink-0">
            <div className="flex items-center justify-between mb-3">
              <h1 className="text-base font-bold text-gray-900">Messages</h1>
              <span className="inline-flex items-center justify-center h-5 min-w-[20px] px-1.5 rounded-full bg-indigo-600 text-white text-xs font-bold">
                3
              </span>
            </div>
            <div className="relative">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
              </svg>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search conversations…"
                className="w-full rounded-lg bg-gray-100 pl-9 pr-3 py-2 text-sm text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-white transition-colors"
              />
            </div>
          </div>

          {/* Filter tabs */}
          <div className="flex border-b border-gray-200 px-2 shrink-0">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setFilterTab(tab)}
                className={`flex-1 py-2.5 text-xs font-medium transition-colors border-b-2 ${
                  filterTab === tab
                    ? "border-indigo-600 text-indigo-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto pb-16">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-40 text-center px-6">
                <p className="text-sm text-gray-400">No conversations found</p>
              </div>
            ) : (
              filtered.map((conv) => (
                <ConvRow
                  key={conv.id}
                  conv={conv}
                  active={activeConv === conv.id}
                  onClick={() => setActiveConv(conv.id)}
                />
              ))
            )}
          </div>

          {/* Floating new message button */}
          <div className="absolute bottom-4 right-4 z-10">
            <button
              className="flex items-center gap-2 px-4 py-2.5 rounded-full text-white text-xs font-bold shadow-lg hover:shadow-xl transition-shadow"
              style={{ backgroundColor: "#4f46e5" }}
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
              New Message
            </button>
          </div>
        </div>

        {/* ── Chat window ─────────────────────────────────────── */}
        {activeConvData ? (
          <div className="flex-1 flex flex-col min-w-0 overflow-hidden" style={{ backgroundColor: "#f0f2f5" }}>
            <ChatHeader conv={activeConvData} />

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {baseGroups.map((group) => (
                <div key={group.date}>
                  <DateSeparator label={group.date} />
                  <div className="space-y-3">
                    {group.messages.map((msg) => (
                      <ChatBubble
                        key={msg.id}
                        msg={msg}
                        senderInitials={activeConvData.initials}
                        senderRole={activeConvData.role}
                      />
                    ))}
                  </div>
                </div>
              ))}

              {extras.length > 0 && (
                <div className="mt-3 space-y-3">
                  {extras.map((msg) => (
                    <ChatBubble
                      key={msg.id}
                      msg={msg}
                      senderInitials={activeConvData.initials}
                      senderRole={activeConvData.role}
                    />
                  ))}
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Typing indicator */}
            {activeConv === 1 && <TypingIndicator name={activeConvData.name} />}

            <MessageInput value={inputText} onChange={setInputText} onSend={sendMessage} />
          </div>
        ) : (
          <EmptyState />
        )}
      </div>
    </div>
  );
}




