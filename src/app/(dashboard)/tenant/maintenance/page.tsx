"use client";
import { useState } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

type Priority = "emergency" | "high" | "medium" | "low";
type ReqStatus = "open" | "in_progress" | "resolved";

interface Step { label: string; date: string; done: boolean; }

interface Request {
  id: string;
  title: string;
  category: string;
  categoryIcon: string;
  priority: Priority;
  status: ReqStatus;
  submitted: string;
  steps: Step[];
  assignedTo?: string;
  visitNote?: string;
  landlordNote?: string;
  landlordNoteTime?: string;
  emergencyNote?: string;
  resolution?: string;
  rated?: boolean;
  canWithdraw?: boolean;
}

// ─── Data ────────────────────────────────────────────────────────────────────

const INITIAL_REQUESTS: Request[] = [
  {
    id: "MNT-2026-00011",
    title: "Leaking tap in kitchen",
    category: "Plumbing", categoryIcon: "🔧",
    priority: "high", status: "in_progress",
    submitted: "12 May 2026",
    steps: [
      { label: "Submitted",    date: "12 May", done: true  },
      { label: "Under Review", date: "13 May", done: true  },
      { label: "Resolved",     date: "Pending", done: false },
    ],
    assignedTo: "Jean Maintenance Team",
    visitNote: "Visiting tomorrow 10am–12pm",
    landlordNote: "Jean Baptiste: Our team will visit tomorrow between 10am–12pm. Please ensure someone is home.",
    landlordNoteTime: "13 May 2026 at 9:00 AM",
  },
  {
    id: "MNT-2026-00012",
    title: "Power outage in bedroom",
    category: "Electrical", categoryIcon: "⚡",
    priority: "emergency", status: "open",
    submitted: "13 May 2026",
    steps: [
      { label: "Submitted",    date: "13 May",  done: true  },
      { label: "Under Review", date: "Pending", done: false },
      { label: "Resolved",     date: "—",       done: false },
    ],
    emergencyNote: "Jean Baptiste has been notified and should respond within 2-4 hours.",
    canWithdraw: true,
  },
  {
    id: "MNT-2026-00010",
    title: "Cracked bathroom tiles",
    category: "Structural", categoryIcon: "🏗️",
    priority: "low", status: "resolved",
    submitted: "1 Mar 2026",
    steps: [
      { label: "Submitted",    date: "1 Mar",        done: true },
      { label: "Under Review", date: "5 Mar",        done: true },
      { label: "Resolved",     date: "15 Mar 2026",  done: true },
    ],
    resolution: "Jean Maintenance Team completed the tile repair. All cracks filled and sealed. Please inspect and confirm satisfaction.",
    rated: true,
  },
];

const PRI: Record<Priority, { label: string; color: string; dot: string; border: string }> = {
  emergency: { label: "Emergency", color: "bg-red-100 text-red-700",    dot: "🔴", border: "border-l-red-500"    },
  high:      { label: "High",      color: "bg-orange-100 text-orange-700", dot: "🟠", border: "border-l-orange-500" },
  medium:    { label: "Medium",    color: "bg-amber-100 text-amber-700", dot: "🟡", border: "border-l-amber-500"  },
  low:       { label: "Low",       color: "bg-green-100 text-green-700", dot: "🟢", border: "border-l-green-500"  },
};

const STA: Record<ReqStatus, { label: string; color: string }> = {
  open:        { label: "Open",        color: "bg-gray-100 text-gray-600"   },
  in_progress: { label: "In Progress", color: "bg-blue-100 text-blue-700"   },
  resolved:    { label: "Resolved",    color: "bg-green-100 text-green-700" },
};

const CATEGORIES = [
  { icon: "🔧", label: "Plumbing"   },
  { icon: "⚡", label: "Electrical" },
  { icon: "🏗️", label: "Structural" },
  { icon: "🏠", label: "Appliance"  },
  { icon: "📦", label: "Other"      },
];

const PRIORITIES: { value: Priority; icon: string; label: string; bg: string }[] = [
  { value: "emergency", icon: "🔴", label: "Emergency", bg: "bg-red-100 text-red-700 border-red-300"    },
  { value: "high",      icon: "🟠", label: "High",      bg: "bg-orange-100 text-orange-700 border-orange-300" },
  { value: "medium",    icon: "🟡", label: "Medium",    bg: "bg-amber-100 text-amber-700 border-amber-300"   },
  { value: "low",       icon: "🟢", label: "Low",       bg: "bg-green-100 text-green-700 border-green-300"   },
];

// ─── Star Rating ──────────────────────────────────────────────────────────────

