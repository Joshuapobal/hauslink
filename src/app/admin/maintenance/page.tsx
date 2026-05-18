"use client";
import { useState } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

type MaintStatus = "open" | "in_progress" | "resolved" | "closed";
type Priority = "emergency" | "high" | "medium" | "low";
type TabKey = "all" | "emergency" | "high" | "medium" | "low";

interface MaintRequest {
  id: string; title: string; category: string; categoryIcon: string;
  property: string; propertyLink: string;
  tenantName: string; tenantInitials: string; tenantBg: string; tenantEmail: string; tenantPhone: string;
  landlordName: string; landlordInitials: string; landlordBg: string; landlordEmail: string; landlordPhone: string;
  priority: Priority; status: MaintStatus;
  submitted: string; submittedFull: string;
  description: string; photos: number;
  assignedTo?: string; assignedDate?: string;
}

// ─── Data ────────────────────────────────────────────────────────────────────

const INITIAL: MaintRequest[] = [
  { id:"MNT-001", title:"Power outage in bedroom",    category:"Electrical", categoryIcon:"⚡",
    property:"Kacyiru Apartment", propertyLink:"/properties/1",
    tenantName:"Joshua Heri",    tenantInitials:"JH", tenantBg:"bg-green-500", tenantEmail:"joshua@email.com",    tenantPhone:"+250 781 234 567",
    landlordName:"Jean Baptiste", landlordInitials:"JB", landlordBg:"bg-blue-600",  landlordEmail:"jean@email.com",      landlordPhone:"+250 722 345 678",
    priority:"emergency", status:"open",        submitted:"13 May 2026", submittedFull:"13 May 2026 at 08:45 AM",
    description:"The bedroom has had no electricity for the past 2 days. The circuit breaker keeps tripping. Affecting work from home setup.", photos:2 },
  { id:"MNT-002", title:"Broken door lock",           category:"Structural", categoryIcon:"🏗️",
    property:"Gisozi House", propertyLink:"/properties/4",
    tenantName:"Alice Uwase",    tenantInitials:"AU", tenantBg:"bg-purple-500", tenantEmail:"alice@email.com",    tenantPhone:"+250 781 234 570",
    landlordName:"Sarah Nakato", landlordInitials:"SN", landlordBg:"bg-amber-400", landlordEmail:"sarah@email.com",     landlordPhone:"+250 781 234 572",
    priority:"emergency", status:"open",        submitted:"12 May 2026", submittedFull:"12 May 2026 at 10:20 AM",
    description:"The main front door lock is completely broken. Security risk — anyone can enter. Urgent replacement needed.", photos:3 },
  { id:"MNT-003", title:"Gas leak suspected",         category:"Plumbing",   categoryIcon:"🔧",
    property:"Studio Kimihurura", propertyLink:"/properties/2",
    tenantName:"David Mugisha",  tenantInitials:"DM", tenantBg:"bg-green-600", tenantEmail:"david@email.com",    tenantPhone:"+250 781 234 569",
    landlordName:"Grace Wanjiku",landlordInitials:"GW", landlordBg:"bg-teal-500",  landlordEmail:"gracew@email.com",    landlordPhone:"+250 781 234 574",
    priority:"emergency", status:"in_progress", submitted:"11 May 2026", submittedFull:"11 May 2026 at 07:30 AM",
    description:"Strong gas smell in the kitchen area. Tenant has opened windows and turned off gas valve. Needs immediate professional inspection.", photos:1,
    assignedTo:"Kigali Gas Services", assignedDate:"11 May 2026" },
  { id:"MNT-004", title:"Roof leaking heavily",       category:"Structural", categoryIcon:"🏗️",
    property:"Nyamirambo House", propertyLink:"/properties/5",
    tenantName:"Kevin Mugabo",   tenantInitials:"KM", tenantBg:"bg-green-500", tenantEmail:"kevin@email.com",    tenantPhone:"+250 781 234 575",
    landlordName:"David Mugisha",landlordInitials:"DM", landlordBg:"bg-green-600", landlordEmail:"david@email.com",    landlordPhone:"+250 781 234 569",
    priority:"emergency", status:"open",        submitted:"11 May 2026", submittedFull:"11 May 2026 at 15:10 AM",
    description:"Heavy rain has caused major roof leak over the living room and master bedroom. Furniture is being damaged. Needs immediate repair.", photos:4 },
  { id:"MNT-005", title:"No water for 3 days",        category:"Plumbing",   categoryIcon:"🔧",
    property:"Remera Apartment", propertyLink:"/properties/6",
    tenantName:"Nadia Kamali",   tenantInitials:"NK", tenantBg:"bg-teal-500",  tenantEmail:"nadia@email.com",    tenantPhone:"+250 781 234 573",
    landlordName:"Patrick Habimana",landlordInitials:"PH",landlordBg:"bg-amber-500",landlordEmail:"patrick@email.com", landlordPhone:"+250 781 234 571",
    priority:"emergency", status:"in_progress", submitted:"10 May 2026", submittedFull:"10 May 2026 at 09:00 AM",
    description:"No running water at all for 3 days. Cause unknown — could be burst pipe or pump failure. Tenant cannot cook or shower.", photos:0,
    assignedTo:"AquaFix Rwanda", assignedDate:"10 May 2026" },
  { id:"MNT-006", title:"Leaking tap kitchen",        category:"Plumbing",   categoryIcon:"🔧",
    property:"Kacyiru Apartment", propertyLink:"/properties/1",
    tenantName:"Joshua Heri",    tenantInitials:"JH", tenantBg:"bg-green-500", tenantEmail:"joshua@email.com",    tenantPhone:"+250 781 234 567",
    landlordName:"Jean Baptiste",landlordInitials:"JB", landlordBg:"bg-blue-600",  landlordEmail:"jean@email.com",      landlordPhone:"+250 722 345 678",
    priority:"high",      status:"in_progress", submitted:"12 May 2026", submittedFull:"12 May 2026 at 11:00 AM",
    description:"Kitchen tap has been dripping constantly. Wasting water and causing noise. Needs washer or full tap replacement.", photos:1,
    assignedTo:"FastFix Plumbing", assignedDate:"13 May 2026" },
  { id:"MNT-007", title:"Electrical sparking",        category:"Electrical", categoryIcon:"⚡",
    property:"CBD Office Space",  propertyLink:"/properties/3",
    tenantName:"ABC Company",    tenantInitials:"AC", tenantBg:"bg-slate-500", tenantEmail:"abc@company.rw",     tenantPhone:"+250 789 000 001",
    landlordName:"Jean Baptiste",landlordInitials:"JB", landlordBg:"bg-blue-600",  landlordEmail:"jean@email.com",      landlordPhone:"+250 722 345 678",
    priority:"high",      status:"open",        submitted:"11 May 2026", submittedFull:"11 May 2026 at 14:30 AM",
    description:"Sparks observed when plugging into socket near the conference room. Fire hazard. Electrical inspection required.", photos:2 },
  { id:"MNT-008", title:"Broken window",              category:"Structural", categoryIcon:"🏗️",
    property:"Gisozi House",      propertyLink:"/properties/4",
    tenantName:"Alice Uwase",    tenantInitials:"AU", tenantBg:"bg-purple-500", tenantEmail:"alice@email.com",    tenantPhone:"+250 781 234 570",
    landlordName:"Sarah Nakato", landlordInitials:"SN", landlordBg:"bg-amber-400", landlordEmail:"sarah@email.com",     landlordPhone:"+250 781 234 572",
    priority:"medium",    status:"in_progress", submitted:"10 May 2026", submittedFull:"10 May 2026 at 16:00 AM",
    description:"Guest bedroom window cracked, likely from wind pressure. Glass pane needs replacement before next rain.", photos:2,
    assignedTo:"Kigali Glass Works", assignedDate:"11 May 2026" },
  { id:"MNT-009", title:"Water heater broken",        category:"Appliance",  categoryIcon:"🏠",
    property:"Studio Kimihurura", propertyLink:"/properties/2",
    tenantName:"David Mugisha",  tenantInitials:"DM", tenantBg:"bg-green-600", tenantEmail:"david@email.com",    tenantPhone:"+250 781 234 569",
    landlordName:"Grace Wanjiku",landlordInitials:"GW", landlordBg:"bg-teal-500",  landlordEmail:"gracew@email.com",    landlordPhone:"+250 781 234 574",
    priority:"medium",    status:"resolved",    submitted:"8 May 2026",  submittedFull:"8 May 2026 at 09:15 AM",
    description:"Hot water geyser stopped working. No hot water. Unit is 5 years old and may need full replacement.", photos:1 },
  { id:"MNT-010", title:"Cracked bathroom tiles",     category:"Structural", categoryIcon:"🏗️",
    property:"Kacyiru Apartment", propertyLink:"/properties/1",
    tenantName:"Joshua Heri",    tenantInitials:"JH", tenantBg:"bg-green-500", tenantEmail:"joshua@email.com",    tenantPhone:"+250 781 234 567",
    landlordName:"Jean Baptiste",landlordInitials:"JB", landlordBg:"bg-blue-600",  landlordEmail:"jean@email.com",      landlordPhone:"+250 722 345 678",
    priority:"low",       status:"resolved",    submitted:"1 May 2026",  submittedFull:"1 May 2026 at 13:00 AM",
    description:"Two bathroom tiles cracked. No structural concern but aesthetics affected. Re-tiling needed.", photos:2 },
  { id:"MNT-011", title:"Broken kitchen cabinet",     category:"Appliance",  categoryIcon:"🏠",
    property:"Remera Apartment",  propertyLink:"/properties/6",
    tenantName:"Nadia Kamali",   tenantInitials:"NK", tenantBg:"bg-teal-500",  tenantEmail:"nadia@email.com",    tenantPhone:"+250 781 234 573",
    landlordName:"Patrick Habimana",landlordInitials:"PH",landlordBg:"bg-amber-500",landlordEmail:"patrick@email.com", landlordPhone:"+250 781 234 571",
    priority:"low",       status:"resolved",    submitted:"28 Apr 2026", submittedFull:"28 Apr 2026 at 10:30 AM",
    description:"Kitchen cabinet hinge broken. Door hanging loose. Simple fix — hinge replacement needed.", photos:1 },
  { id:"MNT-012", title:"Faulty light switch",        category:"Electrical", categoryIcon:"⚡",
    property:"Nyamirambo House",  propertyLink:"/properties/5",
    tenantName:"Kevin Mugabo",   tenantInitials:"KM", tenantBg:"bg-green-500", tenantEmail:"kevin@email.com",    tenantPhone:"+250 781 234 575",
    landlordName:"David Mugisha",landlordInitials:"DM", landlordBg:"bg-green-600", landlordEmail:"david@email.com",    landlordPhone:"+250 781 234 569",
    priority:"low",       status:"closed",      submitted:"25 Apr 2026", submittedFull:"25 Apr 2026 at 15:45 AM",
    description:"Hallway light switch intermittently fails. No safety risk but inconvenient.", photos:0 },
];

