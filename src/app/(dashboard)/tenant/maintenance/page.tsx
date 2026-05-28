/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect, useCallback } from "react";
import { supabaseClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";

// ─── Types ───────────────────────────────────────────────────────────────────
type Priority = "emergency" | "high" | "medium" | "low";
type ReqStatus = "pending" | "in_progress" | "completed" | "cancelled" | "approved";

interface MaintenanceRequest {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: Priority;
  status: ReqStatus;
  created_at: string;
  updated_at: string;
  scheduled_date?: string;
  completed_date?: string;
  assigned_to?: {
    id: string;
    full_name: string;
  };
  unit: {
    id: string;
    unit_number: string;
    property: {
      id: string;
      name: string;
    };
  };
  media_urls?: string[];
  tenant_feedback?: string;
  tenant_rating?: number;
}

// ─── Constants ────────────────────────────────────────────────────────────────
const PRIORITY_CONFIG: Record<Priority, { label: string; color: string; dot: string; border: string }> = {
  emergency: { label: "Emergency", color: "bg-red-100 text-red-700", dot: "🔴", border: "border-l-red-500" },
  high: { label: "High", color: "bg-orange-100 text-orange-700", dot: "🟠", border: "border-l-orange-500" },
  medium: { label: "Medium", color: "bg-amber-100 text-amber-700", dot: "🟡", border: "border-l-amber-500" },
  low: { label: "Low", color: "bg-green-100 text-green-700", dot: "🟢", border: "border-l-green-500" },
};

const STATUS_CONFIG: Record<ReqStatus, { label: string; color: string }> = {
  pending: { label: "Pending", color: "bg-gray-100 text-gray-600" },
  in_progress: { label: "In Progress", color: "bg-blue-100 text-blue-700" },
  completed: { label: "Completed", color: "bg-green-100 text-green-700" },
  cancelled: { label: "Cancelled", color: "bg-red-100 text-red-700" },
  approved: { label: "Approved", color: "bg-purple-100 text-purple-700" },
};

const CATEGORIES = [
  { icon: "🔧", label: "Plumbing", value: "plumbing" },
  { icon: "⚡", label: "Electrical", value: "electrical" },
  { icon: "🏗️", label: "Structural", value: "structural" },
  { icon: "🏠", label: "Appliance", value: "appliance" },
  { icon: "📦", label: "Other", value: "other" },
];

const PRIORITIES: { value: Priority; icon: string; label: string; bg: string }[] = [
  { value: "emergency", icon: "🔴", label: "Emergency", bg: "bg-red-100 text-red-700 border-red-300" },
  { value: "high", icon: "🟠", label: "High", bg: "bg-orange-100 text-orange-700 border-orange-300" },
  { value: "medium", icon: "🟡", label: "Medium", bg: "bg-amber-100 text-amber-700 border-amber-300" },
  { value: "low", icon: "🟢", label: "Low", bg: "bg-green-100 text-green-700 border-green-300" },
];

// ─── Helper Functions ─────────────────────────────────────────────────────────
const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
};

const getCategoryIcon = (category: string) => {
  const found = CATEGORIES.find(c => c.value === category);
  return found ? found.icon : "🔧";
};