function Stars({ rated }: { rated?: boolean }) {
  if (rated) {
    return (
      <div className="mt-3">
        <p className="text-xs text-gray-500 mb-1">Rate this resolution:</p>
        <div className="flex gap-1 text-lg">{"⭐⭐⭐⭐⭐"}</div>
        <p className="text-xs text-green-600 mt-1 font-medium">You rated this 5 stars ✅</p>
      </div>
    );
  }
  return null;
}

// ─── Progress Steps ───────────────────────────────────────────────────────────

function ProgressSteps({ steps, resolved }: { steps: Step[]; resolved: boolean }) {
  return (
    <div className="mt-3 mb-2">
      <div className="flex items-center gap-0">
        {steps.map((s, i) => (
          <div key={i} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`h-5 w-5 rounded-full flex items-center justify-center text-xs font-bold border-2 ${
                  s.done
                    ? resolved
                      ? "bg-green-500 border-green-500 text-white"
                      : "bg-purple-600 border-purple-600 text-white"
                    : "bg-white border-gray-300 text-gray-400"
                }`}
              >
                {s.done ? (resolved ? "✓" : "●") : "○"}
              </div>
              <span className="text-[10px] text-gray-500 mt-1 w-16 text-center leading-tight">{s.label}</span>
              <span className="text-[10px] text-gray-400 w-16 text-center">{s.date}</span>
            </div>
            {i < steps.length - 1 && (
              <div className={`h-0.5 w-10 mb-6 ${s.done && steps[i + 1].done ? (resolved ? "bg-green-400" : "bg-purple-400") : "bg-gray-200"}`} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Submit Modal ─────────────────────────────────────────────────────────────

function SubmitModal({ onClose, onSubmit }: { onClose: () => void; onSubmit: (title: string, cat: string, catIcon: string, pri: Priority) => void }) {
  const [title, setTitle] = useState("");
  const [cat, setCat] = useState("");
  const [catIcon, setCatIcon] = useState("");
  const [pri, setPri] = useState<Priority | "">("");
  const [desc, setDesc] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [success, setSuccess] = useState(false);
  const [newRef] = useState("#MNT-2026-00013");

  const canSubmit = title.trim() && cat && pri;

  function handleSubmit() {
    if (!canSubmit) return;
    setSuccess(true);
    onSubmit(title.trim(), cat, catIcon, pri as Priority);
  }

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
          <p className="text-sm text-gray-500 mb-1">Your landlord <span className="font-semibold text-gray-700">Jean Baptiste</span> has been notified.</p>
          <p className="text-sm font-mono text-purple-700 bg-purple-50 rounded px-3 py-1 inline-block my-2">{newRef}</p>
          <p className="text-xs text-gray-400 mb-5">We will notify you of any updates via WhatsApp and email.</p>
          <button onClick={onClose} className="w-full py-2.5 rounded-lg bg-purple-600 text-white font-semibold hover:bg-purple-700 transition-colors">
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between z-10">
          <h3 className="text-lg font-bold text-gray-900">Submit Maintenance Request</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl leading-none">×</button>
        </div>
        <div className="px-6 py-4 space-y-5">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Issue Title</label>
            <input
              value={title} onChange={(e) => setTitle(e.target.value)}
              placeholder="Brief description of issue"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Property */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Property</label>
            <div className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-500 bg-gray-50 flex items-center gap-2">
              🏠 Kacyiru Apartment
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <div className="grid grid-cols-5 gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c.label}
                  onClick={() => { setCat(c.label); setCatIcon(c.icon); }}
                  className={`flex flex-col items-center gap-1 p-2 rounded-lg border-2 text-xs font-medium transition-colors ${
                    cat === c.label ? "border-purple-600 bg-purple-50 text-purple-700" : "border-gray-200 text-gray-600 hover:border-gray-300"
                  }`}
                >
                  <span className="text-lg">{c.icon}</span>
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Priority */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
            <div className="flex flex-wrap gap-2">
              {PRIORITIES.map((p) => (
                <button
                  key={p.value}
                  onClick={() => setPri(p.value)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-colors ${
                    pri === p.value ? p.bg + " ring-2 ring-offset-1 ring-purple-400" : "border-gray-200 text-gray-600 hover:border-gray-300"
                  }`}
                >
                  {p.icon} {p.label}
                </button>
              ))}
            </div>
            {pri === "emergency" && (
              <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">
                🚨 Emergency requests are attended to within 2-4 hours. Your landlord will be notified immediately.
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Detailed Description</label>
            <textarea
              value={desc} onChange={(e) => setDesc(e.target.value)}
              rows={4}
              placeholder="Describe the issue in detail. When did it start? Is it getting worse?"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
            />
          </div>

          {/* Photo Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Photo Upload</label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-500 mb-1">Upload photos (optional)</p>
              <p className="text-xs text-gray-400 mb-3">Up to 5 photos — JPG/PNG — Max 5MB</p>
              <button className="px-4 py-1.5 rounded-lg border border-gray-300 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                Choose Photos
              </button>
            </div>
          </div>

          {/* Schedule */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Schedule</label>
            <p className="text-xs text-gray-500 mb-2">When can maintenance visit?</p>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="date" value={date} onChange={(e) => setDate(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <select
                value={time} onChange={(e) => setTime(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">Select time</option>
                <option value="morning">Morning (8am–12pm)</option>
                <option value="afternoon">Afternoon (12pm–5pm)</option>
                <option value="evening">Evening (5pm–8pm)</option>
                <option value="flexible">Flexible</option>
              </select>
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 bg-white border-t px-6 py-4 flex gap-3">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-lg border border-gray-300 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
              canSubmit ? "bg-purple-600 text-white hover:bg-purple-700" : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            Submit Request
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Comment Modal ────────────────────────────────────────────────────────────

function CommentModal({ req, onClose }: { req: Request; onClose: () => void }) {
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm p-8 text-center">
          <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
            <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">Update Sent</h3>
          <p className="text-sm text-gray-500 mb-5">Your comment has been added and your landlord notified.</p>
          <button onClick={onClose} className="w-full py-2.5 rounded-lg bg-purple-600 text-white font-semibold hover:bg-purple-700 transition-colors">Close</button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
        <div className="border-b px-6 py-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900">Add an Update</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl leading-none">×</button>
        </div>
        <div className="px-6 py-4 space-y-4">
          <div className="text-xs text-gray-500">
            <span className="font-medium text-gray-700">Kacyiru Apartment</span> — {req.title}
          </div>
          <textarea
            value={comment} onChange={(e) => setComment(e.target.value)}
            rows={4}
            placeholder="Add additional information or an update about this issue..."
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
          />
          <div className="border-2 border-dashed border-gray-200 rounded-lg p-3 text-center">
            <p className="text-xs text-gray-400">Add more photos (optional)</p>
            <button className="mt-1 px-3 py-1 text-xs border border-gray-300 rounded text-gray-500 hover:bg-gray-50">Choose Photos</button>
          </div>
        </div>
        <div className="border-t px-6 py-4 flex gap-3">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-lg border border-gray-300 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">Cancel</button>
          <button
            onClick={() => comment.trim() && setSubmitted(true)}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-colors ${comment.trim() ? "bg-purple-600 text-white hover:bg-purple-700" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}
          >
            Submit Update
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Withdraw Confirm ─────────────────────────────────────────────────────────

function WithdrawConfirm({ onCancel, onConfirm }: { onCancel: () => void; onConfirm: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-2">Withdraw this request?</h3>
        <p className="text-sm text-gray-500 mb-6">Are you sure? This action cannot be undone.</p>
        <div className="flex gap-3">
          <button onClick={onCancel} className="flex-1 py-2.5 rounded-lg border border-gray-300 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">Cancel</button>
          <button onClick={onConfirm} className="flex-1 py-2.5 rounded-lg bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition-colors">Yes, Withdraw</button>
        </div>
      </div>
    </div>
  );
}

// ─── Request Card ─────────────────────────────────────────────────────────────

function RequestCard({
  req,
  onComment,
  onWithdraw,
}: {
  req: Request;
  onComment: (r: Request) => void;
  onWithdraw: (id: string) => void;
}) {
  const [showWithdraw, setShowWithdraw] = useState(false);
  const pri = PRI[req.priority];
  const sta = STA[req.status];
  const isResolved = req.status === "resolved";

  return (
    <>
      {showWithdraw && (
        <WithdrawConfirm
          onCancel={() => setShowWithdraw(false)}
          onConfirm={() => { setShowWithdraw(false); onWithdraw(req.id); }}
        />
      )}
      <div className={`bg-white rounded-xl shadow-sm border border-gray-100 border-l-4 ${pri.border} p-5`}>
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="text-base font-bold text-gray-900">{req.title}</h3>
          <div className="flex items-center gap-2 shrink-0">
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${pri.color}`}>{pri.dot} {pri.label}</span>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${sta.color}`}>{sta.label}</span>
          </div>
        </div>

        {/* Meta */}
        <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-4">
          <span>{req.categoryIcon} {req.category}</span>
          <span>🏠 Kacyiru Apartment</span>
          <span>📅 Submitted {req.submitted}</span>
        </div>

        {/* Progress */}
        <ProgressSteps steps={req.steps} resolved={isResolved} />

        {/* Assignment */}
        {req.assignedTo && (
          <div className="flex items-center gap-2 mt-1 mb-3 text-sm">
            <span className="text-gray-600">👤 {req.assignedTo}</span>
            {req.visitNote && <span className="text-green-600 text-xs font-medium">{req.visitNote}</span>}
          </div>
        )}
        {!req.assignedTo && !isResolved && (
          <div className="flex items-center gap-2 mt-1 mb-3 text-sm">
            <span className="text-amber-600 font-medium text-xs">👤 Not yet assigned</span>
            <span className="text-gray-400 text-xs">Awaiting landlord response</span>
          </div>
        )}
        {!isResolved && <p className="text-xs text-gray-400 mb-3">Updated 1 day ago</p>}

        {/* Landlord Note */}
        {req.landlordNote && (
          <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 mb-3">
            <p className="text-xs text-blue-800 font-medium mb-1">💬 {req.landlordNote}</p>
            <p className="text-xs text-blue-500">{req.landlordNoteTime}</p>
          </div>
        )}

        {/* Emergency Note */}
        {req.emergencyNote && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-3">
            <p className="text-xs text-red-700">🚨 This is marked as Emergency. {req.emergencyNote}</p>
          </div>
        )}

        {/* Resolution */}
        {req.resolution && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-3">
            <p className="text-xs text-green-800 font-semibold mb-1">✅ Resolved on 15 March 2026</p>
            <p className="text-xs text-green-700">{req.resolution}</p>
            <Stars rated={req.rated} />
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-2 flex-wrap mt-1">
          {!isResolved && (
            <>
              <button
                onClick={() => onComment(req)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors"
              >
                💬 Add Comment
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                📷 Add Photo
              </button>
            </>
          )}
          <button className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${isResolved ? "border border-gray-200 text-gray-600 hover:bg-gray-50" : "bg-purple-600 text-white hover:bg-purple-700"}`}>
            👁 View Details
          </button>
          {req.canWithdraw && (
            <button
              onClick={() => setShowWithdraw(true)}
              className="text-xs text-red-500 font-medium hover:text-red-700 ml-1 transition-colors"
            >
              🚫 Withdraw
            </button>
          )}
        </div>
      </div>
    </>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function TenantMaintenancePage() {
  const [requests, setRequests] = useState<Request[]>(INITIAL_REQUESTS);
  const [showSubmit, setShowSubmit] = useState(false);
  const [commentReq, setCommentReq] = useState<Request | null>(null);

  const total = requests.length;
  const openCount = requests.filter((r) => r.status === "open").length;
  const inProgressCount = requests.filter((r) => r.status === "in_progress").length;
  const resolvedCount = requests.filter((r) => r.status === "resolved").length;

  function handleWithdraw(id: string) {
    setRequests((prev) => prev.filter((r) => r.id !== id));
  }

  function handleNewRequest(title: string, cat: string, catIcon: string, pri: Priority) {
    const newReq: Request = {
      id: "MNT-2026-00013",
      title,
      category: cat,
      categoryIcon: catIcon,
      priority: pri,
      status: "open",
      submitted: "18 May 2026",
      steps: [
        { label: "Submitted",    date: "18 May",  done: true  },
        { label: "Under Review", date: "Pending", done: false },
        { label: "Resolved",     date: "—",       done: false },
      ],
      canWithdraw: true,
      emergencyNote: pri === "emergency" ? "Jean Baptiste has been notified and should respond within 2-4 hours." : undefined,
    };
    setRequests((prev) => [newReq, ...prev]);
  }

  const STATS = [
    { label: "Total Requests", value: total,          sub: "All time",             icon: "🔧", iconBg: "bg-blue-100"   },
    { label: "Open",           value: openCount,       sub: "In progress",          icon: "🚨", iconBg: "bg-red-100"    },
    { label: "In Progress",    value: inProgressCount, sub: "Being attended to",    icon: "🕐", iconBg: "bg-amber-100"  },
    { label: "Resolved",       value: resolvedCount,   sub: "Completed",            icon: "✅", iconBg: "bg-green-100"  },
  ];

  return (
    <>
      {showSubmit && (
        <SubmitModal
          onClose={() => setShowSubmit(false)}
          onSubmit={(title, cat, catIcon, pri) => {
            handleNewRequest(title, cat, catIcon, pri);
          }}
        />
      )}
      {commentReq && (
        <CommentModal req={commentReq} onClose={() => setCommentReq(null)} />
      )}

      <div className="p-6 max-w-4xl mx-auto">
        {/* Top Bar */}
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

        {/* Stats */}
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

        {/* Empty State */}
        {requests.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
            <div className="h-16 w-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4 text-3xl">🔧</div>
            <h3 className="text-lg font-bold text-gray-700 mb-2">No Maintenance Requests</h3>
            <p className="text-sm text-gray-500 mb-5 max-w-xs mx-auto">
              Your property is all good! If you notice any issues submit a request and your landlord will be notified.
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
                onComment={(r) => setCommentReq(r)}
                onWithdraw={handleWithdraw}
              />
            ))}
          </div>
        )}

        {/* Tips */}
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