// ─── Maps ────────────────────────────────────────────────────────────────────

const PRI: Record<Priority,{label:string;cls:string;dot:string}> = {
  emergency:{ label:"🔴 Emergency", cls:"bg-red-100 text-red-700",    dot:"bg-red-500" },
  high:     { label:"🟠 High",      cls:"bg-orange-100 text-orange-700", dot:"bg-orange-400" },
  medium:   { label:"🟡 Medium",    cls:"bg-amber-100 text-amber-700", dot:"bg-amber-400" },
  low:      { label:"🟢 Low",       cls:"bg-green-100 text-green-700", dot:"bg-green-500" },
};

const STA: Record<MaintStatus,{label:string;cls:string;icon:string}> = {
  open:       { label:"Open",        cls:"bg-gray-100 text-gray-600",  icon:"⭕" },
  in_progress:{ label:"In Progress", cls:"bg-blue-100 text-blue-700",  icon:"🔵" },
  resolved:   { label:"Resolved",    cls:"bg-green-100 text-green-700",icon:"✅" },
  closed:     { label:"Closed",      cls:"bg-gray-200 text-gray-500",  icon:"🔒" },
};

const TABS: { key: TabKey; label: string; count: number }[] = [
  { key:"all",       label:"All",       count:89 },
  { key:"emergency", label:"Emergency", count:5  },
  { key:"high",      label:"High",      count:23 },
  { key:"medium",    label:"Medium",    count:34 },
  { key:"low",       label:"Low",       count:27 },
];

