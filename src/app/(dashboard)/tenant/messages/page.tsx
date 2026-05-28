/* eslint-disable react/no-unescaped-entities */
/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { supabaseClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

// ─── Types ───────────────────────────────────────────────────────────────────

interface Conversation {
  id: string;
  subject: string;
  last_message: string;
  last_message_at: string;
  unread_count: number;
  property: {
    id: string;
    name: string;
  };
  landlord: {
    id: string;
    full_name: string;
    avatar_url?: string;
  };
  tenant: {
    id: string;
    full_name: string;
  };
}

interface Message {
  id: string;
  body: string;
  created_at: string;
  is_read: boolean;
  sender: {
    id: string;
    full_name: string;
    role: string;
  };
}

// ─── Helper Functions ─────────────────────────────────────────────────────────
const formatTime = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);
  
  if (diffHours < 1) {
    const minutes = Math.floor(diffHours * 60);
    return `${minutes} min ago`;
  } else if (diffHours < 24) {
    return `${Math.floor(diffHours)}h ago`;
  } else if (diffHours < 48) {
    return "Yesterday";
  } else {
    return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  }
};

const formatMessageTime = (dateString: string) => {
  return new Date(dateString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

const formatMessageDate = (dateString: string) => {
  const date = new Date(dateString);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  
  if (date.toDateString() === today.toDateString()) return "Today";
  if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
  return date.toLocaleDateString([], { month: 'long', day: 'numeric' });
};

const getInitials = (name: string) => {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
};

const getRoleBadgeClass = (role: string) => {
  if (role === "landlord") return "bg-purple-100 text-purple-700";
  if (role === "admin") return "bg-slate-100 text-slate-700";
  if (role === "property_manager") return "bg-blue-100 text-blue-700";
  return "bg-gray-100 text-gray-600";
};

// ─── Main Component ─────────────────────────────────────────────────────────
export default function TenantMessagesPage() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversation, setActiveConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [search, setSearch] = useState("");
  const [filterUnread, setFilterUnread] = useState(false);
  const [profile, setProfile] = useState<any>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const supabase = supabaseClient();

  // Scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Fetch user profile and conversations
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) {
        router.push("/login");
        return;
      }

      // Get user profile
      const { data: profileData } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();
      
      if (!profileData || profileData.role !== "tenant") {
        router.push("/dashboard");
        return;
      }
      setProfile(profileData);

      // Fetch conversations for tenant
      const { data: conversationsData, error: convError } = await supabase
        .from("conversations")
        .select(`
          id,
          subject,
          last_message,
          last_message_at,
          unread_count_tenant,
          property:property_id (
            id,
            name
          ),
          landlord:landlord_id (
            id,
            full_name
          ),
          tenant:tenant_id (
            id,
            full_name
          )
        `)
        .eq("tenant_id", user.id)
        .order("last_message_at", { ascending: false });

      if (convError) throw convError;

      const formattedConvs = (conversationsData || []).map((conv: any) => ({
        id: conv.id,
        subject: conv.subject || "Chat",
        last_message: conv.last_message || "No messages yet",
        last_message_at: conv.last_message_at,
        unread_count: conv.unread_count_tenant || 0,
        property: conv.property,
        landlord: conv.landlord,
        tenant: conv.tenant,
      }));

      setConversations(formattedConvs);
      
      if (formattedConvs.length > 0 && !activeConversation) {
        setActiveConversation(formattedConvs[0]);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, [supabase, router]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Fetch messages for active conversation
  const fetchMessages = useCallback(async () => {
    if (!activeConversation) return;

    try {
      const { data: messagesData, error } = await supabase
        .from("messages")
        .select(`
          id,
          body,
          created_at,
          is_read,
          sender:sender_id (
            id,
            full_name,
            role
          )
        `)
        .eq("conversation_id", activeConversation.id)
        .order("created_at", { ascending: true });

      if (error) throw error;

      setMessages(messagesData || []);

      // Mark unread messages as read
      const unreadMessages = (messagesData || []).filter(
        (m: any) => !m.is_read && m.sender?.id !== profile?.id
      );

      if (unreadMessages.length > 0) {
        await supabase
          .from("messages")
          .update({ is_read: true, read_at: new Date().toISOString() })
          .in("id", unreadMessages.map((m: any) => m.id));

        // Update conversation unread count
        await supabase
          .from("conversations")
          .update({ unread_count_tenant: 0 })
          .eq("id", activeConversation.id);
      }
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  }, [activeConversation, supabase, profile]);

  useEffect(() => {
    if (activeConversation) {
      fetchMessages();
    }
  }, [activeConversation, fetchMessages]);

  // Real-time subscription for new messages
  useEffect(() => {
    if (!activeConversation) return;

    const channel = supabase
      .channel(`messages:${activeConversation.id}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `conversation_id=eq.${activeConversation.id}`,
        },
        async (payload: { new: { id: any; }; }) => {
          // Fetch the full message with sender info
          const { data: newMessage } = await supabase
            .from("messages")
            .select(`
              id,
              body,
              created_at,
              is_read,
              sender:sender_id (
                id,
                full_name,
                role
              )
            `)
            .eq("id", payload.new.id)
            .single();

          if (newMessage) {
            setMessages((prev) => [...prev, newMessage as any]);
            
            // Update conversation last message
            await supabase
              .from("conversations")
              .update({
                last_message: (newMessage as any).body,
                last_message_at: new Date().toISOString(),
              })
              .eq("id", activeConversation.id);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [activeConversation, supabase]);

  const sendMessage = async () => {
    if (!input.trim() || !activeConversation || !profile || sending) return;
    
    setSending(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const { error } = await supabase
        .from("messages")
        .insert({
          conversation_id: activeConversation.id,
          sender_id: user.id,
          body: input.trim(),
          is_read: false,
        });

      if (error) throw error;

      // Update conversation last message
      await supabase
        .from("conversations")
        .update({
          last_message: input.trim(),
          last_message_at: new Date().toISOString(),
          unread_count_landlord: supabase.sql`unread_count_landlord + 1`,
        })
        .eq("id", activeConversation.id);

      setInput("");
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Failed to send message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  // Filter conversations
  const filteredConversations = conversations.filter((conv) => {
    if (search && !conv.landlord?.full_name?.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    if (filterUnread && conv.unread_count === 0) return false;
    return true;
  });

  const unreadCount = conversations.filter((c) => c.unread_count > 0).length;

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500" />
      </div>
    );
  }

  if (!activeConversation) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="h-20 w-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
            <svg className="h-10 w-10 text-gray-300" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-gray-900">No conversations</h3>
          <p className="text-sm text-gray-500 mt-1">You don't have any messages yet.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* ── Left: conversation list ────────────────────────────────────────── */}
      <div className="w-80 flex flex-col border-r border-gray-200 bg-white shrink-0">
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

        <div className="px-3 pt-3 pb-2">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search conversations..."
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <div className="flex px-3 gap-1 pb-2 border-b border-gray-100">
          <button
            onClick={() => setFilterUnread(false)}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
              !filterUnread ? "bg-purple-600 text-white" : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilterUnread(true)}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
              filterUnread ? "bg-purple-600 text-white" : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            Unread
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredConversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setActiveConversation(conv)}
              className={`w-full flex items-start gap-3 px-4 py-3 border-b border-gray-50 text-left transition-colors ${
                activeConversation?.id === conv.id ? "bg-purple-50 border-l-2 border-l-purple-600" : "hover:bg-gray-50"
              }`}
            >
              <div className="h-10 w-10 rounded-full bg-purple-600 flex items-center justify-center text-white text-sm font-bold shrink-0">
                {getInitials(conv.landlord?.full_name || "Unknown")}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className={`text-sm ${conv.unread_count > 0 ? "font-bold text-gray-900" : "font-medium text-gray-700"}`}>
                    {conv.landlord?.full_name}
                  </span>
                  <span className="text-xs text-gray-400 shrink-0 ml-1">
                    {formatTime(conv.last_message_at)}
                  </span>
                </div>
                <p className="text-xs text-gray-400 mb-0.5">Landlord — {conv.property?.name}</p>
                <div className="flex items-center gap-1">
                  {conv.unread_count > 0 && <span className="h-2 w-2 rounded-full bg-purple-600 shrink-0" />}
                  <p className={`text-xs truncate ${conv.unread_count > 0 ? "text-gray-700 font-medium" : "text-gray-400"}`}>
                    {conv.last_message}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ── Right: chat panel ─────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Chat header */}
        <div className="bg-white border-b border-gray-200 px-5 py-3 flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-purple-600 flex items-center justify-center text-white text-sm font-bold shrink-0">
            {getInitials(activeConversation.landlord?.full_name || "Unknown")}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-bold text-gray-900">{activeConversation.landlord?.full_name}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getRoleBadgeClass("landlord")}`}>
                Landlord
              </span>
              <span className="text-xs text-green-500 font-medium">● Online</span>
            </div>
            <p className="text-xs text-gray-500 mt-0.5">🏠 {activeConversation.property?.name}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50">
              🏠 View Property
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50">
              📞 Request Call
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-2">
          {messages.map((msg, index) => {
            const showDateLabel = index === 0 || 
              formatMessageDate(msg.created_at) !== formatMessageDate(messages[index - 1]?.created_at);
            const isOwnMessage = msg.sender?.id === profile?.id;
            
            return (
              <div key={msg.id}>
                {showDateLabel && (
                  <div className="text-center my-4">
                    <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
                      {formatMessageDate(msg.created_at)}
                    </span>
                  </div>
                )}
                <div className={`flex mb-2 ${isOwnMessage ? "justify-end" : "justify-start"}`}>
                  <div className="max-w-sm">
                    <div className={`px-4 py-2.5 text-sm leading-relaxed shadow-sm ${
                      isOwnMessage
                        ? "bg-purple-600 text-white rounded-2xl rounded-tr-sm"
                        : "bg-white text-gray-800 rounded-2xl rounded-tl-sm"
                    }`}>
                      {msg.body}
                    </div>
                    <p className={`text-[10px] mt-1 text-gray-400 ${isOwnMessage ? "text-right" : ""}`}>
                      {formatMessageTime(msg.created_at)}
                      {isOwnMessage && index === messages.length - 1 && " ✓✓"}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Note bar */}
        <div className="bg-blue-50 border-t border-blue-100 px-5 py-2">
          <p className="text-xs text-blue-700">
            You are messaging <span className="font-semibold">{activeConversation.landlord?.full_name}</span> about{" "}
            <span className="font-semibold">{activeConversation.property?.name}</span>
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
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
              placeholder={`Message ${activeConversation.landlord?.full_name}...`}
              className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button
              onClick={sendMessage}
              disabled={!input.trim() || sending}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                input.trim() && !sending ? "bg-purple-600 text-white hover:bg-purple-700" : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              {sending ? "Sending..." : "Send"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}