// ─── Submit Modal ─────────────────────────────────────────────────────────────
function SubmitModal({ 
  onClose, 
  onSubmit 
}: { 
  onClose: () => void; 
  onSubmit: (data: any) => Promise<void>;
}) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [description, setDescription] = useState("");
  const [scheduledDate, setScheduledDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const canSubmit = title.trim() && category && description.trim();

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setLoading(true);
    try {
      await onSubmit({ title, category, priority, description, scheduledDate });
      setSuccess(true);
      setTimeout(() => onClose(), 2000);
    } catch (error) {
      console.error("Error submitting request:", error);
      alert("Failed to submit request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm p-8 text-center">
          <div className="h-16 w-16 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-4">
            <svg className="h-8 w-8 text-purple-600" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-1">Request Submitted! ✅</h3>
          <p className="text-sm text-gray-500">Your landlord has been notified.</p>
          <button onClick={onClose} className="mt-4 w-full py-2.5 rounded-lg bg-purple-600 text-white font-semibold hover:bg-purple-700">
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900">Submit Maintenance Request</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl">×</button>
        </div>
        
        <div className="px-6 py-4 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Issue Title *</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Brief description of issue"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
            <div className="grid grid-cols-5 gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c.value}
                  onClick={() => setCategory(c.value)}
                  className={`flex flex-col items-center gap-1 p-2 rounded-lg border-2 text-xs font-medium transition-colors ${
                    category === c.value ? "border-purple-600 bg-purple-50 text-purple-700" : "border-gray-200 text-gray-600 hover:border-gray-300"
                  }`}
                >
                  <span className="text-lg">{c.icon}</span>
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Priority *</label>
            <div className="flex flex-wrap gap-2">
              {PRIORITIES.map((p) => (
                <button
                  key={p.value}
                  onClick={() => setPriority(p.value)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-colors ${
                    priority === p.value ? p.bg + " ring-2 ring-offset-1 ring-purple-400" : "border-gray-200 text-gray-600 hover:border-gray-300"
                  }`}
                >
                  {p.icon} {p.label}
                </button>
              ))}
            </div>
            {priority === "emergency" && (
              <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">
                🚨 Emergency requests are attended to within 2-4 hours.
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Detailed Description *</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              placeholder="Describe the issue in detail..."
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Date (Optional)</label>
            <input
              type="date"
              value={scheduledDate}
              onChange={(e) => setScheduledDate(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>

        <div className="sticky bottom-0 bg-white border-t px-6 py-4 flex gap-3">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-lg border border-gray-300 text-sm font-medium text-gray-600 hover:bg-gray-50">
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!canSubmit || loading}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
              canSubmit && !loading ? "bg-purple-600 text-white hover:bg-purple-700" : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            {loading ? "Submitting..." : "Submit Request"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Request Card ─────────────────────────────────────────────────────────────
function RequestCard({ req, onViewDetails }: { req: MaintenanceRequest; onViewDetails: (req: MaintenanceRequest) => void }) {
  const priorityConfig = PRIORITY_CONFIG[req.priority];
  const statusConfig = STATUS_CONFIG[req.status];
  const categoryIcon = getCategoryIcon(req.category);
  const isCompleted = req.status === "completed";

  return (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-100 border-l-4 ${priorityConfig.border} p-5`}>
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="text-base font-bold text-gray-900">{req.title}</h3>
        <div className="flex items-center gap-2 shrink-0">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${priorityConfig.color}`}>
            {priorityConfig.dot} {priorityConfig.label}
          </span>
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusConfig.color}`}>
            {statusConfig.label}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-3">
        <span>{categoryIcon} {req.category}</span>
        <span>🏠 {req.unit?.property?.name || "Property"} - Unit {req.unit?.unit_number || "N/A"}</span>
        <span>📅 Submitted {formatDate(req.created_at)}</span>
      </div>

      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{req.description}</p>

      {req.assigned_to && (
        <div className="flex items-center gap-2 mb-3 text-sm">
          <span className="text-gray-600">👤 Assigned to: {req.assigned_to.full_name}</span>
        </div>
      )}

      {req.scheduled_date && !isCompleted && (
        <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 mb-3">
          <p className="text-xs text-blue-800">📅 Scheduled for: {formatDate(req.scheduled_date)}</p>
        </div>
      )}

      {req.completed_date && isCompleted && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-3">
          <p className="text-xs text-green-800">✅ Completed on {formatDate(req.completed_date)}</p>
        </div>
      )}

      {req.tenant_rating && (
        <div className="mt-2">
          <p className="text-xs text-gray-500 mb-1">Your rating:</p>
          <div className="flex gap-1 text-lg">{"⭐".repeat(req.tenant_rating)}</div>
        </div>
      )}

      <div className="flex items-center gap-2 mt-3">
        <button
          onClick={() => onViewDetails(req)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors"
        >
          👁 View Details
        </button>
        {req.status === "completed" && !req.tenant_rating && (
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-600 text-white text-xs font-medium hover:bg-purple-700">
            ⭐ Rate Resolution
          </button>
        )}
      </div>
    </div>
  );
}

// ─── Main Page Component ─────────────────────────────────────────────────────
export default function TenantMaintenancePage() {
  const [loading, setLoading] = useState(true);
  const [requests, setRequests] = useState<MaintenanceRequest[]>([]);
  const [showSubmit, setShowSubmit] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<MaintenanceRequest | null>(null);
  const [activeAgreement, setActiveAgreement] = useState<any>(null);
  const router = useRouter();
  const supabase = supabaseClient();

  const fetchRequests = useCallback(async () => {
    try {
      setLoading(true);
      
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) {
        router.push("/login");
        return;
      }

      // Get active agreement to get unit_id
      const { data: agreement } = await supabase
        .from("tenant_agreements")
        .select("id, unit_id")
        .eq("tenant_id", user.id)
        .eq("status", "active")
        .maybeSingle();

      if (!agreement) {
        setActiveAgreement(null);
        setRequests([]);
        return;
      }

      setActiveAgreement(agreement);

      // Fetch maintenance requests
      const { data: maintenanceRequests, error: requestsError } = await supabase
        .from("maintenance_requests")
        .select(`
          id,
          title,
          description,
          category,
          priority,
          status,
          created_at,
          updated_at,
          scheduled_date,
          completed_date,
          tenant_rating,
          tenant_feedback,
          media_urls,
          unit:unit_id (
            id,
            unit_number,
            property:property_id (
              id,
              name
            )
          ),
          assigned_to:assigned_to (
            id,
            full_name
          )
        `)
        .eq("tenant_id", user.id)
        .order("created_at", { ascending: false });

      if (requestsError) throw requestsError;

      // Transform the data
      const transformedRequests = (maintenanceRequests || []).map((req: any) => ({
        ...req,
        unit: req.unit,
        assigned_to: req.assigned_to,
      }));

      setRequests(transformedRequests);
    } catch (error) {
      console.error("Error fetching maintenance requests:", error);
    } finally {
      setLoading(false);
    }
  }, [supabase, router]);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const handleSubmit = async (data: any) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("Not authenticated");

    const { error } = await supabase
      .from("maintenance_requests")
      .insert({
        tenant_id: user.id,
        unit_id: activeAgreement?.unit_id,
        title: data.title,
        description: data.description,
        category: data.category,
        priority: data.priority,
        status: "pending",
        scheduled_date: data.scheduledDate || null,
      });

    if (error) throw error;
    await fetchRequests();
  };

  const total = requests.length;
  const openCount = requests.filter(r => r.status === "pending").length;
  const inProgressCount = requests.filter(r => r.status === "in_progress" || r.status === "approved").length;
  const resolvedCount = requests.filter(r => r.status === "completed").length;

  const STATS = [
    { label: "Total Requests", value: total, sub: "All time", icon: "🔧", iconBg: "bg-blue-100" },
    { label: "Open", value: openCount, sub: "Awaiting response", icon: "🚨", iconBg: "bg-red-100" },
    { label: "In Progress", value: inProgressCount, sub: "Being attended to", icon: "🕐", iconBg: "bg-amber-100" },
    { label: "Resolved", value: resolvedCount, sub: "Completed", icon: "✅", iconBg: "bg-green-100" },
  ];

  if (loading) {
    return (
      <div className="p-6 flex justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500" />
      </div>
    );
  }

  if (!activeAgreement) {
    return (
      <div className="p-6 text-center">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-2">No Active Tenancy</h2>
          <p className="text-gray-600">You need an active lease to submit maintenance requests.</p>
          <Link href="/properties" className="mt-4 inline-block px-4 py-2 bg-indigo-600 text-white rounded-lg">
            Browse Properties
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {showSubmit && (
        <SubmitModal
          onClose={() => setShowSubmit(false)}
          onSubmit={handleSubmit}
        />
      )}

      <div className="p-6 max-w-4xl mx-auto">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Maintenance Requests</h1>
            <p className="text-gray-500 text-sm mt-0.5">Submit and track property maintenance issues</p>
          </div>
          <button
            onClick={() => setShowSubmit(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-purple-600 text-white text-sm font-semibold rounded-lg hover:bg-purple-700 transition-colors"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Submit New Request
          </button>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-6">
          {STATS.map((s) => (
            <div key={s.label} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
              <div className="flex items-center gap-3">
                <div className={`h-10 w-10 rounded-lg ${s.iconBg} flex items-center justify-center text-lg shrink-0`}>{s.icon}</div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{s.value}</p>
                  <p className="text-xs font-medium text-gray-600">{s.label}</p>
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-2">{s.sub}</p>
            </div>
          ))}
        </div>

        {requests.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
            <div className="h-16 w-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4 text-3xl">🔧</div>
            <h3 className="text-lg font-bold text-gray-700 mb-2">No Maintenance Requests</h3>
            <p className="text-sm text-gray-500 mb-5 max-w-xs mx-auto">
              Your property is all good! If you notice any issues, submit a request and your landlord will be notified.
            </p>
            <button
              onClick={() => setShowSubmit(true)}
              className="px-5 py-2.5 bg-purple-600 text-white text-sm font-semibold rounded-lg hover:bg-purple-700 transition-colors"
            >
              Submit First Request
            </button>
          </div>
        ) : (
          <div className="space-y-4 mb-6">
            {requests.map((req) => (
              <RequestCard
                key={req.id}
                req={req}
                onViewDetails={(req) => setSelectedRequest(req)}
              />
            ))}
          </div>
        )}

        <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
          <h3 className="text-sm font-bold text-blue-900 mb-3">🏠 Maintenance Tips</h3>
          <ul className="space-y-2">
            <li className="text-xs text-blue-800">📸 Always include photos for faster resolution</li>
            <li className="text-xs text-blue-800">⏰ Report issues early before they get worse</li>
            <li className="text-xs text-blue-800">📱 Track updates in real-time through the platform</li>
          </ul>
        </div>
      </div>
    </>
  );
}