const MENU = [
  { icon:"👁",  label:"View Full Details" },
  { icon:"⚡",  label:"Assign to Team" },
  { icon:"💬",  label:"Contact Tenant" },
  { icon:"💬",  label:"Contact Landlord" },
  { icon:"✅",  label:"Mark Resolved" },
  { icon:"🔒",  label:"Close Request" },
  { icon:"🚨",  label:"Escalate Priority", danger:true },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function Av({ initials, bg, size="sm" }: { initials:string; bg:string; size?:"sm"|"lg" }) {
  return (
    <div className={`${size==="lg"?"h-11 w-11 text-sm":"h-8 w-8 text-xs"} ${bg} rounded-full flex items-center justify-center text-white font-bold shrink-0`}>
      {initials}
    </div>
  );
}

// ─── Assign Modal ─────────────────────────────────────────────────────────────

function AssignModal({ req, onClose, onAssign }: { req:MaintRequest; onClose:()=>void; onAssign:(id:string,team:string)=>void }) {
  const [team, setTeam]       = useState("");
  const [spec, setSpec]       = useState("");
  const [date, setDate]       = useState("");
  const [time, setTime]       = useState("");
  const [notifyT, setNotifyT] = useState(true);
  const [notifyL, setNotifyL] = useState(true);
  const [note, setNote]       = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit() {
    if (!team || !spec) return;
    setLoading(true);
    setTimeout(() => { onAssign(req.id, team); onClose(); }, 1000);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor:"rgba(0,0,0,0.5)" }}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="p-5 border-b border-gray-100 flex items-center gap-3 sticky top-0 bg-white">
          <div className="h-9 w-9 bg-amber-100 rounded-full flex items-center justify-center text-lg">🔧</div>
          <div>
            <p className="font-bold text-gray-900">Assign Maintenance Team</p>
            <p className="text-xs text-gray-500">#{req.id} — {req.title}</p>
          </div>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1.5">Team / Contractor *</label>
            <input value={team} onChange={e=>setTeam(e.target.value)} placeholder="Enter maintenance team name..."
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-amber-400" />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1.5">Specialty *</label>
            <select value={spec} onChange={e=>setSpec(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-amber-400">
              <option value="">Select specialty</option>
              {["Plumbing","Electrical","Structural","General","Other"].map(o=><option key={o}>{o}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1.5">Scheduled Date</label>
              <input type="date" value={date} onChange={e=>setDate(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-amber-400" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1.5">Time Slot</label>
              <select value={time} onChange={e=>setTime(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-amber-400">
                <option value="">Select time</option>
                {["8am–10am","10am–12pm","12pm–2pm","2pm–4pm","4pm–6pm"].map(o=><option key={o}>{o}</option>)}
              </select>
            </div>
          </div>
          <div className="space-y-3">
            {[
              { label:"Notify tenant", note:"Tenant will be told when to expect team", val:notifyT, set:setNotifyT },
              { label:"Notify landlord", note:"", val:notifyL, set:setNotifyL },
            ].map(t=>(
              <div key={t.label} className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm text-gray-700">{t.label}</p>
                  {t.note&&<p className="text-xs text-gray-400">{t.note}</p>}
                </div>
                <button onClick={()=>t.set(v=>!v)}
                  className={`h-5 w-9 rounded-full transition-colors relative shrink-0 mt-0.5 ${t.val?"bg-green-500":"bg-gray-300"}`}>
                  <span className={`absolute top-0.5 h-4 w-4 bg-white rounded-full shadow transition-transform ${t.val?"translate-x-4":"translate-x-0.5"}`}/>
                </button>
              </div>
            ))}
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1.5">Special Instructions</label>
            <textarea value={note} onChange={e=>setNote(e.target.value)} rows={2} placeholder="Any special instructions..."
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none"/>
          </div>
        </div>
        <div className="p-5 border-t border-gray-100 flex gap-3 sticky bottom-0 bg-white">
          <button onClick={onClose} className="flex-1 py-2 border border-gray-200 rounded-lg text-sm font-semibold text-gray-600 hover:bg-gray-50">Cancel</button>
          <button onClick={handleSubmit} disabled={!team||!spec||loading}
            className="flex-1 py-2 rounded-lg text-sm font-semibold text-white bg-amber-500 hover:bg-amber-600 disabled:opacity-40 transition-colors">
            {loading?"Assigning…":"Assign Team"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Escalate Modal ───────────────────────────────────────────────────────────

function EscalateModal({ req, onClose, onEscalate }: { req:MaintRequest; onClose:()=>void; onEscalate:(id:string)=>void }) {
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor:"rgba(0,0,0,0.5)" }}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm">
        <div className="p-5 border-b border-gray-100 flex items-center gap-3">
          <div className="h-9 w-9 bg-red-100 rounded-full flex items-center justify-center text-lg">🚨</div>
          <div>
            <p className="font-bold text-gray-900">Escalate to Emergency?</p>
            <p className="text-xs text-gray-500">#{req.id}</p>
          </div>
        </div>
        <div className="p-5 space-y-4">
          <div className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3">
            <div>
              <p className="text-xs text-gray-400">Current priority</p>
              <p className={`text-xs font-bold mt-0.5 ${PRI[req.priority].cls.split(" ")[1]}`}>{PRI[req.priority].label}</p>
            </div>
            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
            </svg>
            <div className="text-right">
              <p className="text-xs text-gray-400">New priority</p>
              <p className="text-xs font-bold text-red-700 mt-0.5">🔴 Emergency</p>
            </div>
          </div>
          <p className="text-sm text-gray-600 text-center bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
            This will alert all parties immediately
          </p>
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1.5">Reason for escalation</label>
            <textarea value={reason} onChange={e=>setReason(e.target.value)} rows={3} placeholder="Explain why this needs emergency priority..."
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-400 resize-none"/>
          </div>
        </div>
        <div className="p-5 border-t border-gray-100 flex gap-3">
          <button onClick={onClose} className="flex-1 py-2 border border-gray-200 rounded-lg text-sm font-semibold text-gray-600 hover:bg-gray-50">Cancel</button>
          <button onClick={()=>{setLoading(true);setTimeout(()=>{onEscalate(req.id);onClose();},800);}} disabled={loading}
            className="flex-1 py-2 rounded-lg text-sm font-semibold text-white bg-red-600 hover:bg-red-700 disabled:opacity-40">
            {loading?"Escalating…":"Escalate"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Detail Panel ─────────────────────────────────────────────────────────────

function DetailPanel({ req, onClose, onAssign, onEscalate, onResolve }: {
  req: MaintRequest; onClose:()=>void;
  onAssign:()=>void; onEscalate:()=>void; onResolve:(id:string)=>void;
}) {
  const [teamInput, setTeamInput] = useState("");
  const [note, setNote]           = useState("");
  const [noteSaved, setNoteSaved] = useState(false);
  const pri = PRI[req.priority];
  const sta = STA[req.status];

  const STEPS: { label:string; done:boolean; date?:string }[] = [
    { label:"Submitted",    done:true,  date:req.submittedFull },
    { label:"Under Review", done:true,  date:req.submitted+" 10:00 AM" },
    { label:"In Progress",  done:req.status==="in_progress"||req.status==="resolved"||req.status==="closed", date:req.assignedDate },
    { label:"Resolved",     done:req.status==="resolved"||req.status==="closed" },
  ];

  return (
    <>
      <div className="fixed inset-0 z-20" style={{backgroundColor:"rgba(0,0,0,0.3)"}} onClick={onClose}/>
      <div className="fixed right-0 top-0 h-screen w-[400px] bg-white shadow-2xl z-30 flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-gray-100 flex items-start justify-between shrink-0" style={{backgroundColor:"#1e2a4a"}}>
          <div>
            <p className="text-base font-bold text-white">Maintenance Request</p>
            <p className="font-mono text-xs text-purple-300 mt-0.5">#{req.id}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${pri.cls}`}>{pri.label}</span>
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${sta.cls}`}>{sta.icon} {sta.label}</span>
            <button onClick={onClose} className="ml-1 text-white/60 hover:text-white">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Issue details */}
          <div className="px-5 py-4 border-b border-gray-100">
            <p className="text-lg font-bold text-gray-900">{req.title}</p>
            <div className="flex items-center gap-2 mt-1 mb-3">
              <span className="text-sm">{req.categoryIcon}</span>
              <span className="text-xs font-semibold text-gray-600">{req.category}</span>
              <span className="text-gray-300">·</span>
              <span className="text-xs text-gray-400">{req.submittedFull}</span>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-sm text-gray-600 leading-relaxed">{req.description}</p>
            </div>
          </div>

          {/* Photos */}
          {req.photos > 0 && (
            <div className="px-5 py-4 border-b border-gray-100">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Photos uploaded ({req.photos})</p>
              <div className="flex gap-2">
                {Array.from({length:Math.min(req.photos,2)}).map((_,i)=>(
                  <div key={i} className="flex-1 bg-gray-100 rounded-xl overflow-hidden">
                    <div className="h-20 flex items-center justify-center">
                      <span className="text-gray-400 text-2xl">🖼️</span>
                    </div>
                    <button className="w-full py-1.5 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors">View Photo</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Property & Parties */}
          <div className="px-5 py-4 border-b border-gray-100">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Property &amp; Parties</p>
            <div className="flex items-center gap-2 mb-3">
              <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
              </svg>
              <span className="text-sm font-semibold text-gray-800">{req.property}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label:"Tenant",   initials:req.tenantInitials,   bg:req.tenantBg,   name:req.tenantName,   email:req.tenantEmail,   phone:req.tenantPhone },
                { label:"Landlord", initials:req.landlordInitials, bg:req.landlordBg, name:req.landlordName, email:req.landlordEmail, phone:req.landlordPhone },
              ].map(p=>(
                <div key={p.label} className="bg-gray-50 rounded-xl p-3">
                  <p className="text-[10px] text-gray-400 font-bold uppercase mb-2">{p.label}</p>
                  <div className="flex items-center gap-2 mb-2">
                    <Av initials={p.initials} bg={p.bg}/>
                    <p className="text-xs font-bold text-gray-900 truncate">{p.name}</p>
                  </div>
                  <p className="text-[10px] text-gray-500 truncate">{p.email}</p>
                  <p className="text-[10px] text-gray-500">{p.phone}</p>
                  <div className="flex gap-1 mt-2">
                    <button className="flex-1 py-1 text-[10px] font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg">💬 Msg</button>
                    <button className="flex-1 py-1 text-[10px] font-semibold text-green-600 bg-green-50 hover:bg-green-100 rounded-lg">📞 Call</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div className="px-5 py-4 border-b border-gray-100">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Progress Timeline</p>
            <div className="space-y-3">
              {STEPS.map((s,i)=>(
                <div key={s.label} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className={`h-5 w-5 rounded-full flex items-center justify-center text-[10px] shrink-0 ${s.done?"bg-green-500 text-white":i===STEPS.findIndex(x=>!x.done)?"bg-amber-100 border-2 border-amber-400":"bg-gray-100"}`}>
                      {s.done?"✓":i===STEPS.findIndex(x=>!x.done)?"🔄":"○"}
                    </div>
                    {i<STEPS.length-1&&<div className={`w-0.5 flex-1 mt-1 ${s.done?"bg-green-200":"bg-gray-100"}`}/>}
                  </div>
                  <div className="pb-3">
                    <p className={`text-sm font-semibold ${s.done?"text-gray-800":"text-gray-400"}`}>{s.label}</p>
                    {s.date&&<p className="text-xs text-gray-400 mt-0.5">{s.date}</p>}
                    {!s.done&&i===STEPS.findIndex(x=>!x.done)&&<p className="text-xs text-amber-600 font-semibold mt-0.5">Pending</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Assignment */}
          <div className="px-5 py-4 border-b border-gray-100">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Assignment</p>
            {req.assignedTo ? (
              <div className="bg-green-50 border border-green-200 rounded-xl px-3 py-2 mb-3">
                <p className="text-xs font-semibold text-green-700">✅ Assigned to: {req.assignedTo}</p>
                {req.assignedDate&&<p className="text-xs text-green-600 mt-0.5">Since {req.assignedDate}</p>}
              </div>
            ) : (
              <div className="bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 mb-3">
                <p className="text-xs font-semibold text-amber-700">⚠️ Not yet assigned</p>
              </div>
            )}
            <p className="text-xs font-semibold text-gray-700 mb-1.5">Assign to Maintenance Team</p>
            <div className="flex gap-2">
              <input value={teamInput} onChange={e=>setTeamInput(e.target.value)} placeholder="Enter team or contractor name..."
                className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400"/>
              <button onClick={onAssign} className="px-3 py-2 bg-amber-500 text-white text-xs font-semibold rounded-lg hover:bg-amber-600 transition-colors">Assign</button>
            </div>
          </div>

          {/* Admin notes */}
          <div className="px-5 py-4">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Admin Notes</p>
            <textarea value={note} onChange={e=>setNote(e.target.value)} rows={3} placeholder="Internal admin notes..."
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"/>
            <button onClick={()=>{setNoteSaved(true);setTimeout(()=>setNoteSaved(false),2000);}}
              className="mt-2 px-4 py-1.5 border border-gray-200 text-gray-600 text-xs font-semibold rounded-lg hover:bg-gray-50">
              {noteSaved?"Saved ✓":"Save Note"}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-gray-100 space-y-2 shrink-0">
          <button onClick={()=>onResolve(req.id)}
            className="w-full py-2.5 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 rounded-xl transition-colors">
            ✅ Mark Resolved
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button onClick={onEscalate} className="py-2 text-xs font-semibold text-red-600 bg-red-100 hover:bg-red-200 rounded-xl">⚡ Escalate to Emergency</button>
            <button className="py-2 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl">🔒 Close Request</button>
          </div>
        </div>
      </div>
    </>
  );
}

// ─── Analytics ────────────────────────────────────────────────────────────────

function Analytics() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <h3 className="text-base font-bold text-gray-900 mb-6">Maintenance Analytics</h3>
      <div className="grid grid-cols-4 gap-8">
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-3">By Category</p>
          <div className="space-y-2">
            {[["🔧 Plumbing","34%","bg-blue-400"],["⚡ Electrical","28%","bg-amber-400"],["🏗️ Structural","18%","bg-red-400"],["🏠 Appliance","13%","bg-green-400"],["📦 Other","7%","bg-gray-300"]].map(([l,p,c])=>(
              <div key={l}>
                <div className="flex justify-between text-xs mb-0.5"><span className="text-gray-600">{l}</span><span className="font-bold text-gray-700">{p}</span></div>
                <div className="h-1.5 bg-gray-100 rounded-full"><div className={`h-full ${c} rounded-full`} style={{width:p}}/></div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-3">By Priority</p>
          <div className="space-y-2.5">
            {[["Emergency","6%","bg-red-500"],["High","26%","bg-orange-400"],["Medium","38%","bg-amber-400"],["Low","30%","bg-green-400"]].map(([l,p,c])=>(
              <div key={l}>
                <div className="flex justify-between text-xs mb-0.5"><span className="text-gray-600">{l}</span><span className="font-bold text-gray-700">{p}</span></div>
                <div className="h-2 bg-gray-100 rounded-full"><div className={`h-full ${c} rounded-full`} style={{width:p}}/></div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-3">Resolution Stats</p>
          <div className="space-y-3">
            {[["Avg resolution time","2.4 days","text-gray-800"],["Fastest","4 hours","text-green-600"],["Slowest","12 days","text-red-600"],["On-time rate","78%","text-green-600"]].map(([k,v,c])=>(
              <div key={k} className="flex justify-between items-center">
                <span className="text-xs text-gray-500">{k}</span>
                <span className={`text-xs font-bold ${c}`}>{v}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-3">Top Properties</p>
          <div className="space-y-2.5">
            {[["Kacyiru Apartment",23,23],["Gisozi House",17,23],["CBD Office",14,23],["Studio Kimihurura",12,23],["Remera Apt",8,23]].map(([n,v,max],i)=>(
              <div key={String(n)} className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-gray-400 w-3">{i+1}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between text-xs mb-0.5"><span className="text-gray-700 truncate">{n}</span><span className="font-bold text-gray-600 ml-1">{v}</span></div>
                  <div className="h-1.5 bg-gray-100 rounded-full"><div className="h-full bg-indigo-400 rounded-full" style={{width:`${(Number(v)/Number(max))*100}%`}}/></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function MaintenancePage() {
  const [reqs, setReqs]           = useState<MaintRequest[]>(INITIAL);
  const [activeTab, setActiveTab] = useState<TabKey>("all");
  const [search, setSearch]       = useState("");
  const [statusF, setStatusF]     = useState("");
  const [priorityF, setPriorityF] = useState("");
  const [categoryF, setCategoryF] = useState("");
  const [cityF, setCityF]         = useState("");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [openMenuId, setOpenMenuId]   = useState<string|null>(null);
  const [viewReq, setViewReq]         = useState<MaintRequest|null>(null);
  const [assignReq, setAssignReq]     = useState<MaintRequest|null>(null);
  const [escalateReq, setEscalateReq] = useState<MaintRequest|null>(null);
  const [toast, setToast]             = useState<string|null>(null);

  function showToast(m:string){setToast(m);setTimeout(()=>setToast(null),3000);}

  function handleAssign(id:string,team:string){
    setReqs(p=>p.map(r=>r.id===id?{...r,status:"in_progress",assignedTo:team,assignedDate:"Now"}:r));
    showToast("Team assigned ✅");
  }
  function handleEscalate(id:string){
    setReqs(p=>p.map(r=>r.id===id?{...r,priority:"emergency"}:r));
    showToast("Escalated to Emergency 🚨");
  }
  function handleResolve(id:string){
    setReqs(p=>p.map(r=>r.id===id?{...r,status:"resolved"}:r));
    setViewReq(null);
    showToast("Marked as resolved ✅");
  }

  const filtered = reqs.filter(r=>{
    if(activeTab!=="all"&&r.priority!==activeTab)return false;
    if(search&&!`${r.id} ${r.title} ${r.property} ${r.tenantName}`.toLowerCase().includes(search.toLowerCase()))return false;
    return true;
  });

  const emergencyCount = reqs.filter(r=>r.priority==="emergency"&&r.status!=="resolved"&&r.status!=="closed").length;
  const allSelected = filtered.length>0&&filtered.every(r=>selectedIds.has(r.id));

  return (
    <div className="p-6 space-y-5 min-h-screen" style={{backgroundColor:"#f8fafc"}}>
      {toast&&<div className="fixed top-5 right-5 z-[100] px-5 py-3 rounded-xl text-white text-sm font-semibold shadow-xl bg-green-600">{toast}</div>}
      {openMenuId&&<div className="fixed inset-0 z-20" onClick={()=>setOpenMenuId(null)}/>}
      {viewReq&&(
        <DetailPanel req={viewReq} onClose={()=>setViewReq(null)}
          onAssign={()=>{setAssignReq(viewReq);setViewReq(null);}}
          onEscalate={()=>{setEscalateReq(viewReq);setViewReq(null);}}
          onResolve={handleResolve}/>
      )}
      {assignReq&&<AssignModal req={assignReq} onClose={()=>setAssignReq(null)} onAssign={handleAssign}/>}
      {escalateReq&&<EscalateModal req={escalateReq} onClose={()=>setEscalateReq(null)} onEscalate={handleEscalate}/>}

      {/* Top bar */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Maintenance Management</h1>
          <p className="text-sm text-gray-500 mt-1">Monitor all maintenance requests across all properties</p>
        </div>
        <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-semibold text-gray-600 bg-white hover:bg-gray-50 shadow-sm">Export CSV</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-5 gap-4">
        {[
          {label:"Total Requests", value:"89",  note:"This month",              noteC:"text-gray-400",  iconBg:"bg-blue-100",  iconC:"text-blue-600",  icon:"M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z"},
          {label:"Open",           value:"18",  note:"5 emergency",             noteC:"text-red-600",   iconBg:"bg-red-100",   iconC:"text-red-500",   icon:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"},
          {label:"In Progress",    value:"23",  note:"Being attended to",        noteC:"text-gray-400",  iconBg:"bg-amber-100", iconC:"text-amber-500", icon:"M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"},
          {label:"Resolved",       value:"45",  note:"Avg 2.4 days",             noteC:"text-green-600", iconBg:"bg-green-100", iconC:"text-green-600", icon:"M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"},
          {label:"Emergency",      value:String(emergencyCount), note:"Needs immediate action", noteC:"text-red-600", iconBg:"bg-red-100", iconC:"text-red-600", icon:"M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"},
        ].map(s=>(
          <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <div className={`h-9 w-9 ${s.iconBg} rounded-xl flex items-center justify-center mb-3`}>
              <svg className={`h-5 w-5 ${s.iconC}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d={s.icon}/>
              </svg>
            </div>
            <p className="text-2xl font-extrabold text-gray-900">{s.value}</p>
            <p className="text-xs font-semibold text-gray-700 mt-0.5">{s.label}</p>
            <p className={`text-xs font-semibold mt-0.5 ${s.noteC}`}>{s.note}</p>
          </div>
        ))}
      </div>

      {/* Emergency banner */}
      {emergencyCount>0&&(
        <div className="flex items-center justify-between bg-red-600 text-white rounded-2xl px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="text-xl">🚨</span>
            <p className="font-bold text-sm">{emergencyCount} emergency maintenance requests need immediate attention</p>
          </div>
          <button onClick={()=>setActiveTab("emergency")}
            className="px-4 py-2 bg-red-800 hover:bg-red-900 text-white text-sm font-semibold rounded-lg ml-6 transition-colors whitespace-nowrap">
            View Emergency →
          </button>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-wrap gap-3">
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by property, tenant or issue title..."
          className="flex-1 min-w-[240px] border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"/>
        {[
          {v:statusF,  s:setStatusF,   opts:["All Status","Open","In Progress","Resolved","Closed"]},
          {v:priorityF,s:setPriorityF, opts:["All Priority","Emergency","High","Medium","Low"]},
          {v:categoryF,s:setCategoryF, opts:["All Categories","Plumbing","Electrical","Structural","Appliance","Other"]},
          {v:cityF,    s:setCityF,     opts:["All Cities","Kigali","Huye","Musanze","Rubavu","Other"]},
        ].map((f,i)=>(
          <select key={i} value={f.v} onChange={e=>f.s(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400">
            {f.opts.map(o=><option key={o}>{o}</option>)}
          </select>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        {TABS.map(t=>(
          <button key={t.key} onClick={()=>setActiveTab(t.key)}
            className={`px-4 py-2.5 text-sm font-semibold border-b-2 -mb-px transition-colors ${activeTab===t.key?"border-purple-600 text-purple-600":"border-transparent text-gray-500 hover:text-gray-700"}`}>
            {t.label} <span className="ml-1 text-xs opacity-70">({t.count})</span>
          </button>
        ))}
      </div>

      {/* Bulk bar */}
      {selectedIds.size>0&&(
        <div className="flex items-center gap-3 bg-indigo-50 border border-indigo-200 rounded-xl px-4 py-3">
          <span className="text-sm font-semibold text-indigo-700">{selectedIds.size} selected</span>
          <div className="flex gap-2 ml-auto">
            <button className="px-3 py-1.5 text-xs font-bold text-amber-700 bg-amber-100 hover:bg-amber-200 rounded-lg">⚡ Assign All</button>
            <button className="px-3 py-1.5 text-xs font-bold text-green-700 bg-green-100 hover:bg-green-200 rounded-lg">✅ Resolve All</button>
            <button className="px-3 py-1.5 text-xs font-bold text-blue-700 bg-blue-100 hover:bg-blue-200 rounded-lg">📧 Notify All</button>
            <button onClick={()=>setSelectedIds(new Set())} className="px-3 py-1.5 text-xs font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg">✕ Cancel</button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px]">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="pl-4 pr-2 py-3">
                  <input type="checkbox" checked={allSelected}
                    onChange={()=>allSelected?setSelectedIds(new Set()):setSelectedIds(new Set(filtered.map(r=>r.id)))}
                    className="h-4 w-4 rounded border-gray-300"/>
                </th>
                {["Request ID","Issue","Property","Tenant","Landlord","Priority","Status","Submitted","Actions"].map(h=>(
                  <th key={h} className="px-3 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(r=>{
                const pri=PRI[r.priority]; const sta=STA[r.status];
                const isEmergency=r.priority==="emergency"&&r.status!=="resolved"&&r.status!=="closed";
                return(
                  <tr key={r.id} className={`transition-colors ${isEmergency?"bg-red-50/30 hover:bg-red-50":"hover:bg-gray-50"} ${selectedIds.has(r.id)?"bg-indigo-50/40":""}`}>
                    <td className="pl-4 pr-2 py-3">
                      <input type="checkbox" checked={selectedIds.has(r.id)}
                        onChange={()=>{const n=new Set(selectedIds);n.has(r.id)?n.delete(r.id):n.add(r.id);setSelectedIds(n);}}
                        className="h-4 w-4 rounded border-gray-300"/>
                    </td>
                    <td className="px-3 py-3 text-xs font-bold text-indigo-600 whitespace-nowrap">#{r.id}</td>
                    <td className="px-3 py-3">
                      <p className="text-sm font-semibold text-gray-900 whitespace-nowrap">{r.title}</p>
                      <p className="text-xs text-gray-400">{r.categoryIcon} {r.category}</p>
                    </td>
                    <td className="px-3 py-3 text-sm text-gray-700 whitespace-nowrap">{r.property}</td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-1.5">
                        <Av initials={r.tenantInitials} bg={r.tenantBg}/>
                        <span className="text-xs font-semibold text-gray-800 whitespace-nowrap">{r.tenantName}</span>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-1.5">
                        <Av initials={r.landlordInitials} bg={r.landlordBg}/>
                        <span className="text-xs font-semibold text-gray-800 whitespace-nowrap">{r.landlordName}</span>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${pri.cls}`}>{pri.label}</span>
                    </td>
                    <td className="px-3 py-3">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${sta.cls}`}>{sta.icon} {sta.label}</span>
                    </td>
                    <td className="px-3 py-3 text-xs text-gray-500 whitespace-nowrap">{r.submitted}</td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-1.5">
                        <button onClick={()=>setViewReq(r)} className="px-2.5 py-1.5 text-xs font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg">👁 View</button>
                        {r.status!=="resolved"&&r.status!=="closed"&&(
                          <button onClick={()=>setAssignReq(r)} className="px-2.5 py-1.5 text-xs font-semibold text-amber-700 bg-amber-100 hover:bg-amber-200 rounded-lg">⚡ Assign</button>
                        )}
                        <div className="relative">
                          <button onClick={()=>setOpenMenuId(openMenuId===r.id?null:r.id)}
                            className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg z-30 relative">
                            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/></svg>
                          </button>
                          {openMenuId===r.id&&(
                            <div className="absolute right-0 top-full mt-1 w-52 bg-white border border-gray-100 rounded-xl shadow-xl z-30 py-1">
                              {MENU.map(item=>(
                                <button key={item.label}
                                  onClick={()=>{
                                    if(item.label==="View Full Details")setViewReq(r);
                                    if(item.label==="Assign to Team")setAssignReq(r);
                                    if(item.label==="Escalate Priority")setEscalateReq(r);
                                    if(item.label==="Mark Resolved")handleResolve(r.id);
                                    setOpenMenuId(null);
                                  }}
                                  className={`w-full flex items-center gap-2.5 px-4 py-2 text-sm hover:bg-gray-50 ${item.danger?"text-red-600":"text-gray-700"}`}>
                                  <span>{item.icon}</span>{item.label}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
          <p className="text-sm text-gray-500">Showing 1–{filtered.length} of 89 requests</p>
          <div className="flex gap-1">
            <button className="px-2.5 py-1 border border-gray-200 rounded-lg text-sm text-gray-500 hover:bg-gray-50">←</button>
            {[1,2,3].map(p=>(
              <button key={p} className={`px-2.5 py-1 border rounded-lg text-sm font-semibold ${p===1?"border-indigo-600 bg-indigo-600 text-white":"border-gray-200 text-gray-500 hover:bg-gray-50"}`}>{p}</button>
            ))}
            <span className="px-1 text-gray-400 text-sm self-center">…</span>
            <button className="px-2.5 py-1 border border-gray-200 rounded-lg text-sm text-gray-500 hover:bg-gray-50">8</button>
            <button className="px-2.5 py-1 border border-gray-200 rounded-lg text-sm text-gray-500 hover:bg-gray-50">→</button>
          </div>
        </div>
      </div>

      <Analytics/>
    </div>
  );
}
